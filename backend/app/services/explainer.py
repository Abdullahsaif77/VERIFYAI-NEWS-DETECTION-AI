
"""Explainability service — LIME word-level importance + Gemini AI explanations."""

import asyncio
import numpy as np
from google import genai
from .classifier import classify_text
from ..config import settings


# Lazy-initialized LIME explainer
_lime_explainer = None


def _get_lime_explainer():
    global _lime_explainer

    if _lime_explainer is None:
        from lime.lime_text import LimeTextExplainer

        _lime_explainer = LimeTextExplainer(
            class_names=["Real", "Fake"],
            split_expression=r"\W+",
            bow=True,
        )

    return _lime_explainer


def generate_lime_explanation(
    text: str,
    classifiers: dict,
    num_features: int = 15,
    num_samples: int = 300,
) -> dict:
    """Generate LIME word-level feature importance."""

    try:
        def predict_fn(texts: list[str]) -> np.ndarray:
            results = []

            for item in texts:
                pred = classify_text(classifiers, item)
                results.append([
                    pred["real_probability"],
                    pred["fake_probability"],
                ])

            return np.array(results)

        explanation = _get_lime_explainer().explain_instance(
            text,
            predict_fn,
            num_features=num_features,
            num_samples=num_samples,
        )

        highlights = []

        for word, weight in explanation.as_list():
            highlights.append({
                "text": word,
                "weight": round(float(weight), 4),
                "signal": "fake" if weight > 0 else "real",
            })

        highlights.sort(
            key=lambda item: abs(item["weight"]),
            reverse=True,
        )

        return {
            "highlights": highlights,
            "method": "lime",
            "num_features": num_features,
            "num_samples": num_samples,
            "available": True,
        }

    except Exception as e:
        print(f"LIME explanation failed: {e}")

        return {
            "highlights": [],
            "method": "lime",
            "num_features": 0,
            "num_samples": 0,
            "available": False,
            "error": str(e),
        }


def _generate_gemini_response(prompt: str) -> str | None:
    """Make a synchronous Gemini API request."""

    client = genai.Client(api_key=settings.GEMINI_API_KEY)

    response = client.models.generate_content(
        model=settings.GEMINI_MODEL,
        contents=prompt,
        config={
            "temperature": 0.3,
            "max_output_tokens": 300,
        },
    )

    return response.text.strip() if response.text else None


async def generate_gemini_explanation(
    text: str,
    verdict: str,
    confidence: float,
    classification: dict,
    sentiment: dict,
    credibility: dict,
    fact_check: dict,
    highlights: list[dict],
) -> str | None:
    """Generate an objective explanation using Google's Gemini API.

    The ML classifier determines the classification.
    Gemini only explains the existing analysis results.
    """

    if not settings.GEMINI_API_KEY:
        print("Gemini explanation skipped: API key not configured.")
        return None

    try:
        fake_words = [
            h["text"] for h in highlights
            if h["signal"] == "fake"
        ][:5]

        real_words = [
            h["text"] for h in highlights
            if h["signal"] == "real"
        ][:5]

        matches = fact_check.get("matches", [])

        fact_evidence = []

        for match in matches[:3]:
            fact_evidence.append(
                f"- Claim: {match.get('claim_text', 'Unknown')}\n"
                f"  Rating: {match.get('rating', 'Unknown')}\n"
                f"  Publisher: {match.get('publisher', 'Unknown')}"
            )

        prompt = f"""
You are an objective AI fact-checking explanation assistant.

Your task is to explain an existing news analysis.
Do not independently decide whether the content is true or false.
Do not change the supplied verdict.

CONTENT:
{text[:500]}

EXISTING ANALYSIS:
- Final verdict: {verdict}
- Classifier confidence: {confidence:.0%}
- Fake probability: {classification.get('fake_probability', 0):.0%}
- Real probability: {classification.get('real_probability', 0):.0%}
- Classification model: {classification.get('model', 'unknown')}
- Sensationalism score: {sentiment.get('sensationalism_score', 0):.0%}
- Sentiment score: {sentiment.get('vader_compound', 0):.2f}
- Source credibility: {credibility.get('credibility_level', 'unknown')}
- Source domain: {credibility.get('domain', 'N/A')}
- Fact-check matches: {fact_check.get('match_count', 0)}

FACT-CHECK EVIDENCE:
{chr(10).join(fact_evidence) if fact_evidence else 'No matching fact-check evidence found.'}

LIME WORD IMPORTANCE:
- Words associated with fake: {', '.join(fake_words) if fake_words else 'None'}
- Words associated with real: {', '.join(real_words) if real_words else 'None'}

INSTRUCTIONS:
1. Write a concise explanation in 3-4 sentences.
2. Explain why the supplied verdict was produced.
3. Refer to relevant scores and available evidence.
4. Never invent fact-check results or source information.
5. If evidence is unavailable, clearly say so.
6. Do not present model predictions as verified facts.
7. Do not change the existing verdict.
8. Use objective, understandable language.
9. Do not use Markdown formatting.
"""

        return await asyncio.to_thread(
            _generate_gemini_response,
            prompt,
        )

    except Exception as e:
        print(f"Gemini explanation failed: {e}")
        return None

"""Analysis pipeline — orchestrates all services with weighted scoring."""

import uuid
from datetime import datetime, timezone
from .classifier import classify_text
from .sentiment import analyze_sentiment
from .credibility import check_credibility, check_credibility_from_domain
from .scraper import scrape_article
from .fact_checker import check_facts
from .explainer import generate_lime_explanation, generate_gemini_explanation
from .clickbait import detect_clickbait
from .language import detect_language


# Weighted scoring formula
WEIGHTS = {
    "classification": 0.45,
    "sentiment": 0.20,
    "credibility": 0.20,
    "fact_check": 0.15,
}

# Verdict thresholds (on 0-100 scale)
VERDICT_THRESHOLDS = {
    "real": 30,       # 0-30 = Real
    "misleading": 65,  # 30-65 = Misleading
    # 65-100 = Fake
}


async def run_pipeline(
    content: str,
    input_type: str,
    classifiers: dict,
) -> dict:
    """Run the full analysis pipeline.

    Args:
        content: Text, URL, or claim to analyze.
        input_type: One of "text", "url", "claim".
        classifiers: Dict with 'primary' and 'fallback' classifier instances.

    Returns:
        Full analysis result with all sub-scores and evidence.
    """
    analysis_id = str(uuid.uuid4())
    text_to_analyze = content
    source_url = None
    scrape_result = None

    # If URL input, scrape the article first
    if input_type == "url":
        source_url = content
        scrape_result = scrape_article(content)
        if scrape_result["success"] and scrape_result["text"]:
            text_to_analyze = scrape_result["text"]
        else:
            # Fall back to analyzing the URL string itself
            text_to_analyze = content

    # 0a. Language detection
    language = detect_language(text_to_analyze)

    # 0b. Clickbait detection (if we have a headline from scraping)
    headline = scrape_result["title"] if scrape_result and scrape_result.get("title") else None
    clickbait = detect_clickbait(headline, text_to_analyze)

    # 1. Classification (use multilingual model for non-English if available)
    if language["code"] != "en" and classifiers.get("multilingual") is not None:
        classification = classifiers["multilingual"].predict(text_to_analyze)
    else:
        classification = classify_text(classifiers, text_to_analyze)

    # 2. Sentiment analysis
    sentiment = analyze_sentiment(text_to_analyze)

    # 3. Source credibility (if URL provided)
    credibility = None
    if source_url:
        credibility = check_credibility(source_url)
    elif scrape_result and scrape_result.get("source_domain"):
        credibility = check_credibility_from_domain(scrape_result["source_domain"])

    # 4. Fact check (async)
    # Use the first 200 chars or the claim as search query
    fact_query = text_to_analyze[:200] if input_type != "claim" else content
    fact_check = await check_facts(fact_query)

    # 5. Explainability (LIME word-level importance)
    explainability = generate_lime_explanation(text_to_analyze, classifiers)

    # Calculate weighted final score (0-100, higher = more likely fake)
    final_score = _calculate_final_score(
        classification, sentiment, credibility, fact_check
    )

    # Map to verdict
    verdict = _score_to_verdict(final_score)

    # 6. Claude explanation (async, uses all analysis results)
    gemini_explanation = await generate_gemini_explanation(
    text=text_to_analyze,
    verdict=verdict,
    confidence=classification["confidence"],
    classification=classification,
    sentiment=sentiment,
    credibility=credibility if credibility else {},
    fact_check=fact_check,
    highlights=explainability.get("highlights", []),
)

    return {
        "id": analysis_id,
        "verdict": verdict,
        "confidence": classification["confidence"],
        "final_score": final_score,
        "input_text": content,
        "analyzed_text": text_to_analyze[:500],  # Truncate for response
        "input_type": input_type,
        "model_used": classification["model"],
        "created_at": datetime.now(timezone.utc).isoformat(),
        # Sub-scores
        "classification": {
            "verdict": classification["verdict"],
            "fake_probability": classification["fake_probability"],
            "real_probability": classification["real_probability"],
            "model": classification["model"],
        },
        "sentiment": {
            "vader_compound": sentiment["vader_compound"],
            "sensationalism_score": sentiment["sensationalism_score"],
            "sentiment_score": sentiment["sentiment_score"],
        },
        "credibility": credibility if credibility else {
            "domain": None,
            "score": 50,
            "credibility_level": "not_applicable",
            "category": "not_applicable",
            "bias": "not_applicable",
            "is_flagged": False,
            "in_database": False,
            "credibility_score": 0.5,
        },
        "fact_check": {
            "has_matches": fact_check["has_matches"],
            "match_count": fact_check["match_count"],
            "matches": fact_check.get("matches", []),
            "fact_check_score": fact_check["fact_check_score"],
            "api_available": fact_check.get("api_available", False),
        },
        "explainability": {
            "highlights": explainability.get("highlights", []),
            "explanation": gemini_explanation,
            "method": explainability.get("method", "lime"),
            "available": explainability.get("available", False),
        },
        "clickbait": clickbait,
        "language": language,
        # Scraped article info (if applicable)
        "article_info": {
            "title": scrape_result["title"] if scrape_result else None,
            "authors": scrape_result["authors"] if scrape_result else [],
            "publish_date": scrape_result["publish_date"] if scrape_result else None,
            "source_domain": scrape_result["source_domain"] if scrape_result else None,
        } if scrape_result else None,
    }



def _calculate_final_score(
    classification: dict,
    sentiment: dict,
    credibility: dict | None,
    fact_check: dict,
) -> float:
    """
    Calculate fake-news probability score (0-100).

    Classification is the primary signal.
    Fact-checking and credibility are supporting signals.
    Sentiment is not treated as evidence of truth or falsity.
    """

    class_score = classification["fake_probability"] * 100

    # Start with classification as the primary signal.
    weighted_total = class_score * 0.70
    total_weight = 0.70

    # Include fact-checking only when actual matches exist.
    if fact_check.get("has_matches") and fact_check.get("match_count", 0) > 0:
        fact_score = fact_check["fact_check_score"] * 100

        weighted_total += fact_score * 0.20
        total_weight += 0.20

    # Include credibility only when a source was actually checked.
    if credibility is not None:
        credibility_score = credibility["credibility_score"] * 100

        weighted_total += credibility_score * 0.10
        total_weight += 0.10

    final_score = weighted_total / total_weight

    return round(min(max(final_score, 0), 100), 2)



def _score_to_verdict(score: float) -> str:
    """Map final score to verdict string."""
    if score < VERDICT_THRESHOLDS["real"]:
        return "Real"
    elif score < VERDICT_THRESHOLDS["misleading"]:
        return "Misleading"
    else:
        return "Fake"

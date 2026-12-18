
import {
  BrainCircuit,
  Code2,
  Database,
  Sparkles,
  SearchCheck,
  Eye,
} from "lucide-react";

const technologies = [
  {
    category: "MACHINE LEARNING",
    name: "RoBERTa",
    description:
      "Fine-tuned transformer model for classifying news content as real or fake.",
    icon: BrainCircuit,
    label: "CORE MODEL",
  },
  {
    category: "BACKEND",
    name: "FastAPI",
    description:
      "Python-based API responsible for processing analysis requests and coordinating services.",
    icon: Code2,
    label: "API LAYER",
  },
  {
    category: "FACT VERIFICATION",
    name: "Google Fact Check API",
    description:
      "Retrieves relevant fact-checking claims and supporting information from available sources.",
    icon: SearchCheck,
    label: "EXTERNAL SERVICE",
  },
  {
    category: "EXPLAINABLE AI",
    name: "LIME",
    description:
      "Highlights influential text features to make model predictions easier to inspect.",
    icon: Eye,
    label: "INTERPRETABILITY",
  },
  {
    category: "GENERATIVE AI",
    name: "Gemini",
    description:
      "Generates natural-language explanations to help users understand analysis results.",
    icon: Sparkles,
    label: "AI EXPLANATIONS",
  },
  {
    category: "DATA MANAGEMENT",
    name: "SQLite",
    description:
      "Stores application records and analysis history in the backend database.",
    icon: Database,
    label: "DATABASE",
  },
];

export default function TechnologySection() {
  return (
    <section
      id="technology"
      className="border-t border-[#29313A] bg-[#111214] px-6 py-24 text-[#F0EAE0] sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#F5B04C]">
              03 / TECHNOLOGY STACK
            </p>

            <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              The technology
              <span className="block text-[#A7A7A7]">
                behind the intelligence.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#A7A7A7]">
            A combination of machine learning, backend engineering,
            explainability, and external services powers the VerifyAI
            analysis pipeline.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <article
                key={tech.name}
                className="group relative border border-[#29313A] bg-[#151515] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B04C]/50 hover:bg-[#1C1915]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center border border-[#493722] bg-[#FF9A2E]/5 text-[#F5B04C] transition-colors group-hover:border-[#F5B04C]/60 group-hover:text-[#FFD27A]">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  <span className="font-mono text-xs text-[#62676C]">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-9 font-mono text-[10px] tracking-[0.16em] text-[#F5B04C]">
                  {tech.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold">
                  {tech.name}
                </h3>

                <p className="mt-3 min-h-20 text-sm leading-7 text-[#A7A7A7]">
                  {tech.description}
                </p>

                <div className="mt-7 border-t border-[#29313A] pt-5">
                  <span className="font-mono text-[10px] tracking-wider text-[#A7A7A7]">
                    {tech.label}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 border border-[#493722] bg-[#FF9A2E]/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#F5B04C]">
              SYSTEM APPROACH
            </p>
            <p className="mt-2 text-lg font-medium">
              Multiple technologies. One analysis experience.
            </p>
          </div>

          <span className="font-mono text-xs text-[#A7A7A7]">
            ML / NLP / API / XAI
          </span>
        </div>
      </div>
    </section>
  );
}

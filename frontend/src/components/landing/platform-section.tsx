
import {
  BrainCircuit,
  SearchCheck,
  ShieldCheck,
  ScanEye,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "AI Classification",
    description:
      "Analyze submitted news and claims using a fine-tuned RoBERTa model to identify potentially misleading or fake content.",
    tag: "RoBERTa MODEL",
  },
  {
    number: "02",
    icon: SearchCheck,
    title: "Fact Checking",
    description:
      "Compare claims against available fact-checking sources to provide additional context for the analysis.",
    tag: "FACT-CHECK API",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Source Credibility",
    description:
      "Evaluate source-related credibility signals to help users understand the reliability of the content's origin.",
    tag: "CREDIBILITY SIGNALS",
  },
  {
    number: "04",
    icon: ScanEye,
    title: "Explainable Results",
    description:
      "Explore highlighted text, sentiment, and supporting signals to understand how the system reached its prediction.",
    tag: "LIME + GEMINI",
  },
];

export default function PlatformSection() {
  return (
    <section
      id="platform"
      className="border-t border-[#29313A] bg-[#111214] px-6 py-24 text-[#F0EAE0] sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#F5B04C]">
              01 / PLATFORM CAPABILITIES
            </p>

            <h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Multiple signals.
              <span className="block text-[#A7A7A7]">
                A clearer perspective.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#A7A7A7]">
            VerifyAI brings different analysis techniques together to help
            users examine information beyond a single AI prediction.
          </p>
        </div>

        <div className="mt-16 grid gap-px border border-[#29313A] bg-[#29313A] sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group relative bg-[#151515] p-8 transition-colors duration-300 hover:bg-[#1C1915] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#A7A7A7]">
                    {feature.number} / 04
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#A7A7A7] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF9A2E]"
                  />
                </div>

                <Icon
                  size={30}
                  strokeWidth={1.5}
                  className="mt-12 text-[#F5B04C] transition-colors duration-300 group-hover:text-[#FFD27A]"
                />

                <h3 className="mt-6 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#A7A7A7]">
                  {feature.description}
                </p>

                <div className="mt-8 inline-flex border border-[#493722] bg-[#FF9A2E]/5 px-3 py-2 font-mono text-[10px] tracking-wider text-[#F5B04C] transition-colors duration-300 group-hover:border-[#F5B04C]/50">
                  {feature.tag}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

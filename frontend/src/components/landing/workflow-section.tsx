
import {
  FileText,
  Activity,
  ChartNoAxesCombined,
  ArrowDown,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Submit Content",
    description:
      "Provide a news article, website URL, or claim that you want VerifyAI to examine.",
    detail: "TEXT / URL / CLAIM",
  },
  {
    number: "02",
    icon: Activity,
    title: "Multi-Signal Analysis",
    description:
      "The RoBERTa model and supporting analysis services examine the content from different perspectives.",
    detail: "AI + FACT CHECK + CREDIBILITY",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Explore Results",
    description:
      "Review the prediction, confidence score, highlighted text, and supporting signals behind the analysis.",
    detail: "VERDICT + EXPLANATION",
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-t border-[#29313A] bg-[#0B0D0F] px-6 py-24 text-[#F0EAE0] sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-[#F5B04C]">
            02 / ANALYSIS WORKFLOW
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            From information
            <span className="block text-[#A7A7A7]">
              to informed perspective.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#A7A7A7]">
            A structured process that combines AI classification with
            supporting signals to help you examine the information.
          </p>
        </div>

        <div className="relative mt-20 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative border border-[#29313A] bg-[#111214] p-8 transition-all duration-300 hover:border-[#F5B04C]/50 hover:bg-[#151515] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-[#F5B04C]">
                    STEP {step.number}
                  </span>

                  <span className="text-xs text-[#62676C]">
                    0{index + 1} / 03
                  </span>
                </div>

                <div className="mt-12 flex size-14 items-center justify-center border border-[#493722] bg-[#FF9A2E]/5 text-[#F5B04C] transition-colors duration-300 group-hover:border-[#F5B04C]/60 group-hover:text-[#FFD27A]">
                  <Icon size={26} strokeWidth={1.5} />
                </div>

                <h3 className="mt-8 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[#A7A7A7]">
                  {step.description}
                </p>

                <div className="mt-8 border-t border-[#29313A] pt-5">
                  <span className="font-mono text-[10px] tracking-wider text-[#F5B04C]">
                    {step.detail}
                  </span>
                </div>

                {index < steps.length - 1 && (
                  <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-[#FF9A2E] md:block">
                    <ArrowRight size={20} />
                  </div>
                )}

                {index < steps.length - 1 && (
                  <div className="absolute bottom-0 left-1/2 z-10 translate-y-1/2 text-[#FF9A2E] md:hidden">
                    <ArrowDown size={18} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

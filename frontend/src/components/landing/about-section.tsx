
import {
  Globe2,
  ShieldCheck,
  Microscope,
  ArrowUpRight,
} from "lucide-react";

const principles = [
  {
    icon: Microscope,
    title: "Look Beyond Headlines",
    description:
      "Examine the content, context, and signals behind a news claim instead of relying on headlines alone.",
  },
  {
    icon: ShieldCheck,
    title: "Understand the Signals",
    description:
      "Bring classification, fact-checking, and source credibility signals together in one analysis experience.",
  },
  {
    icon: Globe2,
    title: "Make Better-Informed Decisions",
    description:
      "Present understandable results that help users critically evaluate the information they encounter.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#29313A] bg-[#0B0D0F] px-6 py-24 text-[#F0EAE0] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#F5B04C]">
            04 / ABOUT VERIFYAI
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Information deserves
            <span className="block text-[#A7A7A7]">
              a closer look.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#A7A7A7]">
            In a world where information spreads rapidly, understanding
            what we read matters. VerifyAI brings machine learning,
            fact-checking services, and explainable analysis together
            to help users examine news and claims from multiple
            perspectives.
          </p>

          <p className="mt-5 max-w-xl text-sm leading-8 text-[#A7A7A7]">
            Our goal is not to replace critical thinking or independent
            verification. It is to make useful analytical signals more
            accessible, understandable, and easier to explore.
          </p>

          <a
            href="/analyze"
            className="mt-9 inline-flex items-center gap-3 border border-[#F5B04C]/50 px-5 py-3 text-sm font-medium text-[#F5B04C] transition-all hover:border-[#FFD27A] hover:bg-[#FF9A2E]/10 hover:text-[#FFD27A]"
          >
            Explore the platform
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="flex flex-col justify-center border-y border-[#29313A]">
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className="group flex gap-5 border-b border-[#29313A] py-8 last:border-b-0"
              >
                <div className="flex size-12 shrink-0 items-center justify-center border border-[#493722] bg-[#FF9A2E]/5 text-[#F5B04C] transition-colors group-hover:border-[#F5B04C]/60 group-hover:text-[#FFD27A]">
                  <Icon size={22} strokeWidth={1.5} />
                </div>

                <div>
                  <div className="font-mono text-[10px] tracking-wider text-[#F5B04C]">
                    PRINCIPLE 0{index + 1}
                  </div>

                  <h3 className="mt-2 text-lg font-semibold">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#A7A7A7]">
                    {principle.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


import HeroSection from "@/components/landing/hero-section";
import PlatformSection from "@/components/landing/platform-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B0D0F]">
      <HeroSection />

      <PlatformSection />

      <section
        id="technology"
        className="border-t border-[#29313A] bg-[#0B0D0F] px-6 py-24 text-[#E7E9E9]"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-sm tracking-widest text-[#D99545]">
            02 / TECHNOLOGY
          </p>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
            Built with intelligent technologies.
          </h2>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-[#29313A] bg-[#15191E] px-6 py-24 text-[#E7E9E9]"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-sm tracking-widest text-[#D99545]">
            03 / ABOUT
          </p>
          <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
            A smarter way to examine information.
          </h2>
        </div>
      </section>
    </main>
  );
}


import HeroSection from "@/components/landing/hero-section";
import PlatformSection from "@/components/landing/platform-section";
import WorkflowSection from "@/components/landing/workflow-section";
import TechnologySection from "@/components/landing/technology-section";
import AboutSection from "@/components/landing/about-section";
import CTASection from "@/components/landing/cta-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B0D0F]">
      <HeroSection />

      <PlatformSection />
      <WorkflowSection />
      <TechnologySection />
<CTASection/>

      

      
    </main>
  );
}

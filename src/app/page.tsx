import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { TechnologySection } from "@/components/TechnologySection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { TelemetrySection } from "@/components/TelemetrySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <TechnologySection />
        <FeaturesSection />
        <WorkflowSection />
        <TelemetrySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

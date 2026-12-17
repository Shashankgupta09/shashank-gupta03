import { HeroSection } from "@/components/sections/HeroSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { WorkSection } from "@/components/sections/WorkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <WorkSection />
      <AboutSection />
      <SkillsSection />
      <CertificationsSection />
      <TimelineSection />
      <WorkflowSection />
      <ContactSection />
    </>
  );
}

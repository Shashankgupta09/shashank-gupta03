import { HeroSection } from "@/components/sections/HeroSection";
import { AffiliationMarquee } from "@/components/sections/AffiliationMarquee";
import { WorkSection } from "@/components/sections/WorkSection";
import { OffersCarousel } from "@/components/sections/OffersCarousel";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { ActivitySection } from "@/components/sections/ActivitySection";
import { RecommendationsSection } from "@/components/sections/RecommendationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AffiliationMarquee />
      <WorkSection />
      <div className="cv-auto">
        <OffersCarousel />
      </div>
      <div className="cv-auto">
        <SkillsSection />
      </div>
      <CertificationsSection />
      <div className="cv-auto">
        <AboutSection />
      </div>
      <div className="cv-auto">
        <TimelineSection />
      </div>
      <div className="cv-auto">
        <ActivitySection />
      </div>
      <div className="cv-auto">
        <RecommendationsSection />
      </div>
      <div className="cv-auto">
        <ContactSection />
      </div>
    </>
  );
}

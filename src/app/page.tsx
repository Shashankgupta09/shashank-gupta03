import dynamic from "next/dynamic";
import { siteContent } from "@/data/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { AffiliationMarquee } from "@/components/sections/AffiliationMarquee";
import { WorkSection } from "@/components/sections/WorkSection";

const OffersCarousel = dynamic(() =>
  import("@/components/sections/OffersCarousel").then((m) => m.OffersCarousel),
);
const SkillsSection = dynamic(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection),
);
const CertificationsSection = dynamic(() =>
  import("@/components/sections/CertificationsSection").then((m) => m.CertificationsSection),
);
const AboutSection = dynamic(() =>
  import("@/components/sections/AboutSection").then((m) => m.AboutSection),
);
const TimelineSection = dynamic(() =>
  import("@/components/sections/TimelineSection").then((m) => m.TimelineSection),
);
const ActivitySection = dynamic(() =>
  import("@/components/sections/ActivitySection").then((m) => m.ActivitySection),
);
const RecommendationsSection = dynamic(() =>
  import("@/components/sections/RecommendationsSection").then((m) => m.RecommendationsSection),
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection),
);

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
      <div className="cv-auto">
        <CertificationsSection />
      </div>
      <div className="cv-auto">
        <AboutSection />
      </div>
      <div className="cv-auto">
        <TimelineSection />
      </div>
      <div className="cv-auto">
        <ActivitySection />
      </div>
      {siteContent.recommendations.length > 0 && (
        <div className="cv-auto">
          <RecommendationsSection />
        </div>
      )}
      <div className="cv-auto">
        <ContactSection />
      </div>
    </>
  );
}

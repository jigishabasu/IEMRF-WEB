import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection"; // Keep if it serves as a summary or wrapper
import { ResearchAreasSection } from "@/components/sections/ResearchAreasSection"; // This now holds the detailed programs
import { TeamsSection } from "../components/sections/TeamsSection";
import { StakeholdersSection } from "@/components/sections/StakeholdersSection";
import { BlogsSection } from "@/components/sections/BlogsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  const sectionScrollMargin =
    "scroll-mt-[calc(var(--header-height-scrolled)-1px)]";

  return (
    <div>
      <HeroSection />

      <div id="about" className={sectionScrollMargin}>
        <AboutSection />
      </div>

      {/* The "services" ID is linked from Header/Footer. 
          ResearchAreasSection now contains the detailed programs.
          ServicesSection might be kept as a brief intro or removed if content is fully merged.
          For now, linking "services" to the new comprehensive "research" section.
          If ServicesSection is a distinct summary, it could have its own content.
      */}
      <div id="services" className={sectionScrollMargin}>
        {/* If ServicesSection is just a wrapper/summary, it can point to ResearchAreasSection */}
        <ServicesSection />
      </div>

      {/* ID "research" is used for the detailed programs section */}
      <div id="research" className={sectionScrollMargin}>
        <ResearchAreasSection />
      </div>

      <div id="teams" className={sectionScrollMargin}>
        <TeamsSection />
      </div>

      {/* <div id="stakeholders" className={sectionScrollMargin}>
        <StakeholdersSection />
      </div>

      <div id="blogs" className={sectionScrollMargin}>
        <BlogsSection />
      </div> */}

      <div id="contact" className={sectionScrollMargin}>
        <ContactSection />
      </div>
    </div>
  );
}

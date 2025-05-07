
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ResearchAreasSection } from '@/components/sections/ResearchAreasSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  const sectionScrollMargin = "scroll-mt-[calc(var(--header-height-scrolled)-1px)]"; 

  return (
    <div>
      <HeroSection />

      <div id="about" className={sectionScrollMargin}>
        <AboutSection />
      </div>

      {/* Updated ID from "services" to "programs" */}
      <div id="services" className={sectionScrollMargin}> {/* Keep ID as 'services' to match navItems in Header/Footer */}
        <ServicesSection />
      </div>

      {/* Updated ID from "research" to "ai-hub" */}
      <div id="research" className={sectionScrollMargin}> {/* Keep ID as 'research' to match navItems in Header/Footer */}
        <ResearchAreasSection />
      </div>

      <div id="teams" className={sectionScrollMargin}>
        <TeamsSection />
      </div>

      <div id="stakeholders" className={sectionScrollMargin}>
        <StakeholdersSection />
      </div>

      <div id="blogs" className={sectionScrollMargin}>
        <BlogsSection />
      </div>

      <div id="contact" className={sectionScrollMargin}>
        <ContactSection />
      </div>
    </div>
  );
}

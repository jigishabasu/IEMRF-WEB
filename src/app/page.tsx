import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ResearchAreasSection } from '@/components/sections/ResearchAreasSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  const sectionScrollMargin = "scroll-mt-[calc(var(--header-height-scrolled)-1px)]"; // Use scrolled header height for margin

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <div id="about" className={sectionScrollMargin}>
        <AboutSection />
      </div>

      {/* Services Section */}
      <div id="services" className={sectionScrollMargin}>
        <ServicesSection />
      </div>

      {/* Research Areas Section */}
      <div id="research" className={sectionScrollMargin}>
        <ResearchAreasSection />
      </div>

      {/* Teams Section */}
      <div id="teams" className={sectionScrollMargin}>
        <TeamsSection />
      </div>

      {/* Stakeholders Section */}
      <div id="stakeholders" className={sectionScrollMargin}>
        <StakeholdersSection />
      </div>

      {/* Blogs Section */}
      <div id="blogs" className={sectionScrollMargin}>
        <BlogsSection />
      </div>

      {/* Contact Section */}
      <div id="contact" className={sectionScrollMargin}>
        <ContactSection />
      </div>
    </div>
  );
}

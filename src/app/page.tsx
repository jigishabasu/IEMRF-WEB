import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ResearchAreasSection } from '@/components/sections/ResearchAreasSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  // const sectionScrollMargin = "scroll-mt-20"; // Removed - handled globally

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <div id="about">
        <AboutSection />
      </div>

      {/* Services Section */}
      <div id="services">
        <ServicesSection />
      </div>

      {/* Research Areas Section */}
      <div id="research">
        <ResearchAreasSection />
      </div>

      {/* Teams Section */}
      <div id="teams">
        <TeamsSection />
      </div>

      {/* Stakeholders Section */}
      <div id="stakeholders">
        <StakeholdersSection />
      </div>

      {/* Blogs Section */}
      <div id="blogs">
        <BlogsSection />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <ContactSection />
      </div>
    </div>
  );
}

    
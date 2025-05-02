import { ImageCarousel } from '@/components/sections/ImageCarousel';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    // Removed id="home" wrapper, rely on section IDs
    <div>
      {/* Hero Section / Carousel */}
      {/* Container applied directly here or within the component itself */}
      <div className="pt-0"> {/* Remove top padding, carousel might be full width */}
        <ImageCarousel />
      </div>

      {/* About Section */}
      <div id="about" className="scroll-mt-16"> {/* Keep scroll margin */}
        <AboutSection />
      </div>

      {/* Services Section */}
      <div id="services" className="scroll-mt-16">
        <ServicesSection />
      </div>

      {/* Teams Section */}
      <div id="teams" className="scroll-mt-16">
        <TeamsSection />
      </div>

      {/* Stakeholders Section */}
      <div id="stakeholders" className="scroll-mt-16">
        <StakeholdersSection />
      </div>

      {/* Blogs Section */}
      <div id="blogs" className="scroll-mt-16">
        <BlogsSection />
      </div>

      {/* Contact Section */}
      <div id="contact" className="scroll-mt-16">
        <ContactSection />
      </div>
    </div>
  );
}

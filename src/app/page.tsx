import { ImageCarousel } from '@/components/sections/ImageCarousel';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <div id="home"> {/* Ensure the main container also has the 'home' id if needed, or adjust logic */}
      {/* Hero Section / Carousel - Considered part of 'home' */}
      <div className="container pt-4 md:pt-8 mb-16 md:mb-24"> {/* Add bottom margin */}
        <ImageCarousel />
      </div>

      {/* About Section */}
      <div id="about" className="scroll-mt-16"> {/* Add scroll margin top */}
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

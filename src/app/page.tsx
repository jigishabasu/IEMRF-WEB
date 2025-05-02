import { ImageCarousel } from '@/components/sections/ImageCarousel';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  const sectionScrollMargin = "scroll-mt-20"; // Consistent scroll margin for header

  return (
    <div>
      {/* Hero Section / Carousel */}
      <div className="pt-0"> {/* Carousel might be full width or contained within its component */}
        <ImageCarousel />
      </div>

      {/* Sections wrapped for ID and scroll margin */}
      <div id="about" className={sectionScrollMargin}>
        <AboutSection />
      </div>

      <div id="services" className={sectionScrollMargin}>
        <ServicesSection />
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

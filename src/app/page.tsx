import { ImageCarousel } from '@/components/sections/ImageCarousel';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  const sectionScrollMargin = "scroll-mt-20"; // Consistent scroll margin top (adjust if header height changes significantly)

  return (
    <div>
      {/* Hero Section / Carousel - ID already set within component */}
      <ImageCarousel />

      {/* About Section */}
      <div id="about" className={sectionScrollMargin}>
        <AboutSection />
      </div>

      {/* Services Section */}
      <div id="services" className={sectionScrollMargin}>
        <ServicesSection />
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

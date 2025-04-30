import { ImageCarousel } from '@/components/sections/ImageCarousel';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { StakeholdersSection } from '@/components/sections/StakeholdersSection';
import { BlogsSection } from '@/components/sections/BlogsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <div id="home">
      <div className="container pt-4 md:pt-8"> {/* Add padding top */}
        <ImageCarousel />
      </div>
      <AboutSection />
      <ServicesSection />
      <TeamsSection />
      <StakeholdersSection />
      <BlogsSection />
      <ContactSection />
    </div>
  );
}

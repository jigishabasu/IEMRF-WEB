import Image from 'next/image';
import { Handshake } from 'lucide-react';
import { cn } from '@/lib/utils'; // Import cn

// Using standard picsum for placeholders - more abstract
const stakeholderLogos = [
  { src: 'https://picsum.photos/seed/partnerA/200/100', alt: 'Partner A' },
  { src: 'https://picsum.photos/seed/investB/200/100', alt: 'Investor B' },
  { src: 'https://picsum.photos/seed/clientC/200/100', alt: 'Client C' },
  { src: 'https://picsum.photos/seed/supplyD/200/100', alt: 'Supplier D' },
  { src: 'https://picsum.photos/seed/commE/200/100', alt: 'Community E' },
  { src: 'https://picsum.photos/seed/regF/200/100', alt: 'Regulator F' },
  { src: 'https://picsum.photos/seed/assocG/200/100', alt: 'Association G' },
  { src: 'https://picsum.photos/seed/techH/200/100', alt: 'Technology Partner H' },
];

export function StakeholdersSection() {
  return (
    <section
      id="stakeholders" // Updated ID to match header links
      className="fade-in-section bg-secondary/50" // Use secondary background variation
      aria-labelledby="stakeholders-title"
    >
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           <h2 id="stakeholders-title" className="section-title">
             <Handshake className="inline-block h-8 w-8 text-primary mr-3 align-bottom" />
             Our Valued Partners
           </h2>
           <p className="section-subtitle">
             Building success together through strong, collaborative relationships with our key stakeholders.
           </p>
      </div>
      {/* Logo grid with enhanced styling */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-10 gap-y-16 md:gap-x-16 lg:gap-x-20 items-center justify-items-center max-w-5xl mx-auto"> {/* Increased gaps, centered */}
        {stakeholderLogos.map((logo, index) => (
          <div
            key={index}
            className="grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-in-out transform hover:scale-110" // Slightly more scale on hover
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              data-ai-hint="company logo brand partner abstract" // Generic hint for placeholders
              width={160} // Consistent width
              height={80} // Consistent height
              objectFit="contain" // Use contain to prevent distortion
              className="max-h-14 w-auto" // Constrain height, auto width
            />
          </div>
        ))}
      </div>
    </section>
  );
}

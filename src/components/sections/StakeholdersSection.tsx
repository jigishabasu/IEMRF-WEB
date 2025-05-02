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
      id="stakeholders-content"
      className="py-20 md:py-28 lg:py-32 bg-secondary/30 fade-in-section" // Increased padding
    >
      <div className="container max-w-5xl mx-auto px-4 md:px-6"> {/* Slightly narrower container */}
        <div className="text-center mb-14 md:mb-20"> {/* Increased margin */}
             <div className="flex items-center justify-center mb-4">
                 <Handshake className="h-8 w-8 text-primary mr-3" />
                 <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Our Valued Partners</h2> {/* Use foreground */}
             </div>
             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
               Building success together through strong, collaborative relationships with our key stakeholders.
             </p>
        </div>
        {/* Simplified logo grid with hover effect */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-12 md:gap-x-12 lg:gap-x-16 items-center justify-items-center">
          {stakeholderLogos.map((logo, index) => (
            <div
              key={index}
              className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-in-out transform hover:scale-105" // Subtle opacity, keep hover effect
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                data-ai-hint="company logo brand partner abstract" // Generic hint for placeholders
                width={160} // Consistent width
                height={80} // Consistent height
                objectFit="contain" // Use contain to prevent distortion
                className="max-h-14" // Visually constrain height further if needed
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

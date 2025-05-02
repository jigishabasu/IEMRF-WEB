import Image from 'next/image';
import { Handshake } from 'lucide-react';

// Placeholder logos - replace with actual stakeholder logos
const stakeholderLogos = [
  { src: 'https://via.placeholder.com/160/007BFF/FFFFFF?text=Partner+A', alt: 'Partner A' },
  { src: 'https://via.placeholder.com/160/20C997/FFFFFF?text=Investor+B', alt: 'Investor B' },
  { src: 'https://via.placeholder.com/160/6C757D/FFFFFF?text=Client+C', alt: 'Client C' },
  { src: 'https://via.placeholder.com/160/FFC107/000000?text=Supplier+D', alt: 'Supplier D' },
  { src: 'https://via.placeholder.com/160/DC3545/FFFFFF?text=Community+E', alt: 'Community E' },
  { src: 'https://via.placeholder.com/160/FD7E14/FFFFFF?text=Regulator+F', alt: 'Regulator F' },
];

export function StakeholdersSection() {
  return (
    <section
      id="stakeholders-content"
      className="py-16 md:py-24 bg-secondary/50 fade-in-section" // Use secondary bg with opacity
    >
      <div className="container max-w-6xl mx-auto"> {/* Constrain width and center */}
        <div className="text-center mb-12 md:mb-16">
             <div className="flex items-center justify-center mb-3">
                 <Handshake className="h-9 w-9 text-primary mr-3" /> {/* Larger Icon */}
                 <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Valued Stakeholders</h2>
             </div>
             <p className="text-lg text-muted-foreground max-w-3xl mx-auto"> {/* Increased max-width */}
               We cherish the strong relationships built with our partners, investors, clients, suppliers, and the community. Their trust and collaboration fuel our shared success.
             </p>
        </div>
        {/* Enhanced grid for logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12 md:gap-x-12 items-center justify-items-center">
          {stakeholderLogos.map((logo, index) => (
            <div key={index} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-in-out transform hover:scale-110 cursor-pointer"> {/* Added cursor-pointer */}
              <Image
                src={logo.src}
                alt={logo.alt}
                data-ai-hint="company logo brand partner"
                width={140} // Slightly larger width
                height={70} // Adjusted height for aspect ratio
                objectFit="contain"
                className="max-h-12" // Constrain height visually
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

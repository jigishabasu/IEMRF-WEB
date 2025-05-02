import Image from 'next/image';
import { Handshake } from 'lucide-react';

// Placeholder logos - replace with actual stakeholder logos
const stakeholderLogos = [
  { src: 'https://via.placeholder.com/150/007BFF/FFFFFF?text=Partner+A', alt: 'Partner A' },
  { src: 'https://via.placeholder.com/150/20C997/FFFFFF?text=Investor+B', alt: 'Investor B' },
  { src: 'https://via.placeholder.com/150/6C757D/FFFFFF?text=Client+C', alt: 'Client C' },
  { src: 'https://via.placeholder.com/150/FFC107/000000?text=Supplier+D', alt: 'Supplier D' },
  { src: 'https://via.placeholder.com/150/DC3545/FFFFFF?text=Community+E', alt: 'Community E' },
  { src: 'https://via.placeholder.com/150/FD7E14/FFFFFF?text=Regulator+F', alt: 'Regulator F' }, // Added another logo
];

export function StakeholdersSection() {
  return (
    // Add min-h-screen and flex properties for vertical centering
    <section
      id="stakeholders-content"
      className="py-16 md:py-24 bg-secondary fade-in-section min-h-screen flex flex-col justify-center"
    >
      <div className="container max-w-5xl mx-auto"> {/* Constrain width and center */}
        <div className="flex items-center justify-center mb-12">
             <Handshake className="h-8 w-8 text-primary mr-3" />
             <h2 className="text-3xl font-bold text-primary">Our Stakeholders</h2>
        </div>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-base"> {/* Base text size */}
          We value our relationships with partners, investors, clients, suppliers, and the community. Their trust and collaboration are key to our success.
        </p>
        {/* Use a grid for better alignment and responsiveness */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-items-center">
          {stakeholderLogos.map((logo, index) => (
            <div key={index} className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-in-out transform hover:scale-110"> {/* Adjusted hover effect */}
              <Image
                src={logo.src}
                alt={logo.alt}
                data-ai-hint="company logo brand"
                width={130} // Slightly larger
                height={65} // Adjusted height
                objectFit="contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

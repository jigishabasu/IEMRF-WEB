import Image from 'next/image';
import { Handshake } from 'lucide-react';

// Placeholder logos - replace with actual stakeholder logos
const stakeholderLogos = [
  { src: 'https://via.placeholder.com/150/007BFF/FFFFFF?text=Partner+A', alt: 'Partner A' },
  { src: 'https://via.placeholder.com/150/20C997/FFFFFF?text=Investor+B', alt: 'Investor B' },
  { src: 'https://via.placeholder.com/150/6C757D/FFFFFF?text=Client+C', alt: 'Client C' },
  { src: 'https://via.placeholder.com/150/FFC107/000000?text=Supplier+D', alt: 'Supplier D' },
  { src: 'https://via.placeholder.com/150/DC3545/FFFFFF?text=Community+E', alt: 'Community E' },
];

export function StakeholdersSection() {
  return (
    <section id="stakeholders" className="py-16 md:py-24 bg-secondary fade-in-section">
      <div className="container">
        <div className="flex items-center justify-center mb-12">
             <Handshake className="h-8 w-8 text-primary mr-3" />
             <h2 className="text-3xl font-bold text-primary">Our Stakeholders</h2>
        </div>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          We value our relationships with partners, investors, clients, suppliers, and the community. Their trust and collaboration are key to our success.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {stakeholderLogos.map((logo, index) => (
            <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300 ease-in-out transform hover:scale-105">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={60}
                objectFit="contain"
                className="opacity-70 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

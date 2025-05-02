"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Keyframes for animation (ensure they are also in globals.css or loaded correctly)
const keyframesFadeInUp = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export function HeroSection() {
  return (
    <section
      id="home"
      className="w-full relative -mt-[var(--header-height-initial)] md:-mt-[var(--header-height-scrolled)] min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero Section"
    >
       <style>{keyframesFadeInUp}</style>

       {/* Background Image */}
       <Image
          src="https://picsum.photos/1920/1080?grayscale&blur=2" // Slightly more blur
          alt="Abstract background representing innovative technology or research"
          data-ai-hint="abstract technology research innovation dark blue grey cyber geometric" // Added geometric
          layout="fill"
          objectFit="cover"
          priority
          className="brightness-[0.35]" // Darker for better text contrast
          sizes="100vw"
       />

       {/* Overlay Content */}
       <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4 md:p-6 z-10"> {/* Adjusted padding */}
          {/* Headline (H1) */}
          <h1
             className={cn(
                "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-5 md:mb-8 max-w-4xl opacity-0 leading-tight font-heading", // Adjusted margin-bottom
                "animate-fade-in-up"
             )}
             style={{ animationDelay: '0.4s', animationFillMode: 'forwards', textShadow: '2px 2px 6px rgba(0,0,0,0.7)' }} // Enhanced text shadow
          >
             Innovative Research, Transformative Technology.
          </h1>

          {/* Subtitle (P) */}
          <p
             className={cn(
                "text-lg sm:text-xl md:text-2xl text-white/80 max-w-md md:max-w-2xl mb-8 md:mb-12 opacity-0 font-body", // Reduced max-width for mobile, adjusted margin-bottom
                "animate-fade-in-up"
             )}
             style={{ animationDelay: '0.7s', animationFillMode: 'forwards', textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}
          >
             Driving progress through cutting-edge research and groundbreaking IT solutions tailored for corporate excellence.
          </p>

          {/* Call to Action Button */}
           {/* Use an anchor tag wrapped in Button for semantic correctness and accessibility */}
          <Button
             asChild // Render the child anchor tag
             size="lg"
             className={cn(
                "px-8 py-3 text-base md:text-lg rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg opacity-0 bg-primary hover:bg-primary/90 text-primary-foreground hover-scale active:scale-95", // Added active state
                "animate-fade-in-up font-body" // Use body font
             )}
             style={{ animationDelay: '1.0s', animationFillMode: 'forwards' }}
          >
             <a href="#research"> {/* Simple anchor link for instantaneous scroll */}
                Explore Our Research <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
             </a>
          </Button>
       </div>
    </section>
  );
}

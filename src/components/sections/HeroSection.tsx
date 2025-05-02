// src/components/sections/HeroSection.tsx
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
    <section id="home" className="w-full relative -mt-[var(--header-height-initial)] md:-mt-[var(--header-height-scrolled)]" aria-label="Hero Section">
       <style>{keyframesFadeInUp}</style>

       <div className="relative h-screen min-h-[700px] md:min-h-[800px] w-full flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <Image
             src="https://picsum.photos/1920/1080?grayscale&blur=1" // Slightly less blur, still abstract
             alt="Abstract background representing innovative technology or research"
             data-ai-hint="abstract technology research innovation dark blue grey cyber" // Added cyber hint
             layout="fill"
             objectFit="cover"
             priority
             className="brightness-[0.4]" // Slightly darker for contrast
             sizes="100vw"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
             {/* Headline (H1) */}
             <h1
                className={cn(
                   "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 md:mb-8 max-w-4xl opacity-0 leading-tight font-heading", // Use heading font, bolder
                   "animate-fade-in-up"
                )}
                style={{ animationDelay: '0.4s', animationFillMode: 'forwards', textShadow: '2px 2px 6px rgba(0,0,0,0.6)' }} // Enhanced text shadow
             >
                Innovative Research, Transformative Technology.
             </h1>

             {/* Subtitle (P) */}
             <p
                className={cn(
                   "text-lg sm:text-xl md:text-2xl text-white/90 max-w-xl md:max-w-2xl mb-10 md:mb-12 opacity-0 font-body", // Use body font
                   "animate-fade-in-up"
                )}
                style={{ animationDelay: '0.7s', animationFillMode: 'forwards', textShadow: '1px 1px 4px rgba(0,0,0,0.5)' }}
             >
                Driving progress through cutting-edge research and groundbreaking IT solutions tailored for corporate excellence.
             </p>

             {/* Call to Action Button */}
              {/* Use an anchor tag wrapped in Button for semantic correctness and accessibility */}
             <Button
                asChild // Render the child anchor tag
                size="lg"
                className={cn(
                   "px-10 py-3 text-base md:text-lg rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg opacity-0 bg-primary hover:bg-primary/90 text-primary-foreground hover-scale", // Added hover-scale
                   "animate-fade-in-up font-body" // Use body font
                )}
                style={{ animationDelay: '1.0s', animationFillMode: 'forwards' }}
             >
                <a href="#research"> {/* Simple anchor link for instantaneous scroll */}
                   Explore Our Research <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
             </Button>
          </div>
       </div>
    </section>
  );
}

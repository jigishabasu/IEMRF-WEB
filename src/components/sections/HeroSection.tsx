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
       {/* Adjust negative margin based on header height */}
       {/* Inject keyframes directly if needed, or ensure they are in globals.css */}
       <style>{keyframesFadeInUp}</style>

       {/* Container for the background image and overlay */}
       <div className="relative h-screen min-h-[600px] md:min-h-[700px] w-full flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <Image
             src="https://picsum.photos/1920/1080?grayscale&blur=2" // Grayscale and blurred placeholder
             alt="Abstract background representing innovative technology or research"
             data-ai-hint="abstract technology research innovation dark blue grey" // Added color hints
             layout="fill"
             objectFit="cover"
             priority // Load image eagerly as it's LCP
             className="brightness-[0.35]" // Slightly adjust brightness if needed for contrast
             sizes="100vw" // Image covers full viewport width
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
             {/* Headline (H1 equivalent) */}
             <h1
                className={cn(
                   "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-5 md:mb-7 max-w-4xl opacity-0 leading-tight", // Increased font weight, adjusted margin, leading
                   "animate-fade-in-up" // Apply animation
                )}
                style={{ animationDelay: '0.4s', animationFillMode: 'forwards', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }} // Added text shadow for readability
             >
                Innovative Research, Transformative Technology.
             </h1>

             {/* Subtitle (Body text equivalent) */}
             <p
                className={cn(
                   "text-lg sm:text-xl md:text-2xl text-white/90 max-w-xl md:max-w-2xl mb-10 md:mb-12 opacity-0", // Adjusted margin for whitespace
                   "animate-fade-in-up"
                )}
                style={{ animationDelay: '0.7s', animationFillMode: 'forwards', textShadow: '1px 1px 2px rgba(0,0,0,0.4)' }} // Added text shadow
             >
                Driving progress through cutting-edge research and groundbreaking IT solutions.
             </p>

             {/* Call to Action Button */}
             <Button
                size="lg" // Larger button size
                className={cn(
                   "px-8 py-3 text-base md:text-lg rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg opacity-0 bg-primary hover:bg-primary/90 text-primary-foreground", // Enhanced hover effect
                   "animate-fade-in-up"
                )}
                style={{ animationDelay: '1.0s', animationFillMode: 'forwards' }}
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} // Smooth scroll to about section
             >
                Explore Our Research <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" /> {/* Subtle icon animation */}
             </Button>
          </div>
       </div>
    </section>
  );
}

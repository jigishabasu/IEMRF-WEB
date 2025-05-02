// src/components/sections/HeroSection.tsx
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Ensure fadeInUp keyframes are in globals.css or defined locally if needed
const keyframesFadeInUp = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export function HeroSection() {
  return (
    <section id="home" className="w-full relative -mt-24 md:-mt-20" aria-label="Hero Section">
       {/* Adjust negative margin based on final header height */}
       {/* Inject keyframes directly if needed, or ensure they are in globals.css */}
       <style>{keyframesFadeInUp}</style>

       {/* Container for the background image and overlay */}
       <div className="relative h-[calc(100vh-5rem)] min-h-[500px] md:min-h-[600px] w-full flex items-center justify-center"> {/* Adjust 5rem based on scrolled header height, ensure minimum height */}
          {/* Background Image */}
          <Image
             src="https://picsum.photos/1920/1080?random=101" // Single compelling image
             alt="Abstract background representing innovative technology or research"
             data-ai-hint="abstract technology research innovation"
             layout="fill"
             objectFit="cover"
             priority // Load image eagerly as it's LCP
             className="brightness-[0.4]" // Darken image for text contrast
             sizes="100vw" // Image covers full viewport width
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 z-10">
             {/* Headline */}
             <h1
                className={cn(
                   "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 max-w-4xl opacity-0", // Responsive text size, max width, start hidden
                   "animate-fade-in-up" // Apply animation
                )}
                style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }} // Control animation
             >
                Innovative Research, Transformative Technology.
             </h1>

             {/* Subtitle (Optional, can be removed or modified) */}
             <p
                className={cn(
                   "text-lg sm:text-xl md:text-2xl text-white/90 max-w-xl md:max-w-2xl mb-8 md:mb-10 opacity-0", // Responsive size, max width, margin, start hidden
                   "animate-fade-in-up"
                )}
                style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }}
             >
                Driving progress through cutting-edge research and groundbreaking IT solutions.
             </p>

             {/* Call to Action Button */}
             <Button
                size="lg" // Larger button size
                className={cn(
                   "px-8 py-3 text-base md:text-lg rounded-lg font-semibold transition-transform hover:scale-105 opacity-0 bg-primary hover:bg-primary/90 text-primary-foreground", // Styling, hover effect, start hidden
                   "animate-fade-in-up"
                )}
                style={{ animationDelay: '1.0s', animationFillMode: 'forwards' }}
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} // Smooth scroll to about section
             >
                Explore Our Research <ArrowRight className="ml-2 h-5 w-5" />
             </Button>
          </div>
       </div>
    </section>
  );
}
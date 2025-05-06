/**
 * @fileOverview Hero Section Component
 *
 * Displays a full-screen hero section with a sliding image background carousel,
 * an animated headline, sub-headline, and a call-to-action button.
 */
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import * as React from 'react';
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

// Keyframes for animation (ensure they are also in globals.css or loaded correctly)
const keyframesFadeInUp = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const heroImages = [
  {
    src: "https://picsum.photos/1920/1080?grayscale&blur=1&random=1",
    alt: "Abstract background representing innovative technology",
    dataAiHint: "abstract technology innovation dark blue"
  },
  {
    src: "https://picsum.photos/1920/1080?grayscale&blur=1&random=2",
    alt: "Modern research lab with scientists collaborating",
    dataAiHint: "research lab scientists modern grey"
  },
  {
    src: "https://picsum.photos/1920/1080?grayscale&blur=1&random=3",
    alt: "Global network connections and intricate data streams",
    dataAiHint: "global network data stream tech"
  },
  {
    src: "https://picsum.photos/1920/1080?grayscale&blur=1&random=4",
    alt: "Team collaborating on a futuristic project with digital interfaces",
    dataAiHint: "team collaboration futuristic project"
  }
];

export function HeroSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <section
      id="home"
      className="w-full relative -mt-[var(--header-height-initial)] md:-mt-[var(--header-height-scrolled)] min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero Section"
    >
      <style>{keyframesFadeInUp}</style>

      {/* Background Image Carousel */}
      <Carousel
        plugins={[plugin.current]}
        opts={{
          loop: true,
          align: "start",
        }}
        className="absolute inset-0 w-full h-full z-0"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="-ml-0"> {/* Remove default margin for full bleed */}
          {heroImages.map((image, index) => (
            <CarouselItem key={index} className="relative pl-0 min-h-screen w-full"> {/* Ensure item fills space */}
              <Image
                src={image.src}
                alt={image.alt}
                layout="fill"
                objectFit="cover"
                priority={index === 0} // Prioritize first image for LCP
                className="brightness-[0.35]" // Darker for better text contrast
                sizes="100vw"
                data-ai-hint={image.dataAiHint}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Intentionally no CarouselPrevious or CarouselNext for a background effect */}
      </Carousel>

      {/* Overlay Content */}
      <div className="relative inset-0 flex flex-col items-center justify-center text-center text-white p-4 md:p-6 z-10"> {/* Adjusted padding */}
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

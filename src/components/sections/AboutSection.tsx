// src/components/sections/AboutSection.tsx
"use client"; // Add this directive

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Info, ArrowRight } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about"
      className="fade-in-section bg-background" // Use theme background
      aria-labelledby="about-title"
    >
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
        <h2 id="about-title" className="section-title">
          <Info className="inline-block h-10 w-10 text-primary mr-4 align-middle" /> {/* Adjusted size/margin */}
          About Us
        </h2>
        <p className="section-subtitle max-w-4xl"> {/* Slightly wider max-width */}
          Pioneering research and innovative IT solutions to shape the future.
        </p>
      </div>

      {/* Modern grid layout */}
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
        {/* Image Column */}
        <div className="relative h-80 md:h-[450px] w-full rounded-xl overflow-hidden shadow-lg order-1 md:order-2 hover-scale">
          <Image
            src="https://picsum.photos/1000/800?random=5" // Higher resolution placeholder
            alt="Team collaborating in a modern office setting"
            data-ai-hint="team collaboration modern office technology research"
            layout="fill"
            objectFit="cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="transition-transform duration-500 ease-in-out group-hover:scale-105" // Slower transition
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div> {/* Subtle gradient */}
        </div>

        {/* Text Column */}
        <div className="order-2 md:order-1 flex flex-col justify-center space-y-6">
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground/95"> {/* Slightly darker text */}
            Driving Progress Through Insight and Technology
          </h3>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Corporate Compass is at the forefront of research, specializing in leveraging cutting-edge IT to solve complex challenges. We transform data into actionable insights and build technologies that drive innovation and efficiency for our partners.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Our mission is to navigate the future, providing strategic direction and technological excellence.
          </p>
          {/* Button linking to potential full about page (or section) */}
          <div className="pt-4">
             {/* Use Button for interactivity */}
            <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-3 rounded-lg font-semibold group flex items-center" // Added flex, items-center
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} // Scrolls within the page
            >
              Learn More
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" /> {/* Slightly more translation */}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

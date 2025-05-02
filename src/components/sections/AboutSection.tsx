// src/components/sections/AboutSection.tsx
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Info, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AboutSection() {
  return (
    <section
      id="about"
      className={cn("fade-in-section bg-background")} // Use theme background
      aria-labelledby="about-title"
    >
      {/* Title and Subtitle Block */}
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
        {/* Section Title (H2) */}
        <h2 id="about-title" className="section-title font-heading"> {/* Use heading font */}
          <Info className="inline-block h-8 w-8 text-primary mr-3 align-bottom" />
          About Us
        </h2>
        {/* Section Subtitle (P) */}
        <p className="section-subtitle font-body max-w-4xl"> {/* Use body font */}
          Pioneering research and innovative IT solutions to shape the future.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
        {/* Image Column */}
        <div className="relative h-80 md:h-[450px] w-full rounded-xl overflow-hidden shadow-lg order-1 md:order-2 group hover-scale">
          <Image
            src="https://picsum.photos/1000/800?grayscale" // Grayscale placeholder
            alt="Team collaborating in a modern, minimalist office setting"
            data-ai-hint="team collaboration modern office technology research minimalist grey"
            layout="fill"
            objectFit="cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
        </div>

        {/* Text Column */}
        <div className="order-2 md:order-1 flex flex-col justify-center space-y-6">
           {/* Sub-headline (H3) */}
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground font-heading"> {/* Use heading font */}
            Driving Progress Through Insight and Technology
          </h3>
          {/* Body Text (P) */}
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body"> {/* Use body font */}
            Corporate Compass is at the forefront of research, specializing in leveraging cutting-edge IT to solve complex challenges. We transform data into actionable insights and build technologies that drive innovation and efficiency for our partners.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body"> {/* Use body font */}
            Our mission is to navigate the future, providing strategic direction and technological excellence through clear, impactful solutions.
          </p>
          {/* Call to Action Button */}
          <div className="pt-6">
            <Button
                asChild // Render the child anchor tag
                size="lg"
                variant="outline"
                className={cn(
                    "border-primary text-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 px-8 py-3 rounded-lg font-semibold group flex items-center hover-scale",
                    "font-body" // Use body font
                 )}
            >
               <a href="#contact"> {/* Simple anchor link for instantaneous scroll */}
                   Learn More
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
               </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

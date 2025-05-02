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
      <div className="text-center mb-12 md:mb-16 lg:mb-20"> {/* Reduced margin */}
        {/* Section Title (H2) */}
        <h2 id="about-title" className="section-title font-heading"> {/* Use heading font */}
          <Info className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" /> {/* Adjusted size/margin */}
          About Us
        </h2>
        {/* Section Subtitle (P) */}
        <p className="section-subtitle font-body max-w-4xl"> {/* Use body font */}
          Pioneering research and innovative IT solutions to shape the future.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center max-w-6xl mx-auto"> {/* Reduced gap */}
        {/* Image Column */}
        <div className="relative h-64 md:h-80 lg:h-[450px] w-full rounded-xl overflow-hidden shadow-lg order-1 md:order-2 group hover-scale"> {/* Adjusted height */}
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
        <div className="order-2 md:order-1 flex flex-col justify-center space-y-4 md:space-y-6"> {/* Reduced space */}
           {/* Sub-headline (H3) */}
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground/90 font-heading"> {/* Use heading font */}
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
          <div className="pt-4 md:pt-6"> {/* Adjusted padding */}
            <Button
                asChild // Render the child anchor tag
                size="lg" // Keep large size for prominence
                variant="outline"
                className={cn(
                    "border-primary text-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 px-6 py-2.5 md:px-8 md:py-3 rounded-lg font-semibold group flex items-center hover-scale active:scale-95", // Adjusted padding, added active state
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

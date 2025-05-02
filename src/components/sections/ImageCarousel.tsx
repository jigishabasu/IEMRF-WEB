"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { cn } from '@/lib/utils'; // Import cn

const images = [
  { src: 'https://picsum.photos/1920/1080?random=1', alt: 'Business Meeting in a modern office', dataAiHint: 'business meeting office', title: 'Strategic Solutions', subtitle: 'Driving growth through insightful strategies.' },
  { src: 'https://picsum.photos/1920/1080?random=2', alt: 'Diverse team collaborating around a whiteboard', dataAiHint: 'team collaboration office', title: 'Collaborative Innovation', subtitle: 'Fostering teamwork to achieve excellence.' },
  { src: 'https://picsum.photos/1920/1080?random=3', alt: 'Bright and airy modern workspace with computers', dataAiHint: 'modern workspace office', title: 'Modern Workspaces', subtitle: 'Optimizing environments for productivity.' },
  { src: 'https://picsum.photos/1920/1080?random=4', alt: 'Creative team brainstorming with sticky notes', dataAiHint: 'team brainstorming creative', title: 'Creative Development', subtitle: 'Turning ideas into impactful results.' },
];

// Ensure fadeInUp keyframes are in globals.css or defined locally if needed
const keyframesFadeInUp = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;


export function ImageCarousel() {
  return (
    <section id="home" className="w-full relative -mt-24 md:-mt-20" aria-label="Hero Image Carousel"> {/* Adjust negative margin based on final header height */}
     {/* Inject keyframes directly if needed, or ensure they are in globals.css */}
     <style>{keyframesFadeInUp}</style>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
         plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full overflow-hidden"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index} className="pl-0"> {/* Remove default padding */}
              {/* Adjusted height for full viewport feel, reduced slightly on smaller screens */}
              <div className="relative h-[70vh] sm:h-[80vh] md:h-[calc(100vh-5rem)] w-full"> {/* Adjust 5rem based on scrolled header height */}
                <Image
                  src={image.src}
                  alt={image.alt}
                  data-ai-hint={image.dataAiHint}
                  layout="fill"
                  objectFit="cover"
                  priority={index === 0}
                  className="brightness-[0.6]" // Slightly adjusted brightness
                  sizes="100vw" // Image covers full viewport width
                />
                 {/* Overlay with Title - enhanced contrast and animation */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                   <h1
                     className={cn(
                       "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-5 opacity-0", // Adjusted sizes, Start hidden
                       "animate-fade-in-up" // Use animation class from globals/tailwind config
                     )}
                     style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }} // Ensure animation persists
                   >
                     {image.title} {/* Use dynamic title */}
                   </h1>
                   <p
                     className={cn(
                       "text-lg sm:text-xl md:text-2xl text-white/90 max-w-xl md:max-w-3xl opacity-0", // Adjusted sizes, Start hidden
                       "animate-fade-in-up" // Use animation class
                     )}
                      style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }} // Ensure animation persists
                   >
                      {image.subtitle} {/* Use dynamic subtitle */}
                   </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Improved controls visibility and positioning */}
        <CarouselPrevious className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-white/70 hover:bg-white/90 text-foreground border-none shadow-lg h-10 w-10 md:h-12 md:w-12 transition-opacity duration-200 opacity-80 hover:opacity-100" />
        <CarouselNext className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-white/70 hover:bg-white/90 text-foreground border-none shadow-lg h-10 w-10 md:h-12 md:w-12 transition-opacity duration-200 opacity-80 hover:opacity-100" />
      </Carousel>
    </section>
  );
}

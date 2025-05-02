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

// Simple fade-in up animation class (add to globals if not present, or define here if local)
const fadeInUp = 'animate-[fadeInUp_0.8s_ease-out_forwards]';
const keyframesFadeInUp = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;


export function ImageCarousel() {
  return (
    <section id="home" className="w-full relative -mt-16"> {/* Offset for sticky header */}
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
            stopOnInteraction: true, // Stop on interaction is generally better UX
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full overflow-hidden"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index} className="pl-0"> {/* Remove default padding */}
              {/* Adjusted height, slightly less aggressive */}
              <div className="relative h-[60vh] sm:h-[70vh] md:h-[85vh] lg:h-[90vh] w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  data-ai-hint={image.dataAiHint}
                  layout="fill"
                  objectFit="cover"
                  priority={index === 0}
                  className="brightness-60" // Darker image for better contrast
                />
                 {/* Overlay with Title - enhanced and animated */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
                   <h1
                     className={cn(
                       "text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 opacity-0", // Start hidden
                       fadeInUp // Apply animation class
                     )}
                     style={{ animationDelay: '0.3s' }} // Stagger title
                   >
                     {image.title} {/* Use dynamic title */}
                   </h1>
                   <p
                     className={cn(
                       "text-lg md:text-xl lg:text-2xl text-white/90 max-w-xl md:max-w-2xl opacity-0", // Start hidden
                       fadeInUp // Apply animation class
                     )}
                      style={{ animationDelay: '0.6s' }} // Stagger subtitle
                   >
                      {image.subtitle} {/* Use dynamic subtitle */}
                   </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Improved controls visibility and positioning */}
        <CarouselPrevious className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-white/60 hover:bg-white/90 text-foreground border-none shadow-lg h-10 w-10 md:h-12 md:w-12" />
        <CarouselNext className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-white/60 hover:bg-white/90 text-foreground border-none shadow-lg h-10 w-10 md:h-12 md:w-12" />
      </Carousel>
    </section>
  );
}

// Add keyframes to your globals.css or keep the style tag if preferred:
/*
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
*/
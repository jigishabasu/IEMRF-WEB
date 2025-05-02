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

const images = [
  { src: 'https://picsum.photos/1600/700?random=1', alt: 'Business Meeting in a modern office', dataAiHint: 'business meeting office' },
  { src: 'https://picsum.photos/1600/700?random=2', alt: 'Diverse team collaborating around a whiteboard', dataAiHint: 'team collaboration office' },
  { src: 'https://picsum.photos/1600/700?random=3', alt: 'Bright and airy modern workspace with computers', dataAiHint: 'modern workspace office' },
  { src: 'https://picsum.photos/1600/700?random=4', alt: 'Creative team brainstorming with sticky notes', dataAiHint: 'team brainstorming creative' },
];

export function ImageCarousel() {
  return (
    <section id="home" className="w-full relative -mt-16"> {/* Offset for sticky header */}
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
         plugins={[
          Autoplay({
            delay: 5000, // 5 seconds delay
            stopOnInteraction: false, // Keep playing even after interaction
            stopOnMouseEnter: true, // Pause on hover
          }),
        ]}
        className="w-full overflow-hidden" // Remove rounded-lg and shadow for potentially full-width design
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              {/* Adjust height for a more impactful hero section */}
              <div className="relative h-[50vh] sm:h-[65vh] md:h-[80vh] w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  data-ai-hint={image.dataAiHint} // Add the hint here
                  layout="fill"
                  objectFit="cover"
                  priority={index === 0} // Prioritize loading the first image
                  className="brightness-75" // Slightly darken image for text contrast
                />
                 {/* Overlay with Title - centered and enhanced */}
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black/10 via-black/40 to-black/70 p-4"> {/* Adjusted gradient */}
                   <h1 className="text-white text-4xl md:text-6xl font-extrabold text-center mb-4 shadow-lg animate-fadeIn" style={{animationDelay: '0.2s'}}> {/* Bolder font, bigger size */}
                     Welcome to Corporate Compass
                   </h1>
                   <p className="text-white/95 text-xl md:text-2xl text-center max-w-3xl shadow-md animate-fadeIn" style={{animationDelay: '0.4s'}}> {/* Enhanced subtitle */}
                      Navigating Your Path to Corporate Excellence
                   </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Ensure buttons are visible and accessible */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-white/50 hover:bg-white/80 text-foreground border-none shadow-md" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-white/50 hover:bg-white/80 text-foreground border-none shadow-md" />
      </Carousel>
    </section>
  );
}

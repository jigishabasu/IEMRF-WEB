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
  { src: 'https://picsum.photos/1200/500?random=1', alt: 'Business Meeting in a modern office', dataAiHint: 'business meeting office' },
  { src: 'https://picsum.photos/1200/500?random=2', alt: 'Diverse team collaborating around a whiteboard', dataAiHint: 'team collaboration office' },
  { src: 'https://picsum.photos/1200/500?random=3', alt: 'Bright and airy modern workspace with computers', dataAiHint: 'modern workspace office' },
  { src: 'https://picsum.photos/1200/500?random=4', alt: 'Creative team brainstorming with sticky notes', dataAiHint: 'team brainstorming creative' },
];

export function ImageCarousel() {
  return (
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
      className="w-full overflow-hidden rounded-lg shadow-lg" // Added overflow-hidden and shadow
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] w-full">
              <Image
                src={image.src}
                alt={image.alt}
                data-ai-hint={image.dataAiHint} // Add the hint here
                layout="fill"
                objectFit="cover"
                priority={index === 0} // Prioritize loading the first image
                // Removed rounding here as it's on the parent
              />
               {/* Overlay with Title */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col items-center justify-end pb-10 md:pb-16 px-4"> {/* Gradient overlay */}
                 <h1 className="text-white text-3xl md:text-5xl font-bold text-center mb-2 shadow-md animate-fadeIn"> {/* Changed h2 to h1 */}
                   Welcome to Corporate Compass
                 </h1>
                 <p className="text-white/90 text-lg md:text-xl text-center max-w-2xl shadow-sm animate-fadeIn delay-100"> {/* Added subtitle */}
                    Navigating Your Path to Corporate Excellence
                 </p>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {/* Improved Button Styling */}
      <CarouselPrevious className="absolute left-3 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-background/50 hover:bg-background/80 text-foreground border-none" />
      <CarouselNext className="absolute right-3 top-1/2 -translate-y-1/2 z-10 hidden sm:flex bg-background/50 hover:bg-background/80 text-foreground border-none" />
    </Carousel>
  );
}

// Add fadeIn keyframes to globals.css if not already present
/*
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn {
  animation: fadeIn 1s ease-out forwards;
}
.delay-100 { animation-delay: 0.1s; }
*/

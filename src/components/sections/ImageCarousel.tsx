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
  { src: 'https://picsum.photos/1200/500?random=1', alt: 'Business Meeting' },
  { src: 'https://picsum.photos/1200/500?random=2', alt: 'Office Collaboration' },
  { src: 'https://picsum.photos/1200/500?random=3', alt: 'Modern Workspace' },
  { src: 'https://picsum.photos/1200/500?random=4', alt: 'Team Brainstorming' },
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
          stopOnInteraction: true,
        }),
      ]}
      className="w-full"
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] w-full">
              <Image
                src={image.src}
                alt={image.alt}
                layout="fill"
                objectFit="cover"
                priority={index === 0} // Prioritize loading the first image
                className="rounded-lg shadow-md"
              />
               <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-lg">
                 <h2 className="text-white text-3xl md:text-5xl font-bold text-center px-4 animate-fadeIn">Welcome to Corporate Compass</h2>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden sm:flex" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex" />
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
*/

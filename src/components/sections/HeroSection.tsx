/**
 * @fileOverview Hero Section Component
 *
 * Displays a full-screen hero section with a sliding image background carousel,
 * animated headline/sub-headline synchronized with image changes, and a CTA button.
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
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

// Content for each slide
const heroContent = [
  {
    headline: "Innovative Research, Transformative Technology.",
    subtitle: "Driving progress through cutting-edge research and groundbreaking IT solutions tailored for corporate excellence.",
    image: {
      src: "https://picsum.photos/1920/1080?grayscale&random=1",
      alt: "Abstract background representing innovative technology",
      dataAiHint: "abstract technology innovation dark blue"
    }
  },
  {
    headline: "Shaping the Future with Insight.",
    subtitle: "Leveraging data science and AI to unlock potential and drive strategic decisions.",
    image: {
      src: "https://picsum.photos/1920/1080?grayscale&random=2",
      alt: "Modern research lab with scientists collaborating",
      dataAiHint: "research lab scientists modern grey"
    }
  },
  {
    headline: "Global Solutions, Local Expertise.",
    subtitle: "Connecting businesses worldwide with secure and scalable IT infrastructure.",
     image: {
       src: "https://picsum.photos/1920/1080?grayscale&random=3",
       alt: "Global network connections and intricate data streams",
       dataAiHint: "global network data stream tech"
     }
  },
  {
    headline: "Collaborate and Innovate.",
    subtitle: "Partnering with industry leaders to pioneer the next wave of technological advancements.",
    image: {
       src: "https://picsum.photos/1920/1080?grayscale&random=4",
       alt: "Team collaborating on a futuristic project with digital interfaces",
       dataAiHint: "team collaboration futuristic project"
     }
  }
];

export function HeroSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isTextVisible, setIsTextVisible] = React.useState(true); // For fade animation

  const plugin = React.useRef(
    // Autoplay interval matches text fade duration for smoother transition
    Autoplay({ delay: 6000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const handleSelect = () => {
      setIsTextVisible(false); // Start fade out
      setTimeout(() => {
        setCurrentSlide(api.selectedScrollSnap());
        setIsTextVisible(true); // Start fade in
      }, 400); // Match this duration with CSS transition duration
    };

    api.on("select", handleSelect);
    handleSelect(); // Initial set

    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  const currentContent = heroContent[currentSlide];

  return (
    <section
      id="home"
      className="w-full relative h-screen flex items-center justify-center overflow-hidden -mt-[var(--header-height-initial)] md:-mt-[var(--header-height-scrolled)]" // Full screen height, adjusted for header overlap
      aria-label="Hero Section"
    >
      {/* Background Image Carousel */}
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        opts={{
          loop: true,
          align: "start",
        }}
        className="absolute inset-0 w-full h-full z-0" // Ensure carousel covers section
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="-ml-0 h-full"> {/* Full height */}
          {heroContent.map((content, index) => (
            <CarouselItem key={index} className="relative pl-0 h-full w-full"> {/* Full height and width */}
              <Image
                src={content.image.src}
                alt={content.image.alt}
                layout="fill"
                objectFit="cover"
                priority={index === 0} // Prioritize first image for LCP
                className="brightness-[0.35] saturate-[0.8]" // Darker & slightly desaturated for better text contrast
                sizes="100vw"
                data-ai-hint={content.image.dataAiHint}
              />
              {/* Optional Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20"></div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Intentionally no CarouselPrevious or CarouselNext for a seamless background effect */}
      </Carousel>

      {/* Overlay Content - Centered */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white p-4 md:p-8 max-w-4xl mx-auto"> {/* Max width for readability */}

         {/* Text Container with Transition */}
        <div
          className={cn(
            "transition-opacity duration-400 ease-in-out", // Smooth fade transition for text block
            isTextVisible ? "opacity-100" : "opacity-0"
          )}
        >
          {/* Headline (H1) */}
          <h1
            key={`headline-${currentSlide}`} // Key change triggers animation reset if needed (though opacity handles it here)
            className={cn(
              "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 md:mb-6 leading-tight font-heading", // Slightly less margin-bottom
              "animate-fade-in-up" // Apply fade-in-up animation
            )}
            style={{ animationDelay: '0.3s', animationFillMode: 'forwards', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }} // Enhanced text shadow
          >
            {currentContent.headline}
          </h1>

          {/* Subtitle (P) */}
          <p
            key={`subtitle-${currentSlide}`}
            className={cn(
              "text-lg sm:text-xl md:text-2xl text-white/85 max-w-md md:max-w-2xl mb-8 md:mb-10 font-body", // Slightly more prominent subtitle
              "animate-fade-in-up" // Apply fade-in-up animation
            )}
            style={{ animationDelay: '0.6s', animationFillMode: 'forwards', textShadow: '1px 1px 6px rgba(0,0,0,0.6)' }}
          >
            {currentContent.subtitle}
          </p>
        </div>

        {/* Call to Action Button - Remains visible */}
        <Button
          asChild // Render the child anchor tag
          size="lg"
          className={cn(
            "px-8 py-3 text-base md:text-lg rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground hover-scale active:scale-95",
            "animate-fade-in-up font-body"
          )}
          style={{ animationDelay: '0.9s', animationFillMode: 'forwards' }} // Button fades in last
        >
          <a href="#research"> {/* Simple anchor link */}
            Explore Our Research <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </section>
  );
}

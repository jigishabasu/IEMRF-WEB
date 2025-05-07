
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

// Content for each slide based on IEMRF
const heroContent = [
  {
    headline: "IEM Research Foundation",
    subtitle: "Transforming Research into Reality.",
    image: {
      src: "https://picsum.photos/1920/1080?random=1",
      alt: "Collaborative research and innovation environment",
      dataAiHint: "research innovation" 
    }
  },
  {
    headline: "Fostering Innovation & Entrepreneurship",
    subtitle: "A dynamic ecosystem supporting startups to turn visionary ideas into high-impact businesses.",
    image: {
      src: "https://picsum.photos/1920/1080?random=2",
      alt: "Startups collaborating in a modern workspace",
      dataAiHint: "startup ecosystem business"
    }
  },
  {
    headline: "Holistic Support for Startups",
    subtitle: "Mentorship, funding, and resources to accelerate growth and commercialize technology.",
     image: {
       src: "https://picsum.photos/1920/1080?random=3",
       alt: "Mentorship session with technology and funding icons",
       dataAiHint: "mentorship funding technology"
     }
  },
  {
    headline: "Driving Societal Benefit",
    subtitle: "Collaborating to implement emerging entrepreneurial initiatives and drive innovation across states.",
    image: {
       src: "https://picsum.photos/1920/1080?random=4",
       alt: "Community and innovation driving societal impact",
       dataAiHint: "social impact community innovation"
     }
  }
];

export function HeroSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isTextVisible, setIsTextVisible] = React.useState(true); 

  const plugin = React.useRef(
    Autoplay({ delay: 6000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const handleSelect = () => {
      setIsTextVisible(false); 
      setTimeout(() => {
        setCurrentSlide(api.selectedScrollSnap());
        setIsTextVisible(true); 
      }, 400); 
    };

    api.on("select", handleSelect);
    handleSelect(); 

    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  const currentContent = heroContent[currentSlide];

  return (
    <section
      id="home"
      className="w-full relative h-screen flex items-center justify-center overflow-hidden -mt-[var(--header-height-initial)] md:-mt-[var(--header-height-scrolled)]" 
      aria-label="Hero Section"
    >
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        opts={{
          loop: true,
          align: "start",
        }}
        className="absolute inset-0 w-full h-full z-0"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="-ml-0 h-full">
          {heroContent.map((content, index) => (
            <CarouselItem key={index} className="relative pl-0 h-full w-full">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                data-ai-hint={content.image.dataAiHint}
                layout="fill"
                objectFit="cover"
                priority={index === 0} 
                className="brightness-[0.55]" 
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white p-4 md:p-8 max-w-4xl mx-auto">

        <div
          className={cn(
            "transition-opacity duration-400 ease-in-out",
            isTextVisible ? "opacity-100" : "opacity-0"
          )}
        >
          <h1
            key={`headline-${currentSlide}`}
            className={cn(
              "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 md:mb-6 leading-tight font-heading",
              "animate-fade-in-up" 
            )}
            style={{ animationDelay: '0.3s', animationFillMode: 'forwards', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}
          >
            {currentContent.headline}
          </h1>

          <p
            key={`subtitle-${currentSlide}`}
            className={cn(
              "text-lg sm:text-xl md:text-2xl text-white/90 max-w-md md:max-w-2xl mb-8 md:mb-10 font-body",
              "animate-fade-in-up"
            )}
            style={{ animationDelay: '0.6s', animationFillMode: 'forwards', textShadow: '1px 1px 6px rgba(0,0,0,0.6)' }}
          >
            {currentContent.subtitle}
          </p>
        </div>

        <Button
          asChild 
          size="lg"
          className={cn(
            "px-8 py-3 text-base md:text-lg rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground hover-scale active:scale-95",
            "animate-fade-in-up font-body"
          )}
          style={{ animationDelay: '0.9s', animationFillMode: 'forwards' }}
        >
          <a href="#research"> 
            Explore Our Initiatives <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </section>
  );
}

// This file is part of the IEM Research Foundation website.
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const heroContent = [
  {
    headline: "IEM Research Foundation",
    subtitle:
      "  A Section 8 non-profit organization founded by IEM Trust to promote entrepreneurship and innovation. ",
    image: {
      src: "/images/Firstimage.jpg",
      alt: "Collaborative research and innovation environment",
      dataAiHint: "research innovation",
    },
  },
  {
    headline: "Startup Ecosystem",
    subtitle:
      "collaborates with government and private agencies to implement emerging entrepreneurial initiatives, and partners with corporates to drive innovation across states",
    image: {
      src: "/images/Reaserch_inovation1.jpg",
      alt: "Startups collaborating in a modern workspace",
      dataAiHint: "startup ecosystem",
    },
  },
  {
    headline: "Holistic Support for Startups",
    subtitle:
      " Startups receive holistic support, including mentorship from IEM alumni, faculty, and experienced entrepreneurs in business strategy and tech commercialization.",
    image: {
      src: "https://placehold.co/1920x1080.png",
      alt: "Mentorship session with technology and funding icons",
      dataAiHint: "mentorship funding",
    },
  },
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
      className="w-full relative h-screen flex items-center justify-center overflow-hidden -mt-[var(--header-height-scrolled)]" // Adjusted to use the scrolled header height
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

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-4 md:p-8 max-w-4xl mx-auto">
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
              "text-white", // Headline color updated to white for primary emphasis against dark overlay
              "animate-fade-in-up"
            )}
            style={{
              animationDelay: "0.3s",
              animationFillMode: "forwards",
              textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
            }}
          >
            {currentContent.headline}
          </h1>

          <p
            key={`subtitle-${currentSlide}`}
            className={cn(
              "text-lg sm:text-xl md:text-2xl text-white max-w-md md:max-w-2xl mb-8 md:mb-10 font-body", // Changed text-primary to text-white
              "animate-fade-in-up"
            )}
            style={{
              animationDelay: "0.6s",
              animationFillMode: "forwards",
              textShadow: "1px 1px 6px rgba(0,0,0,0.6)", // Optional: Keep or adjust the text shadow
              marginLeft: "45px",
            }}
          >
            {currentContent.subtitle}
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className={cn(
            "px-8 py-3 text-base md:text-lg rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground active:scale-95",
            "animate-fade-in-up font-body"
          )}
          style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}
        >
          <a href="#research">
            Explore Our Initiatives{" "}
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </section>
  );
}

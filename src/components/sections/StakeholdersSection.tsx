"use client"; // Required for Carousel component

import * as React from "react";
import Image from "next/image";
import { Handshake } from "lucide-react"; // Minimalist icon
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

// Placeholder logos - ensure they are clean/minimalist or use grayscale
const stakeholderLogos = [
  {
    src: "https://picsum.photos/seed/partnerA/200/100?grayscale",
    alt: "Partner A",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/investB/200/100?grayscale",
    alt: "Investor B",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/clientC/200/100?grayscale",
    alt: "Client C",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/supplyD/200/100?grayscale",
    alt: "Supplier D",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/commE/200/100?grayscale",
    alt: "Community E",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/regF/200/100?grayscale",
    alt: "Regulator F",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/assocG/200/100?grayscale",
    alt: "Association G",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/techH/200/100?grayscale",
    alt: "Technology Partner H",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/clientI/200/100?grayscale",
    alt: "Client I",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/partnerJ/200/100?grayscale",
    alt: "Partner J",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/investK/200/100?grayscale",
    alt: "Investor K",
    dataAiHint: "company logo brand partner abstract grey",
  },
  {
    src: "https://picsum.photos/seed/supplyL/200/100?grayscale",
    alt: "Supplier L",
    dataAiHint: "company logo brand partner abstract grey",
  },
];

export function StakeholdersSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true }) // Slightly slower autoplay
  );

  return (
    <section
      id="stakeholders"
      className={cn("fade-in-section bg-secondary/30")} // Subtle background
      aria-labelledby="stakeholders-title"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* Title and Subtitle Block */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          {" "}
          {/* Reduced margin */}
          {/* Section Title (H2) */}
          <h2 id="stakeholders-title" className="section-title font-semibold">
            <Handshake className="inline-block h-8 w-8 md:h-10 md:w-10 text-primary mr-2 md:mr-4 align-middle stroke-[1.5]" />{" "}
            {/* Adjusted size/margin */}
            Our Valued Partners
          </h2>
          {/* Section Subtitle (Larger Body Text) */}
          <p className="section-subtitle">
            Building success together through strong, collaborative
            relationships.
          </p>
        </div>

        {/* Carousel for Logos */}
        <div className="relative max-w-xs sm:max-w-md md:max-w-3xl lg:max-w-6xl mx-auto">
          {" "}
          {/* Adjust max-width for different screens */}
          <Carousel
            plugins={[plugin.current]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent className="-ml-4 sm:-ml-6 md:-ml-8">
              {" "}
              {/* Adjust margin based on item padding */}
              {stakeholderLogos.map((logo, index) => (
                <CarouselItem
                  key={index}
                  className="pl-4 sm:pl-6 md:pl-8 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 flex justify-center items-center h-20 md:h-24"
                >
                  {" "}
                  {/* Adjusted padding, basis, and height */}
                  {/* Logo Wrapper with Grayscale and Hover Effect */}
                  <div
                    className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ease-in-out transform hover:scale-105 flex justify-center items-center h-full" // Removed hover scale for simplicity on mobile potentially
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      data-ai-hint={logo.dataAiHint}
                      width={120} // Adjusted width
                      height={90} // Adjusted height
                      objectFit="contain"
                      className="max-h-10 md:max-h-12 w-auto" // Constrain height, smaller for mobile
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* Optional Navigation - Hide on mobile, subtle styling */}
            <CarouselPrevious className="absolute left-[-15px] sm:left-[-30px] md:left-[-50px] top-1/2 -translate-y-1/2 fill-current text-muted-foreground hover:text-foreground transition-colors hidden md:flex" />{" "}
            {/* Adjust position */}
            <CarouselNext className="absolute right-[-15px] sm:right-[-30px] md:right-[-50px] top-1/2 -translate-y-1/2 fill-current text-muted-foreground hover:text-foreground transition-colors hidden md:flex" />{" "}
            {/* Adjust position */}
          </Carousel>
        </div>
      </div>
    </section>
  );
}

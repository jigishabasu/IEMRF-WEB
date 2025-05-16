"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Info, ArrowRight, Target, Users, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section
      id="about"
      className={cn("fade-in-section bg-background")}
      aria-labelledby="about-title"
    >
      <div className="text-center mb-12 md:mb-16 lg:mb-20">
        <h2 id="about-title" className="section-title font-heading">
          <Target className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />
          About IEMRF
        </h2>
        <p className="section-subtitle font-body max-w-4xl">
          Transforming Research into Reality.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center max-w-6xl mx-auto mb-16 md:mb-20">
        <div className="relative h-64 md:h-80 lg:h-[450px] w-full rounded-xl overflow-hidden shadow-lg order-1 md:order-2 group hover-scale">
          <Image
            src="/images/About.jpg"
            alt="IEM Research Foundation - innovation and collaboration"
            data-ai-hint="research foundation innovation collaboration"
            layout="fill"
            objectFit="cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
        </div>

        <div className="order-2 md:order-1 flex flex-col justify-center space-y-4 md:space-y-6">
          <h3 className="text-2xl md:text-3xl font-semibold text-blue-400 text-foreground/90 font-heading">
            Who We Are
          </h3>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body text-justify">
            IEM Research Foundation (IEMRF), the first academic institute-based
            research foundation in Eastern India, is a Section 8 not for profit
            company founded by IEM Trust. Conceived by Prof. Satyajit
            Chakrabarti, Director at Institute of Engineering & Management
            (IEM), IEM Research Foundation intends to foster innovation,
            entrepreneurship and societal benefit.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-body text-justify">
            Serving as a dynamic ecosystem, it supports startups by helping them
            turn their visionary ideas into successful, high-impact businesses.
            IEMRF also collaborates with different government and private
            agencies to strategically leverage their expertise and resources in
            implementing emerging entrepreneurial development initiatives.IEMRF
            partners with corporate entities to foster innovation and
            entrepreneurship across states. IEMRF provides startups and
            innovators with holistic support services. This includes mentorship
            from IEM alumni, faculty and seasoned entrepreneurs offering
            critical guidance on business strategy and technology
            commercialization.
          </p>
        </div>
      </div>

      {/* Vision, Mission, Values Section */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-semibold text-foreground/90 font-heading text-center mb-10 md:mb-12">
          Our Vision, Mission & Values
        </h3>
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border border-border/30">
            <Target className="h-10 w-10 text-primary mb-4" />
            <h4 className="text-xl font-semibold text-foreground mb-2 font-heading">
              Vision
            </h4>
            <p className="text-muted-foreground font-body ">
              To become a global beacon for transformative research and
              innovation that drives sustainable societal development and boosts
              entrepreneurship.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border border-border/30">
            <Users className="h-10 w-10 text-primary mb-4" />
            <h4 className="text-xl font-semibold text-foreground mb-2 font-heading">
              Mission
            </h4>
            <p className="text-muted-foreground font-body ">
              To support and scale research-led ventures and projects that
              address pressing societal challenges through innovation and
              technology.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md border border-border/30">
            <CheckCircle className="h-10 w-10 text-primary mb-4" />
            <h4 className="text-xl font-semibold text-foreground mb-2 font-heading">
              Values
            </h4>
            <ul className="list-disc list-inside text-muted-foreground font-body text-left space-y-1">
              <li>Promote social impact through innovation</li>
              <li>Incentivize entrepreneurship</li>
              <li>Drive sustainable operations and outcomes</li>
              <li>Maintain high degree of ethics and integrity</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="text-center pt-12 md:pt-16">
        <Button
          asChild
          size="lg"
          variant="outline"
          className={cn(
            "border-primary text-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 px-6 py-2.5 md:px-8 md:py-3 rounded-lg font-semibold group flex items-center hover-scale active:scale-95",
            "font-body"
          )}
        >
          <a href="#contact">
            Learn More About Our Initiatives
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </section>
  );
}

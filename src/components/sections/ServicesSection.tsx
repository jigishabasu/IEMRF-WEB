import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Rocket, Users, DollarSign, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";

// This content is now part of ResearchAreasSection.tsx
// This component can be deprecated or removed if no longer used directly.

const initiatives = [
  {
    icon: Rocket,
    title: "Startup Incubation & Acceleration",
    description:
      "Holistic support including pre-incubation, incubation, and acceleration programs for startups.",
  },
  {
    icon: Users,
    title: "Mentorship & Advisory",
    description:
      "Guidance from IEM alumni, faculty, and seasoned entrepreneurs on strategy, tech commercialization, and investor readiness.",
  },
  {
    icon: DollarSign,
    title: "Funding & Financial Assistance",
    description:
      "Connecting startups with grants, seed funding, venture capital networks, and corporate partnerships.",
  },
  {
    icon: ClipboardList,
    title: "Training & Capacity Building",
    description:
      "Entrepreneurship bootcamps, workshops on emerging trends, and leadership development programs.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services" // This ID needs to be maintained if Header/Footer links to it
      className={cn("fade-in-section bg-secondary/30")}
      aria-labelledby="services-section-title" // Updated aria label
    >
      <div className="text-center mb-12 md:mb-16 lg:mb-20">
        {/* Title should be generic as specific initiatives are now in ResearchAreasSection */}
        <h2 id="services-section-title" className="section-title font-semibold">
          Our Core Services
        </h2>
        <p className="section-subtitle">
          Dedicated to fostering innovation and supporting the entrepreneurial
          journey.
        </p>
      </div>

      {/* Placeholder or summary if detailed content moved to ResearchAreasSection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
        {initiatives.map((initiative, index) => (
          <Card
            key={index}
            className="text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden card-hover group"
          >
            <CardHeader className="items-center pt-8 pb-4 md:pt-10 md:pb-6">
              <div className="flex justify-center mb-4 md:mb-6">
                <div className="p-3 md:p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20">
                  <initiative.icon className="h-8 w-8 md:h-10 md:w-12 stroke-[1.5]" />
                </div>
              </div>
              <CardTitle
                as="h3"
                className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors"
              >
                {initiative.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-2 pb-8 px-5 md:pt-2 md:pb-10 md:px-7">
              <CardDescription className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {initiative.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="text-center mt-12 md:mt-16 lg:mt-20">
        <p className="text-lg text-muted-foreground">
          Detailed program information can be found in our{" "}
          <a href="#research" className="text-primary hover:underline">
            Key Programs & Initiatives section
          </a>
          .
        </p>
      </div>
    </section>
  );
}

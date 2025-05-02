import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, BarChart3, Lightbulb, Settings2 } from 'lucide-react'; // Minimalist icons
import { cn } from '@/lib/utils';

const services = [
  {
    icon: Briefcase,
    title: 'Strategic Consulting',
    description: 'Expert guidance to refine your business strategy, enhance operations, and achieve market leadership.',
  },
  {
    icon: BarChart3, // Represents data analytics
    title: 'Data Analytics',
    description: 'Leveraging data-driven insights to optimize performance, inform critical decisions, and uncover growth opportunities.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Technology',
    description: 'Implementing cutting-edge solutions and fostering a culture of innovation to keep you ahead of the curve.',
  },
   {
    icon: Settings2, // Represents support/operations
    title: 'Operational Support',
    description: 'Providing reliable, scalable support systems to ensure seamless and efficient business functions daily.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className={cn("fade-in-section bg-secondary/30")} // Use subtle secondary background
      aria-labelledby="services-title"
    >
      {/* Title and Subtitle Block */}
      <div className="text-center mb-12 md:mb-16 lg:mb-20"> {/* Reduced margin */}
           {/* Section Title (H2) */}
           <h2 id="services-title" className="section-title font-semibold">Our Core Services</h2>
           {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle">Tailored solutions designed to elevate your business performance and drive sustainable growth.</p>
      </div>
      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10"> {/* Adjusted gap */}
        {services.map((service, index) => (
          <Card
              key={index}
              className="text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden card-hover group" // card-hover utility
          >
            <CardHeader className="items-center pt-8 pb-4 md:pt-10 md:pb-6"> {/* Adjusted padding */}
              <div className="flex justify-center mb-4 md:mb-6"> {/* Adjusted margin */}
                 {/* Accent color icon background - subtle */}
                 <div className="p-3 md:p-4 rounded-full bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent/20"> {/* Adjusted padding */}
                     <service.icon className="h-8 w-8 md:h-10 md:w-12 stroke-[1.5]" /> {/* Adjusted size */}
                 </div>
              </div>
              {/* Service Title (H3) */}
              <CardTitle as="h3" className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors"> {/* Adjusted size */}
                  {service.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-2 pb-8 px-5 md:pt-2 md:pb-10 md:px-7"> {/* Adjusted padding */}
              {/* Body Text */}
              <CardDescription className="text-sm md:text-base text-muted-foreground leading-relaxed"> {/* Adjusted size */}
                {service.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

// Removed declare module block

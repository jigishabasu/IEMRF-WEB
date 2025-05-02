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
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           {/* Section Title (H2) */}
           <h2 id="services-title" className="section-title font-semibold">Our Core Services</h2>
           {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle">Tailored solutions designed to elevate your business performance and drive sustainable growth.</p>
      </div>
      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12"> {/* Generous gap for whitespace */}
        {services.map((service, index) => (
          <Card
              key={index}
              className="text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden card-hover group" // card-hover utility
          >
            <CardHeader className="items-center pt-10 pb-6"> {/* Increased padding */}
              <div className="flex justify-center mb-6">
                 {/* Accent color icon background - subtle */}
                 <div className="p-4 rounded-full bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent/20">
                     <service.icon className="h-10 w-10 md:h-12 md:w-12 stroke-[1.5]" /> {/* Slightly thinner stroke */}
                 </div>
              </div>
              {/* Service Title (H3) */}
              <CardTitle as="h3" className="text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-2 pb-10 px-7"> {/* Increased padding */}
              {/* Body Text */}
              <CardDescription className="text-base text-muted-foreground leading-relaxed">
                {service.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

// Assuming CardTitle can accept an 'as' prop
declare module '@/components/ui/card' {
  interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    as?: React.ElementType;
  }
}

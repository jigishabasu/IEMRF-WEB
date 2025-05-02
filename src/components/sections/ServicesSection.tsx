import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, BarChart3, Lightbulb, Settings2 } from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'Strategic Consulting',
    description: 'Expert guidance to refine your business strategy, enhance operations, and achieve market leadership.',
  },
  {
    icon: BarChart3,
    title: 'Data Analytics',
    description: 'Leveraging data-driven insights to optimize performance, inform critical decisions, and uncover growth opportunities.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Technology',
    description: 'Implementing cutting-edge solutions and fostering a culture of innovation to keep you ahead of the curve.',
  },
   {
    icon: Settings2,
    title: 'Operational Support',
    description: 'Providing reliable, scalable support systems to ensure seamless and efficient business functions daily.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services" // Updated ID to match header links
      className="fade-in-section bg-secondary/50" // Use secondary background variation
      aria-labelledby="services-title"
    >
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           <h2 id="services-title" className="section-title">Our Core Services</h2>
           <p className="section-subtitle">Tailored solutions designed to elevate your business performance and drive sustainable growth.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"> {/* Increased gap */}
        {services.map((service, index) => (
          <Card
              key={index}
              className="text-center shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 border border-border/50 bg-card rounded-xl group flex flex-col" // Enhanced hover, rounded-xl
          >
            <CardHeader className="pt-10 pb-5 items-center"> {/* Increased top padding */}
              <div className="flex justify-center mb-6">
                 {/* Accent color icon background */}
                 <div className="p-4 rounded-full bg-accent/10 text-accent transition-colors duration-300">
                     <service.icon className="h-10 w-10 md:h-12 md:w-12" /> {/* Slightly larger icon */}
                 </div>
              </div>
              {/* H3 for service title for better hierarchy */}
              <CardTitle as="h3" className="text-xl lg:text-2xl font-semibold">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-0 pb-10 px-6"> {/* Adjusted padding */}
              <CardDescription className="text-base text-foreground/80 leading-relaxed">{service.description}</CardDescription> {/* Relaxed leading */}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

// Assuming CardTitle can accept an 'as' prop or is a div by default.
// If CardTitle must be a specific element, wrap it or adjust accordingly.
declare module '@/components/ui/card' {
  interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    as?: React.ElementType;
  }
}

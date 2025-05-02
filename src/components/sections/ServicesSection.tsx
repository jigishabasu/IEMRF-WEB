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
      id="services-content"
      className="py-20 md:py-28 lg:py-32 bg-secondary/30 fade-in-section" // Slightly lighter bg, increased padding
    >
      <div className="container max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-14 md:mb-20"> {/* Increased margin */}
             <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">Our Core Services</h2> {/* Use foreground */}
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Tailored solutions designed to elevate your business performance and drive sustainable growth.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"> {/* Increased gap */}
          {services.map((service, index) => (
            <Card
                key={index}
                className="text-center shadow-md hover:shadow-lg transition-shadow duration-300 border border-transparent hover:border-primary/30 bg-card rounded-lg group flex flex-col" // Subtle border on hover, flex column
            >
              <CardHeader className="pt-8 pb-4 items-center"> {/* Center items */}
                <div className="flex justify-center mb-5">
                   {/* Simplified icon background */}
                   <div className="p-3 rounded-full bg-primary/10 text-primary transition-colors duration-300">
                       <service.icon className="h-10 w-10" /> {/* Slightly smaller icon */}
                   </div>
                </div>
                <CardTitle className="text-xl font-medium">{service.title}</CardTitle> {/* Medium weight */}
              </CardHeader>
              <CardContent className="flex-grow pb-8 px-6"> {/* Ensure content grows, adjust padding */}
                <CardDescription className="text-base text-foreground/75 leading-relaxed">{service.description}</CardDescription> {/* Relaxed leading */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

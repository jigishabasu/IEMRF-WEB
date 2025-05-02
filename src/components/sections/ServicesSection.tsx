import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, BarChart3, Lightbulb, Settings2 } from 'lucide-react'; // Use more specific icons

const services = [
  {
    icon: Briefcase,
    title: 'Consulting',
    description: 'Expert advice to optimize your business strategy and operations.',
  },
  {
    icon: BarChart3, // Changed icon
    title: 'Analytics',
    description: 'Data-driven insights to inform decision-making and drive growth.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Fostering creative solutions and implementing cutting-edge technologies.',
  },
   {
    icon: Settings2, // Changed icon
    title: 'Support',
    description: 'Reliable technical and operational support for seamless business functions.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services-content"
      className="py-16 md:py-24 bg-secondary/50 fade-in-section" // Use secondary bg with opacity
    >
      <div className="container max-w-6xl mx-auto"> {/* Constrain width and center */}
        <div className="text-center mb-12 md:mb-16">
             <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">Our Services</h2>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Providing solutions that drive business forward.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
                key={index}
                className="text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-border/30 hover:border-accent/50 transform hover:-translate-y-2 bg-card rounded-xl group hover-scale" // Added hover-scale, more padding, rounded-xl
            >
              <CardHeader className="pt-8 pb-4"> {/* Increased padding */}
                <div className="flex justify-center mb-5">
                   {/* Enhanced icon background */}
                   <div className="p-4 rounded-full bg-gradient-to-br from-accent/10 to-accent/20 group-hover:from-accent/20 group-hover:to-accent/30 transition-colors duration-300">
                       <service.icon className="h-12 w-12 text-accent" /> {/* Larger icon */}
                   </div>
                </div>
                <CardTitle className="text-xl md:text-2xl font-semibold">{service.title}</CardTitle> {/* Adjusted size */}
              </CardHeader>
              <CardContent className="pb-8"> {/* Increased padding */}
                <CardDescription className="text-base text-foreground/70">{service.description}</CardDescription> {/* Base text size */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

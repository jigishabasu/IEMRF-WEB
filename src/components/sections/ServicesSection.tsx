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
    // Add min-h-screen and flex properties for vertical centering
    <section
      id="services-content"
      className="py-16 md:py-24 bg-secondary fade-in-section min-h-screen flex flex-col justify-center"
    >
      <div className="container max-w-5xl mx-auto"> {/* Constrain width and center */}
        <h2 className="text-3xl font-bold text-center mb-12 text-primary">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300 border-accent/20 transform hover:-translate-y-1 hover:border-accent"> {/* Added subtle hover effect */}
              <CardHeader>
                <div className="flex justify-center mb-4">
                   {/* Added background circle for icon */}
                   <div className="p-3 rounded-full bg-accent/10">
                       <service.icon className="h-10 w-10 text-accent" />
                   </div>
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle> {/* Slightly larger title */}
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription> {/* Base text size */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

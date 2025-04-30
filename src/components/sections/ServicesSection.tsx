import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, BarChart, Lightbulb, Settings } from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'Consulting',
    description: 'Expert advice to optimize your business strategy and operations.',
  },
  {
    icon: BarChart,
    title: 'Analytics',
    description: 'Data-driven insights to inform decision-making and drive growth.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Fostering creative solutions and implementing cutting-edge technologies.',
  },
   {
    icon: Settings,
    title: 'Support',
    description: 'Reliable technical and operational support for seamless business functions.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary fade-in-section">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300 border-accent border-opacity-20">
              <CardHeader>
                <div className="flex justify-center mb-4">
                   <service.icon className="h-12 w-12 text-accent" />
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

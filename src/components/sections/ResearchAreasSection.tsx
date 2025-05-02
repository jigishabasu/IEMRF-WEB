/**
 * @fileOverview Research Areas Section Component
 *
 * Displays key research domains with icons, titles, and descriptions.
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Cloud, ShieldCheck, DatabaseZap, Cpu, Atom } from 'lucide-react';
import Link from 'next/link';

const researchAreas = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description: 'Developing intelligent systems and algorithms to automate tasks and extract insights.',
    href: '#research-ai', // Placeholder link
  },
  {
    icon: Cloud,
    title: 'Cloud & Distributed Computing',
    description: 'Building scalable and resilient cloud infrastructures and distributed systems.',
     href: '#research-cloud',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity Research',
    description: 'Innovating security protocols and strategies to protect digital assets and privacy.',
     href: '#research-security',
  },
  {
    icon: DatabaseZap,
    title: 'Data Science & Analytics',
    description: 'Turning complex datasets into actionable insights through advanced analytics and visualization.',
     href: '#research-data',
  },
  {
    icon: Cpu, // Representing core tech/emerging tech
    title: 'Emerging Technologies',
    description: 'Exploring the potential of IoT, Blockchain, Quantum Computing, and other future-forward fields.',
     href: '#research-emerging',
  },
   {
    icon: Atom, // Representing foundational research
    title: 'Fundamental Research',
    description: 'Pushing the boundaries of knowledge in core computer science and related scientific disciplines.',
     href: '#research-fundamental',
  },
];

export function ResearchAreasSection() {
  return (
    <section
      id="research" // ID for navigation
      className="fade-in-section bg-background" // Use theme background
      aria-labelledby="research-title"
    >
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           <h2 id="research-title" className="section-title">
             <Atom className="inline-block h-10 w-10 text-primary mr-3 align-middle" /> {/* Updated Icon */}
             Key Research Areas
           </h2>
           <p className="section-subtitle max-w-3xl"> {/* Slightly wider */}
             Exploring the frontiers of technology and science to drive innovation.
           </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12"> {/* Increased gap */}
        {researchAreas.map((area, index) => (
          <Link href={area.href} key={index} className="group block focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-xl">
              <Card
                  className="text-center shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1.5 border border-border/50 bg-card rounded-xl group-hover:border-primary/40 flex flex-col h-full card-hover" // Enhanced hover, rounded-xl, full height
              >
                <CardHeader className="pt-10 pb-5 items-center"> {/* Increased top padding */}
                  <div className="flex justify-center mb-5"> {/* Reduced margin bottom */}
                     {/* Primary color icon background */}
                     <div className="p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300">
                         <area.icon className="h-10 w-10 md:h-12 md:w-12" aria-hidden="true" /> {/* Slightly larger icon */}
                     </div>
                  </div>
                  {/* H3 for area title for better hierarchy */}
                  <CardTitle as="h3" className="text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-0 pb-10 px-6"> {/* Adjusted padding */}
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">{area.description}</CardDescription> {/* Relaxed leading */}
                </CardContent>
                 {/* Optional: Add a subtle arrow or 'Learn More' in the footer if desired */}
                 {/* <CardFooter className="pt-4 pb-6 justify-center">
                    <ArrowRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                 </CardFooter> */}
              </Card>
            </Link>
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

/**
 * @fileOverview Research Areas Section Component
 *
 * Displays key research domains with icons, titles, and descriptions.
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Cloud, ShieldCheck, DatabaseZap, Cpu, Atom } from 'lucide-react'; // Minimalist icons
import Link from 'next/link';
import { cn } from '@/lib/utils';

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
    icon: DatabaseZap, // Represents data science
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
      className={cn("fade-in-section bg-background")} // Use theme background
      aria-labelledby="research-title"
    >
      {/* Title and Subtitle Block */}
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           {/* Section Title (H2) */}
           <h2 id="research-title" className="section-title font-semibold">
             <Atom className="inline-block h-10 w-10 text-primary mr-3 align-middle stroke-[1.5]" /> {/* Minimalist Icon */}
             Key Research Areas
           </h2>
           {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle max-w-3xl">
             Exploring the frontiers of technology and science to drive innovation.
           </p>
      </div>
      {/* Research Areas Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12"> {/* Generous gap for whitespace */}
        {researchAreas.map((area, index) => (
          <Link href={area.href} key={index} className="group block focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-xl">
              <Card
                  className={cn(
                      "text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col h-full bg-card rounded-xl border border-border/50 overflow-hidden",
                      "card-hover group-hover:border-primary/40" // Apply card-hover utility
                  )}
              >
                <CardHeader className="items-center pt-10 pb-6"> {/* Increased padding */}
                  <div className="flex justify-center mb-6">
                     {/* Primary color icon background - subtle */}
                     <div className="p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20">
                         <area.icon className="h-10 w-10 md:h-12 md:w-12 stroke-[1.5]" aria-hidden="true" /> {/* Slightly thinner stroke */}
                     </div>
                  </div>
                  {/* Area Title (H3) */}
                  <CardTitle as="h3" className="text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-2 pb-10 px-7"> {/* Increased padding */}
                  {/* Body Text */}
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {area.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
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

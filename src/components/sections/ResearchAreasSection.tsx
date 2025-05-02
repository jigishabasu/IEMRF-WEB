/**
 * @fileOverview Research Areas Section Component
 *
 * Displays key research domains with icons, titles, and descriptions.
 */
"use server"; // Mark as Server Component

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

export async function ResearchAreasSection() {
  return (
    <section
      id="research" // ID for navigation
      className={cn("fade-in-section bg-background")} // Use theme background
      aria-labelledby="research-title"
    >
      {/* Title and Subtitle Block */}
      <div className="text-center mb-12 md:mb-16 lg:mb-20"> {/* Reduced margin */}
           {/* Section Title (H2) */}
           <h2 id="research-title" className="section-title font-semibold">
             <Atom className="inline-block h-8 w-8 md:h-10 md:w-10 text-primary mr-2 md:mr-3 align-middle stroke-[1.5]" /> {/* Adjusted size/margin */}
             Key Research Areas
           </h2>
           {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle max-w-3xl">
             Exploring the frontiers of technology and science to drive innovation.
           </p>
      </div>
      {/* Research Areas Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"> {/* Adjusted gap */}
        {researchAreas.map((area, index) => (
          <Link href={area.href} key={index} className="group block focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-xl">
              <Card
                  className={cn(
                      "text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col h-full bg-card rounded-xl border border-border/50 overflow-hidden",
                      "card-hover group-hover:border-primary/40" // Apply card-hover utility
                  )}
              >
                <CardHeader className="items-center pt-8 pb-4 md:pt-10 md:pb-6"> {/* Adjusted padding */}
                  <div className="flex justify-center mb-4 md:mb-6"> {/* Adjusted margin */}
                     {/* Primary color icon background - subtle */}
                     <div className="p-3 md:p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20"> {/* Adjusted padding */}
                         <area.icon className="h-8 w-8 md:h-10 md:w-12 stroke-[1.5]" aria-hidden="true" /> {/* Adjusted size */}
                     </div>
                  </div>
                  {/* Area Title (H3) */}
                  <CardTitle as="h3" className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors"> {/* Adjusted size */}
                      {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-2 pb-8 px-5 md:pt-2 md:pb-10 md:px-7"> {/* Adjusted padding */}
                  {/* Body Text */}
                  <CardDescription className="text-sm md:text-base text-muted-foreground leading-relaxed"> {/* Adjusted size */}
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

// Removed declare module block

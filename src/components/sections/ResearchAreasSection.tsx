
/**
 * @fileOverview AI & Enterprise Solutions Hub Section Component
 *
 * Displays key focus areas in AI and Enterprise tech with icons, titles, and descriptions.
 */
"use server"; 

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Briefcase, Code, Users2 } from 'lucide-react'; 
import Link from 'next/link';
import { cn } from '@/lib/utils';

const focusAreas = [
  {
    icon: Brain,
    title: 'AI Startup Incubation & Mentorship',
    description: 'End-to-end support for AI-driven ventures, from MVP development to funding and mentorship.',
    href: '#ai-startup-incubation', 
  },
  {
    icon: Briefcase,
    title: 'AI & Agentic AI Research Hub',
    description: 'Dedicated research in Agentic AI, Generative AI, ML, and Deep Learning, driving industry solutions.',
     href: '#ai-research-hub',
  },
  {
    icon: Users2,
    title: 'Engineering & Management Integration',
    description: 'Fostering AI adoption across engineering and management domains for smart solutions and automation.',
     href: '#ai-integration',
  },
  {
    icon: Code, 
    title: 'Custom Development (PEGA, SAP, ServiceNow)',
    description: 'AI-based product development lab focusing on intelligent automation and enterprise AI solutions.',
     href: '#custom-dev',
  },
];

export async function ResearchAreasSection() {
  return (
    <section
      id="research" // ID for navigation, updated in Header as well
      className={cn("fade-in-section bg-background")} 
      aria-labelledby="research-hub-title"
    >
      <div className="text-center mb-12 md:mb-16 lg:mb-20">
           <h2 id="research-hub-title" className="section-title font-semibold">
             <Brain className="inline-block h-8 w-8 md:h-10 md:w-10 text-primary mr-2 md:mr-3 align-middle stroke-[1.5]" />
             AI & Enterprise Solutions Hub
           </h2>
           <p className="section-subtitle max-w-3xl">
             Driving innovation through specialized AI research, startup support, and enterprise technology integration.
           </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
        {focusAreas.map((area, index) => (
          <Link href={area.href} key={index} className="group block focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-xl">
              <Card
                  className={cn(
                      "text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col h-full bg-card rounded-xl border border-border/50 overflow-hidden",
                      "card-hover group-hover:border-primary/40" 
                  )}
              >
                <CardHeader className="items-center pt-8 pb-4 md:pt-10 md:pb-6">
                  <div className="flex justify-center mb-4 md:mb-6">
                     <div className="p-3 md:p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20">
                         <area.icon className="h-8 w-8 md:h-10 md:w-12 stroke-[1.5]" aria-hidden="true" />
                     </div>
                  </div>
                  <CardTitle as="h3" className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-2 pb-8 px-5 md:pt-2 md:pb-10 md:px-7">
                  <CardDescription className="text-sm md:text-base text-muted-foreground leading-relaxed">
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


import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight, Linkedin, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO & Founder', avatar: 'https://picsum.photos/400/500?grayscale&random=10', initials: 'AJ', bio: 'Visionary leader driving strategic growth and innovation.', dataAiHint: 'professional portrait woman ceo', linkedinUrl: '#', githubUrl: '#' },
  { name: 'Bob Williams', role: 'Chief Technology Officer', avatar: 'https://picsum.photos/400/500?grayscale&random=11', initials: 'BW', bio: 'Technology expert shaping our digital future and infrastructure.', dataAiHint: 'professional portrait man cto', linkedinUrl: '#', githubUrl: '#' },
  { name: 'Charlie Brown', role: 'Head of Research', avatar: 'https://picsum.photos/400/500?grayscale&random=12', initials: 'CB', bio: 'Leading our research initiatives and exploring new frontiers.', dataAiHint: 'professional portrait person research', linkedinUrl: '#', githubUrl: '#' },
  { name: 'Diana Garcia', role: 'Lead Data Scientist', avatar: 'https://picsum.photos/400/500?grayscale&random=13', initials: 'DG', bio: 'Expert in data analysis, turning complex data into actionable insights.', dataAiHint: 'professional portrait woman data', linkedinUrl: '#', githubUrl: '#' },
];

export function TeamsSection() {
  return (
    <section
      id="teams"
      className={cn("fade-in-section bg-background")}
      aria-labelledby="teams-title"
    >
       <div className="container mx-auto max-w-7xl px-4 md:px-6">
           {/* Title and Subtitle Block */}
           <div className="text-center mb-12 md:mb-16 lg:mb-20">
               <h2 id="teams-title" className="section-title font-semibold">
                 <Users className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />
                 Meet Our Leadership
               </h2>
               <p className="section-subtitle">The dedicated experts propelling Corporate Compass forward.</p>
           </div>

           {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="relative group rounded-xl overflow-hidden shadow-lg card-hover h-[450px]" // Fixed height for cards
              >
                {/* Image - Initially visible */}
                <Image
                  src={member.avatar}
                  alt={member.name}
                  data-ai-hint={member.dataAiHint}
                  layout="fill"
                  objectFit="cover"
                  className="transition-opacity duration-500 ease-in-out group-hover:opacity-20" // Fade image slightly on hover
                />

                {/* Content - Visible on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out bg-card/80 dark:bg-card/90 backdrop-blur-sm p-4 md:p-6 flex flex-col justify-between text-center">
                  {/* Top part: Avatar, Name, Role */}
                  <div>
                    <Avatar className="mx-auto h-20 w-20 md:h-24 md:w-24 mb-3 border-2 border-background shadow-md">
                      <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.dataAiHint} />
                      <AvatarFallback className="text-lg bg-muted text-muted-foreground font-medium">{member.initials}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{member.name}</h3>
                    <p className="text-primary font-medium text-sm">{member.role}</p>
                  </div>

                  {/* Middle part: Bio (scrollable if it overflows) */}
                  <div className="my-4 flex-grow overflow-y-auto px-2">
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  </div>

                  {/* Bottom part: Social Links */}
                  <div className="pt-3 flex justify-center items-center space-x-3 border-t border-border/30">
                    <Link href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${member.name} LinkedIn Profile`}>
                      <Linkedin className="h-5 w-5 stroke-[1.5]" />
                    </Link>
                    <Link href={member.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${member.name} GitHub Profile`}>
                      <Github className="h-5 w-5 stroke-[1.5]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

           {/* Button to View Full Team Page */}
           <div className="text-center mt-12 md:mt-16 lg:mt-20">
              <Button
                 asChild
                 size="lg"
                 variant="outline"
                 className="border-primary text-primary hover:bg-primary/10 hover:text-primary transition-colors duration-300 px-8 py-2.5 md:px-10 md:py-3 text-base rounded-lg font-semibold group hover-scale active:scale-95"
              >
                <Link href="/team" className="inline-flex items-center">
                   View Full Team
                   <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
           </div>
       </div>
    </section>
  );
}

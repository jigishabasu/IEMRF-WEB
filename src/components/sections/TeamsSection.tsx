import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight, Linkedin, Github } from 'lucide-react'; // Minimalist icons
import Link from 'next/link';
import { cn } from '@/lib/utils';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO & Founder', avatar: 'https://picsum.photos/150/150?grayscale&random=10', initials: 'AJ', bio: 'Visionary leader driving strategic growth and innovation.', dataAiHint: 'professional portrait woman ceo founder minimalist grey', linkedinUrl: '#', githubUrl: '#' },
  { name: 'Bob Williams', role: 'Chief Technology Officer', avatar: 'https://picsum.photos/150/150?grayscale&random=11', initials: 'BW', bio: 'Technology expert shaping our digital future and infrastructure.', dataAiHint: 'professional portrait man cto technology minimalist grey', linkedinUrl: '#', githubUrl: '#' },
  { name: 'Charlie Brown', role: 'Head of Research', avatar: 'https://picsum.photos/150/150?grayscale&random=12', initials: 'CB', bio: 'Leading our research initiatives and exploring new frontiers.', dataAiHint: 'professional portrait person research scientist minimalist grey', linkedinUrl: '#', githubUrl: '#' },
  { name: 'Diana Garcia', role: 'Lead Data Scientist', avatar: 'https://picsum.photos/150/150?grayscale&random=13', initials: 'DG', bio: 'Expert in data analysis, turning complex data into actionable insights.', dataAiHint: 'professional portrait woman data scientist minimalist grey', linkedinUrl: '#', githubUrl: '#' },
];

export function TeamsSection() {
  return (
    <section
      id="teams"
      className={cn("fade-in-section bg-background")} // Use theme background
      aria-labelledby="teams-title"
    >
       <div className="container mx-auto max-w-7xl px-4 md:px-6">
           {/* Title and Subtitle Block */}
           <div className="text-center mb-12 md:mb-16 lg:mb-20"> {/* Reduced margin */}
               {/* Section Title (H2) */}
               <h2 id="teams-title" className="section-title font-semibold">
                 <Users className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" /> {/* Adjusted size/margin */}
                 Meet Our Leadership
               </h2>
               {/* Section Subtitle (Larger Body Text) */}
               <p className="section-subtitle">The dedicated experts propelling Corporate Compass forward.</p>
           </div>
           {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10"> {/* Adjusted gap */}
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className={cn(
                    "text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden",
                    "card-hover group" // Apply card-hover utility
                )}
              >
                <CardHeader className="items-center pt-8 pb-4 md:pt-10 md:pb-6 bg-secondary/30 transition-colors duration-300 group-hover:bg-secondary/50"> {/* Adjusted padding */}
                   <Avatar className="h-24 w-24 md:h-28 md:w-28 mb-4 md:mb-5 border-4 border-background shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:shadow-accent/20"> {/* Adjusted size/margin */}
                      <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.dataAiHint} /> {/* Updated hint */}
                      <AvatarFallback className="text-xl md:text-2xl bg-muted text-muted-foreground font-medium">{member.initials}</AvatarFallback> {/* Adjusted fallback size */}
                   </Avatar>
                  {/* Member Name (H3) */}
                  <CardTitle as="h3" className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary"> {/* Adjusted size */}
                     {member.name}
                  </CardTitle>
                  {/* Member Role (Body Text) */}
                  <CardDescription className="text-accent font-medium text-sm md:text-base pt-1"> {/* Adjusted size */}
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow pt-4 pb-8 px-5 md:pt-6 md:pb-10 md:px-7"> {/* Adjusted padding */}
                  {/* Body Text */}
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed"> {/* Adjusted size */}
                    {member.bio}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-center items-center space-x-4 pt-2 pb-6 border-t border-border/20">
                  <Link href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${member.name} LinkedIn Profile`}>
                    <Linkedin className="h-5 w-5 stroke-[1.5]" />
                  </Link>
                  <Link href={member.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${member.name} GitHub Profile`}>
                    <Github className="h-5 w-5 stroke-[1.5]" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

           {/* Button to View Full Team Page */}
           <div className="text-center mt-12 md:mt-16 lg:mt-20"> {/* Adjusted margin */}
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

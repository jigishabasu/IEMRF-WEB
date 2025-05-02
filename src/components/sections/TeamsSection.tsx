import Image from 'next/image'; // Keep Image if using actual images, otherwise not needed for Avatar
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight } from 'lucide-react'; // Minimalist icons
import Link from 'next/link';
import { cn } from '@/lib/utils';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO & Founder', avatar: 'https://picsum.photos/150/150?grayscale&random=10', initials: 'AJ', bio: 'Visionary leader driving strategic growth and innovation.' },
  { name: 'Bob Williams', role: 'Chief Technology Officer', avatar: 'https://picsum.photos/150/150?grayscale&random=11', initials: 'BW', bio: 'Technology expert shaping our digital future and infrastructure.' },
  { name: 'Charlie Brown', role: 'Head of Research', avatar: 'https://picsum.photos/150/150?grayscale&random=12', initials: 'CB', bio: 'Leading our research initiatives and exploring new frontiers.' }, // Updated role
  { name: 'Diana Garcia', role: 'Lead Data Scientist', avatar: 'https://picsum.photos/150/150?grayscale&random=13', initials: 'DG', bio: 'Expert in data analysis, turning complex data into actionable insights.' }, // Updated role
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
           <div className="text-center mb-16 md:mb-20 lg:mb-24">
               {/* Section Title (H2) */}
               <h2 id="teams-title" className="section-title font-semibold">
                 <Users className="inline-block h-8 w-8 text-primary mr-3 align-bottom stroke-[1.5]" /> {/* Minimalist Icon */}
                 Meet Our Leadership
               </h2>
               {/* Section Subtitle (Larger Body Text) */}
               <p className="section-subtitle">The dedicated experts propelling Corporate Compass forward.</p>
           </div>
           {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12"> {/* Generous gap for whitespace */}
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className={cn(
                    "text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden",
                    "card-hover group" // Apply card-hover utility
                )}
              >
                <CardHeader className="items-center pt-10 pb-6 bg-secondary/30 transition-colors duration-300 group-hover:bg-secondary/50"> {/* Subtle header background, increased padding */}
                   <Avatar className="h-28 w-28 mb-5 border-4 border-background shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:shadow-accent/20"> {/* Larger avatar, background border, subtle accent shadow on hover */}
                      <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="professional portrait person headshot minimalist grey" /> {/* Updated hint */}
                      <AvatarFallback className="text-2xl bg-muted text-muted-foreground font-medium">{member.initials}</AvatarFallback> {/* Muted fallback */}
                   </Avatar>
                  {/* Member Name (H3) */}
                  <CardTitle as="h3" className="text-xl lg:text-2xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                     {member.name}
                  </CardTitle>
                  {/* Member Role (Body Text) */}
                  <CardDescription className="text-accent font-medium text-base pt-1">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow pt-6 pb-10 px-7"> {/* Increased padding */}
                  {/* Body Text */}
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

           {/* Button to View Full Team Page */}
           <div className="text-center mt-16 md:mt-20 lg:mt-24">
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary transition-colors duration-300 px-10 py-3 text-base rounded-lg font-semibold group hover-scale">
                <Link href="/team"> {/* Link to a potential full team page */}
                  View Full Team
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" /> {/* Subtle icon animation */}
                </Link>
              </Button>
           </div>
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

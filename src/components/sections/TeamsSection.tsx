import Image from 'next/image'; // Keep Image if using actual images, otherwise not needed for Avatar
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users } from 'lucide-react';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO & Founder', avatar: 'https://picsum.photos/150/150?random=10', initials: 'AJ', bio: 'Visionary leader driving strategic growth and innovation.' },
  { name: 'Bob Williams', role: 'Chief Technology Officer', avatar: 'https://picsum.photos/150/150?random=11', initials: 'BW', bio: 'Technology expert shaping our digital future and infrastructure.' },
  { name: 'Charlie Brown', role: 'Head of Design', avatar: 'https://picsum.photos/150/150?random=12', initials: 'CB', bio: 'Creative mind crafting intuitive and engaging user experiences.' },
  { name: 'Diana Garcia', role: 'VP of Marketing', avatar: 'https://picsum.photos/150/150?random=13', initials: 'DG', bio: 'Strategist connecting our brand and solutions with the global audience.' },
];

export function TeamsSection() {
  return (
    <section
      id="teams-content"
      className="py-20 md:py-28 lg:py-32 bg-background fade-in-section" // Increased padding
    >
      <div className="container max-w-6xl mx-auto px-4 md:px-6">
         <div className="text-center mb-14 md:mb-20"> {/* Increased margin */}
             <div className="flex items-center justify-center mb-4">
                 <Users className="h-8 w-8 text-primary mr-3" />
                 <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Meet Our Leadership</h2> {/* Use foreground */}
             </div>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">The dedicated experts propelling Corporate Compass forward.</p>
         </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"> {/* Increased gap */}
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="text-center shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card rounded-lg border border-border/50 overflow-hidden" // Add overflow hidden
            >
              <CardHeader className="items-center pt-8 pb-4 bg-secondary/30"> {/* Subtle header background */}
                 <Avatar className="h-24 w-24 mb-4 border-2 border-primary/30 shadow-sm"> {/* Slightly smaller avatar, simpler border */}
                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="professional portrait person headshot" />
                    <AvatarFallback className="text-xl">{member.initials}</AvatarFallback>
                 </Avatar>
                <CardTitle className="text-xl font-medium">{member.name}</CardTitle> {/* Medium weight */}
                <CardDescription className="text-primary font-normal text-base">{member.role}</CardDescription> {/* Primary color for role */}
              </CardHeader>
              <CardContent className="flex-grow pt-5 pb-8 px-6"> {/* Adjusted padding */}
                <p className="text-base text-foreground/75 leading-relaxed">{member.bio}</p> {/* Relaxed leading */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

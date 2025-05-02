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
      id="teams" // Updated ID to match header links
      className="fade-in-section bg-background" // Use theme background
      aria-labelledby="teams-title"
    >
       <div className="text-center mb-16 md:mb-20 lg:mb-24">
           <h2 id="teams-title" className="section-title">
             <Users className="inline-block h-8 w-8 text-primary mr-3 align-bottom" />
             Meet Our Leadership
           </h2>
           <p className="section-subtitle">The dedicated experts propelling Corporate Compass forward.</p>
       </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"> {/* Increased gap */}
        {teamMembers.map((member, index) => (
          <Card
            key={index}
            className="text-center shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden card-hover" // Applied card-hover utility
          >
            <CardHeader className="items-center pt-10 pb-5 bg-secondary/50"> {/* Subtle header background, more padding */}
               <Avatar className="h-28 w-28 mb-5 border-4 border-accent/50 shadow-md"> {/* Larger avatar, accent border */}
                  <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="professional portrait person headshot" />
                  <AvatarFallback className="text-2xl bg-muted">{member.initials}</AvatarFallback> {/* Muted fallback bg */}
               </Avatar>
              {/* H3 for member name */}
              <CardTitle as="h3" className="text-xl lg:text-2xl font-semibold">{member.name}</CardTitle>
              <CardDescription className="text-accent font-medium text-base">{member.role}</CardDescription> {/* Accent color for role */}
            </CardHeader>
            <CardContent className="flex-grow pt-6 pb-10 px-6"> {/* Adjusted padding */}
              <p className="text-base text-foreground/80 leading-relaxed">{member.bio}</p> {/* Relaxed leading */}
            </CardContent>
          </Card>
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

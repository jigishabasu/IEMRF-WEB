import Image from 'next/image'; // Keep Image if using actual images, otherwise not needed for Avatar
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button'; // Import Button
import { Users, ArrowRight } from 'lucide-react';
import Link from 'next/link'; // Import Link for the button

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
      className="fade-in-section bg-background py-20 md:py-28 lg:py-32" // Apply padding
      aria-labelledby="teams-title"
    >
       <div className="container mx-auto max-w-7xl px-4 md:px-6"> {/* Container for centering and padding */}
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
                className="text-center shadow-lg transition-all duration-300 ease-in-out flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden card-hover group" // Applied card-hover utility, added group
              >
                <CardHeader className="items-center pt-10 pb-5 bg-secondary/50 transition-colors duration-300 group-hover:bg-secondary/70"> {/* Subtle header background, transition */}
                   <Avatar className="h-28 w-28 mb-5 border-4 border-accent/50 shadow-md transition-transform duration-300 group-hover:scale-105"> {/* Larger avatar, accent border, hover scale */}
                      <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="professional portrait person headshot" />
                      <AvatarFallback className="text-2xl bg-muted">{member.initials}</AvatarFallback> {/* Muted fallback bg */}
                   </Avatar>
                  {/* H3 for member name */}
                  <CardTitle className="text-xl lg:text-2xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary"> {/* Hover color change */}
                     {member.name}
                  </CardTitle>
                  <CardDescription className="text-accent font-medium text-base">{member.role}</CardDescription> {/* Accent color for role */}
                </CardHeader>
                <CardContent className="flex-grow pt-6 pb-10 px-6"> {/* Adjusted padding */}
                  <p className="text-base text-foreground/80 leading-relaxed">{member.bio}</p> {/* Relaxed leading */}
                </CardContent>
                 {/* Optional: Add link/button inside card if needed */}
                 {/* <CardFooter className="pt-4 pb-6 justify-center">
                   <Button variant="link" size="sm">View Profile</Button>
                 </CardFooter> */}
              </Card>
            ))}
          </div>

           {/* Button to View Full Team Page */}
           <div className="text-center mt-16 md:mt-20 lg:mt-24">
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 px-10 py-3 text-base rounded-lg font-semibold group">
                <Link href="/team"> {/* Link to a potential full team page */}
                  View Full Team
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
           </div>
       </div>
    </section>
  );
}

// Assuming CardTitle can accept an 'as' prop or is a div by default.
// If CardTitle must be a specific element, wrap it or adjust accordingly.
// declare module '@/components/ui/card' {
//   interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
//     as?: React.ElementType;
//   }
// }
// Removed module declaration as CardTitle uses default div now

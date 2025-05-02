import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users } from 'lucide-react';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO', avatar: 'https://picsum.photos/150/150?random=10', initials: 'AJ', bio: 'Visionary leader driving strategic growth.' },
  { name: 'Bob Williams', role: 'CTO', avatar: 'https://picsum.photos/150/150?random=11', initials: 'BW', bio: 'Technology expert shaping our digital future.' },
  { name: 'Charlie Brown', role: 'Lead Designer', avatar: 'https://picsum.photos/150/150?random=12', initials: 'CB', bio: 'Creative mind behind our user experiences.' },
  { name: 'Diana Garcia', role: 'Marketing Head', avatar: 'https://picsum.photos/150/150?random=13', initials: 'DG', bio: 'Strategist connecting us with our audience.' },
];

export function TeamsSection() {
  return (
    <section
      id="teams-content"
      className="py-16 md:py-24 bg-background fade-in-section"
    >
      <div className="container max-w-6xl mx-auto"> {/* Constrain width and center */}
         <div className="text-center mb-12 md:mb-16">
             <div className="flex items-center justify-center mb-3">
                 <Users className="h-9 w-9 text-primary mr-3" /> {/* Larger Icon */}
                 <h2 className="text-3xl md:text-4xl font-bold text-primary">Meet Our Team</h2>
             </div>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">The driving force behind our success.</p>
         </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="text-center shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col bg-card rounded-xl border border-border/30 hover:border-primary/40 hover-scale" // Added hover-scale and border
            >
              <CardHeader className="items-center pt-8 pb-4"> {/* Adjusted padding */}
                 {/* Enhanced Avatar */}
                 <Avatar className="h-28 w-28 mb-5 border-4 border-primary/50 shadow-md ring-2 ring-primary/20 ring-offset-2 ring-offset-card transition-transform duration-300 hover:scale-105">
                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="professional portrait person headshot" />
                    <AvatarFallback className="text-2xl">{member.initials}</AvatarFallback>
                 </Avatar>
                <CardTitle className="text-xl md:text-2xl font-semibold">{member.name}</CardTitle> {/* Adjusted size */}
                <CardDescription className="text-accent font-medium text-base">{member.role}</CardDescription> {/* Use font-medium, adjusted size */}
              </CardHeader>
              <CardContent className="flex-grow pb-8 px-6"> {/* Adjusted padding */}
                <p className="text-base text-foreground/70">{member.bio}</p> {/* Use specific bio */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

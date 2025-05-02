import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users } from 'lucide-react';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO', avatar: 'https://picsum.photos/100/100?random=10', initials: 'AJ', bio: 'Visionary leader driving strategic growth.' },
  { name: 'Bob Williams', role: 'CTO', avatar: 'https://picsum.photos/100/100?random=11', initials: 'BW', bio: 'Technology expert shaping our digital future.' },
  { name: 'Charlie Brown', role: 'Lead Designer', avatar: 'https://picsum.photos/100/100?random=12', initials: 'CB', bio: 'Creative mind behind our user experiences.' },
  { name: 'Diana Garcia', role: 'Marketing Head', avatar: 'https://picsum.photos/100/100?random=13', initials: 'DG', bio: 'Strategist connecting us with our audience.' },
];

export function TeamsSection() {
  return (
    // Add min-h-screen and flex properties for vertical centering
    <section
      id="teams-content"
      className="py-16 md:py-24 bg-background fade-in-section min-h-screen flex flex-col justify-center"
    >
      <div className="container max-w-5xl mx-auto"> {/* Constrain width and center */}
         <div className="flex items-center justify-center mb-12">
             <Users className="h-8 w-8 text-primary mr-3" />
             <h2 className="text-3xl font-bold text-primary">Meet Our Team</h2>
         </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"> {/* Ensure cards have equal height potential */}
              <CardHeader className="items-center pt-6"> {/* Added padding top */}
                 <Avatar className="h-24 w-24 mb-4 border-2 border-primary shadow-sm">
                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="professional portrait person" />
                    <AvatarFallback>{member.initials}</AvatarFallback>
                 </Avatar>
                <CardTitle className="text-lg">{member.name}</CardTitle> {/* Adjusted size */}
                <CardDescription className="text-accent font-semibold">{member.role}</CardDescription> {/* Use font-semibold */}
              </CardHeader>
              <CardContent className="flex-grow pb-6"> {/* Added padding bottom */}
                <p className="text-sm text-muted-foreground">{member.bio}</p> {/* Use specific bio */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

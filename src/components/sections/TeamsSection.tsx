import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users } from 'lucide-react';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO', avatar: 'https://picsum.photos/100/100?random=10', initials: 'AJ' },
  { name: 'Bob Williams', role: 'CTO', avatar: 'https://picsum.photos/100/100?random=11', initials: 'BW' },
  { name: 'Charlie Brown', role: 'Lead Designer', avatar: 'https://picsum.photos/100/100?random=12', initials: 'CB' },
  { name: 'Diana Garcia', role: 'Marketing Head', avatar: 'https://picsum.photos/100/100?random=13', initials: 'DG' },
];

export function TeamsSection() {
  return (
    <section id="teams" className="py-16 md:py-24 bg-background fade-in-section">
      <div className="container">
         <div className="flex items-center justify-center mb-12">
             <Users className="h-8 w-8 text-primary mr-3" />
             <h2 className="text-3xl font-bold text-primary">Meet Our Team</h2>
         </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="items-center">
                 <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.initials}</AvatarFallback>
                 </Avatar>
                <CardTitle>{member.name}</CardTitle>
                <CardDescription className="text-accent font-medium">{member.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Passionate about driving innovation and achieving excellence.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

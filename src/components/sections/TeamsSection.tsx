
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight, Linkedin, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

const teamMembers = [
  {
    name: 'Prof. (Dr.) Satyajit (Alex) Chakrabarti',
    role: 'CEO',
    imageSrc: '/images/team/satyajit_chakrabarti.jpg', // Placeholder, replace with actual path
    bio: 'Professor, Technologist, Serial Entrepreneur and Venture Capitalist. PhD in Nanotechnology from the National Institute of Technology and Masters in Computer Science from the University of British Columbia. Prof. Chakrabarti is a passionate researcher with over 100 publications in the fields of Artificial Intelligence, IOT and Data Science and over 20 patents filed in various fields of Technology. He is a mentor and teacher to thousands of students across the globe.',
    dataAiHint: 'man ceo leadership',
    linkedinUrl: '#', // Replace with actual LinkedIn URL
    githubUrl: '#', // Replace with actual GitHub URL
  },
  {
    name: 'Prof. (Dr.) Amit Kumar Das',
    role: 'CTO',
    imageSrc: '/images/team/amit_das.jpg', // Placeholder
    bio: 'Industry Consultant, Academician, Researcher and Author practicing in the area of Data Science for the past 25 years. He is Professor and Dean (Industry Consultancy) at IEM. In his last role, he was the Principal Director of LTIMindtree, Where he was the Competency Development Partner in the Digital Engineering Practice. He has also worked at Cognizant Technology Solutions for more than a decade and at TCS. Holds Ph.D. degree from the University of Calcutta in Machine Learning and M. Tech. from BITS Pilani.',
    dataAiHint: 'man cto technology',
    linkedinUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Biswajit Chaki',
    role: 'Head of Engineering Solutions',
    imageSrc: '/images/team/biswajit_chaki.jpg', // Placeholder
    bio: "35 years in IT, specializing in Technology Consulting, Solution Architecture, and Program Management. Led global mission-critical projects across various industries globally, driving programs through cutting-edge technology domains such as Telecom, manufacturing, Finance etc. in the technology platform - AI, BI Analytics & DWH, Data Science, Cloud Computing, IoT & Automation etc. In the past worked at Ericsson Global and Tech Mahindra for more than two decades, delivered large-scale transformation projects. Holds Master's degree in Computer Science and an MBA.",
    dataAiHint: 'man engineering solutions',
    linkedinUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Saikat Dutt',
    role: 'Head of IT Solutions',
    imageSrc: '/images/team/saikat_dutt.jpg', // Placeholder
    bio: 'Professor of Practice, IEM, Visiting Faculty, IIM, Calcutta. Over 26 years of experience in IT industry, specializing in modern program management. Led many mission-critical projects across various industries, driving innovation through cutting-edge technologies like ERP, Robotics & Automation, Machine Learning, and Gen AI. Co-author of four books on Machine Learning and Modern Project Management.',
    dataAiHint: 'man it solutions',
    linkedinUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Prof. (Dr.) Subhabrata Banerjee',
    role: 'Head of R&D',
    imageSrc: '/images/team/subhabrata_banerjee.jpg', // Placeholder
    bio: 'Academician, Researcher, and Author. Professor and Coordinator of Innovation Entrepreneurship Development Centre (IEDC) at IEM, Kolkata. Over 15 years of teaching experience and expertise in Evolutionary Algorithm, IoT and Error Control Coding published in international journals and conferences, including Springer, Wiley, and IET (UK). A senior member of IEEE, Robotics and Automation Society.',
    dataAiHint: 'person research development',
    linkedinUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Chirabrata Majumder',
    role: 'Head of Management Solutions',
    imageSrc: '/images/team/chirabrata_majumder.jpg', // Placeholder
    bio: 'Professor of Practice in the Department of Management at IEM Kolkata. Seasoned Industry professional in the field of business management and human resources, with a strong focus on Consulting in the areas of Leadership development, HR strategy, Organization Behaviour, Organization Change and Development. Over 25 years of Industry experience and passionate about education, actively contributing to the development of learning ecosystems and professional training.',
    dataAiHint: 'person management solutions',
    linkedinUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Satyapir Ghosh',
    role: 'SDE 1',
    imageSrc: '/images/team/satyapir_ghosh.jpg', // Placeholder
    bio: 'Experienced in MERN stack, working with IIT Kharagpur with more than 3 years of experience.',
    dataAiHint: 'software developer engineer',
    linkedinUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Sayan Rudra',
    role: 'Project Management Head',
    imageSrc: '/images/team/sayan_rudra.jpg', // Placeholder
    bio: 'More than 10 years of industry experience in project management.',
    dataAiHint: 'project manager head',
    linkedinUrl: '#',
    githubUrl: '#',
  },
];

export function TeamsSection() {
  return (
    <section
      id="teams"
      className={cn("fade-in-section bg-background")}
      aria-labelledby="teams-title"
    >
       <div className="container mx-auto max-w-7xl px-4 md:px-6">
           <div className="text-center mb-12 md:mb-16 lg:mb-20">
               <h2 id="teams-title" className="section-title font-semibold">
                 <Users className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />
                 Meet Our Leadership
               </h2>
               <p className="section-subtitle">The dedicated experts propelling IEMRF forward.</p>
           </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="relative group rounded-xl overflow-hidden shadow-lg card-hover h-[450px] md:h-[480px] lg:h-[500px]"
              >
                <Image
                  src={member.imageSrc}
                  alt={member.name}
                  data-ai-hint={member.dataAiHint}
                  layout="fill"
                  objectFit="cover"
                  className="transition-opacity duration-500 ease-in-out group-hover:opacity-20"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out bg-card/95 dark:bg-card/98 backdrop-blur-sm p-4 md:p-5 flex flex-col justify-between text-center">
                  <div className="pt-6 md:pt-8">
                    <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{member.name}</h3>
                    <p className="text-primary font-medium text-xs md:text-sm">{member.role}</p>
                  </div>

                  <div className="my-3 flex-grow overflow-y-auto px-1 text-xs md:text-sm leading-relaxed scrollbar-thin scrollbar-thumb-muted-foreground-opacity-50 scrollbar-track-transparent">
                    <p className="text-muted-foreground">{member.bio}</p>
                  </div>

                  <div className="pt-3 flex justify-center items-center space-x-4 border-t border-border/30">
                    <Link href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${member.name} LinkedIn Profile`}>
                      <Linkedin className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]" />
                    </Link>
                    <Link href={member.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${member.name} GitHub Profile`}>
                      <Github className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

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

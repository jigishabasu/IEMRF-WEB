import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Users, ArrowRight, Linkedin, Github } from "lucide-react";
import { cn } from "@/lib/utils";

const teamMembers = [
  {
    name: "Prof. (Dr.) Satyajit (Alex) Chakrabarti",
    role: "CEO",
    avatar: "https://picsum.photos/400/500?grayscale&random=30",
    initials: "SC",
    bio: "Professor, Technologist, Serial Entrepreneur and Venture Capitalist. PhD in Nanotechnology and Masters in Computer Science. Over 100 publications and 20 patents. Mentor to thousands.",
    dataAiHint: "professional portrait man ceo",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Prof. (Dr.) Amit Kumar Das",
    role: "CTO",
    avatar: "https://picsum.photos/400/500?grayscale&random=31",
    initials: "AD",
    bio: "Industry Consultant, Academician, Researcher, and Author in Data Science for 25 years. Professor and Dean (Industry Consultancy) at IEM. PhD in Machine Learning.",
    dataAiHint: "professional portrait man cto",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Biswajit Chaki",
    role: "Head of Engineering Solutions",
    avatar: "https://picsum.photos/400/500?grayscale&random=32",
    initials: "BC",
    bio: "35 years in IT, specializing in Technology Consulting, Solution Architecture, and Program Management. Led global mission-critical projects. Master's in Computer Science and MBA.",
    dataAiHint: "professional portrait man engineering",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Saikat Dutt",
    role: "Head of IT Solutions",
    avatar: "https://picsum.photos/400/500?grayscale&random=33",
    initials: "SD",
    bio: "Professor of Practice, IEM, Visiting Faculty, IIM, Calcutta. Over 26 years in IT, specializing in modern program management. Co-author of four books.",
    dataAiHint: "professional portrait man it solutions",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Prof. (Dr.) Subhabrata Banerjee",
    role: "Head of R&D",
    avatar: "https://picsum.photos/400/500?grayscale&random=34",
    initials: "SB",
    bio: "Academician, Researcher, and Author. Professor and Coordinator of IEDC at IEM. Over 15 years of teaching experience. Senior member of IEEE.",
    dataAiHint: "professional portrait person research development",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Chirabrata Majumder",
    role: "Head of Management Solutions",
    avatar: "https://picsum.photos/400/500?grayscale&random=35",
    initials: "CM",
    bio: "Professor of Practice in Management at IEM. Seasoned industry professional in business management and HR, with over 25 years of experience.",
    dataAiHint: "professional portrait person management",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Satyapir Ghosh",
    role: "SDE 1",
    avatar: "https://picsum.photos/400/500?grayscale&random=36",
    initials: "SG",
    bio: "Experienced in MERN stack, working with IIT Kharagpur with more than 3 years of experience.",
    dataAiHint: "professional portrait software developer",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Sayan Rudra",
    role: "Project Management Head",
    avatar: "https://picsum.photos/400/500?grayscale&random=37",
    initials: "SR",
    bio: "More than 10 years of industry experience in project management.",
    dataAiHint: "professional portrait project manager",
    linkedinUrl: "#",
    githubUrl: "#",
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
        {/* Title and Subtitle Block */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 id="teams-title" className="section-title font-semibold">
            <Users className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />
            Meet Our Leadership
          </h2>
          <p className="section-subtitle">
            The dedicated experts propelling Corporate Compass forward.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="relative group rounded-xl overflow-hidden shadow-lg card-hover h-[450px] md:h-[480px] lg:h-[500px]" // Adjusted height for responsiveness
            >
              {/* Image - Initially visible */}
              <Image
                src={member.avatar}
                alt={member.name}
                data-ai-hint={member.dataAiHint}
                layout="fill"
                objectFit="cover"
                className="transition-opacity duration-500 ease-in-out group-hover:opacity-20"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />

              {/* Content - Visible on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out bg-card/90 dark:bg-card/95 backdrop-blur-sm p-4 md:p-5 flex flex-col justify-between text-center">
                {/* Top part: Avatar, Name, Role */}
                <div className="pt-2">
                  <Avatar className="mx-auto h-20 w-20 md:h-24 md:w-24 mb-3 border-2 border-background shadow-md">
                    <AvatarImage
                      src={member.avatar}
                      alt={member.name}
                      data-ai-hint={member.dataAiHint}
                    />
                    <AvatarFallback className="text-lg md:text-xl bg-muted text-muted-foreground font-medium">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium text-xs md:text-sm">
                    {member.role}
                  </p>
                </div>

                {/* Middle part: Bio (scrollable if it overflows) */}
                <div className="my-3 flex-grow overflow-y-auto px-1 text-xs md:text-sm leading-relaxed">
                  <p className="text-muted-foreground">{member.bio}</p>
                </div>

                {/* Bottom part: Social Links */}
                <div className="pt-2 flex justify-center items-center space-x-3 border-t border-border/30">
                  <Link
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${member.name} LinkedIn Profile`}
                  >
                    <Linkedin className="h-4 w-4 md:h-5 md:w-5 stroke-[1.5]" />
                  </Link>
                  <Link
                    href={member.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${member.name} GitHub Profile`}
                  >
                    <Github className="h-4 w-4 md:h-5 md:w-5 stroke-[1.5]" />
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

"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, ArrowRight, Linkedin, Github } from "lucide-react";
import { cn } from "@/lib/utils";

const teamMembers = [
  {
    name: "Prof. (Dr.) Satyajit (Alex) Chakrabarti",
    role: "CEO",
    img: "/images/Satyajit_Chakraborti.jpg", // Placeholder, replace with actual path
    bio: "Professor, Technologist, Serial Entrepreneur and Venture Capitalist. PhD in Nanotechnology from the National Institute of Technology and Masters in Computer Science from the University of British Columbia. Prof. Chakrabarti is a passionate researcher with over 100 publications in the fields of Artificial Intelligence, IOT and Data Science and over 20 patents filed in various fields of Technology. He is a mentor and teacher to thousands of students across the globe.",
    dataAiHint: "man ceo leadership",
    linkedinUrl: "https://www.linkedin.com/in/csatyajit/", // Replace with actual LinkedIn URL
    githubUrl: "#", // Replace with actual GitHub URL
  },
  {
    name: "Prof. (Dr.) Amit Kumar Das",
    role: "CTO",
    img: "/images/Amit_Das.png", // Placeholder
    bio: "Industry Consultant, Academician, Researcher and Author practicing in the area of Data Science for the past 25 years. He is Professor and Dean (Industry Consultancy) at IEM. In his last role, he was the Principal Director of LTIMindtree, Where he was the Competency Development Partner in the Digital Engineering Practice. He has also worked at Cognizant Technology Solutions for more than a decade and at TCS. Holds Ph.D. degree from the University of Calcutta in Machine Learning and M. Tech. from BITS Pilani.",
    dataAiHint: "man cto technology",
    linkedinUrl: "https://www.linkedin.com/in/dr-amit-kumar-das/",
    githubUrl: "#",
  },
  {
    name: "Biswajit Chaki",
    role: "Head of Engineering Solutions",
    img: "/images/Biswajit_Chaki.png", // Placeholder
    bio: "35 years in IT, specializing in Technology Consulting, Solution Architecture, and Program Management. Led global mission-critical projects across various industries globally, driving programs through cutting-edge technology domains such as Telecom, manufacturing, Finance etc. in the technology platform - AI, BI Analytics & DWH, Data Science, Cloud Computing, IoT & Automation etc. In the past worked at Ericsson Global and Tech Mahindra for more than two decades, delivered large-scale transformation projects. Holds Master's degree in Computer Science and an MBA.",
    dataAiHint: "man engineering solutions",
    linkedinUrl: "https://www.linkedin.com/in/biswajit-chaki/",
    githubUrl: "#",
  },
  {
    name: "Prof. (Dr.) Subhabrata Banerjee",
    role: "Head of R&D",
    img: "/images/Subhabrata_Banerjee.png", // Placeholder
    bio: "Academician, Researcher, and Author. Professor and Coordinator of Innovation Entrepreneurship Development Centre (IEDC) at IEM, Kolkata. Over 15 years of teaching experience and expertise in Evolutionary Algorithm, IoT and Error Control Coding published in international journals and conferences, including Springer, Wiley, and IET (UK). A senior member of IEEE, Robotics and Automation Society.",
    dataAiHint: "person research development",
    linkedinUrl: "#",
    githubUrl: "#",
  },
  {
    name: "Chirabrata Majumder",
    role: "Head of Management Solutions",
    img: "/images/Chirabrata_Majumder.png", // Placeholder
    bio: "Professor of Practice in the Department of Management at IEM Kolkata. Seasoned Industry professional in the field of business management and human resources, with a strong focus on Consulting in the areas of Leadership development, HR strategy, Organization Behaviour, Organization Change and Development. Over 25 years of Industry experience and passionate about education, actively contributing to the development of learning ecosystems and professional training.",
    dataAiHint: "person management solutions",
    linkedinUrl: "https://www.linkedin.com/in/chirabrata-majumder-8277249/",
    githubUrl: "#",
  },
  // {
  //   name: "Satyapir Ghosh",
  //   role: "SDE 1",
  //   img: "/images/Satyapir_Ghosh.jpg", // Placeholder
  //   bio: "Full-stack MERN developer with over three years at IIT Kharagpur, designing intuitive React interfaces, architecting and optimizing Node.js/Express APIs with MongoDB, and leading teams to deliver scalable, high-performance web applications.",
  //   dataAiHint: "software developer engineer",
  //   linkedinUrl: "www.linkedin.com/in/satyapir-ghosh",
  //   githubUrl: "#",
  // },
  // {
  //   name: "Sayan Rudra",
  //   role: "Project Manager",
  //   imageSrc: "/images/sayan_rudra.jpg", // Placeholder
  //   bio: "More than 10 years of industry experience in project management and QA.",
  //   dataAiHint: "project manager head",
  //   linkedinUrl: "#",
  //   githubUrl: "#",
  // },
];

export function TeamsSection() {
  return (
    <section className="py-16 bg-[#f4f8fc]">
      <h2 className="text-3xl font-extrabold text-center mb-12 text-[#2754ad]">
        Our Leadership Team
      </h2>
      <div className="max-w-7xl mx-auto grid gap-y-16 gap-x-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-4">
        {teamMembers.map((member, idx) => (
          <div
            key={idx}
            className={cn(
              "relative rounded-2xl pt-16 pb-8 px-6 shadow-xl bg-white",
              "transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl",
              "border border-[#e0e7ef]"
            )}
            style={{ animation: `fadeInUp 0.7s ${idx * 0.1 + 0.2}s both` }}
          >
            {/* Avatar */}
            <div className="absolute left-1/2 -top-12 transform -translate-x-1/2">
              <div className="w-24 h-24 rounded-full ring-4 ring-[#c8c8e7] overflow-hidden shadow-lg bg-[#05101b]">
                <Image
                  src={member.img}
                  alt={member.name}
                  width={96}
                  height={96}
                  objectFit="cover"
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Name & Role */}
            <div className="mt-8 text-center">
              <h3 className="text-xl font-semibold text-[#00143a]">
                {member.name}
              </h3>
              <p className="text-sm uppercase tracking-wider text-[#2563eb] font-medium mt-1">
                {member.role}
              </p>
            </div>

            {/* Bio */}
            <p className="mt-4 text-sm leading-relaxed text-center text-[#334155]">
              {member.bio}
            </p>

            {/* Social Links */}
            <div className="pt-4 flex justify-center items-center space-x-4">
              {member.linkedinUrl && (
                <Link
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] hover:text-[#1d3053] transition-colors"
                  aria-label={`${member.name} LinkedIn Profile`}
                >
                  <Linkedin className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]" />
                </Link>
              )}
              {member.githubUrl && member.githubUrl !== "#" && (
                <Link
                  href={member.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] hover:text-[#00143a] transition-colors"
                  aria-label={`${member.name} GitHub Profile`}
                >
                  <Github className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate3d(0, 40px, 0);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

// export function TeamsSection() {
//   return (
//     <section
//       id="teams"
//       className={cn("fade-in-section bg-background")}
//       aria-labelledby="teams-title"
//     >
//       <div className="container mx-auto max-w-7xl px-4 md:px-6">
//         <div className="text-center mb-12 md:mb-16 lg:mb-20">
//           <h2 id="teams-title" className="section-title font-semibold">
//             <Users className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />
//             Meet Our Leadership
//           </h2>
//           <p className="section-subtitle">
//             The dedicated experts are propelling IEMRF forward.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
//           {teamMembers.map((member, index) => (
//             <div
//               key={index}
//               className="relative group rounded-xl overflow-hidden shadow-lg card-hover h-[250px] md:h-[250px] lg:h-[300px]"
//             >
//               <Image
//                 src={member.imageSrc}
//                 alt={member.name}
//                 data-ai-hint={member.dataAiHint}
//                 layout="fill"
//                 objectFit="cover"
//                 className="transition-opacity duration-500 ease-in-out group-hover:opacity-20"
//                 sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
//               />

//               <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out bg-card/95 dark:bg-card/98 backdrop-blur-sm p-4 md:p-5 flex flex-col justify-between text-center">
//                 <div className="pt-6 md:pt-8">
//                   <h3 className="text-base md:text-lg lg:text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
//                     {member.name}
//                   </h3>
//                   <p className="text-primary font-medium lg:text-xs md:text-sm">
//                     {member.role}
//                   </p>
//                 </div>

//                 <div className="my-3 flex-grow overflow-y-auto px-1 text-xs md:text-sm leading-relaxed scrollbar-thin scrollbar-thumb-muted-foreground-opacity-50 scrollbar-track-transparent">
//                   <p className="text-muted-foreground text-sm md:text-base ">
//                     {member.bio}
//                   </p>
//                 </div>

//                 <div className="pt-3 flex justify-center items-center space-x-4 border-t border-border/30">
//                   <Link
//                     href={member.linkedinUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-muted-foreground hover:text-primary transition-colors"
//                     aria-label={`${member.name} LinkedIn Profile`}
//                   >
//                     <Linkedin className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]" />
//                   </Link>
//                   {/* <Link
//                     href={member.githubUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-muted-foreground hover:text-primary transition-colors"
//                     aria-label={`${member.name} GitHub Profile`}
//                   >
//                     <Github className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]" />
//                   </Link> */}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="text-center mt-12 md:mt-16 lg:mt-20">
//           <Button
//             asChild
//             size="lg"
//             variant="outline"
//             className="border-primary text-primary hover:bg-primary/10 hover:text-primary transition-colors duration-300 px-8 py-2.5 md:px-10 md:py-3 text-base rounded-lg font-semibold group hover-scale active:scale-95"
//           >
//             <Link href="/team" className="inline-flex items-center">
//               View Full Team
//               <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
//             </Link>
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }

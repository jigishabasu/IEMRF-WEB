/**
 * @fileOverview Research Areas Section / Key Programs & Initiatives
 *
 * Displays various programs and support areas offered by the foundation.
 * Each program area is presented as a card with a title, icon, and a list of specific initiatives.
 */
"use server";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LayoutGrid,
  Rocket,
  Users,
  DollarSign,
  ClipboardList,
  Handshake,
  TrendingUp,
  Lightbulb,
  Users2,
  Target,
  CheckCircle,
  Briefcase,
  Code,
  BrainCog,
} from "lucide-react";
import { cn } from "@/lib/utils";

const programAreas = [
  {
    icon: Rocket,
    categoryTitle: "Startup Incubation & Acceleration",
    items: [
      {
        title: "Pre-incubation Support",
        description:
          "Helping early-stage entrepreneurs validate their ideas, develop business models, and create prototypes.",
      },
      {
        title: "Incubation Programs",
        description:
          "Providing startups with workspace, business development support, and networking opportunities.",
      },
      {
        title: "Acceleration Programs",
        description:
          "Intensive mentoring and growth support for startups ready to scale.",
      },
    ],
  },
  {
    icon: Users2, // Changed from Users for better visual distinction
    categoryTitle: "Mentorship & Advisory Services",
    items: [
      {
        title: "Industry Mentorship",
        description:
          "Guidance from IEM alumni, faculty, and experienced entrepreneurs on business strategies, product development, and market expansion.",
      },
      {
        title: "Technology Commercialization",
        description:
          "Assistance in transforming research and innovation into viable commercial product.",
      },
      {
        title: "Investor Readiness Programs",
        description:
          "Preparing startups for pitching to investors and securing funding.",
      },
    ],
  },
  {
    icon: DollarSign,
    categoryTitle: "Funding & Financial Assistance",
    items: [
      {
        title: "Grants & Seed Funding",
        description: "Connecting startups with government and private grants.",
      },
      {
        title: "Venture Capital & Angel Investor Networks",
        description: "Facilitating investor introductions and funding rounds.",
      },
      {
        title: "Corporate & Industry Partnerships",
        description:
          "Sponsorships and collaborations with enterprises to fund promising ventures.",
      },
    ],
  },
  {
    icon: Lightbulb,
    categoryTitle: "Patented Solutions IP Services",
    items: [
      {
        title: "Strategic IP Roadmapping for Collaborative Innovations",
        description:
          "Building on our proven student–faculty research model, we help you pinpoint your most impactful digital engineering breakthroughs—from intelligent automation systems to next-generation infrastructure—evaluate their patentability, and craft an IP roadmap that drives long-term efficiency, sustainability, and market leadership.",
      },
      {
        title: "End-to-End Patent Drafting & Filing for Research Breakthroughs",
        description:
          "Transform your patented technologies into secured assets with tailored support: drafting precise claims around your automation and intelligent-system inventions, managing domestic and international filings, and liaising with patent offices to safeguard solutions that solve complex industry challenges and enhance operational workflows.",
      },
      {
        title: "Hands-On Innovation Workshops & IP Empowerment",
        description:
          "Empower your researchers and engineers with immersive workshops on invention disclosure, best practices for drafting robust patent applications, and digital-engineering IP awareness—ensuring every sustainable solution emerging from your labs is captured, protected, and primed for commercialization.",
      },
    ],
  },
  // {
  //   icon: Handshake,
  //   categoryTitle: 'Industry Collaboration & Corporate Partnerships',
  //   items: [
  //     { title: 'Open Innovation Challenges & Hackathons', description: 'Encouraging startups to solve industry-specific problems.' },
  //     { title: 'Corporate Innovation Labs', description: 'Joint initiatives with companies for R&D and new product development.' },
  //     { title: 'Technology Transfer & IP Support', description: 'Helping startups protect their innovations and commercialize research.' },
  //   ],
  // },
  // {
  //   icon: TrendingUp,
  //   categoryTitle: 'Market Access & Business Development',
  //   items: [
  //     { title: 'Go-to-Market Strategy Support', description: 'Helping startups identify target markets and refine their business models.' },
  //     { title: 'Business Matchmaking & Networking Events', description: 'Connecting entrepreneurs with industry leaders, potential clients, and investors.' },
  //     { title: 'Export & International Market Entry Support', description: 'Assisting startups in exploring global expansion opportunities.' },
  //   ],
  // },
  // {
  //   icon: BrainCog, // Icon for AI related incubation
  //   categoryTitle: 'AI Startup Incubation & Mentorship',
  //   items: [
  //     { title: 'Student, Researcher & Startup Enablement', description: 'Provide end-to-end startup incubation support for AI-driven ventures. Offer mentorship programs with IEM alumni, faculty, and industry experts. Help startups build MVPs (Minimum Viable Products) and secure funding.' },
  //     { title: 'AI & Emerging Tech Startup Accelerator', description: 'Industry-sponsored startup accelerator programs for AI, SAP, ServiceNow, and PEGA-based solutions. Connect startups with investors, VCs, and angel networks. Offer access to enterprise AI sandboxes for product testing and deployment.' },
  //     { title: 'Tech-Based Business Model Development', description: 'Support startups in designing AI-driven business models & monetization strategies. Provide legal & IP support for AI patents and commercialization. Enable market access through business matchmaking, networking, and demo days.' },
  //   ]
  // },
  // {
  //   icon: Lightbulb, // Icon for AI research
  //   categoryTitle: 'AI & Agentic AI Research Hub',
  //   items: [
  //     { title: 'Research & Innovation in AI and Agentic AI', description: 'A dedicated AI Research Lab focusing on Agentic AI, Generative AI, Machine Learning, and Deep Learning. Partner with academia, research institutes, and industry to conduct AI-driven projects. Drive research on multi-agent AI systems, autonomous decision-making, and AI-driven automation frameworks. Collaborate with global AI consortia for knowledge exchange and joint R&D projects.' },
  //     { title: 'AI-Driven Industry Solutions', description: 'Develop AI solutions for healthcare, finance, manufacturing, retail, and supply chain optimization. Work on ethical AI frameworks ensuring responsible AI deployment. Build AI governance models aligned with regulatory and compliance needs.' },
  //     { title: 'Research & Innovation Grants', description: 'Provide funding support for AI-focused research projects and emerging AI startups. Launch AI Grand Challenges & Hackathons to drive innovation in AI and multi-agent systems.' },
  //   ]
  // },
  {
    icon: BrainCog, // Icon for integration
    categoryTitle: "Engineering & Management Integration for AI Innovation",
    items: [
      {
        title: "Cross-Disciplinary AI Innovation Program",
        description:
          "Tailored AI modules for engineering (Mech, Civil, EEE, IT, CSE, BioTech) and management, culminating in hands-on projects—smart-city pilots, sustainability analytics, and industrial automation prototypes.",
      },
      {
        title: "Expert Mentorship & Advisory",
        description:
          "Industry leaders, faculty researchers, and business coaches guide technical design, go-to-market strategies, and investor readiness throughout the program.",
      },
      {
        title: "State-of-the-Art Innovation Infrastructure",
        description:
          "Access to AI labs with GPUs, IoT/robotics bays, digital-twin simulators, and agile co-working spaces for rapid prototyping and testing.",
      },
      {
        title: "Industry Partnerships & Commercialization Support",
        description:
          "Corporate pilots, regulatory guidance, IP-filing assistance, and Demo-Day opportunities to transition proofs-of-concept into funded ventures.",
      },
    ],
  },
  {
    icon: Code, // Icon for custom development
    categoryTitle: "Custom Development in PEGA, SAP and ServiceNow",
    items: [
      {
        title: "AI-Based Product Development Lab",
        description:
          "Focus on intelligent automation, AI-driven analytics, and enterprise AI solutions. Develop AI-powered workflow automation using ServiceNow, SAP, and PEGA. Create predictive analytics models for business decision-making.",
      },
      {
        title: "Enterprise AI Integration",
        description:
          "Build AI-driven process automation using SAP and PEGA for businesses. Leverage ServiceNow for ITSM (IT Service Management) & AI-driven operational intelligence. Enable hyper-automation solutions by combining AI with RPA, BPM, and cloud technologies.",
      },
      {
        title: "Industry Collaboration & AI Deployment",
        description:
          "Partner with corporate R&D teams for joint development of AI and enterprise solutions. Provide Proof-of-Concept (PoC) development support for startups working on enterprise AI solutions. Launch AI-driven innovation sprints for enterprises to test and adopt emerging AI applications.",
      },
    ],
  },
];

export async function ResearchAreasSection() {
  return (
    <section
      id="research"
      className={cn("fade-in-section bg-background")}
      aria-labelledby="programs-title"
    >
      <div className="text-center mb-12 md:mb-16 lg:mb-20">
        <h2 id="programs-title" className="section-title font-semibold">
          <LayoutGrid className="inline-block h-8 w-8 md:h-10 md:w-10 text-primary mr-2 md:mr-3 align-middle stroke-[1.5]" />
          Our Key Programs & Initiatives
        </h2>
        <p className="section-subtitle max-w-3xl">
          Empowering innovators and entrepreneurs through comprehensive support
          and strategic partnerships.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
        {programAreas.map((area, index) => (
          <Card
            key={index}
            className={cn(
              "shadow-lg transition-all duration-300 ease-in-out flex flex-col h-full bg-card rounded-xl border border-border/50 overflow-hidden",
              "card-hover hover:border-primary/40"
            )}
          >
            <CardHeader className="items-center pt-8 pb-4 md:pt-10 md:pb-6 bg-muted/10 dark:bg-muted/20">
              <div className="flex justify-center mb-4 md:mb-5">
                <div className="p-3 md:p-4 rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20">
                  <area.icon
                    className="h-8 w-8 md:h-10 md:w-10 stroke-[1.5]"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <CardTitle
                as="h3"
                className="text-xl md:text-2xl font-semibold text-foreground text-center group-hover:text-primary transition-colors"
              >
                {area.categoryTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-6 pb-8 px-5 md:px-7 space-y-5">
              {area.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="border-l-4 border-primary/50 pl-4 py-1 group-hover:border-primary/70 transition-colors"
                >
                  <h4 className="text-md md:text-lg font-semibold text-foreground/90 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

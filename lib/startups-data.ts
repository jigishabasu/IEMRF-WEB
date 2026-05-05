export type StartupStatus = "ongoing" | "established"

export interface Startup {
  id: string
  name: string
  status: StartupStatus
  tagline?: string // Product tagline
  overview: string
  Vision: string
  goal: string
  productOverview: string
  products?: (string | {title: string, subtitle?: string, description: string})[] // List of products/deliverables
  deliverables?: string[] // List of deliverables
  mentor: string | string[]
  lead: string | string[]
  techSupport?: string | string[]
  teamMembers: string[]
  tags: string[]
  progress?: number // 0-100 for ongoing
  demoUrl?: string // for established
  videoUrl?: string
  posterUrl?: string
  displayMedia?: string[]
  /** Optional public path to a downloadable details file (e.g. `/downloads/startups/<id>.pdf`) */
  detailsPath?: string
  logo?: string | string[] // Product logo image path or array of paths for swapping logos
  updatedAt: string
}

export const startups: Startup[] = [
  {
    id: "chrysalis-smart-souvenir-series",
    name: "Chrysalis",
    status: "ongoing",
    tagline: "Smart. Sensory. Sustainable. From Idea to Product",
    overview: "Chrysalis is an early-stage innovation initiative focused on developing AI- and electronics-based conference souvenirs for IEM and UEM conferences.\n\nThe project explores how technology, sustainability, and thoughtful design can transform traditional academic souvenirs into interactive and meaningful artifacts.\n\nEach product is designed to be:\n\n- **Affordable** – priced between ₹200 and ₹2000\n- **Meaningful** – symbolic and experiential\n- **Scalable** – suitable for large academic events\n\nCurrently, five prototype products are being developed.\n\nTrue to its name, Chrysalis represents the beginning phase of transformation.\n\nThe initiative enables students to learn:\n\n- Product design\n- Hardware prototyping\n- Embedded systems development\n- Startup creation and commercialization\n\nThe project guides students from idea conception to deployable real-world products.",
    Vision: "To redefine academic souvenirs by blending smart technology, sustainable materials, and thoughtful design into meaningful experiences.",
    goal: "Design and develop a series of smart, eco-conscious souvenir prototypes that reflect institutional values of:\n\n- **Innovation**\n- **Sustainability**\n- **Craftsmanship**\n\n",

    productOverview: "CHRYSALIS is a smart souvenir initiative that integrates:\n\n- Embedded technology\n- Sustainable materials\n- Design thinking\n\nThe project transforms academic gifting into an experiential narrative through functional prototypes that are:\n\n- Symbolic\n- Sensory\n- Environmentally responsible\n\n",
    products: [
      {
        title: "Lumina",
        subtitle: "Light, reimagined.",
        description:
          "Lumina doesn’t just glow—it responds. Designed to sense the moment and adapt quietly, it brings intelligence into illumination without ever revealing how.",
      },
      {
        title: "Smart Adaptive Photo Frame",
        subtitle: "Memories that don’t stay still.",
        description:
          "This frame changes, subtly and silently, creating a personal connection that feels less like technology and more like presence.",
      },
      {
        title: "Good Morning Lamp",
        subtitle: "Mornings, made intuitive.",
        description:
          "Without alarms or noise, this lamp understands when it’s time—helping your day begin naturally, almost instinctively.",
      },
      {
        title: "Eco Tree Souvenir",
        subtitle: "Technology that grows.",
        description:
          "A living artifact where nature and innovation meet, gently reminding us that sustainability can be both smart and beautiful.",
      },
      {
        title: "Green Guardian",
        subtitle: "When the environment speaks, it doesn’t use words.",
        description:
          "Green Guardian offers a quiet signal—simple, visual, and powerful—making the unseen instantly felt.",
      },
    ],
    deliverables: ["5 Working Prototypes", "Design Documentation", "Hardware Specifications", "Assembly Guides", "Student Learning Modules"],
    mentor: ["Ankita Sen", "Dr. Moutushi Biswas Singh", "Dr. Amartya Mukherjee"],
    lead: "Ankita Sen",
    techSupport: "IEMRF Tech Team",
    teamMembers: ["**"],
    tags: ["Smart Souvenirs", "Embedded Systems", "Sustainability", "Product Design", "Innovation Lab"],
    //progress: 62,
    videoUrl: "/chrysalis/chrysalis-preview-video.mp4",
    posterUrl: "/chrysalis/chrysalis-poster.jpg",
    displayMedia: ["/chrysalis/chrysalis-1.jpg", "/chrysalis/chrysalis-2.jpg", "/chrysalis/chrysalis-3.jpg"],
    detailsPath: "/startups/Ankita Sen_Chrysalis Poster.pptx",
    logo: "/chrysalis/chrysalis-logo.jpg",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "iem-brand-store-incubator",
    name: "BrandStore",
    status: "ongoing",
    tagline: "Preserving memories, creating legacies",
    overview: "To revive and preserve IEM nostalgia by creating a unified brand store that transforms institutional memories into meaningful, collectible merchandise and experiences.",
    Vision: "To revive and preserve IEM nostalgia by creating a unified brand store that transforms institutional memories into meaningful, collectible merchandise and experiences.",
    goal: "Establish a first-of-its-kind umbrella memorabilia and brand store that monetizes institutional nostalgia while strengthening alumni, student, and investor engagement.",
    productOverview: "The IEM Brand Store Incubator is a business initiative focused on creating and scaling a centralized memorabilia and merchandise ecosystem. It aims to commercialize nostalgic memoirs and institutional identity through curated products, branding strategies, and a scalable retail model.",
    products: ["Insulated Water Bottles", "Ceramic Mugs", "Branded Pens", "Keychains", "T-Shirts", "Custom Giftware", "Alumni Gift Boxes", "Collector's Edition Items", "Event Souvenirs"],
    deliverables: ["Product Catalog", "E-commerce Platform", "Marketing Strategy", "Supplier Network", "Revenue Model"],
    mentor: "Subrata Chattopadhyay",
    lead: "Biswajit Chaki",
    techSupport: "IEMRF Tech Team",
    teamMembers: ["*****"],
    tags: ["Brand Incubator", "Retail Strategy", "Institutional Branding", "Nostalgia Marketing", "Investor Pitch", "Startup Incubation"],
    demoUrl: "https://example.com/demo/fraudguard",
    videoUrl: "/videos/startup-demo-1.mp4",
    posterUrl: "/startups/iem-brand-store-incubator-poster.png",
    displayMedia: ["/IEM-BRANDSTORE-IMAGES/bottle-white.jpg", "/IEM-BRANDSTORE-IMAGES/heated-bottle-white.jpg", "/IEM-BRANDSTORE-IMAGES/iem-giftware.jpeg", "/IEM-BRANDSTORE-IMAGES/iem-mug.jpeg", "/IEM-BRANDSTORE-IMAGES/iem-pen.jpeg", "/IEM-BRANDSTORE-IMAGES/keychain.jpeg", "/IEM-BRANDSTORE-IMAGES/tshirt-white.jpg", "/IEM-BRANDSTORE-IMAGES/Brandstore10.jpg", "/IEM-BRANDSTORE-IMAGES/Brandstore8.jpg", "/IEM-BRANDSTORE-IMAGES/Brandstore7.jpg", "/IEM-BRANDSTORE-IMAGES/037.jpg", "/IEM-BRANDSTORE-IMAGES/036.jpg", "/IEM-BRANDSTORE-IMAGES/020.jpg"],
    detailsPath: "/startups/Subrata Chattopadhay_Brand Store Incubator Summary .pptx",
    logo: ["/IEM-BRANDSTORE-IMAGES/iem-logo-2.webp", "/IEM-BRANDSTORE-IMAGES/uem-logo2.webp"],
    updatedAt: new Date().toISOString(),
  },
  {
    id: "inhouse-3d-printing-prototyping",
    name: "In-House 3D Printing & Rapid Prototyping Facility",
    status: "ongoing",
    tagline: "From digital dreams to physical reality",
    overview: "To democratize access to advanced manufacturing technologies by establishing a comprehensive in-house 3D printing and prototyping ecosystem that empowers innovation and reduces barriers to physical product development.",
    Vision: "To democratize access to advanced manufacturing technologies by establishing a comprehensive in-house 3D printing and prototyping ecosystem that empowers innovation and reduces barriers to physical product development.",
    goal: "Enable users to convert ideas into functional physical prototypes quickly and affordably through an end-to-end in-house 3D printing support system.",
    productOverview: "This project establishes an in-house 3D printing and prototyping facility that supports design consultation, optimized printing, and post-processing. It significantly reduces dependency on external vendors while improving turnaround time, quality, and accessibility.",
    products: ["3D Printing Service", "Design Optimization", "Post-Processing Services", "Custom Material Options", "Rapid Turnaround Capability"],
    deliverables: ["Facility Setup", "Equipment Procurement", "Process Documentation", "Staff Training", "Quality Assurance Protocols"],
    mentor: "Ms. Rimjhim",
    lead: "****",
    techSupport: "IEMRF Tech Team",
    teamMembers: ["*****"],
    tags: ["3D Printing", "Rapid Prototyping", "Digital Manufacturing", "Product Design", "Innovation Lab"],
    demoUrl: "https://example.com/demo/fraudguard",
    videoUrl: "/videos/startup-demo-1.mp4",
    posterUrl: "/research/blockchain-supply-chain.jpg",
    displayMedia: ["/startups/3D-Printing1.png", "/startups/3D-Printing2.png", "/startups/3D-Printing3.png"],
    detailsPath: "/startups/RimJhim_3d Printer.pptx",
    logo: "/startups/3d-printing-logo.png",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "flavour-garden",
    name: "Flavour Garden",
    status: "ongoing",
    tagline: "Taste the Future of Street Food",
    overview: "Flavour Garden is a student-driven food startup initiative that focuses on delivering hygienic, affordable, and innovative food experiences inspired by Indian street food culture with a modern presentation. The startup blends taste, quality, and consistency while encouraging entrepreneurial learning in the food & beverage sector.",
    Vision: "The vision of Flavour Garden is to create a sustainable, scalable food venture that offers flavour-rich, hygienic, and value-for-money food options while serving as a practical learning platform for students interested in food entrepreneurship.",
    goal: "The long-term goal is to evolve Flavour Garden into a recognizable micro-brand with multiple pop-up formats and event-based food services.",
    productOverview: "Flavour Garden offers freshly prepared Indian and Indo-fusion snacks, beverages, and custom food counters for college events, exhibitions & fairs. The focus is on hygiene, portion control, and cost efficiency, with all products designed keeping in mind quality, taste consistency, food safety, and customer satisfaction.",
    products: [
      {
        title: "Indian and Indo-Fusion Snacks",
        subtitle: "Freshly prepared delights",
        description: "A variety of hygienic, affordable snacks inspired by Indian street food culture with modern presentation.",
      },
      {
        title: "Beverages",
        subtitle: "Refreshing drinks",
        description: "Complementary beverages that enhance the overall food experience.",
      },
      {
        title: "Custom Food Counters",
        subtitle: "Event-ready services",
        description: "Tailored food counters for college events, exhibitions, and fairs with emphasis on quality and consistency.",
      },
    ],
    deliverables: [
      "Freshly prepared Indian and Indo-fusion snacks",
      "Beverages",
      "Custom food counters for college events, exhibitions & fairs",
    ],
    mentor: ["Mr. Diptiman Dasgupta, COO, IEMRF", "Dr. Amit, Dean Consultancy, UEM Kolkata", "Prof. Koustav Bose HOD & Assistant Professor, Food & Beverage Department IEM's International Institute of Hotel Management"],
    lead: "To be updated (as per current batch/startup lead)",
    techSupport: "IEMRF Tech Team",
    teamMembers: ["Students of IEM's International Institute of Hotel Management (Food Production & Food & Beverage Service specialization)"],
    tags: ["Food Startup", "Indian Street Food", "Entrepreneurship", "Food & Beverage", "Student Initiative"],
    progress: 30,
    videoUrl: "/videos/flavour-garden-demo.mp4",
    posterUrl: "/startups/flavour-garden-poster.jpg",
    displayMedia: ["/flavour-garden-1.jpg", "/flavour-garden-2.jpg", "/flavour-garden-3.jpg"],
    detailsPath: "/startups/Flavour Garden Details.pptx",
    logo: ["/iiihm-logo.jpg", "/IEM-BRANDSTORE-IMAGES/iem-logo-2.webp"],
    updatedAt: new Date().toISOString(),
  },
]

export function getSummary() {
  const total = startups.length
  const ongoing = startups.filter((s) => s.status === "ongoing").length
  const established = startups.filter((s) => s.status === "established").length
  return { total, ongoing, established }
}

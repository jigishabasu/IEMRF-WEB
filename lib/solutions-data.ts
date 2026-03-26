export interface Solution {
  id: string
  name: string
  description: string
  overview: string
  image: string | string[]
  icon?: string
  category: string
  tags: string[]
  fullDescription?: string
  keyFeatures?: string[]
  problemSolved?: string[]
  problemConclusion?: string
  coreModules?: {
    name: string
    features: string[]
  }[]
  powerful?: string[]
  useCases?: string[]
  impact?: string[]
  pitch?: string
  videos?: string[]
  gallery?: string[]
  guide?: string
  detailsPath?: string
  cta?: string
}

export const solutions: Solution[] = [
  {
    id: "tradesim-ai-trading-simulator",
    name: "Trade Sim – AI-Powered Trading Simulation Platform",
    description: "Make financial market learning safe, transparent, and beginner-friendly with risk-free trading and explainable AI insights.",
    overview: "Trade Sim is an innovative financial education platform that combines risk-free paper trading with real-time market data and AI-driven insights. Perfect for beginners, students, and professionals who want to learn trading strategies without financial risk.",
    image: "/Tradesim.png",
    icon: "📈",
    category: "FinTech / Financial Education",
    tags: ["Financial Simulation", "FinTech", "AI Trading", "Risk-Free Learning", "Market Education"],
    fullDescription: "Trade Sim makes financial market learning safe, transparent, and beginner-friendly by combining risk-free trading, real-time data, and explainable AI-driven insights. Whether you're a student, professional, or aspiring trader, Trade Sim provides a secure environment to experiment with trading strategies, understand market dynamics, and build investment confidence without risking real money. Our platform leverages AI to provide actionable insights and personalized guidance tailored to your learning journey.",
    keyFeatures: [
      "Risk-free paper trading with virtual capital",
      "Real-time NSE market data integration",
      "AI-powered trading insights and recommendations",
      "Strategy validation and performance tracking",
      "Educational resources and market analysis",
      "Beginner-friendly interface with guided tutorials",
      "Portfolio simulation and backtesting capabilities"
    ],
    guide: "Saugata Ghosh",
    detailsPath: "/startups/Saugata Ghosh_Somenath Kuiry_TradeSim.pdf",
  },
  {
    id: "creaboost-xdc-fl-dapp",
    name: "CREABOOST – Blockchain-Based Incentivized Federated Learning dApp",
    description: "Create a fair, privacy-first digital advertising ecosystem that empowers content creators by securely aggregating engagement data and rewarding verified contributions transparently.",
    overview: "CREABOOST is a blockchain-based decentralized application that revolutionizes digital advertising by empowering content creators. It uses federated learning to securely aggregate engagement data while maintaining privacy, and rewards creators transparently for their contributions.",
    image: "/cREABOOST.png",
    icon: "⛓️",
    category: "Blockchain / Web3",
    tags: ["Blockchain", "Federated Learning", "Web3", "Decentralized", "Digital Advertising"],
    fullDescription: "CREABOOST is a blockchain-based dApp that creates a fair, privacy-first digital advertising ecosystem. It empowers content creators by securely aggregating engagement data through federated learning and rewarding verified contributions transparently using blockchain technology.",
    keyFeatures: [
      "Privacy-first federated learning architecture",
      "Blockchain-based transparent rewards system",
      "Engagement data aggregation without privacy compromise",
      "Smart contract-based creator compensation",
      "Decentralized ecosystem governance",
      "Real-time engagement tracking"
    ],
    guide: "Sudip Kumar Palit",
    detailsPath: "/startups/Sudip Kumar palit_Creaboost.pptx",
  },
  {
    id: "arbitrader-xdc-trading-bot",
    name: "ARBITRADER – Smart Arbitrage Trading for Stocks & Cryptos",
    description: "Empower traders with real-time, automated arbitrage intelligence that helps them capitalize on price differences across markets with speed, clarity, and reduced risk.",
    overview: "ARBITRADER is an intelligent trading platform that identifies and executes arbitrage opportunities across stocks and cryptocurrency markets in real-time. Using advanced algorithms and market data analytics, it enables traders to profit from price discrepancies with minimal risk.",
    image: "/aRBITRADER.png",
    icon: "🤖",
    category: "FinTech / Trading",
    tags: ["Arbitrage", "Trading Bot", "Stocks", "Crypto", "Algorithmic Trading"],
    fullDescription: "ARBITRADER empowers traders with real-time, automated arbitrage intelligence that helps them capitalize on price differences across markets. The platform combines advanced algorithms, market data analytics, and AI to identify profitable opportunities with speed and reduced risk.",
    keyFeatures: [
      "Real-time market monitoring across exchanges",
      "Automated arbitrage opportunity detection",
      "Smart execution algorithms for optimal pricing",
      "Support for stocks and cryptocurrencies",
      "Risk management and position tracking",
      "Backtesting and strategy analysis tools",
      "Multi-exchange integration"
    ],
    guide: "Sudip Kumar Palit",
    detailsPath: "/startups/Sudip Kumar Palit_arbitrader.pptx",
  },

  {
    id: "room-booking-system",
    name: "IEM MeetSync",
    description: "Smart, conflict-free conference room booking for organizations—zero overlaps, instant reservations, and real-time availability across all shared spaces.",
    overview: "IEM MeetSync is an intelligent workspace management platform designed to eliminate scheduling conflicts, streamline meeting coordination, and deliver transparent room availability across departments. Built for internal office environments, it provides instant reservations, automated ticketing, and real-time tracking to make shared space management effortless.",
    image: ["/MeetSync/homepage-dark.png",
      "/MeetSync/month-view.png",
      "/MeetSync/day-view.png",
      "/MeetSync/week-view.png",
      "/MeetSync/book-form.png",
      "/MeetSync/quick-booking.png",
      "/MeetSync/my-bookings.png",
      "/MeetSync/admin-dashboard.png",
      "/MeetSync/admin-analytics.png",
      "/MeetSync/room-management.png"],
    icon: "📅",
    category: "Workspace Management / Enterprise Tools",
    tags: [
      "Workspace Automation",
      "Smart Scheduling",
      "SaaS Platform",
      "Admin Dashboard",
      "Real-Time Systems",
      "Resource Management",
      "Enterprise Solution",
      "Analytics",
      "Internal Tools"
    ],
    fullDescription: "Built specifically for internal office environments, this solution ensures zero overlapping bookings, seamless room allocation, and complete transparency across departments. From instant reservations to automated ticket generation and real-time availability tracking, the platform transforms how teams interact with shared spaces—making the entire process efficient, structured, and hassle-free.",
    problemSolved: [
      "Double bookings & scheduling conflicts",
      "Lack of visibility into room availability",
      "Manual coordination and miscommunication",
      "No centralized control for admins"
    ],
    problemConclusion: "Our system eliminates these challenges with automation + real-time synchronization",
    keyFeatures: [
      "Real-time room availability",
      "Conflict-free scheduling",
      "Multi-slot and multi-day bookings",
      "Instant booking confirmation",
      "Ticket-based tracking system",
      "Easy access & validation",
      "Modify or cancel bookings anytime",
      "Transparent booking history",
      "Super Admin & Admin role-based access",
      "Booking trends & usage patterns tracking",
      "Department-wise utilization metrics",
      "Add/edit rooms, define capacity & amenities"
    ],
    coreModules: [
      {
        name: "User Interface",
        features: ["Quick booking", "Calendar view", "Personalized dashboard", "Booking history"]
      },
      {
        name: "Admin Panel",
        features: ["Room management", "Booking control", "User management", "Reports & analytics"]
      },
      {
        name: "Analytics & Reporting",
        features: ["Visual dashboards (charts & graphs)", "Exportable reports", "Utilization insights"]
      }
    ],
    powerful: [
      "Real-time synchronization (no overlaps ever)",
      "User-centric design (simple, intuitive UI)",
      "Granular access control",
      "Data-driven decision making",
      "Scalable across multiple office locations"
    ],
    useCases: [
      "Corporate Offices",
      "Universities & Institutions",
      "Co-working Spaces",
      "Research Labs",
      "Multi-location Enterprises"
    ],
    impact: [
      "Eliminated booking conflicts completely",
      "Reduced manual coordination effort",
      "Improved space utilization",
      "Enabled data-driven admin decisions"
    ],
    pitch: "“Book smarter, manage better — zero conflicts, complete control.”",
    videos: [
      "/MeetSync/MeetSync-homepage.mp4",
      "/MeetSync/MeetSync-reserve-space.mp4",
      "/MeetSync/meeetSync-calendar-view.mp4",
      "/MeetSync/MeetSync-my-bookings.mp4",
      "/MeetSync/MeetSync-admin-dashboard.mp4",
      "/MeetSync/MeetSync-admin-analytics.mp4",
    ],
    gallery: [
      "/MeetSync/homepage-dark.png",
      "/MeetSync/month-view.png",
      "/MeetSync/day-view.png",
      "/MeetSync/week-view.png",
      "/MeetSync/book-form.png",
      "/MeetSync/quick-booking.png",
      "/MeetSync/my-bookings.png",
      "/MeetSync/admin-dashboard.png",
      "/MeetSync/admin-analytics.png",
      "/MeetSync/room-management.png"
    ],
    guide: "IEMRF Tech Team",
    detailsPath: "/startups/IEM MeetSync_Overview.pdf",
  },
]

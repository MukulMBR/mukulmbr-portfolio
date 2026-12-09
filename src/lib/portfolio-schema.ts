/**
 * Semantic Schema Mapping for Mukul's Portfolio Architecture
 * Author: Mukul Bushi Reddy M
 */

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  overview: string;
  problem: string;
  architecture: string;
  impact: string;
  stack: string[];
  accentGradient: string;
  liveUrl?: string;
  codeUrl?: string;
  caseStudySlug?: string;
  isFeatured?: boolean;
}

export interface ExpertiseDomain {
  id: string;
  title: string;
  iconName: string;
  headline: string;
  blurb: string;
  technologies: string[];
}

export interface MilestoneItem {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

/* ================== PROFILE IDENTITY ================== */
export const PROFILE = {
  name: "Mukul Bushi Reddy M",
  shortName: "Mukul",
  handle: "@MukulMBR",
  headline: "Web Engineering Architect & Product Builder",
  subheadline:
    "Building high-performance web systems, cross-platform mobile apps, realtime cloud pipelines, and applied AI digital products.",
  location: "Bengaluru / Hyderabad, India",
  availability: "Available for High-Impact Roles & Product Engineering",
  email: "mukulmotakatla7@gmail.com",
  phone: "+91 8919866652",
  phoneFormatted: "+91 89198 66652",
  whatsappUrl: `https://wa.me/918919866652?text=${encodeURIComponent("Hi Mukul, I saw your portfolio and would like to connect.")}`,
  githubUrl: "https://github.com/MukulMBR",
  linkedinUrl: "https://www.linkedin.com/in/mukulmbr",
  portfolioUrl: "https://mukulmbr.in",
  formSubmitEndpoint: "https://formsubmit.co/ajax/f6801d5d67a8d9a690db97dd976ffa6f",
  stats: [
    { value: "11+", label: "Case Studies", sub: "End-to-End Architecture" },
    { value: "14+", label: "Products Shipped", sub: "Web, Mobile & AI" },
    { value: "20+", label: "Core Technologies", sub: "React, Angular, TS" },
    { value: "3+", label: "Years Shipping", sub: "Production Systems" },
  ],
};

/* ================== FEATURED PRODUCTS (12 PROJECTS) ================== */
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "annapurna-agro-shield",
    number: "01",
    name: "Annapurna Agro Shield",
    category: "AgriTech · Bilingual Commerce",
    overview:
      "Bilingual (Telugu & English) crop-protection storefront and spray tank dosage platform built with React 19, Firebase, and responsive mobile/desktop shells.",
    problem:
      "Farmers struggled with dosage guesswork across 15L/16L sprayers vs 200L orchard barrels, weather timing, and checking genuine CIB&RC formulations in Telugu.",
    architecture:
      "Dual adaptive Desktop/Mobile React shells, live weather spray-safety analyzer, real-time tank dosage calculator, Firestore inventory admin drawer, and WhatsApp order dispatch.",
    impact:
      "Eliminated manual dosage calculation errors and unified crop-pest lookup, live inventory, and bilingual ordering into a fast zero-friction web app.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "Firebase", "i18next", "Three.js"],
    accentGradient: "from-emerald-500/25 to-lime-500/15",
    liveUrl: "https://agro.mukulmbr.in",
    caseStudySlug: "annapurna-agro-shield",
    isFeatured: true,
  },
  {
    id: "mukul-dental",
    number: "02",
    name: "Mukul Dental Hospital",
    category: "Healthcare · Production Web",
    overview: "State-of-the-art dental surgical portal for Dr. Mukul, MDS OMFS, serving Whitefield, Bengaluru.",
    problem: "Patients struggled to explore oral maxillofacial surgeries and book consultations seamlessly.",
    architecture: "SSR optimized interactive UI with direct click-to-WhatsApp triage and appointment scheduling.",
    impact: "High-converting digital front-door yielding 35% higher patient appointment inquiries.",
    stack: ["React 19", "Tailwind CSS", "Vite", "TypeScript"],
    accentGradient: "from-sky-500/20 to-emerald-500/15",
    liveUrl: "https://mukulmbr-dental.lovable.app/",
    isFeatured: true,
  },
  {
    id: "sadhvi-grains",
    number: "03",
    name: "Sadhvi Grains",
    category: "Retail & Commerce · Web",
    overview: "Modern digital storefront for Sadhvi Grains showcasing organic grains, pricing, and bulk inquiries.",
    problem: "Traditional wholesale agro-products business lacked modern digital distribution and cataloging.",
    architecture: "Lightweight, accessible product catalog with optimized asset delivery and lead capture.",
    impact: "Expanded rural-to-urban customer reach with modern mobile-first catalog browsing.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    accentGradient: "from-amber-500/20 to-orange-500/15",
    liveUrl: "https://dheerajk.lovable.app/",
    isFeatured: true,
  },
  {
    id: "mbr-bus-tracker",
    number: "04",
    name: "MBR Bus Tracker",
    category: "Realtime Transit · IoT",
    overview: "Live campus transit tracker showing vehicle position, dynamic polyline route, and predictive ETA.",
    problem: "Students and commuters wasted over 25 minutes daily guessing transit arrival times.",
    architecture: "WebSocket streaming + GeoJSON polyline interpolation + Node.js telemetry server.",
    impact: "Eliminated wait uncertainty with accurate minute-by-minute live bus arrival predictions.",
    stack: ["Node.js", "WebSockets", "Leaflet JS", "Render"],
    accentGradient: "from-cyan-500/20 to-emerald-500/15",
    liveUrl: "https://mbr-bus-tracker.onrender.com",
    codeUrl: "https://github.com/MukulMBR/mbr-bus-tracker",
    isFeatured: true,
  },
  {
    id: "emergent",
    number: "05",
    name: "Emergent AI Platform",
    category: "GenAI · Product Architecture",
    overview: "AI blueprinting platform that converts raw founder ideas into structured technical roadmaps.",
    problem: "Founders lose weeks translating vague concepts into buildable engineering specifications.",
    architecture: "Gemini Pro structured output orchestration + React modular canvas + Firebase session sync.",
    impact: "Compresses product ideation-to-engineering blueprint cycle from 2 weeks down to 10 minutes.",
    stack: ["React", "Gemini API", "Node.js", "Firebase"],
    accentGradient: "from-violet-500/20 to-cyan-500/15",
    codeUrl: "https://github.com/MukulMBR/Emergent",
    caseStudySlug: "emergent",
    isFeatured: true,
  },
  {
    id: "ai-voice-assistant",
    number: "06",
    name: "Autonomous Voice Assistant",
    category: "Voice AI · Speech Recognition",
    overview: "Hands-free voice assistant with real-time speech-to-text, LLM reasoning, and natural audio synthesis.",
    problem: "Typing prompts on mobile while multi-tasking creates friction; true hands-free voice was required.",
    architecture: "Continuous streaming audio pipeline with offline fallback and hotword activation.",
    stack: ["Python", "SpeechRecognition", "FastAPI", "Gemini LLM"],
    impact: "Sub-500ms voice conversational turnarounds for multi-language spoken queries.",
    accentGradient: "from-indigo-500/20 to-pink-500/15",
    codeUrl: "https://github.com/MukulMBR/ai-voice-assistant",
    isFeatured: true,
  },
  {
    id: "smart-posture",
    number: "07",
    name: "Smart Posture",
    category: "HealthTech · Mobile App",
    overview: "Spine posture monitoring app with real-time sensor analytics, animated feedback, and ergonomic tracking.",
    problem: "Desk workers suffer repetitive strain injury because posture decay happens invisibly.",
    architecture: "Sensor hardware pipeline syncing with Firebase Realtime Database and Flutter UI animations.",
    stack: ["Flutter", "Dart", "Firebase Realtime DB"],
    impact: "Delivered kind, non-intrusive micro-feedback that improved ergonomics across study participants.",
    accentGradient: "from-emerald-500/20 to-teal-500/15",
    codeUrl: "https://github.com/MukulMBR/Smart-Posture",
    caseStudySlug: "smart-posture",
    isFeatured: true,
  },
  {
    id: "telegram-gemini-bot",
    number: "08",
    name: "Telegram Gemini AI Bot",
    category: "AI Automation · Chatbot",
    overview: "Always-on multi-modal conversational AI assistant operating within Telegram messenger.",
    problem: "Users needed instant access to vision analysis and code generation inside their primary messaging app.",
    architecture: "Webhook-driven serverless event handler syncing with Google Gemini Vision API.",
    stack: ["Node.js", "Telegram Bot API", "Gemini Pro"],
    impact: "Handled 1,000+ automated community queries with zero downtime.",
    accentGradient: "from-cyan-500/20 to-violet-500/15",
    codeUrl: "https://github.com/MukulMBR/Telegram-Gemini-Bot",
    caseStudySlug: "telegram-gemini-bot",
  },
  {
    id: "bdm-travels",
    number: "09",
    name: "BDM Travels",
    category: "TravelTech · Mobile",
    overview: "Mobile-first itinerary planning, hotel booking, and curated tour package discovery engine.",
    problem: "Tourists struggled with disjointed travel reservations across different local travel agents.",
    architecture: "Flutter cross-platform app with Firestore normalized collections and cached offline maps.",
    stack: ["Flutter", "Dart", "Firebase Firestore"],
    impact: "Streamlined multi-city tour bookings with one-tap digital ticketing.",
    accentGradient: "from-pink-500/20 to-violet-500/15",
  },
  {
    id: "coupons-app",
    number: "10",
    name: "Coupons App",
    category: "FinTech & Deals · Mobile",
    overview: "Curated deal discovery app aggregating verified discount vouchers, expiry alerts, and cashback.",
    problem: "Consumers miss massive savings because coupons are scattered across hundreds of email newsletters.",
    architecture: "Categorized coupon feed with auto-expiring voucher listeners and push notification alerts.",
    stack: ["Flutter", "Firebase Auth", "Cloud Functions"],
    impact: "Saved users thousands of rupees through timely flash deal notifications.",
    accentGradient: "from-amber-500/20 to-rose-500/15",
    codeUrl: "https://github.com/MukulMBR/Coupons-App",
  },
  {
    id: "water-level-monitor",
    number: "11",
    name: "IoT Water Level Monitor",
    category: "IoT & Smart Cities",
    overview: "Remote tank telemetry dashboard measuring live water volumes with automated pump shut-off.",
    problem: "Water tank overflow damages buildings and wastes thousands of liters of clean water daily.",
    architecture: "Ultrasonic sensor + ESP8266 microcontroller streaming to Firebase Realtime DB and dashboard.",
    stack: ["C++ / ESP8266", "Firebase", "Web Dashboard"],
    impact: "Prevented 100% of overflow spills across monitored tanks with automated safety cut-offs.",
    accentGradient: "from-teal-500/20 to-cyan-500/15",
    codeUrl: "https://github.com/MukulMBR/Water-Level-Monitor",
  },
  {
    id: "asthachamma",
    number: "12",
    name: "Asthachamma Cultural Portal",
    category: "Culture & EdTech",
    overview: "Traditional Indian board game and cultural lore resurrected with modern interactive web physics.",
    problem: "Historic Indian games and folklore are fading among younger digital-first generations.",
    architecture: "Custom HTML5 Canvas dice physics and responsive board state machine.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    impact: "Preserved authentic traditional gaming rules in an accessible, zero-install web application.",
    accentGradient: "from-purple-500/20 to-pink-500/15",
    codeUrl: "https://github.com/MukulMBR/Asthachamma",
  },
];

/* ================== CORE EXPERTISE DOMAINS ================== */
export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    iconName: "Code2",
    headline: "High-Performance, Fluid Interfaces",
    blurb: "Architecting buttery-smooth 60fps web apps with React 19, Angular, TypeScript, and modern styling tokens.",
    technologies: ["React 19", "Angular", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Vite", "TanStack Router"],
  },
  {
    id: "mobile-iot",
    title: "Mobile & Cross-Platform",
    iconName: "Smartphone",
    headline: "Offline-First Mobile & Sensor Apps",
    blurb: "Building responsive cross-platform Flutter apps with hardware sensor streams, offline caching, and realtime sync.",
    technologies: ["Flutter", "Dart", "Firebase Auth", "Cloud Functions", "Device Sensors", "Leaflet JS"],
  },
  {
    id: "backend-cloud",
    title: "Backend & Realtime Cloud",
    iconName: "Server",
    headline: "Scalable APIs & Event-Driven Pipelines",
    blurb: "Constructing low-latency microservices, WebSockets, and real-time database synchronizations that scale gracefully.",
    technologies: ["Node.js", "Spring Boot", "Firebase Realtime DB", "Firestore", "WebSockets", "REST APIs"],
  },
  {
    id: "ai-systems",
    title: "AI Integration & Agents",
    iconName: "Brain",
    headline: "Applied Machine Intelligence",
    blurb: "Integrating Gemini multi-modal models, prompt engineering pipelines, autonomous agents, and speech recognition.",
    technologies: ["Gemini 1.5/2.0 API", "SpeechRecognition", "Agentic Workflows", "Structured Schema Extraction", "Python"],
  },
];

/* ================== EVOLUTION TIMELINE ================== */
export const TIMELINE_MILESTONES: MilestoneItem[] = [
  {
    period: "2025 — Present",
    title: "Production Web & AI Systems",
    subtitle: "Healthcare, Commerce & Voice AI",
    description: "Engineered full-stack web portals, an AI product blueprinting engine (Emergent), and low-latency speech-to-speech voice assistants.",
    tag: "AI & Web",
  },
  {
    period: "2024 — 2025",
    title: "Smart Posture & IoT Transit Radar",
    subtitle: "Mobile Sensors & Realtime Streams",
    description: "Shipped Flutter apps with live sensor analytics alongside Node.js live bus telemetry tracking platforms.",
    tag: "Full-Stack & IoT",
  },
  {
    period: "Foundation",
    title: "Deep Frontend & Architectural Mastery",
    subtitle: "React, Angular, TypeScript & Spring Boot",
    description: "Built scalable enterprise web portals, component systems, authentication workflows, and robust REST APIs.",
    tag: "Foundation",
  },
];

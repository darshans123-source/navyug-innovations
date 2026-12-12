// Seed content for the portfolio, applied once by the `seedSite` action.
// Sources: the verbatim build brief (services, process, pricing, FAQs) and
// the developer's real projects recorded in his standing notes. Business
// renamed to Navyug Innovations on 2026-12-01 at the owner's direction,
// with the tagline from his supplied logo ("Dream • Build • Grow") and the
// full project list (SEED_PROJECTS = his chosen six-project showcase;
// ALL_PROJECTS adds the rest of his real delivered work). No invented
// clients, prices, or testimonials. On 2026-12-01 the owner directed that
// his personal name no longer appear on the site: the public identity is
// the role "Founder" (developerName below), and the team is presented by
// role only — Founder, Deploy Engineer, Digital Marketing.

export const DEFAULT_SETTINGS: Record<string, string> = {
  businessName: "Navyug Innovations",
  developerName: "Founder",
  developerRole: "Web Developer & Digital Solutions Specialist",
  tagline: "Dream • Build • Grow",
  email: "",
  phone: "",
  // The owner's own number, given by him on 2026-11-24 for the WhatsApp button.
  whatsapp: "+91 63621 53234",
  linkedin: "https://www.linkedin.com/in/darshan-a89792238/",
  instagram: "https://www.instagram.com/mr_darshan._18",
  github: "https://github.com/darshans123-source",
  location: "Raichur, Karnataka, India",
  availableForProjects: "true",
  experienceNote: "",
  starterPrice: "",
  professionalPrice: "",
  premiumPrice: "",
  footerBlurb:
    "We design and develop modern websites and intelligent digital solutions that help businesses grow, connect with customers and stand out online.",
};

export type SeedProject = {
  name: string;
  category: "business" | "education" | "ecommerce" | "webapp" | "ai";
  description: string;
  stack: string;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  sortOrder: number;
};

// The showcase lineup the owner picked on 2026-11-24, in his order:
// 1 KrishiSmart AI, 2 TB Quest, 3 AegisAI, 4 NEXUS AI, 5 Gramin Smart GP,
// 6 Dheemahi. Exactly these six projects are shown.
export const SEED_PROJECTS: SeedProject[] = [
  {
    name: "KrishiSmart AI",
    category: "ai",
    description:
      "Smart farming platform with an AI copilot chat in English, Kannada and Hindi, crop management across an 88-crop catalogue, plant vision analysis, and a government schemes application flow.",
    stack: "React, TypeScript, Gemini AI, Supabase",
    liveUrl: "https://krishismart-ai-by-darshan.vercel.app/",
    githubUrl: "https://github.com/darshans123-source/krishismart-fd",
    featured: true,
    sortOrder: 1,
  },
  {
    name: "TB Quest",
    category: "education",
    description:
      "Gamified TB diagnostic learning platform for a skill development centre: a 50-question Snakes & Ladders board, diagnostic case levels, XP and badges, built from faculty-supplied content.",
    stack: "React, TypeScript, Node.js, Supabase",
    liveUrl: "https://tb-quest-sdc-024.vercel.app/",
    githubUrl: "https://github.com/darshans123-source/tb-quest-026",
    featured: false,
    sortOrder: 2,
  },
  {
    name: "AegisAI — Emergency AI Bot",
    category: "ai",
    description:
      "Emergency decision-support experience with four specialist agents (medical, fire & hazard, law enforcement, disaster logistics), voice interaction and multilingual support in four languages.",
    stack: "React, TypeScript, OpenRouter, Gemini AI",
    liveUrl: "https://emergency-ai-bot.vercel.app/splash",
    githubUrl: null,
    featured: false,
    sortOrder: 3,
  },
  {
    name: "NEXUS AI",
    category: "ai",
    description:
      "Unified enterprise document intelligence and autonomous research platform: multi-source agentic RAG with planner–retriever–verifier pipeline, citation-backed answers and an arXiv curator.",
    stack: "FastAPI, LlamaIndex, React, Qdrant",
    liveUrl: null,
    githubUrl: "https://github.com/darshans123-source/NEXUS-AI",
    featured: false,
    sortOrder: 4,
  },
  {
    name: "Gramin Smart GP",
    category: "webapp",
    description:
      "Kannada-first smart Gram Panchayat platform built for the Build for Kalyan Karnataka Buildathon: villagers report a problem with photo and GPS in about 30 seconds, track it until it is fixed, and see Panchayat works, Gram Sabha notices and schemes like PM-KISAN and MGNREGA on a public board.",
    stack: "React, Vite PWA, Supabase, Gemini AI",
    liveUrl: "https://gramin-darshan-dev.vercel.app/",
    githubUrl: null,
    featured: false,
    sortOrder: 5,
  },
  {
    name: "Dheemahi Therapy and Schooling Academy",
    category: "education",
    description:
      "Bilingual (English/Kannada) academy website with a cinematic photo slider, video feed, gallery and admissions content for an occupational-therapy and schooling academy in Raichur.",
    stack: "HTML, CSS, JavaScript",
    liveUrl: "https://www.dheemahischoolingacademy.in/",
    githubUrl: "https://github.com/darshans123-source/dheemaia-academy-",
    featured: false,
    sortOrder: 6,
  },
];

// The owner's finished work only (2026-12-11): he directed "remove all
// other websites only keep which done" — Mr Calorie, HOTEL SRK (and its
// chicken image), TB Quest, NEXUS AI, Gramin Smart GP, EcoNidhi, Tea
// Toast, Cake Corner and Vedanta Academy were removed from the site.
// These seven, in his order, are the whole portfolio: Dheemahi,
// Vedantha College, Venkateshwara Cafe, SRK Fashion World & Gift
// Articles, Garuda Hotel, AegisAI and KrishiSmart AI. Entries carry
// only what is recorded about each build; Garuda Hotel has no live
// deploy recorded, so its card honestly shows demo-on-request.
export const ALL_PROJECTS: SeedProject[] = [
  {
    name: "Dheemahi Therapy and Schooling Academy",
    category: "education",
    description:
      "Bilingual (English/Kannada) academy website with a cinematic photo slider, video feed, gallery and admissions content for an occupational-therapy and schooling academy in Raichur.",
    stack: "HTML, CSS, JavaScript",
    liveUrl: "https://www.dheemahischoolingacademy.in/",
    githubUrl: "https://github.com/darshans123-source/dheemaia-academy-",
    featured: false,
    sortOrder: 1,
  },
  {
    name: "Vedantha College Digital Academic Management Platform",
    category: "education",
    description:
      "College website and academic management platform for PU Science and Degree courses (BCA, B.Com, BBA, BA) with Student, Staff and Admin portals, announcements, events and e-learning sections.",
    stack: "React, TypeScript, Google Sheets, Supabase",
    liveUrl: "https://vedantha-college-full-stack-website-zeta.vercel.app/",
    githubUrl: "https://github.com/darshans123-source/vedanta_college_website",
    featured: false,
    sortOrder: 2,
  },
  {
    name: "The Venkateshwara Cafe, Raichur",
    category: "business",
    description:
      "Cafe website with the full 115-item printed menu and exact prices across 15 sections, a photo for every item, cafe-favourite badges, and a sticky category bar for fast browsing on phones.",
    stack: "HTML, CSS, JavaScript",
    liveUrl: "https://venkateswaracafe.edgeone.dev/",
    githubUrl: null,
    featured: false,
    sortOrder: 3,
  },
  {
    name: "SRK Fashion World & Gift Articles, Raichur",
    category: "business",
    description:
      "Website for SRK Fashion World & Gift Articles, Raichur — 1-gram gold imitation jewellery, Monalisa beads and gifts, with real shop photos, a gallery and WhatsApp contact for enquiries.",
    stack: "Photo Gallery, WhatsApp Enquiries, Local SEO",
    liveUrl: "https://srk-fashion-world.edgeone.dev/",
    githubUrl: null,
    featured: false,
    sortOrder: 4,
  },
  {
    name: "Garuda Hotel, Raichur",
    category: "business",
    description:
      "Website for Garuda Hotel, Raichur — pure-veg tiffin and meals presented with real food photos, the menu and easy call and WhatsApp contact, made to turn local searches into visits.",
    stack: "Menu, Food Photography, WhatsApp Contact",
    liveUrl: null,
    githubUrl: null,
    featured: false,
    sortOrder: 5,
  },
  {
    name: "AegisAI — Emergency AI Bot",
    category: "ai",
    description:
      "Emergency decision-support experience with four specialist agents (medical, fire & hazard, law enforcement, disaster logistics), voice interaction and multilingual support in four languages.",
    stack: "React, TypeScript, OpenRouter, Gemini AI",
    liveUrl: "https://emergency-ai-bot.vercel.app/splash",
    githubUrl: null,
    featured: false,
    sortOrder: 6,
  },
  {
    name: "KrishiSmart AI",
    category: "ai",
    description:
      "Smart farming platform with an AI copilot chat in English, Kannada and Hindi, crop management across an 88-crop catalogue, plant vision analysis, and a government schemes application flow.",
    stack: "React, TypeScript, Gemini AI, Supabase",
    liveUrl: "https://krishismart-ai-by-darshan.vercel.app/",
    githubUrl: "https://github.com/darshans123-source/krishismart-fd",
    featured: true,
    sortOrder: 7,
  },
];

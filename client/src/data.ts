// Static editorial content from the project brief. Dynamic content
// (settings, projects, testimonials, enquiries) lives in the database and
// is served by server actions.

export const SERVICES = [
  {
    id: "business-websites",
    title: "Hotel, Restaurant & Business Websites",
    description:
      "Websites for hotels, restaurants, cafes and businesses — menus with real prices and photos, WhatsApp ordering and enquiry paths that turn visitors into customers.",
    features: [
      "Custom design matched to your brand",
      "Responsive on phone, tablet and desktop",
      "Menu, cart and WhatsApp ordering",
      "On-page SEO foundations",
    ],
    details:
      "A business website is often the first impression a customer gets. We plan the structure around your services and customers, design a clean premium interface, and build it to load fast and read well on every device — with clear calls to action so visitors can reach you in one tap.",
  },
  {
    id: "education-websites",
    title: "School and College Websites",
    description:
      "Educational websites with admission information, announcements and student-focused features.",
    features: [
      "Admissions information and enquiry forms",
      "Announcements and notice boards",
      "Gallery and event sections",
      "Easy content updates for staff",
    ],
    details:
      "Schools and colleges need to communicate with parents and students every day. We build education websites with clear admissions guidance, announcement sections, galleries and enquiry forms — structured so staff can share updates without technical help.",
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    description:
      "Online stores with product catalogues, shopping carts and payment integration.",
    features: [
      "Product catalogue and categories",
      "Shopping cart and checkout flow",
      "Payment gateway integration",
      "Order and inventory basics",
    ],
    details:
      "We build online stores that make buying simple: organised product catalogues, a smooth cart and checkout, and payment integration through trusted gateways. Your store is designed to look credible and work flawlessly on mobile, where most customers shop.",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Modern, user-friendly interfaces and professional visual experiences.",
    features: [
      "User research and journey mapping",
      "Wireframes and visual design",
      "Design systems and style guides",
      "Mobile-first interface design",
    ],
    details:
      "Good design is how a product feels, not just how it looks. We map the user journey first, then design interfaces that are intuitive, consistent and accessible — so your customers reach their goal without friction and your brand looks professional everywhere.",
  },
  {
    id: "ai-applications",
    title: "AI-Powered Applications",
    description:
      "Intelligent applications and AI-assisted business solutions.",
    features: [
      "AI chat and assistant features",
      "Image and document understanding",
      "Workflow automation",
      "Multilingual experiences",
    ],
    details:
      "From AI chat assistants that answer customer questions to tools that understand images and documents, we integrate modern AI carefully — with honest fallbacks when the AI is unsure, and interfaces that keep a human in control of important decisions.",
  },
  {
    id: "maintenance",
    title: "Website Maintenance",
    description:
      "Website updates, performance optimization, security and technical support.",
    features: [
      "Content and design updates",
      "Performance optimization",
      "Security checks and fixes",
      "Ongoing technical support",
    ],
    details:
      "A website needs care after launch. Maintenance covers content updates, speed and security improvements, and dependable technical support when something needs attention — agreed in advance, so there are no surprises.",
  },
] as const;

export const TECH_GROUPS = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    items: ["MongoDB", "Supabase"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Modern & Responsive Design",
    text: "Every layout is designed for phones first and refined for larger screens, so your site looks premium everywhere.",
  },
  {
    title: "Custom Solutions",
    text: "No off-the-shelf templates — your website is planned and built around your business, your content and your customers.",
  },
  {
    title: "Performance-Focused",
    text: "Fast load times and clean code are treated as features, because slow pages lose customers.",
  },
  {
    title: "User-Friendly Experiences",
    text: "Clear structure, readable type and obvious next steps make your site easy for anyone to use.",
  },
  {
    title: "Transparent Communication",
    text: "You always know what is being built, what it costs and what happens next — no jargon, no surprises.",
  },
  {
    title: "Reliable Delivery",
    text: "A clear four-step process with agreed milestones keeps your project moving from idea to launch.",
  },
  {
    title: "Ongoing Support",
    text: "After launch, agreed maintenance and support keep your website secure, updated and performing.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    text: "Understand client requirements, goals and business needs.",
  },
  {
    title: "Planning & Design",
    text: "Create project structure, wireframes and visual designs.",
  },
  {
    title: "Development",
    text: "Build, test and optimize the website.",
  },
  {
    title: "Launch & Support",
    text: "Deploy the website and provide agreed maintenance support.",
  },
] as const;

export type PricingTier = {
  id: "starter" | "professional" | "premium";
  name: string;
  audience: string;
  priceKey: "starterPrice" | "professionalPrice" | "premiumPrice";
  features: string[];
  highlighted?: boolean;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    audience: "For individuals and small businesses.",
    priceKey: "starterPrice",
    features: [
      "Responsive website",
      "Essential pages",
      "Contact form",
      "Basic SEO",
      "Deployment assistance",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    audience: "For growing businesses.",
    priceKey: "professionalPrice",
    highlighted: true,
    features: [
      "Custom design",
      "Multiple pages",
      "Advanced interactions",
      "SEO optimization",
      "Enquiry integration",
      "Performance optimization",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    audience: "For advanced business requirements.",
    priceKey: "premiumPrice",
    features: [
      "Custom website",
      "Advanced functionality",
      "Database integration",
      "Admin dashboard where required",
      "Third-party API integrations",
      "Deployment and agreed support",
    ],
  },
];

export const FAQS = [
  {
    q: "How long does website development take?",
    a: "It depends on the size and complexity of the project. A focused business website typically takes a few weeks from discovery to launch, while stores and custom applications take longer. After the discovery step you receive a clear timeline before any work begins.",
  },
  {
    q: "Do you develop custom websites?",
    a: "Yes. Every website is planned and built around your business, content and customers — not copied from a generic template. Custom development means the design, features and structure fit what you actually need.",
  },
  {
    q: "Are websites mobile responsive?",
    a: "Yes. Every website is designed mobile-first and tested on phones, tablets and desktops, so your visitors get a fast, readable experience on any device.",
  },
  {
    q: "Do you provide domain and hosting assistance?",
    a: "Yes, we help you choose and set up a domain name and hosting, and deploy your website for you. Domain, hosting and third-party service charges are billed by those providers and are separate from the development price.",
  },
  {
    q: "Can I update website content later?",
    a: "Yes. Where content changes often — announcements, galleries, menus — we structure the site so updates are straightforward, and we explain how everything works at handover. Maintenance support is also available if you prefer us to handle updates.",
  },
  {
    q: "Do you provide website maintenance?",
    a: "Yes. Maintenance covers content updates, performance optimization, security checks and technical support, agreed in advance so you know exactly what is included.",
  },
  {
    q: "How can I start a project?",
    a: "Send a project enquiry using the form on this page, or message on WhatsApp. We will discuss your requirements, goals and budget, then share a clear plan and quote before any work begins.",
  },
] as const;

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "business", label: "Business Websites" },
  { id: "education", label: "Education Websites" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "webapp", label: "Web Applications" },
  { id: "ai", label: "AI Projects" },
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  business: "Business Website",
  education: "Education Website",
  ecommerce: "E-commerce",
  webapp: "Web Application",
  ai: "AI Project",
};

// The 4-member team, named at the owner's direction: Darshan and
// B Kavya as Founders, Chethan (Deploy Engineer) and Anand (Digital
// Marketing). On 2026-12-11 Darshan first had every team image removed
// ("remove this image others only name"), then sent his portrait back
// with "Add founder darshan and make this image" and "Short" — so his
// card carries his name and a small round photo (Sections.tsx), the
// other three stay name-only with a small role icon, and all four
// cards are short and uniform: name, role, one short line. The copy
// describes only what each role genuinely does for a project.
export const TEAM_ROLES = [
  {
    id: "founder",
    name: "Darshan",
    role: "Founder",
    focus: "Design & Development",
    text: "Leads design and development for every project.",
  },
  {
    id: "kavya-founder",
    name: "B Kavya",
    role: "Founder",
    focus: "Strategy & Operations",
    text: "Leads strategy, planning and client operations.",
  },
  {
    id: "deploy-engineer",
    name: "Chethan",
    role: "Deploy Engineer",
    focus: "Launch, Hosting & Speed",
    text: "Launches, hosts and maintains every website.",
  },
  {
    id: "digital-marketing",
    name: "Anand",
    role: "Digital Marketing",
    focus: "SEO & Social Growth",
    text: "Helps customers find you through SEO and social.",
  },
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
  "Not sure yet",
] as const;

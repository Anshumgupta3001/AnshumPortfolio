// All site copy lives here. Components only render what this file exports.
// `icon` values are lucide-react icon names, mapped to components where used.

// Résumé PDF (built by `npm run resume`). Bump ?v= whenever the file changes so
// browsers and hosting caches never serve an old copy.
export const RESUME_URL = "/Anshum-Gupta-Resume.pdf?v=2026-12";
export const RESUME_FILENAME = "Anshum-Gupta-Resume.pdf";
export const UPWORK_URL = "https://www.upwork.com/freelancers/~0148025d873afeab51";

// ── Contact (copied unchanged from the original site) ─────────────────────
export const CONTACT = {
  email: "anshumgupta3001@gmail.com",
  phone: "+91-8595527781",
  linkedin: "https://linkedin.com/in/anshum-gupta-382b98231",
  github: "https://github.com/Anshumgupta3001",
};

export const CONTACT_ITEMS = [
  { icon: "Mail", label: "Email", value: "anshumgupta3001@gmail.com", href: "mailto:anshumgupta3001@gmail.com" },
  { icon: "Phone", label: "Phone", value: "+91-8595527781", href: "tel:+918595527781" },
  { icon: "Linkedin", label: "LinkedIn", value: "anshum-gupta", href: "https://linkedin.com/in/anshum-gupta-382b98231" },
  { icon: "Github", label: "GitHub", value: "Anshumgupta3001", href: "https://github.com/Anshumgupta3001" },
];

// ── Education (copied unchanged from the original site) ───────────────────
export const EDUCATION = [
  {
    icon: "GraduationCap",
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Panipat Institute of Engineering and Technology",
    period: "2020 – 2024",
    detail: "Bachelor's degree in Computer Science and Engineering.",
    highlight: true,
    badge: "Computer Science",
  },
  {
    icon: "BookOpen",
    degree: "Class XII — Science (PCM)",
    institution: "Saint Giri Sr. Sec. School, Delhi",
    period: "2019 – 2020",
    detail: "Senior Secondary education with Physics, Chemistry, and Mathematics.",
    highlight: false,
    badge: "PCM",
  },
  {
    icon: "Award",
    degree: "Class X",
    institution: "Saint Giri Sr. Sec. School, Delhi",
    period: "2017 – 2018",
    detail: "Secondary education.",
    highlight: false,
    badge: "Secondary",
  },
];

// ── Profile ───────────────────────────────────────────────────────────────
export const PROFILE = {
  name: "Anshum Gupta",
  firstName: "Anshum",
  lastName: "Gupta",
  initials: "AG",
  headline: "Senior AI & Full Stack Engineer",
  subline: "4+ startups built & shipped · Architecting scalable AI-powered products end to end",
  location: "Delhi, India",
  currently: "Senior Full Stack Developer @ Twisty Studios LLC",
  image: "/profile.webp",
  imageWidth: 1062,
  imageHeight: 1078,
  resume: RESUME_URL,
};

export const ROLES = ["AI & LLM Engineer", "Full Stack Developer (MERN)", "RAG & AI Agent Builder", "Cloud & DevOps Engineer"];

export const NAV = {
  links: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Experience", href: "#experience" },
    { label: "DevOps", href: "#devops" },
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Let's talk", href: "#contact" },
  resume: { label: "Résumé", menuLabel: "Download résumé" },
  openMenu: "Open menu",
  closeMenu: "Close menu",
};

export const PRELOADER = { name: "ANSHUM GUPTA" };

export const HERO = {
  chip: "Available for freelance projects",
  // "a" before consonant sounds, "an" before vowel sounds ("an AI & LLM Engineer").
  rolePrefix: { a: "I'm a", an: "I'm an" },
  explanation:
    "Senior AI & Full Stack Engineer with 4+ years of experience and 4+ startups shipped. I train and fine-tune AI models, build RAG pipelines and AI agents, develop scalable MERN platforms, and deploy everything on AWS — end to end.",
  primary: { label: "See my work", href: "#work" },
  secondary: { label: "Download résumé", href: RESUME_URL, download: RESUME_FILENAME },
  basedIn: "Based in Delhi, India",
  scroll: "Scroll to explore",
};

export const MARQUEE = ["AI & LLMs", "MODEL FINE-TUNING", "RAG PIPELINES", "VECTOR DBs", "AI AGENTS", "MERN STACK", "NEXT.JS", "AWS", "DOCKER", "DEVOPS"];
export const MARQUEE_SEPARATOR = "✦";

// ── (01) About ────────────────────────────────────────────────────────────
export const ABOUT = {
  resumeLink: "Download my résumé →",
  number: "01",
  label: "About",
  heading: "Engineer by craft, builder by instinct.",
  explanation:
    "I turn ideas into production software — whether it's an AI agent, a full ERP or a Shopify app used by real merchants.",
  hello: "Hello, I'm Anshum.",
  paragraphs: [
    "I'm a Senior AI & Full Stack Engineer based in Delhi. Over 4+ years I've worked on the core teams of an AI outbound platform, built a complete ERP from scratch and shipped Shopify apps to the App Store.",
    "I like owning products end to end — architecture, AI pipelines, frontend, backend and deployment.",
  ],
  photoChip: "Hi 👋",
  stats: [
    { value: "4+", label: "Years building" },
    { value: "4+", label: "Startups built & shipped" },
  ],
  clockSuffix: "IST",
  currentlyLabel: "Currently",
  stackLabel: "Stack",
  stack: ["OpenAI", "RAG", "React", "Next.js", "Node.js", "MongoDB", "AWS", "Docker"],
};

// ── (02) Services ─────────────────────────────────────────────────────────
export const SERVICES = {
  number: "02",
  label: "Services",
  heading: "What I build for you.",
  explanation: "Five ways I help startups and businesses — pick one, or combine them into a single product.",
  items: [
    {
      number: "01",
      icon: "Brain",
      title: "AI & LLM Engineering",
      desc: "From fine-tuned models to production AI agents: I build AI that does real work on your data.",
      bullets: ["Model training & fine-tuning", "RAG pipelines & vector databases", "AI agents & automations", "OpenAI / LLM API integration"],
    },
    {
      number: "02",
      icon: "Layers",
      title: "Full Stack (MERN)",
      desc: "Scalable SaaS, dashboards and platforms built with MongoDB, Express, React, Node.js and Next.js.",
      bullets: ["SaaS & multi-tenant apps", "ERPs & admin dashboards", "Chrome extensions & screen recording", "React Native mobile apps"],
    },
    {
      number: "03",
      icon: "Cloud",
      title: "Cloud, DevOps & Hosting",
      desc: "I deploy, host and run production apps on AWS with reliable, secure infrastructure.",
      bullets: ["AWS EC2 hosting", "Docker & CI/CD", "Nginx, SSL & Cloudflare DNS", "Multi-app server management"],
    },
    {
      number: "04",
      icon: "ShoppingBag",
      title: "E-commerce & Integrations",
      desc: "Shopify apps, payment flows and the integrations your business runs on.",
      bullets: ["Shopify apps", "Razorpay subscriptions", "HubSpot, Apollo, Gmail API", "Webhooks & automation"],
    },
    {
      number: "05",
      icon: "TrendingUp",
      title: "Growth & Automation",
      desc: "I don't just build products; I help them get users.",
      bullets: [
        "Cold email infrastructure & campaigns",
        "Domain, deliverability & spam-score fixes",
        "Programmatic Google Ads campaigns",
        "DNS, redirects & Cloudflare setup",
      ],
    },
  ],
};

// ── (03) Packages ─────────────────────────────────────────────────────────
// Every "Start this project" button links to UPWORK_URL.
export const PACKAGES = {
  number: "03",
  label: "Packages",
  heading: "Ready-to-start packages.",
  explanation: "Fixed-scope projects with clear deliverables — pick one, or tell me what you need and I'll quote it.",
  pricePrefix: "from",
  popularLabel: "Most popular",
  cta: "Start this project",
  bulletMarker: "→",
  items: [
    {
      title: "AI Chatbot on Your Documents (RAG)",
      price: "$150",
      delivery: "5–14 days",
      popular: false,
      bullets: [
        "Chat grounded in your PDFs, docs or site",
        "Source citations, no made-up answers",
        "Web page or embeddable widget",
        "Deployed securely",
      ],
    },
    {
      title: "AI Features in Your Web App",
      price: "$50",
      delivery: "2–7 days",
      popular: true,
      bullets: [
        "OpenAI, Gemini or Claude integration",
        "Summaries, classification, extraction",
        "Streaming, loading & error handling",
        "API keys kept server-side",
      ],
    },
    {
      title: "Deploy Your App on AWS",
      price: "$60",
      delivery: "2–5 days",
      popular: false,
      bullets: [
        "AWS EC2 + Nginx + Docker/PM2",
        "Custom domain, Cloudflare & SSL",
        "CI/CD auto-deploy (optional)",
        "Handover docs",
      ],
    },
  ],
};

// ── (04) Experience ───────────────────────────────────────────────────────
export const EXPERIENCE = {
  number: "04",
  label: "Experience",
  heading: "Where I've built things.",
  explanation: "From an AI outbound startup to a full ERP and a Shopify agency — here's the path.",
  bulletMarker: "→",
  roles: [
    {
      company: "Twisty Studios LLC",
      role: "Senior AI & Full Stack Engineer",
      dates: "Mar 2026 – Present",
      location: "Gurugram, India",
      mode: "Hybrid",
      summary: "Leading development of AI products, MERN platforms and cloud infrastructure for clients and in-house products.",
      bullets: [
        "Train and fine-tune AI models on custom datasets",
        "Build RAG pipelines with vector databases and AI automations with OpenAI APIs, including a ChatGPT Ads product feed sync tool",
        "Build full stack web apps, dashboards and SaaS with MongoDB, Express, React, Node.js and Next.js",
        "Built Glooin, a screen recording and async video platform (a Loom alternative)",
        "Built screen-recording bug reporting and video review apps for online stores",
        "Built a 3D product personalizer and live metal-price dashboards",
        "Host and deploy apps on AWS EC2 with Docker, Nginx, Cloudflare and SSL",
        "Built Shopify apps, including Bug Recorder on the Shopify App Store",
      ],
      tags: ["OpenAI", "Fine-tuning", "RAG", "Vector DBs", "MERN", "Next.js", "AWS", "Docker"],
    },
    {
      company: "GTMVantage",
      role: "Full Stack & AI Developer",
      dates: "Apr 2025 – Mar 2026",
      location: "Delhi, India",
      mode: "Hybrid",
      summary: "Core team member on an AI-powered platform for hyper-personalized outbound and go-to-market intelligence.",
      bullets: [
        "Built LLM-powered features with OpenAI GPT models to generate personalized outreach at scale",
        "Fine-tuned and trained LLMs on sales data to improve relevance and reply rates",
        "Built RAG pipelines with vector databases and AI agents for research, writing and follow-ups",
        "Built lead enrichment, web scraping and email automation (sequences, scheduling, deliverability)",
        "Integrated HubSpot, Apollo and the Gmail API; built job queues for large-scale generation",
        "Set up Razorpay subscription billing; deployed on AWS with Docker and CI/CD",
      ],
      tags: ["OpenAI", "LLMs", "RAG", "AI Agents", "Python", "Node.js", "AWS"],
    },
    {
      company: "DNS GROUP",
      role: "Full Stack Developer",
      dates: "Apr 2024 – Apr 2025",
      location: "Delhi, India",
      mode: "On-site",
      summary: "Core developer on Besto, a large-scale ERP built from scratch.",
      bullets: [
        "Built finance, HR and operations modules for a complete ERP",
        "Developed 40+ reusable modular components",
        "Optimized SQL queries and database design, improving performance by 30%",
        "Implemented RBAC, multi-level approval workflows and dashboards with PDF/Excel export",
        "Mentored interns through code reviews and task planning",
      ],
      tags: ["React", "Node.js", "SQL", "RBAC"],
    },
    {
      company: "All Friends Studio",
      role: "Full Stack Developer Intern",
      dates: "Oct 2023 – Apr 2024",
      location: "Gurugram, India",
      mode: "On-site",
      summary: "Built frontend and backend features for client web applications.",
      bullets: [],
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      company: "Cosmic Technology Inc",
      role: "Frontend Developer Intern",
      dates: "Feb 2023 – Jul 2023",
      location: "Remote",
      mode: "",
      summary: "Built responsive interfaces and reusable UI components.",
      bullets: [],
      tags: ["React", "JavaScript", "CSS"],
    },
  ],
};

// ── (05) Cloud & DevOps ───────────────────────────────────────────────────
export const DEVOPS = {
  number: "05",
  label: "Cloud & DevOps",
  heading: "Built, shipped and hosted.",
  explanation: "I don't stop at code — I deploy and run production apps on AWS, from server setup to domains, SSL and CI/CD.",
  pipeline: {
    // `note` is shown in brackets after the label, e.g. "Build (Docker)".
    steps: [
      { label: "Code", note: "" },
      { label: "Build", note: "Docker" },
      { label: "CI/CD", note: "" },
      { label: "AWS EC2", note: "" },
      { label: "Live", note: "Cloudflare + SSL" },
    ],
    caption: "Every app I build ships to production on infrastructure I set up and manage.",
  },
  hosting: {
    title: "Hosting",
    items: ["AWS EC2", "Docker", "Nginx", "PM2-style process management", "Cloudflare DNS", "SSL"],
  },
  delivery: {
    title: "Delivery",
    items: ["CI/CD pipelines", "Environment management", "Custom domains & subdomains", "Zero-downtime deploys"],
  },
  cloud: ["AWS", "EC2", "Docker", "Nginx", "Linux", "Cloudflare", "CI/CD", "GitHub", "SSL", "DNS", "Node.js", "MongoDB"],
  deployed: { value: 10, suffix: "+", label: "Apps deployed & hosted" },
  primaryCloud: { value: "AWS", label: "Primary cloud" },
  security: {
    title: "Security",
    items: ["Auth & JWT", "Role-based access", "SSL everywhere", "Secure webhooks"],
  },
};

// ── (06) Selected work ────────────────────────────────────────────────────
// Set `image` to a path like "/work/gtmvantage.jpg" (file in public/work/) to
// replace the generated gradient panel with a screenshot.
export const WORK = {
  number: "06",
  label: "Selected work",
  heading: "Selected work.",
  explanation: "Products I've built — the problem, what I built and the impact.",
  alsoBuilt: {
    lead: "Also built: 9 Shopify apps",
    apps: [
      "Bug Recorder (App Store)",
      "Bundlyx",
      "Survey",
      "Announcement Bar",
      "Checkout Delivery",
      "Shipping Insurance",
      "Buy Again",
      "Metal Pricing",
      "Tax Reco",
    ],
  },
  labels: {
    problem: "Problem",
    solution: "What I built",
    impact: "Impact",
    live: "Visit live ↗",
    code: "Code",
  },
  projects: [
    {
      number: "01",
      name: "GTMVantage",
      category: "AI & LLM",
      problem: "Sales teams can't personalize outreach at scale.",
      solution: "An AI platform that researches prospects, writes hyper-personalized messages with LLMs and runs automated sequences.",
      impact: ["LLM outreach at scale", "AI research agents", "RAG grounded in real data"],
      tech: ["OpenAI", "RAG", "AI Agents", "Python", "Node.js", "AWS"],
      live: "https://gtmvantage.com",
      image: "",
      colors: ["#FF5A1F", "#FFB23F"],
    },
    {
      number: "02",
      name: "Letter From Heart",
      category: "Full Stack · End to end",
      problem: "People want a meaningful way to send heartfelt letters online.",
      solution:
        "A complete MERN platform I designed, built, deployed and marketed on my own — from the letter composer and delivery flow to hosting and cold-email growth campaigns.",
      impact: ["Built solo, end to end", "Live in production", "Own growth & outreach engine"],
      tech: ["MongoDB", "Express", "React", "Node.js", "AWS", "Cloudflare"],
      live: "https://letterfromheart.com",
      image: "",
      colors: ["#FF5A1F", "#FFB23F"],
    },
    {
      number: "03",
      name: "Glooin",
      category: "Product",
      problem: "Teams waste time in meetings explaining things a video could show.",
      solution: "A Chrome extension for screen recording, screenshots and async video — a Loom alternative.",
      impact: ["Screen + camera recording", "Instant share links", "Screenshots"],
      tech: ["Chrome Extension", "React", "Node.js", "MongoDB", "AWS"],
      live: "https://glooin.com",
      image: "",
      colors: ["#FFB23F", "#FFE8DD"],
    },
    {
      number: "04",
      name: "GSTWand / LegalWand",
      category: "AI & LLM",
      problem: "GST and legal documents are long and hard to search.",
      solution:
        "Legal and GST AI assistant that answers from Indian law data through a RAG pipeline, with every answer grounded in the source.",
      impact: ["Document ingestion & embeddings", "Grounded answers", "Chat UI"],
      tech: ["OpenAI", "RAG", "Vector DB", "Node.js", "React"],
      live: "",
      image: "",
      colors: ["#14110F", "#5A4A3F"],
    },
    {
      number: "05",
      name: "Besto ERP",
      category: "Full Stack",
      problem: "A growing business ran finance, HR and operations across disconnected tools.",
      solution: "A complete ERP built from scratch with RBAC, approvals and reporting.",
      impact: ["40+ modular components", "30% faster queries", "Multi-level approvals"],
      tech: ["React", "Node.js", "SQL"],
      live: "",
      image: "",
      colors: ["#2A2521", "#FF5A1F"],
    },
    {
      number: "06",
      name: "3D Product Personalizer",
      category: "Full Stack",
      problem: "Shoppers can't picture custom products before buying.",
      solution: "A real-time 3D personalizer where customers customize products (umbrellas, rings, hats) and see changes instantly.",
      impact: ["Real-time 3D preview", "Multiple product types", "Embeddable in stores"],
      tech: ["React", "Three.js", "Node.js"],
      live: "",
      image: "",
      colors: ["#FFB23F", "#FF5A1F"],
    },
  ],
  // "More projects" bento grid, shown after the horizontal scroll. `span` is
  // the number of desktop grid columns (out of 12).
  more: {
    heading: "More things I've built.",
    explanation: "Tools, products and experiments — from AI data feeds to Chrome extensions.",
    items: [
      {
        name: "ChatGPT Ads Product Feed Sync",
        category: "AI & Data",
        desc: "Converts a store catalog into a ChatGPT Ads product feed and syncs it over SFTP automatically.",
        tech: ["Next.js", "Node.js", "SFTP"],
        span: 6,
      },
      {
        name: "Gold & Silver Price Dashboard",
        category: "Data & APIs",
        desc: "Live precious-metal price dashboard comparing 6 price APIs side by side.",
        tech: ["React", "Node.js", "REST APIs"],
        span: 6,
      },
      {
        name: "3D Websites & Browser Games",
        category: "3D & AI",
        desc: "Scroll-driven 3D websites and browser games built from AI-generated 3D models, with a site switcher.",
        tech: ["Vite", "Three.js", "AI 3D"],
        span: 4,
      },
      {
        name: "PeopleGrid HRMS",
        category: "SaaS",
        desc: "Multi-tenant HRMS with a MERN web app and a React Native mobile app.",
        tech: ["MERN", "React Native", "Expo"],
        span: 4,
      },
      {
        name: "Record a Review",
        category: "Product",
        desc: "Shoppers record video reviews with camera and mic directly on the store.",
        tech: ["React", "Node.js", "MediaRecorder"],
        span: 4,
      },
      {
        name: "Sip Stickers",
        category: "Chrome Extension",
        desc: "Sticker-style reminders for water, stretching and eye rest.",
        tech: ["Chrome Extension", "JavaScript"],
        span: 4,
      },
      {
        name: "Twisty Studios Website",
        category: "Web",
        desc: "Agency website built with Next.js.",
        tech: ["Next.js", "Tailwind"],
        span: 4,
      },
      {
        name: "Shopify Orders Data & Dashboards",
        category: "Data",
        desc: "Exports store orders into dashboards, production reports and tax reconciliation.",
        tech: ["Node.js", "Express", "Shopify Admin API"],
        span: 4,
      },
    ],
  },
  clients: {
    label: "Client work",
    line: "Stores and brands I've built for:",
    separator: "✦",
    names: [
      "TrophySmack",
      "Blue Ribbon Saddlery",
      "Incredible Cookies",
      "Sheridan Saddle Co.",
      "JOYIE",
      "Wedding Wines",
      "Twisty Studios",
    ],
  },
};

// ── (07) Skills ───────────────────────────────────────────────────────────
// The first group is the large "AI & LLM toolkit" tile; E-commerce goes last.
export const SKILLS = {
  number: "07",
  label: "Skills",
  heading: "My toolkit.",
  explanation: "The languages, frameworks and platforms I use to ship — AI first, full stack always.",
  countLabel: "tools",
  groups: [
    {
      name: "AI & LLM toolkit",
      items: [
        "OpenAI API",
        "GPT Models",
        "LLM Fine-tuning",
        "Model Training",
        "Embeddings",
        "RAG",
        "Vector Databases",
        "AI Agents",
        "Prompt Engineering",
        "Web Scraping",
        "Hugging Face",
        "Claude Code",
        "AI-assisted 3D (Tripo)",
      ],
    },
    {
      name: "Full Stack",
      items: [
        "React",
        "Next.js",
        "JavaScript",
        "Tailwind CSS",
        "Three.js",
        "GSAP",
        "React Native",
        "Expo",
        "Node.js",
        "Express",
        "Python",
        "REST APIs",
        "Webhooks",
        "Job Queues",
      ],
    },
    { name: "Cloud & DevOps", items: ["AWS EC2", "Docker", "Nginx", "Linux", "CI/CD", "Cloudflare", "SSL", "DNS"] },
    { name: "Databases", items: ["MongoDB", "SQL", "Vector DBs"] },
    { name: "Security", items: ["JWT", "OAuth", "RBAC", "SSL", "Secure Webhooks"] },
    { name: "Integrations", items: ["HubSpot", "Apollo", "Gmail API", "Razorpay"] },
    {
      name: "Growth & Marketing Tech",
      items: ["Cold Email Infrastructure", "Email Deliverability", "SalesBlink", "Google Ads", "SEO Basics", "DNS & Domains"],
    },
    { name: "E-commerce", items: ["Shopify", "Liquid", "Shopify Functions"] },
  ],
};

// ── (08) Impact ───────────────────────────────────────────────────────────
export const IMPACT = {
  number: "08",
  label: "Impact",
  heading: "Numbers that matter.",
  explanation: "A quick snapshot of what I've delivered so far.",
  stats: [
    { value: 4, suffix: "+", label: "Years building" },
    { value: 20, suffix: "+", label: "Projects shipped" },
    { value: 10, suffix: "+", label: "Apps deployed on AWS" },
    { value: 9, suffix: "", label: "Shopify apps" },
    { value: 6, suffix: "+", label: "Client brands" },
    { value: 40, suffix: "+", label: "ERP components" },
  ],
};

// ── (09) Process ──────────────────────────────────────────────────────────
export const PROCESS = {
  number: "09",
  label: "Process",
  heading: "How I work.",
  explanation: "A clear, transparent process so you always know what's happening.",
  steps: [
    { title: "Discover", desc: "We define the problem, users and success metrics before writing code." },
    { title: "Design & Architect", desc: "I plan the data model, AI pipeline and system architecture for scale." },
    { title: "Build & Ship", desc: "Fast iterations with regular video walkthroughs so you always see progress." },
    { title: "Launch & Support", desc: "Deployment, monitoring and improvements after launch." },
  ],
};

// ── (10) Education ────────────────────────────────────────────────────────
export const EDUCATION_SECTION = {
  number: "10",
  label: "Education",
  heading: "Education.",
  explanation: "Where my foundations come from.",
};

// ── (11) FAQ ──────────────────────────────────────────────────────────────
export const FAQ = {
  number: "11",
  label: "FAQ",
  heading: "Questions clients ask.",
  explanation: "Quick answers before we talk.",
  items: [
    {
      question: "How do we start?",
      answer:
        "Send me a message on Upwork or email with what you want to build. I'll reply with a clear plan, timeline and estimate — usually within a few hours.",
    },
    {
      question: "Do you work hourly or fixed price?",
      answer: "Both. Small, well-defined tasks work best as fixed price; ongoing or evolving work works best hourly.",
    },
    {
      question: "Which AI models do you work with?",
      answer:
        "OpenAI, Claude and Gemini. I recommend the most cost-effective model for your use case and keep API keys secure on the server.",
    },
    {
      question: "Can you work with my existing codebase?",
      answer:
        "Yes. I regularly add features to existing Next.js, React and Node.js apps, keeping changes clean and matching your code style.",
    },
    {
      question: "Do you handle deployment?",
      answer:
        "Yes — I deploy and host apps on AWS with Docker, Nginx, Cloudflare and SSL, and hand over documentation so you're never stuck.",
    },
    {
      question: "How do you keep me updated?",
      answer: "Regular progress updates, often as short video walkthroughs, so you always see exactly where things stand.",
    },
  ],
};

// ── (12) Contact ──────────────────────────────────────────────────────────
export const CONTACT_SECTION = {
  number: "12",
  label: "Contact",
  headingLines: ["Let's build", "something great."],
  explanation:
    "Have an AI product, SaaS or Shopify app in mind? I'm available for freelance and contract work — let's talk.",
  resumeLabel: "Download résumé",
  upworkLabel: "Hire me on Upwork",
  copyHint: "Copy email address",
  copied: "Copied ✓",
};

export const CURSOR = { view: "VIEW" };

export const FOOTER = {
  resumeLabel: "Résumé",
  upworkLabel: "Upwork",
  backToTop: "Back to top ↑",
  wordmark: "ANSHUM",
};

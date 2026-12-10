export type PersonalProjectCategory = "Full Stack" | "Web Apps" | "Desktop & CLI";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  projects?: {
    name: string;
    context: string;
    points: string[];
  }[];
  stack: string[];
}

export interface PersonalProject {
  id: string;
  name: string;
  category: PersonalProjectCategory;
  subtitle: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const profile = {
  name: "Dony M Varkey",
  role: "Software Engineer",
  disciplines: ["Node.js", "React.js", "React Native"],
  location: "Alappuzha, Kerala, India",
  experienceSpan: "6 years 8 months",
  currentCompany: "DBiz AI Solutions Pvt. Ltd.",
  currentRole: "Senior Analyst - Mobile",
  headline: "Building fast, reliable products across web and mobile.",
  summary:
    "Results-driven Full Stack Developer with 6 years 8 months of experience building responsive web and mobile applications across transportation, sports booking, logistics, and ERP domains. Focused on clean architecture, resilient APIs, and responsive user experiences.",
  resumePath: "/dony_m_varkey.pdf",
  email: "donyvarkey@gmail.com",
  website: "https://donymvarkey.com/",
  websiteLabel: "donymvarkey.com",
  linkedin: "https://www.linkedin.com/in/donymvarkey/",
  linkedinLabel: "linkedin.com/in/donymvarkey",
  github: "https://github.com/donymvarkey",
  githubLabel: "github.com/donymvarkey",
};

export const navSections = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const highlightsAtAGlance = [
  { value: "6+ yrs", label: "Production web & mobile delivery" },
  { value: "5 teams", label: "Product & engineering organizations" },
  { value: "~30%", label: "Crash rate reduction on Qatar Rail" },
];

export const experiences: ExperienceItem[] = [
  {
    id: "dbiz",
    role: "Senior Analyst - Mobile",
    company: "DBiz AI Solutions Pvt. Ltd.",
    location: "Kochi, Kerala",
    period: "July 2026 – Present",
    current: true,
    summary:
      "Leading mobile engineering execution across cross-functional product squads with a focus on clean architecture and cross-platform reliability.",
    highlights: [
      "Collaborate with product managers, designers, backend engineers, and QA teams to deliver high-quality mobile solutions.",
      "Drive technical discussions and contribute to architectural decisions for scalable and maintainable applications.",
      "Ensure adherence to coding standards, best practices, and clean architecture principles.",
      "Optimize application performance, responsiveness, and reliability across Android and iOS platforms.",
    ],
    stack: ["React Native", "TypeScript", "iOS", "Android", "Clean Architecture"],
  },
  {
    id: "appstation",
    role: "Senior React Native Developer",
    company: "Appstation Pvt. Ltd.",
    location: "Trivandrum, Kerala",
    period: "Sep 2023 – June 2026",
    summary:
      "Promoted to Senior React Native Developer for delivering high-impact consumer apps across public transit and sports booking.",
    highlights: [
      "Promoted to Senior React Native Developer for outstanding contributions across multiple client products.",
    ],
    projects: [
      {
        name: "Qatar Rail",
        context: "Public transport smart card & commuter app (Kony Platform)",
        points: [
          "Contributed to development and maintenance enabling users to manage and recharge smart cards for Qatar's metro and tram systems.",
          "Integrated APIs using Foundry and collaborated with BAs on feature implementation.",
          "Fixed critical production bugs, reducing crash rate by ~30% and improving stability.",
        ],
      },
      {
        name: "BSporty",
        context: "Ground-up sports facility booking revamp",
        points: [
          "Implemented pixel-perfect UI from Figma designs using React Native.",
          "Integrated real-time chat with Firebase Firestore, significantly reducing load times and eliminating chat lag.",
          "Delivered smooth court booking workflows and collaborated closely with cross-functional teams.",
        ],
      },
    ],
    stack: ["React Native", "Kony / VoltMX Iris", "Foundry", "Firebase Firestore", "Figma"],
  },
  {
    id: "wingman",
    role: "Full Stack Developer",
    company: "Wingman Partners LLP",
    location: "Noida, Uttar Pradesh",
    period: "July 2022 – August 2023",
    summary:
      "Delivered distributed microservices backends, AWS serverless pipelines, admin dashboards, and mobile apps while mentoring a small dev team.",
    highlights: [
      "Led a small team of developers, enforced code quality through reviews, and coordinated with QA and PMs for timely releases.",
    ],
    projects: [
      {
        name: "Cobo",
        context: "Large-scale network management system",
        points: [
          "Implemented features and resolved production bugs across a distributed microservices architecture.",
          "Maintained a complex stack built on Node.js, PostgreSQL, MongoDB, Redis, and messaging queues.",
          "Collaborated with QA to validate fixes and expand test coverage.",
        ],
      },
      {
        name: "Qufree (In-House Product)",
        context: "Corporate food ordering & lunch queue platform",
        points: [
          "Designed microservices APIs in Node.js and PostgreSQL with AWS S3 signed URLs, SQS dataset parsing, and Lambda serverless tasks.",
          "Engineered the React.js Admin Panel and React Native mobile apps for customers and vendors from Figma.",
        ],
      },
    ],
    stack: [
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS S3 / SQS / Lambda",
      "React.js",
      "React Native",
    ],
  },
  {
    id: "certo",
    role: "Full Stack Developer",
    company: "Certo Exim",
    location: "Kochi, Kerala",
    period: "August 2021 – April 2022",
    summary:
      "Engineered core social networking services, authentication, search APIs, and React dashboards for film and entertainment professionals.",
    highlights: [
      "Built REST APIs with Node.js and MongoDB for authentication (JWT, sessions, refresh tokens), user management, and mutual-friends logic.",
      "Built optimized search APIs to improve query performance and responsiveness.",
      "Created and maintained client and admin dashboards using React.js and Redux.",
    ],
    stack: ["Node.js", "MongoDB", "React.js", "Redux", "JWT"],
  },
  {
    id: "fawzlabs",
    role: "Systems Engineer / Backend Developer",
    company: "Fawzlabs Pvt. Ltd.",
    location: "Kochi, Kerala",
    period: "April 2019 – Jan 2021",
    summary:
      "Built foundational backend architectures for educational ERP systems and real-time GPS fleet tracking platforms.",
    highlights: [
      "Designed database schemas and REST APIs for school ERP modules (attendance, grades, fee collection, staff records) with Redis caching and Excel/CSV pipelines.",
      "Built GPS logistics tracking APIs capturing real-time vehicle telemetry, historical route playback, and live map visualization.",
      "Supported QA teams during test cycles and managed smooth backend deployments.",
    ],
    stack: ["Node.js", "REST APIs", "Redis", "Excel / CSV Pipelines", "GPS Telemetry"],
  },
];

export const personalProjects: PersonalProject[] = [
  {
    id: "personal-drive",
    name: "Personal Drive",
    category: "Full Stack",
    subtitle: "Self-hosted private cloud storage",
    status: "Self-Hosted · Docker",
    summary:
      "A self-hosted personal cloud storage application keeping all files strictly on local storage without third-party cloud dependencies.",
    highlights: [
      "Built with Next.js 16 (App Router, standalone mode), strict TypeScript, PostgreSQL 16, and Prisma ORM v6.",
      "Implemented single-owner authentication via Auth.js v5 and schema-validated workflows with React Hook Form and Zod.",
      "Packaged with multi-stage Docker and Docker Compose orchestration for local deployment.",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Auth.js v5", "Tailwind CSS", "Docker"],
    repoUrl: "https://github.com/donymvarkey/personal-drive",
  },
  {
    id: "network-monitor",
    name: "Network Monitor",
    category: "Full Stack",
    subtitle: "Self-hosted network & topology platform",
    status: "Distributed System",
    summary:
      "A self-hosted home and small-office network monitoring platform combining a Next.js console with background workers, WebSockets, and a discovery agent.",
    highlights: [
      "Pairs a Next.js web application with a distributed background worker and real-time WebSocket event gateway.",
      "Includes pluggable router probes, a standalone discovery collector agent, and live topology/traffic tracking.",
      "Backed by Prisma, PostgreSQL, and Redis with Docker production deployment support.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Redis", "WebSockets", "Docker"],
    repoUrl: "https://github.com/donymvarkey/network-monitor",
  },
  {
    id: "expense-flow",
    name: "ExpenseFlow",
    category: "Web Apps",
    subtitle: "Offline-first personal finance PWA",
    status: "Live PWA",
    summary:
      "A mobile-first Progressive Web App for personal expense tracking that works offline using IndexedDB and syncs automatically when back online.",
    highlights: [
      "Built offline-first persistence with Dexie.js (IndexedDB) and Workbox PWA caching paired with Supabase sync.",
      "Designed a 5-second quick-add numpad flow, Recharts spending insights, and receipt OCR scanning via Tesseract.js.",
      "Uses React 19, TypeScript, TanStack Query, React Hook Form, and Zod validation.",
    ],
    stack: ["React 19", "TypeScript", "Supabase", "Dexie.js", "Workbox PWA", "Tesseract.js", "Tailwind CSS"],
    repoUrl: "https://github.com/donymvarkey/expense-flow",
    liveUrl: "https://expense-flow-self.vercel.app",
    liveLabel: "Open Live App",
  },
  {
    id: "hiretrack",
    name: "HireTrack",
    category: "Web Apps",
    subtitle: "Job application & interview tracker",
    status: "Live Web App",
    summary:
      "A clean job search and interview tracking platform with quick HR call logging, round timelines, overdue follow-up reminders, and analytics.",
    highlights: [
      "Implemented email/password authentication and row-level security using Supabase and PostgreSQL.",
      "Built interview round timelines, follow-up reminder alerts, status filtering, and Recharts dashboard summaries.",
      "Powered by React 19, Vite, TypeScript, TanStack Query, Zustand, and React Hook Form + Zod.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Supabase", "TanStack Query", "Zustand", "Tailwind CSS"],
    repoUrl: "https://github.com/donymvarkey/hiretrack",
    liveUrl: "https://hiretrack-six.vercel.app",
    liveLabel: "Open Live App",
  },
  {
    id: "side-cast",
    name: "SideCast",
    category: "Desktop & CLI",
    subtitle: "Android screen mirroring desktop app",
    status: "Electron App",
    summary:
      "A lightweight, local-first cross-platform desktop application to mirror and control Android devices over USB or Wi-Fi via ADB and scrcpy.",
    highlights: [
      "Supports real-time scrcpy screen mirroring and multi-device management with zero internet dependency.",
      "Adds configurable bitrate, resolution, and frame rate controls alongside instant screenshots and screen recording.",
      "Built with Electron, TypeScript, React, Tailwind CSS, and Radix UI primitives.",
    ],
    stack: ["Electron", "TypeScript", "React", "ADB", "scrcpy", "Radix UI", "Tailwind CSS"],
    repoUrl: "https://github.com/donymvarkey/side-cast",
  },
  {
    id: "create-mexn-app",
    name: "create-mexn-app",
    category: "Desktop & CLI",
    subtitle: "MongoDB-Express-Node scaffolding CLI",
    status: "npm Package",
    summary:
      "An open-source CLI tool published on npm to scaffold Node.js, Express, and MongoDB boilerplates from templates with fresh Git setup.",
    highlights: [
      "Interactive terminal prompts via @clack/prompts and fast template cloning powered by giget and cac.",
      "Supports CommonJS, ESM, TypeScript, and Swagger-ready backend templates.",
      "Automated npm release workflow via GitHub Actions with dedicated project documentation.",
    ],
    stack: ["TypeScript", "Node.js", "@clack/prompts", "cac", "giget", "GitHub Actions"],
    repoUrl: "https://github.com/donymvarkey/create-mexn-app",
    liveUrl: "https://donymvarkey.github.io/create-mexn-app/",
    liveLabel: "View Docs",
  },
  {
    id: "restly",
    name: "Restly",
    category: "Desktop & CLI",
    subtitle: "Desktop REST API testing client",
    status: "Electron App",
    summary:
      "A focused desktop REST API client built with React, Tailwind CSS, and shadcn/ui for executing HTTP endpoints and inspecting payloads.",
    highlights: [
      "Clean request builder and response viewer tailored for day-to-day local API testing.",
      "Built with React, TypeScript, Tailwind CSS, and shadcn/ui components packaged as a desktop app.",
    ],
    stack: ["Electron", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    repoUrl: "https://github.com/donymvarkey/restly",
  },
  {
    id: "node-rbac",
    name: "node-rbac",
    category: "Full Stack",
    subtitle: "Role-based access control REST API",
    status: "Open Source API",
    summary:
      "A structured Role-Based Access Control (RBAC) authentication and authorization system built with Node.js, Express, and MongoDB.",
    highlights: [
      "Implements login and registration endpoints alongside role-guarded Admin, Manager, and User routes.",
      "Secured with JWT authentication, bcryptjs password hashing, Helmet headers, CORS, and Winston logging.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Helmet", "Winston"],
    repoUrl: "https://github.com/donymvarkey/node-rbac",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React.js", "React Native", "Node.js", "Redux Toolkit", "TailwindCSS", "Shadcn UI"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Cloud & Platforms",
    items: ["AWS (S3, SQS, Lambda)", "VoltMX Iris", "Kony Platform", "Firebase Firestore"],
  },
  {
    title: "Tools & IDEs",
    items: ["Postman", "Xcode", "Android Studio", "Git", "Jira", "Confluence"],
  },
  {
    title: "Practices & Systems",
    items: [
      "Agile",
      "OOPs",
      "Modular & Scalable Architecture",
      "GitHub & Bitbucket",
      "Software Testing",
      "RHCSA System Admin",
    ],
  },
];

export const education = {
  degree: "B.Tech in Information Technology",
  institution: "Amal Jyothi College of Engineering, APJ Abdul Kalam Technological University",
  location: "Kerala",
  period: "2015 – 2019",
};

export const certifications: CertificationItem[] = [
  {
    title: "Certified Test Engineer",
    issuer: "Tech Masters, Trivandrum",
    year: "2021",
  },
  {
    title: "RedHat Certified System Administrator (RHCSA)",
    issuer: "IPSR Solutions, Kottayam",
    year: "2017",
  },
];

export const technicalWriting = [
  "Implementation of RBAC with Node.js",
  "Some useful Linux commands",
];

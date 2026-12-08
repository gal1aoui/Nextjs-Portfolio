import type { LocalizedProjectContent, ProjectId } from "./types";

export const projectContentEn: Record<ProjectId, LocalizedProjectContent> = {
  "ticket-management": {
    title: "Octopora",
    shortDescription:
      "An AI-assisted workspace connecting projects, tickets, sprints, communication, meetings, code, and time in one operational system.",
    fullDescription:
      "Octopora is a unified, AI-assisted workspace built for growing teams that need to replace fragmented project and collaboration tools. Its eleven connected modules bring projects, tickets, sprints, issues, calendars, messaging, help desk, native calls, time tracking, team management, and repository workflows into one shared operational record. Helpi AI understands that workspace context and prepares structured actions such as tickets, meetings, and issues, while coding agents connect delivery work directly to repositories, branches, logs, and commits.",
    role: "Founder & solo full-stack developer",
    highlights: [
      "11 connected modules in one workspace",
      "Helpi AI drafts tickets, meetings & issues",
      "Native WebRTC calls & real-time messaging",
      "Bilingual EN/FR on Supabase RLS",
    ],
    features: [
      "Connected projects, Kanban boards, milestones, ownership, and project health",
      "Markdown-first tickets with priorities, dependencies, comments, and full history",
      "Sprint planning, backlog refinement, progress tracking, and burndown insights",
      "Helpi AI action layer for drafting tickets, scheduling meetings, and reporting issues",
      "Repository workflows linking issues, branches, commits, pull requests, and coding agents",
      "Real-time channels, direct messages, help desk workflows, and native WebRTC calls",
      "Unified personal and project calendars with Google Calendar synchronization",
      "Built-in time tracking with live timers and personal or project breakdowns",
      "Team roles, granular permissions, project access, invitations, and workload visibility",
      "Live dashboards for milestones, delivery risks, notifications, and team activity",
      "Bilingual English and French experience backed by Supabase RLS and real-time data",
      "Free plan, with an optional pre-filled demo workspace at signup",
    ],
  },
  "9hiwa": {
    title: "9hiwa",
    shortDescription:
      "A real-time platform for Tunisian card games (Chkobba, Belote, Rami and W7ayda) on the web and Android, built around café culture.",
    fullDescription:
      "9hiwa brings the café card table online. Players join ranked tables, or private tables with friends, for Chkobba, Belote, Rami and W7ayda with full Tunisian rules, matchmaking, bots that fill empty seats, daily points, weekly podiums, reactions and a store. I designed and built the whole product: the Next.js web app, the Expo Android app, the rules engines and the real-time layer. I then moved it from a managed cloud to a self-hosted Supabase stack on a VPS with Docker, Caddy and a GitHub Actions deployment pipeline. Its public pages are written in Tunisian Derja, Arabic, French and English for local search.",
    role: "Founder, product designer & solo full-stack developer",
    highlights: [
      "4 Tunisian card games with full local rules",
      "Real-time ranked and private tables",
      "Web app + Android app (Expo)",
      "Self-hosted on a VPS with Docker and CI/CD",
    ],
    features: [
      "Chkobba, Belote, Rami and W7ayda with Tunisian rules and variants",
      "Ranked tables staking game points, with one matchmaking queue per game and table size",
      "Bots that fill empty seats, private tables for friends and a practice mode",
      "Daily points, rewarded ads, weekly top-3 podium awards and leaderboards",
      "Animated reactions, gifts, voiced characters and a store",
      "Real-time sync of rooms, turns, cards, scores and player presence",
      "Android app built with Expo and shipped through tag-driven CI builds",
      "Self-hosted Supabase on a VPS with Docker, Caddy, automated deploys and off-site backups",
      "Large automated test suite, including SQL tests for database rules and permissions",
      "Public pages in Tunisian Derja, Arabic, French and English for local SEO",
    ],
  },
  "9hiwa-coffee": {
    title: "9hiwa Coffee",
    shortDescription:
      "Café software for Tunisia: a QR menu on every table, orders straight to the counter, optional fidelity points and an owner app.",
    fullDescription:
      "9hiwa Coffee is the business side of 9hiwa: a SaaS that lets café owners open their café online in four steps. Customers scan the QR code on their table and order from their seat. Each order lands at the counter with its table number, survives short internet cuts, and can earn fidelity points that only matter inside a partner café. Owners run the menu, stock, floor plan, waiters and paid or unpaid tables from the web dashboard or from the Android owner app with push alerts, and every café gets a public page in a free directory of cafés across the Arab Maghreb. Plans cost 23 TND a month or 240 TND a year, with the first month free.",
    role: "Founder & solo full-stack developer",
    highlights: [
      "QR ordering with no app for customers",
      "Owner Android app with push alerts",
      "Self-serve signup, first month free",
      "Free directory of cafés across the Maghreb",
    ],
    features: [
      "Four-step onboarding: sign up, build the menu from suggested Tunisian café items, print the QR codes, take orders",
      "One QR code per table, all exported in a single printable PDF",
      "Orders arrive at the counter with their table: confirm, prepare, serve, mark who paid",
      "Orders wait and sync as soon as the café's internet is back",
      "Menu with photos, prices, stock and availability, plus a draggable floor plan",
      "Opt-in fidelity points granted at delivery and linked to the 9hiwa game",
      "Waiters join with a café code and check in on location",
      "Supervisor analytics and newsletter tools",
      "Android owner app: push alerts, menu on or off, tables and QR codes",
      "Public café pages with menu, prices and opening hours in a free Maghreb directory",
      "Interface in Tunisian Derja and English",
    ],
  },
  acta: {
    title: "Acta",
    shortDescription:
      "Legal AI for notaries and law firms: ask your files questions and get answers with the exact source page, draft letters, translate and anonymize.",
    fullDescription:
      "Acta is a document workspace for notary offices, lawyers and law firms. Teams add their files once. Acta reads and summarizes them, answers questions with the exact page it relied on, drafts follow-up letters from the office's own Word templates, translates legal documents and removes personal data before a document is shared. Around those tools it adds clients and cases, online appointments, team roles and a single dashboard, in English, French and German. Files stay private to the office, are encrypted in transit and are never used for training. I co-built Acta with Ala Baganne.",
    role: "Co-builder, in partnership with Ala Baganne",
    highlights: [
      "Every answer cites its source page",
      "Drafting from the office's Word templates",
      "Translation and anonymization built in",
      "EN, FR and DE, private by design",
    ],
    features: [
      "Question answering over the office's own files, with the source page for every answer",
      "Automatic reading and summaries of every uploaded document",
      "Follow-up letters drafted from a signed deed and the office's Word templates",
      "Legal translation of PDF and Word documents",
      "Anonymization to share a document without personal data",
      "Clients and cases, online appointments, team and roles, one dashboard",
      "Free public tools: anonymize, translate, summarize, number to words, PNG to PDF",
      "Private to each office, encrypted in transit, never used for model training",
      "Interface and content in English, French and German",
    ],
  },
  helpdot: {
    title: "Helpdot",
    shortDescription:
      "An AI chat bubble for small business websites that answers visitors from your own pages and files, in five languages, and turns missed questions into leads.",
    fullDescription:
      "Helpdot gives shops, restaurants, clinics, agencies and local services an AI assistant on their website in about five minutes. The owner pastes the website address, adds files and notes, and copies one line of code. The chat bubble then answers visitors from that content in Arabic, French, English, German or Dutch, in whichever language the visitor writes. Questions it cannot answer become leads with the visitor's email or phone, every chat is saved, and the widget matches the site's brand. I co-built Helpdot with Ala Baganne, and it runs on client sites I maintain, such as NGS Partners.",
    role: "Co-builder, in partnership with Ala Baganne",
    highlights: [
      "Live on a website in about five minutes",
      "Answers in 5 languages from your own content",
      "Missed questions become leads",
      "One line of code for any site builder",
    ],
    features: [
      "Reads the website's pages plus PDF, Word, Excel, PowerPoint, text and CSV files, scans and photos",
      "Answers in Arabic, French, English, German or Dutch, matching the visitor's language",
      "Asks for an email or phone number when it cannot answer, and saves it as a lead",
      "Saves every chat and flags the questions it could not answer",
      "Re-reads the website every week on paid plans",
      "One line of code, with guides for WordPress, Shopify, Wix, Webflow, Squarespace and plain HTML",
      "Five chat themes, brand color and left or right placement",
      "Answers only on the owner's own website",
    ],
  },
  menumate: {
    title: "MenuMate",
    shortDescription:
      "A restaurant SaaS for branded QR menus, real-time ordering, menu management, staff access, and multiple locations.",
    fullDescription:
      "MenuMate helps restaurants and cafés launch a branded digital menu and start receiving customer orders without requiring an app. Businesses can create menu categories and items, update pricing or availability instantly, generate table QR codes, manage dine-in and delivery requests, and operate multiple locations from one account. The platform combines a public mobile menu with an operational dashboard designed to modernize service while keeping setup simple for non-technical owners.",
    role: "Founder & solo full-stack developer",
    highlights: [
      "QR ordering with zero app download",
      "Multi-location management from one account",
      "Instant menu, price & availability updates",
      "Real-time order notifications",
    ],
    features: [
      "Branded public menu with a dedicated restaurant URL and generated QR codes",
      "Dine-in table orders and delivery requests submitted from customer phones",
      "Real-time order notifications and order-status management",
      "Instant updates for dishes, photos, prices, categories, and availability",
      "Staff roles, permissions, and multi-location restaurant management",
      "Custom branding, colors, themes, and responsive menu presentation",
      "Customer ratings and reviews for individual menu items",
      "PDF menu export and table-specific QR code generation",
      "Mobile-first experience requiring no customer application download",
    ],
  },
  "solarix-pro": {
    title: "SolarixPro",
    shortDescription:
      "A complete solar-operations platform combining CRM, field execution, project workflows, documents, and performance tracking.",
    fullDescription:
      "SolarixPro is a client platform designed to manage the full operational lifecycle of a solar-energy business. It connects commercial prospecting, customer records, installation projects, regulatory follow-up, business objectives, and document generation with a companion mobile application for field teams. I developed the Express and Prisma backend, the React web interface, and the React Native Expo application, then containerized and deployed the system to a VPS behind Nginx.",
    role: "Solo developer for backend, web, mobile and deployment",
    highlights: [
      "One typed API serving web + mobile",
      "Full lifecycle: CRM → installation → compliance",
      "Expo app for field technicians",
      "Dockerized VPS deployment behind Nginx",
    ],
    features: [
      "CRM for leads, customers, opportunities, and commercial follow-up",
      "End-to-end solar project and installation workflow management",
      "Commercial document generation and centralized customer records",
      "Regulatory and administrative follow-up for solar projects",
      "Business objectives, team performance, and operational dashboards",
      "React Native Expo application for technicians and field operations",
      "Typed REST API built with Express, Prisma, and PostgreSQL",
      "Dockerized production deployment on a VPS with Nginx reverse proxy",
    ],
  },
  "ngs-partners": {
    title: "NGS Partners",
    shortDescription:
      "A conversion-focused corporate website for a Swiss consultancy specializing in automotive sales, fleet management, and commercial performance.",
    fullDescription:
      "NGS Partners is a responsive corporate website created for a consulting client based in Nyon, Switzerland. The site presents four core areas of expertise (automotive dealerships, outsourced fleet management, business development and sales coaching) through clear service journeys, local-market positioning and direct consultation calls to action. The content architecture also supports thought leadership through field notes and dedicated pages for French-speaking Switzerland and France.",
    role: "Freelance web developer",
    highlights: [
      "4 expertise areas with dedicated journeys",
      "Local SEO across Romandie & France",
      "Consultation-driven lead-generation flow",
    ],
    features: [
      "Service architecture for automotive dealerships and commercial teams",
      "Dedicated outsourced fleet-management journey covering contracts, TCO, and reporting",
      "Business-development, sales training, and coaching landing pages",
      "Founder profile, consultancy positioning, and trust-building content",
      "Lead-generation contact flow with consultation-focused calls to action",
      "Blog and field notes supporting expertise and organic discovery",
      "Responsive navigation and layouts optimized for mobile and desktop",
      "Local SEO targeting Nyon, Geneva, Lausanne, French-speaking Switzerland, and France",
    ],
  },
  assistromande: {
    title: "AssistRomande",
    shortDescription:
      "A service website helping Swiss SMEs, craftspeople, and independent professionals outsource their administrative back office.",
    fullDescription:
      "AssistRomande is a lead-generation website developed for a Swiss client offering outsourced administrative assistance across French-speaking Switzerland. It turns a broad service offer (email management, invoices, quotations, scheduling, reminders, document organization and telephone reception) into a clear customer journey. The website emphasizes rapid onboarding, transparent packages, confidentiality, multilingual support, and locally targeted pages for major Swiss regions.",
    role: "Freelance web developer",
    highlights: [
      "Local landing pages for 5 Swiss regions",
      "Guided free-diagnostic lead form",
      "Support in French, English & Arabic",
    ],
    features: [
      "Clear service presentation for administrative and operational support",
      "Guided lead form for a free diagnostic and personalized estimate",
      "Dedicated pages for services, common client challenges, packages, and pricing",
      "Case studies, testimonials, FAQs, and trust-building conversion content",
      "Local landing pages for Geneva, Lausanne, Nyon, Fribourg, and Valais",
      "Confidentiality, NDA, response-time, and onboarding assurances",
      "French, English, and Arabic support highlighted throughout the journey",
      "Responsive, SEO-oriented interface for Swiss SMEs and independent professionals",
    ],
  },
  "boudokhane-doors": {
    title: "Boudokhane Doors",
    shortDescription:
      "Full-featured e-commerce platform for custom door ordering with real-time tracking and admin management.",
    fullDescription:
      "A specialized e-commerce platform built for a door manufacturing business, enabling customers to browse products, place custom dimension-based orders, and track them in real time. The system includes a robust admin dashboard for managing products, orders, analytics, and inventory, powered by a secure Supabase backend with real-time capabilities.",
    role: "Freelance full-stack developer",
    highlights: [
      "Dynamic dimension-based pricing",
      "Token-based real-time order tracking",
      "Admin dashboard: products, orders, analytics",
      "Supabase Auth + Row Level Security",
    ],
    features: [
      "Custom product ordering with dynamic dimension-based pricing",
      "Real-time order tracking using unique tracking tokens",
      "Comprehensive admin dashboard for products, orders, and analytics",
      "Full CRUD product and category management system",
      "Order lifecycle management with multi-stage status tracking",
      "Secure authentication and role-based access via Supabase Auth",
      "Row Level Security (RLS) for fine-grained data protection",
      "Responsive UI optimized for mobile, tablet, and desktop",
      "Image management system for product galleries",
      "Real-time updates using PostgreSQL subscriptions",
    ],
  },
  "angular-file-manager": {
    title: "Angular File Manager",
    shortDescription:
      "Modern full-stack file management system with drag-and-drop uploads and real-time state management.",
    fullDescription:
      "A full-stack file management application built with Angular 19, designed to handle complex file and folder operations within a hierarchical structure. Developed as a technical assessment, the project demonstrates advanced frontend architecture using NgRx for state management, reactive programming with RxJS, and a modular component-driven design. It includes a mock backend powered by Express for handling file storage and RESTful operations.",
    role: "Solo developer (technical assessment)",
    highlights: [
      "Full NgRx layer: actions, reducers, effects",
      "Drag-and-drop multi-file uploads",
      "Move & rename with conflict detection",
    ],
    features: [
      "Hierarchical file and folder navigation with breadcrumb support",
      "Drag-and-drop and multi-file upload capabilities",
      "Full CRUD operations for files and folders",
      "File download handling with native browser integration",
      "Advanced state management using NgRx (actions, reducers, effects)",
      "Real-time UI updates with reactive programming (RxJS)",
      "Move and rename operations with conflict detection",
      "Toast notifications and robust error handling system",
      "Responsive UI with reusable component architecture",
      "Custom UI component library integration (Spartan-NG)",
    ],
  },
  "saas-directory-agent": {
    title: "SaaS Directory Agent",
    shortDescription:
      "AI-powered automation system for submitting SaaS products to multiple directories simultaneously.",
    fullDescription:
      "An automation system designed to streamline the process of submitting SaaS products to multiple business directories simultaneously. The platform uses cloud-based AI to handle complex form interactions that would otherwise require extensive manual labor.",
    role: "Solo full-stack developer",
    highlights: [
      "AI form detection across varied directories",
      "Parallel batch submissions",
      "Automatic retry & error recovery",
    ],
    features: [
      "AI-driven form detection and completion across varied directory interfaces",
      "Cloud-based browser automation eliminating local infrastructure needs",
      "Batch submission capabilities for multiple directories in parallel",
      "Credential management for password-protected directory access",
      "Multi-stage form navigation for intricate submission workflows",
      "Built-in error recovery with automatic retry mechanisms",
      "Visual dashboard for monitoring submission outcomes",
    ],
  },
  "dnd-core": {
    title: "@agallaoui/dnd-core",
    shortDescription:
      "High-performance, framework-agnostic drag and drop library for React and Angular.",
    fullDescription:
      "A lightweight drag and drop library that eliminates performance bottlenecks common in similar tools. Zero re-renders during drag operations using refs and direct DOM manipulation with GPU-accelerated animations.",
    role: "Author & maintainer",
    highlights: [
      "Zero re-renders during drag",
      "GPU-accelerated translate3d animations",
      "One TypeScript core, React & Angular adapters",
    ],
    features: [
      "Zero re-renders during drag operations using refs and direct DOM",
      "GPU-accelerated animations via translate3d() transforms",
      "Bounding boxes calculated once at drag initiation",
      "Pointer capture API for reliable event tracking",
      "Framework-agnostic TypeScript core engine",
      "CSS data-attribute styling compatible with TailwindCSS",
      "Multi-column Kanban board support",
    ],
  },
  "game-2048": {
    title: "@agallaoui/game-2048",
    shortDescription:
      "Lightweight, responsive 2048 game package for React with local score persistence.",
    fullDescription:
      "A minimal and performant implementation of the classic 2048 game designed as an npm package. Built for React with a focus on simplicity, responsiveness, and zero external dependencies. Player names and scores are persisted using localStorage, with smooth gameplay on both desktop and mobile devices.",
    role: "Author & maintainer",
    highlights: [
      "Published npm package",
      "Zero external dependencies",
      "Playable inside this very portfolio",
    ],
    features: [
      "Classic 2048 gameplay logic",
      "Player name input before starting the game",
      "Score and player name persisted in localStorage",
      "Win modal displayed when reaching 2048 with continue option",
      "Fully responsive layout (desktop & mobile)",
      "Lightweight bundle with no external dependencies",
      "Easy plug-and-play React integration",
    ],
  },
  "nextjs-auth": {
    title: "Next.js Auth System",
    shortDescription:
      "Modern authentication framework with email OTP verification and beautiful email templates.",
    fullDescription:
      "A contemporary authentication framework combining Next.js 16, Supabase, Shadcn UI, and TypeScript with emphasis on clean architecture and accessible interfaces. Features beautiful emails built with React-Email.",
    role: "Author",
    highlights: [
      "6-digit OTP email verification via Resend",
      "React-Email transactional templates",
      "Middleware-protected, Zod-validated routes",
    ],
    features: [
      "Complete authentication workflows (login, signup, password recovery)",
      "Email verification via 6-digit OTP codes using Resend",
      "Beautiful emails built with React-Email",
      "Middleware-based protection for routes",
      "Type-safe validation through Zod",
      "Centralized routing with app/routes.ts",
      "WCAG-compliant responsive components",
    ],
  },
  "nestjs-auth": {
    title: "Nest.js Auth System",
    shortDescription:
      "Scalable backend authentication system built with NestJS and TypeScript.",
    fullDescription:
      "A progressive Node.js framework for building efficient and scalable server-side applications. Features comprehensive authentication with JWT, complete testing suite, and production-ready deployment configuration.",
    role: "Author",
    highlights: [
      "JWT auth with unit + e2e test coverage",
      "CircleCI pipeline with AWS deployment",
    ],
    features: [
      "JWT-based authentication system",
      "Progressive framework architecture",
      "Comprehensive testing (unit, e2e, coverage)",
      "Real-time application visualization tools",
      "AWS deployment support",
      "CircleCI continuous integration",
      "NestJS Devtools for monitoring",
    ],
  },
  "laravel-reminder": {
    title: "Laravel Reminder App",
    shortDescription:
      "Full-stack reminder app with browser notifications, built with Laravel, React, and Docker.",
    fullDescription:
      "A full-stack web application for managing reminders with browser notifications. Built with Laravel 12, React, TypeScript, Inertia.js, Docker, and MySQL. Demonstrates modern web development practices using containerized services.",
    role: "Solo developer",
    highlights: [
      "3-service Docker stack: Laravel, MySQL, Nginx",
      "Browser notifications for due reminders",
      "Inertia.js monolith with typed React front end",
    ],
    features: [
      "User authentication (registration, login, logout)",
      "Complete reminder CRUD operations",
      "Scheduling with customizable due dates and times",
      "Browser-based notification system",
      "Full TypeScript type safety",
      "Docker containerization (Laravel, MySQL, Nginx)",
      "Security: CSRF, bcrypt, SQL injection prevention",
    ],
  },
  "rabbit-run-game": {
    title: "Rabbit Run Game",
    shortDescription:
      "A puzzle game where players help a rabbit find the shortest path to reach a carrot.",
    fullDescription:
      "A fun puzzle game where players help a rabbit locate the shortest path to reach a carrot among three randomly generated options. Players observe three distinct paths, select which they believe is shortest, then watch the rabbit traverse their choice to reveal the total hop count.",
    role: "Solo developer",
    highlights: [
      "Zero frameworks, just plain JS, HTML and CSS",
      "3 randomly generated paths per round",
      "Runs instantly in the browser",
    ],
    features: [
      "Three randomly generated paths with visual feedback",
      "Real-time rabbit animations hopping along routes",
      "Celebration effects when optimal path is chosen",
      "Cross-platform support (desktop, tablet, mobile)",
      "Dark-themed interface with glowing visual elements",
      "No installation needed - runs directly in browser",
    ],
  },
};

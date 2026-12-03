import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Code2, Github, Globe2, Linkedin, Mail, Menu, MessageCircle,
  Sparkles, Terminal, X, Zap
} from "lucide-react";

export const projects = [
  { title: "AI-Powered E-commerce Platform", category: "E-commerce", description: "A multi-role commerce product with customer, admin and delivery workflows, PayPal payments, order tracking, an AI shopping assistant and merchant copilot.", stack: ["Next.js", "Express", "TypeScript", "MongoDB", "Redis", "Gemini"], live: "https://ecommerce-q1ph.vercel.app", repo: "https://github.com/ItsAbir005/ShopMate", featured: true, number: "01" },
  { title: "Privacy-First UX Analytics", category: "AI & SaaS", description: "A browser analytics tool that detects dead clicks, repeated clicks, hesitation and backtracking, with a dashboard, MCP server and browser voice assistant.", stack: ["React", "Express", "PostgreSQL", "Prisma", "MCP"], live: "https://ux-lens-sooty.vercel.app", repo: "https://github.com/ItsAbir005/UXLens", featured: true, number: "02" },
  { title: "Career & Recruitment Platform", category: "AI & SaaS", description: "A career platform for students and recruiters featuring job discovery, AI resume scoring, job matching, mock interviews and hiring workflows.", stack: ["React", "Express", "TypeScript", "PostgreSQL", "Gemini"], live: "https://www.internhack.xyz", repo: "https://github.com/ItsAbir005/InternHack", featured: true, number: "03" },
  { title: "AI Assessment Generator", category: "AI & SaaS", description: "An educator tool that generates structured question papers and answer keys, processing long-running AI jobs in the background with live status updates.", stack: ["Next.js", "Express", "MongoDB", "Redis", "BullMQ", "Gemini"], repo: "https://github.com/ItsAbir005/Veda", number: "04" },
  { title: "Role-Based Food Ordering", category: "Full-stack", description: "A food ordering application with Admin, Manager and Member experiences, role-aware restaurant visibility and GraphQL-powered services.", stack: ["Next.js", "NestJS", "GraphQL", "Prisma", "PostgreSQL"], live: "https://slooze-dusky.vercel.app", repo: "https://github.com/ItsAbir005/Slooze", number: "05" },
  { title: "Real-Time Notes Workspace", category: "Full-stack", description: "An authenticated notes app with live synchronization, AI summaries, note-aware chat, voice input and a Docker-based environment.", stack: ["Python", "Flask", "MongoDB", "Socket.IO", "Gemini", "Docker"], repo: "https://github.com/ItsAbir005/Notes", number: "06" },
  { title: "Voice Appointment Assistant", category: "AI & SaaS", description: "A voice-first appointment workflow prototype combining speech recognition, LLM tool calls and text-to-speech. Uses in-memory data and is not a production healthcare system.", stack: ["Python", "FastAPI", "WebSockets", "Pipecat", "Gemini", "ElevenLabs"], repo: "https://github.com/ItsAbir005/VoiceCare", number: "07" },
  { title: "Secure Task Management API", category: "Backend", description: "A backend-focused task management solution with JWT authentication, role-based access, CRUD workflows, Redis caching, validation and API documentation.", stack: ["Node.js", "MongoDB", "Redis", "JWT", "Swagger", "Docker"], repo: "https://github.com/ItsAbir005/primetrade", number: "08" },
  { title: "AI Design Research Agent", category: "AI & SaaS", description: "A multi-agent workflow that turns interview notes into pain points, themes and personas through a sequential synthesis pipeline.", stack: ["Python", "Google ADK", "Gemini"], repo: "https://github.com/ItsAbir005/Agent", number: "09" },
  { title: "Bach Chorale Generation Study", category: "Data & ML", description: "A reproducible comparison of an n-gram baseline, an LSTM and a Transformer on 351 Bach chorales, scored by held-out perplexity and music-theory metrics (voice crossings, parallel fifths and octaves) on 300 generated pieces per model.", stack: ["Python", "PyTorch", "music21"], repo: "https://github.com/ItsAbir005/Sound_Generation", live: "https://www.kaggle.com/code/abmaity/bach-chorale-generation", number: "10" },
  { title: "Olympic Data Exploration", category: "Data & ML", description: "Exploratory analysis of historical Olympic athlete and event data to surface participation and performance patterns.", stack: ["Python", "Data Analysis", "Pandas"], repo: "https://github.com/ItsAbir005/Olympic_analysis", number: "11" },
  { title: "Laptop Price Prediction", category: "Data & ML", description: "A machine-learning project exploring laptop specifications and price prediction.", stack: ["Python", "Machine Learning"], repo: "https://github.com/ItsAbir005/Laptop_price_prediction", number: "12" },
];

export const services = [
  { icon: Globe2, title: "Full-Stack Web Apps", text: "Responsive, production-minded web applications with authentication, dashboards and complete user workflows." },
  { icon: Sparkles, title: "AI Integrations", text: "LLM-powered assistants, document workflows, intelligent features and practical business automation." },
  { icon: BriefcaseBusiness, title: "SaaS & E-commerce", text: "Customer-facing products, admin panels, storefronts, checkout, payments and subscription-ready foundations." },
  { icon: Terminal, title: "Backend & APIs", text: "REST and GraphQL APIs, database design, integrations, authentication and performance-focused services." },
  { icon: Zap, title: "Real-Time Features", text: "Live updates, notifications, WebSocket workflows and event-driven product experiences." },
  { icon: MessageCircle, title: "Voice AI Prototypes", text: "Speech interfaces, conversational experiences, tool calling and voice-enabled workflows." },
];

export const skills = ["JavaScript", "TypeScript", "Python", "C++", "React", "Next.js", "Node.js", "Express", "NestJS", "Flask", "FastAPI", "MongoDB", "PostgreSQL", "Redis", "Prisma", "GraphQL", "REST APIs", "Socket.IO", "Docker", "Gemini", "LLM Integration", "Git"];


export type World = "home" | "work" | "skills" | "about";
export const extraProjects = [
  { title: 'Nexora: Multi-Tenant HR & Task Platform', category: 'Full-stack', description: 'A multi-tenant HR and task management platform with PostgreSQL row-level security for tenant isolation, an audit log, Zod validation, real-time updates over Socket.IO, Stripe billing and a GitHub Actions CI pipeline.', stack: ['React', 'Express', 'PostgreSQL', 'Prisma', 'Socket.IO', 'TypeScript'], repo: 'https://github.com/ItsAbir005/Nexora', live: 'https://task-management-rouge-rho.vercel.app/', number: '13' },
  { title: 'Parkinson’s EEG: Visibility-Graph VFR', category: 'Data & ML', description: 'Resting-EEG Parkinson’s classification. Found that 131 of 149 recordings in one dataset were copies of another (an AUC of 1.000 was a leak), then re-evaluated person-wise on 311 people: AUC 0.64 (95% CI 0.58–0.71).', stack: ['Python', 'PyTorch', 'MNE', 'Graph signals'], repo: 'https://github.com/ItsAbir005/Parkinson-EEG-VFR', live: 'https://www.kaggle.com/code/abmaity/parkinson-research1', number: '14' },
  { title: 'Lightweight Task Management Demo', category: 'Full-stack', description: 'A small React and Express task-management application. Uses in-memory storage and is a demo rather than a persistent production service.', stack: ['React', 'Express'], live: 'https://global-trend-two.vercel.app', repo: 'https://github.com/ItsAbir005/GlobalTrend', number: '15' },
];
export const allProjects = [...projects, ...extraProjects];
export const allSkills = [...skills, 'OAuth', 'Machine Learning', 'Deep Learning', 'PyTorch'];
export const socials = [
  { name: 'GitHub', url: 'https://github.com/ItsAbir005' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abir-maity-79b2433a3/' },
  { name: 'X / Twitter', url: 'https://x.com/maity42389' },
  { name: 'LeetCode', url: 'https://leetcode.com/u/Abir08/' },
  { name: 'Codeforces', url: 'https://codeforces.com/profile/maityabir040' },
  { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/profile/abirma2scl' },
  { name: 'Email', url: 'mailto:abirmaity44@gmail.com' },
  { name: 'Resume', url: 'https://drive.google.com/file/d/1Fdv3UyySopQND_cUD9zgMYtByuigzgNN/view?usp=drive_link' },
];
export const aboutSections = ['Education', 'Experience', 'Achievements', 'Contact', 'Services'];

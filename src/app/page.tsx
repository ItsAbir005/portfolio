"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Github, Globe2, Layers3, Linkedin, Mail, Menu, MessageCircle,
  Sparkles, Terminal, X, Zap
} from "lucide-react";

const projects = [
  { title: "AI-Powered E-commerce Platform", category: "E-commerce", description: "A multi-role commerce product with customer, admin and delivery workflows, PayPal payments, order tracking, an AI shopping assistant and merchant copilot.", stack: ["Next.js", "Express", "TypeScript", "MongoDB", "Redis", "Gemini"], live: "https://ecommerce-q1ph.vercel.app", repo: "https://github.com/ItsAbir005/ShopMate", featured: true, number: "01" },
  { title: "Privacy-First UX Analytics", category: "AI & SaaS", description: "A browser analytics tool that detects dead clicks, repeated clicks, hesitation and backtracking, with a dashboard, MCP server and browser voice assistant.", stack: ["React", "Express", "PostgreSQL", "Prisma", "MCP"], live: "https://ux-lens-sooty.vercel.app", repo: "https://github.com/ItsAbir005/UXLens", featured: true, number: "02" },
  { title: "Career & Recruitment Platform", category: "AI & SaaS", description: "A career platform for students and recruiters featuring job discovery, AI resume scoring, job matching, mock interviews and hiring workflows.", stack: ["React", "Express", "TypeScript", "PostgreSQL", "Gemini"], live: "https://www.internhack.xyz", repo: "https://github.com/ItsAbir005/InternHack", featured: true, number: "03" },
  { title: "AI Assessment Generator", category: "AI & SaaS", description: "An educator tool that generates structured question papers and answer keys, processing long-running AI jobs in the background with live status updates.", stack: ["Next.js", "Express", "MongoDB", "Redis", "BullMQ", "Gemini"], repo: "https://github.com/ItsAbir005/Veda", number: "04" },
  { title: "Role-Based Food Ordering", category: "Full-stack", description: "A food ordering application with Admin, Manager and Member experiences, role-aware restaurant visibility and GraphQL-powered services.", stack: ["Next.js", "NestJS", "GraphQL", "Prisma", "PostgreSQL"], live: "https://slooze-dusky.vercel.app", repo: "https://github.com/ItsAbir005/Slooze", number: "05" },
  { title: "Real-Time Notes Workspace", category: "Full-stack", description: "An authenticated notes app with live synchronization, AI summaries, note-aware chat, voice input and a Docker-based environment.", stack: ["Python", "Flask", "MongoDB", "Socket.IO", "Gemini", "Docker"], repo: "https://github.com/ItsAbir005/Notes", number: "06" },
  { title: "Voice Appointment Assistant", category: "AI & SaaS", description: "A voice-first appointment workflow prototype combining speech recognition, LLM tool calls and text-to-speech. Uses in-memory data and is not a production healthcare system.", stack: ["Python", "FastAPI", "WebSockets", "Pipecat", "Gemini", "ElevenLabs"], repo: "https://github.com/ItsAbir005/VoiceCare", number: "07" },
  { title: "Secure Task Management API", category: "Backend", description: "A backend-focused task management solution with JWT authentication, role-based access, CRUD workflows, Redis caching, validation and API documentation.", stack: ["Node.js", "MongoDB", "Redis", "JWT", "Swagger", "Docker"], repo: "https://github.com/ItsAbir005/primetrade", number: "08" },
  { title: "AI Design Research Agent", category: "AI & SaaS", description: "A multi-agent workflow that turns interview notes into pain points, themes and personas through a sequential synthesis pipeline.", stack: ["Python", "Google ADK", "Gemini"], repo: "https://github.com/ItsAbir005/Agent", number: "09" },
  { title: "AI Music Generation", category: "AI & SaaS", description: "A web application that generates note sequences with an LSTM model and converts the output into downloadable MIDI files. Requires a separately supplied trained model.", stack: ["Python", "Flask", "TensorFlow", "Keras", "music21"], repo: "https://github.com/ItsAbir005/Sound_Generation", number: "10" },
  { title: "Olympic Data Exploration", category: "Data & ML", description: "Exploratory analysis of historical Olympic athlete and event data to surface participation and performance patterns.", stack: ["Python", "Data Analysis", "Pandas"], repo: "https://github.com/ItsAbir005/Olympic_analysis", number: "11" },
  { title: "Laptop Price Prediction", category: "Data & ML", description: "A machine-learning project exploring laptop specifications and price prediction.", stack: ["Python", "Machine Learning"], repo: "https://github.com/ItsAbir005/Laptop_price_prediction", number: "12" },
];

const services = [
  { icon: Globe2, title: "Full-Stack Web Apps", text: "Responsive, production-minded web applications with authentication, dashboards and complete user workflows." },
  { icon: Sparkles, title: "AI Integrations", text: "LLM-powered assistants, document workflows, intelligent features and practical business automation." },
  { icon: BriefcaseBusiness, title: "SaaS & E-commerce", text: "Customer-facing products, admin panels, storefronts, checkout, payments and subscription-ready foundations." },
  { icon: Terminal, title: "Backend & APIs", text: "REST and GraphQL APIs, database design, integrations, authentication and performance-focused services." },
  { icon: Zap, title: "Real-Time Features", text: "Live updates, notifications, WebSocket workflows and event-driven product experiences." },
  { icon: MessageCircle, title: "Voice AI Prototypes", text: "Speech interfaces, conversational experiences, tool calling and voice-enabled workflows." },
];

const skills = ["JavaScript", "TypeScript", "Python", "C++", "React", "Next.js", "Node.js", "Express", "NestJS", "Flask", "FastAPI", "MongoDB", "PostgreSQL", "Redis", "Prisma", "GraphQL", "REST APIs", "Socket.IO", "Docker", "Gemini", "LLM Integration", "Git"];

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [mobileOpen, setMobileOpen] = useState(false);
  const categories = ["All", "Full-stack", "AI & SaaS", "E-commerce", "Backend", "Data & ML"];
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter((p) => p.category === filter), [filter]);

  const closeMenu = () => setMobileOpen(false);
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-[#f4f5f7] selection:bg-cyan-300 selection:text-slate-950">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-40" aria-hidden="true">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-[38rem] h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#080b12]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="group flex items-center gap-3" onClick={closeMenu}>
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 font-mono text-sm font-bold text-cyan-200">AM</span>
            <span className="text-sm font-semibold tracking-wide">ABIR MAITY<span className="ml-1 text-cyan-300">.</span></span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {[["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} className="text-sm text-slate-400 transition hover:text-white">{label}</a>)}
          </div>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 md:flex">Let's talk <ArrowUpRight size={16} /></a>
          <button aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden">{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </nav>
        {mobileOpen && <div className="border-t border-white/10 bg-[#0b1019] px-5 py-4 md:hidden">{[["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="block border-b border-white/5 py-3 text-sm text-slate-300">{label}</a>)}</div>}
      </header>

      <section id="home" className="relative z-10 mx-auto flex min-h-[820px] max-w-7xl scroll-mt-24 items-center px-5 pb-24 pt-36 lg:min-h-[900px] lg:px-8">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.2fr_.8fr]">
          <motion.div initial="hidden" animate="visible" variants={fade}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-2 text-xs font-medium tracking-wide text-emerald-200"><span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]" /> AVAILABLE FOR FREELANCE PROJECTS</div>
            <p className="mb-5 font-mono text-sm tracking-[.25em] text-cyan-300">HELLO, I'M ABIR</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">I build digital products that <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-300 bg-clip-text text-transparent">move businesses forward.</span></h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">Freelance Full-Stack Developer specializing in AI-powered applications, SaaS platforms and e-commerce experiences. From the first idea to a polished, working product.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 rounded-full bg-cyan-300 px-7 py-4 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-200">Start a project <ArrowUpRight size={17}/></a>
              <a href="#work" className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition hover:border-cyan-200/50 hover:bg-white/5">Explore my work <ArrowDown size={16}/></a>
            </div>
            <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-500">
              <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://github.com/ItsAbir005" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://www.linkedin.com/in/abir-maity-79b2433a3/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a className="inline-flex items-center gap-2 transition hover:text-white" href="https://leetcode.com/u/Abir08/" target="_blank" rel="noreferrer"><Code2 size={17}/> LeetCode</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .15 }} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-transparent to-violet-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101722] p-7 shadow-2xl shadow-black/40">
              <div className="mb-9 flex items-center justify-between"><div className="flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400/80"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300/80"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80"/></div><span className="font-mono text-[10px] tracking-[.2em] text-slate-600">DEVELOPER_PROFILE.EXE</span></div>
              <div className="font-mono text-sm leading-8">
                <div className="text-slate-500">// A little about my work</div>
                <div><span className="text-violet-300">const</span> <span className="text-cyan-200">developer</span> = {"{"}</div>
                <div className="pl-5"><span className="text-slate-400">name:</span> <span className="text-emerald-200">"Abir Maity"</span>,</div>
                <div className="pl-5"><span className="text-slate-400">role:</span> <span className="text-emerald-200">"Full-Stack Developer"</span>,</div>
                <div className="pl-5"><span className="text-slate-400">focus:</span> [</div>
                <div className="pl-10 text-amber-200">"AI Applications",</div><div className="pl-10 text-amber-200">"SaaS & E-commerce",</div><div className="pl-10 text-amber-200">"Backend Systems"</div>
                <div className="pl-5">],</div><div className="pl-5"><span className="text-slate-400">mindset:</span> <span className="text-emerald-200">"Build. Ship. Improve."</span></div><div>{"};"}</div>
              </div>
              <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-5"><div><div className="text-2xl font-semibold">12<span className="text-cyan-300">+</span></div><div className="mt-1 text-xs text-slate-500">Selected projects</div></div><div><div className="text-2xl font-semibold">811</div><div className="mt-1 text-xs text-slate-500">LeetCode solved*</div></div><div><div className="text-2xl font-semibold">3</div><div className="mt-1 text-xs text-slate-500">Coding profiles</div></div></div>
              <p className="mt-4 text-[10px] text-slate-600">*Coding statistics shared in November 2026.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="relative z-10 scroll-mt-28 border-y border-white/[0.07] bg-white/[0.02] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 max-w-2xl"><p className="mb-4 font-mono text-xs tracking-[.25em] text-cyan-300">WHAT I CAN DO FOR YOU</p><h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Services built around <span className="text-slate-500">your goals.</span></h2><p className="mt-5 leading-7 text-slate-400">Flexible freelance development support—from a focused feature to a complete product build.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(({icon: Icon,title,text},i)=><motion.div key={title} initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} variants={fade} transition={{delay:i*.04}} className="group rounded-2xl border border-white/[0.08] bg-[#0d131e] p-7 transition hover:-translate-y-1 hover:border-cyan-200/30"><div className="mb-8 grid h-12 w-12 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.07] text-cyan-200"><Icon size={22}/></div><h3 className="mb-3 text-xl font-semibold">{title}</h3><p className="text-sm leading-7 text-slate-400">{text}</p></motion.div>)}</div>
        </div>
      </section>

      <section id="work" className="relative z-10 scroll-mt-24 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"><div className="max-w-2xl"><p className="mb-4 font-mono text-xs tracking-[.25em] text-cyan-300">SELECTED WORK</p><h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Products, platforms <span className="text-slate-500">& experiments.</span></h2><p className="mt-5 leading-7 text-slate-400">A selection of projects demonstrating end-to-end product development, AI integrations and backend engineering.</p></div><span className="font-mono text-sm text-slate-500">{String(visibleProjects.length).padStart(2,"0")} PROJECTS SHOWN</span></div>
          <div className="mb-9 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={`rounded-full border px-4 py-2 text-xs font-medium transition ${filter===c?"border-cyan-200 bg-cyan-200 text-slate-950":"border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"}`}>{c}</button>)}</div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visibleProjects.map((project,i)=><motion.article key={project.number} layout initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.4,delay:(i%3)*.05}} className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d131e] transition hover:-translate-y-1 hover:border-cyan-200/30">
            <div className="relative flex h-48 items-end justify-between overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,.16),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,.16),transparent_42%),#101a29] p-6"><span className="font-mono text-5xl font-bold text-white/[0.09]">{project.number}</span><span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[.18em] text-cyan-100">{project.category}</span><div className="absolute right-7 top-7 grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-cyan-100"><Layers3 size={22}/></div></div>
            <div className="flex flex-1 flex-col p-6"><h3 className="text-xl font-semibold leading-snug">{project.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.stack.map(s=><span key={s} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] text-slate-400">{s}</span>)}</div><div className="mt-7 flex items-center gap-5 border-t border-white/[0.07] pt-5">{project.live&&<a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-200 transition hover:text-white">Live preview <ArrowUpRight size={14}/></a>}<a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-white"><Github size={14}/> Source code <ArrowUpRight size={13}/></a></div></div>
          </motion.article>)}</div>
        </div>
      </section>

      <section id="about" className="relative z-10 scroll-mt-24 border-y border-white/[0.07] bg-white/[0.02] py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
          <div><p className="mb-4 font-mono text-xs tracking-[.25em] text-cyan-300">A LITTLE ABOUT ME</p><h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">A developer who thinks in <span className="text-slate-500">systems & outcomes.</span></h2><p className="mt-7 leading-8 text-slate-400">I'm Abir, a developer who enjoys taking ideas from rough requirements to usable software. I work across frontend experiences, backend services, data layers and AI integrations, with an emphasis on understanding the problem before choosing the technology.</p><p className="mt-5 leading-8 text-slate-400">I value clear scope, honest timelines, maintainable code and regular communication. Whether you need a new product, a feature added to an existing app or help connecting an AI service, I aim to make the process collaborative and straightforward.</p><a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">Discuss your project <ArrowRight size={16}/></a></div>
          <div><h3 className="mb-6 text-sm font-semibold uppercase tracking-[.18em] text-slate-300">Tools & technologies</h3><div className="flex flex-wrap gap-2.5">{skills.map(s=><span key={s} className="rounded-lg border border-white/10 bg-[#0d131e] px-4 py-2.5 text-xs text-slate-300 transition hover:border-cyan-200/30 hover:text-cyan-100">{s}</span>)}</div><div className="mt-12 grid gap-4 sm:grid-cols-2"><a href="https://leetcode.com/u/Abir08/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-[#0d131e] p-6 transition hover:border-cyan-200/30"><div className="flex items-center justify-between"><Code2 className="text-cyan-200"/><ArrowUpRight size={16} className="text-slate-500"/></div><div className="mt-5 text-3xl font-semibold">811</div><div className="mt-1 text-sm text-slate-400">LeetCode problems solved</div><div className="mt-3 text-xs text-slate-600">Contest rating 1654 · Peak 1706</div></a><a href="https://codeforces.com/profile/maityabir040" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-[#0d131e] p-6 transition hover:border-cyan-200/30"><div className="flex items-center justify-between"><Terminal className="text-violet-200"/><ArrowUpRight size={16} className="text-slate-500"/></div><div className="mt-5 text-3xl font-semibold">1511</div><div className="mt-1 text-sm text-slate-400">Codeforces peak rating</div><div className="mt-3 text-xs text-slate-600">Specialist · Competitive programming</div></a></div><a href="https://www.geeksforgeeks.org/profile/abirma2scl" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500 transition hover:text-cyan-200">GeeksforGeeks profile <ArrowUpRight size={13}/></a></div>
        </div>
      </section>

      <section id="process" className="relative z-10 py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="mb-14 max-w-xl"><p className="mb-4 font-mono text-xs tracking-[.25em] text-cyan-300">HOW WE'LL WORK</p><h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Simple process. <span className="text-slate-500">Clear delivery.</span></h2></div><div className="grid gap-8 md:grid-cols-4">{[["01","Discover","We define the goal, users, scope and success criteria."],["02","Plan","We agree on milestones, architecture and priorities."],["03","Build","I deliver in focused increments and share progress."],["04","Refine & hand over","We test key flows, polish details and document the result."]].map(([n,t,d])=><div key={n} className="border-t border-cyan-200/30 pt-5"><div className="font-mono text-sm text-cyan-300">{n}</div><h3 className="mt-5 text-lg font-semibold">{t}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{d}</p></div>)}</div></div></section>

      <section id="contact" className="relative z-10 scroll-mt-24 px-5 pb-24 pt-8 lg:px-8"><div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,.14),transparent_35%),#101722] p-8 sm:p-14 lg:p-16"><div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]"><div className="max-w-3xl"><p className="mb-5 font-mono text-xs tracking-[.25em] text-cyan-300">HAVE A PROJECT IN MIND?</p><h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Let's build something <span className="text-cyan-200">meaningful.</span></h2><p className="mt-6 max-w-xl leading-7 text-slate-400">Tell me what you're working on, where you're stuck, or what you'd like to create. I'll be happy to discuss how I can help.</p></div><a href="https://www.linkedin.com/in/abir-maity-79b2433a3/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 py-4 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-200"> <Mail size={17}/> Email me <ArrowUpRight size={16}/></a></div><div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-slate-400"><a href="https://github.com/ItsAbir005" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Github size={16}/> GitHub</a><a href="https://www.linkedin.com/in/abir-maity-79b2433a3/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Linkedin size={16}/> LinkedIn</a><a href="https://contra.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Globe2 size={16}/> Contra</a><a href="https://leetcode.com/u/Abir08/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Code2 size={16}/> LeetCode</a></div></div></section>

      <footer className="relative z-10 border-t border-white/[0.07] px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-slate-600 sm:flex-row lg:px-8"><span>© {new Date().getFullYear()} Abir Maity. Built with care.</span><a href="#home" className="inline-flex items-center gap-2 hover:text-cyan-200">Back to top <ArrowUpRight size={13}/></a></div></footer>
    </main>
  );
}

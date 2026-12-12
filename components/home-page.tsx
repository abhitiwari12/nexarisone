"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, BrainCircuit, Code2, BarChart3,
  Cloud, Workflow, Compass, Target, Layers3, Check, Mail, Linkedin,
  Github, Globe2, Building2, Rocket, Store, BriefcaseBusiness, Factory,
  ShieldCheck, Lightbulb, Network, Database, Bot, Sparkles, ChevronDown
} from "lucide-react";

const serviceGroups = [
  { icon: BrainCircuit, title: "AI & intelligent automation", description: "Make everyday work faster and smarter with practical AI systems.", items: ["AI assistants & agents", "LLM and RAG applications", "Workflow automation", "AI integration"] },
  { icon: Code2, title: "Software & digital products", description: "Build dependable digital experiences around the way your business works.", items: ["Websites & web applications", "Custom business software", "MVP and product development", "API & system integrations"] },
  { icon: BarChart3, title: "Data & business intelligence", description: "Turn disconnected information into clear, useful business decisions.", items: ["BI dashboards", "Data analysis", "Reporting automation", "Database solutions"] },
  { icon: Cloud, title: "Cloud & IT infrastructure", description: "Create a secure, scalable foundation for your digital operations.", items: ["Cloud deployment", "Infrastructure setup", "IT support & maintenance", "Cloud migration"] },
  { icon: Compass, title: "Technology & business consulting", description: "Make confident technology decisions tied to meaningful business goals.", items: ["Digital transformation", "Technology roadmaps", "Process improvement", "Business systems consulting"] },
  { icon: Target, title: "Digital growth services", description: "Build a stronger digital presence with connected strategy and execution.", items: ["Digital marketing strategy", "Campaign execution", "Website optimisation", "Performance measurement"] }
];

const solutions = [
  { icon: Workflow, title: "Automate operations", text: "Reduce repetitive tasks, connect tools and give your team more time for valuable work.", link: "#services" },
  { icon: Bot, title: "Put AI to work", text: "Move beyond experimentation with AI assistants and workflows designed around real use cases.", link: "#services" },
  { icon: Network, title: "Connect your systems", text: "Bring business applications, data and processes together into a more cohesive operation.", link: "#services" },
  { icon: Database, title: "Make data useful", text: "Create a clearer view of performance through reporting, analytics and decision-ready dashboards.", link: "#services" }
];

const industries = [
  { icon: Rocket, name: "Startups & SaaS", text: "From MVPs and product builds to automation that supports the next stage of growth." },
  { icon: Store, name: "Retail & commerce", text: "Digital storefronts, customer workflows, inventory connections and business insights." },
  { icon: Building2, name: "Professional services", text: "Client management, internal automation and connected service delivery." },
  { icon: Factory, name: "Manufacturing & operations", text: "Operational visibility, process digitisation and practical data solutions." },
  { icon: BriefcaseBusiness, name: "Growing businesses", text: "Modernise systems, streamline work and establish a stronger digital foundation." },
  { icon: Globe2, name: "Established organisations", text: "Technology planning, integrations and transformation initiatives at scale." }
];

const process = [
  ["01", "Discover", "We understand your goals, context and the challenge behind the brief."],
  ["02", "Define", "We agree on priorities, scope, deliverables and what success should look like."],
  ["03", "Deliver", "We build, test and launch with clear communication at every stage."],
  ["04", "Improve", "We support, learn and evolve the solution as your needs change."]
];

const insights = [
  ["AI & automation", "Where should a growing business start with AI automation?", "A practical way to identify repetitive processes and prioritise high-value use cases."],
  ["Digital transformation", "Digital transformation is a business decision first", "Why process clarity and adoption matter as much as the technology itself."],
  ["Data & analytics", "The business dashboard: fewer metrics, better decisions", "How to focus reporting around the questions leaders actually need answered."]
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: .6, ease: [0.22, 1, 0.36, 1] } }
};

function SectionIntro({ eyebrow, title, accent, text }: { eyebrow: string; title: string; accent?: string; text?: string }) {
  return <div className="mb-12 flex flex-wrap items-end justify-between gap-7">
    <div><div className="eyebrow mb-5">{eyebrow}</div><h2 className="section-title">{title} {accent && <span className="text-blue-400">{accent}</span>}</h2></div>
    {text && <p className="max-w-[370px] pb-1 text-sm leading-7 text-slate-500">{text}</p>}
  </div>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const nav = [
    { label: "Solutions", href: "#solutions" },
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Our approach", href: "#approach" },
    { label: "Insights", href: "#insights" },
    { label: "About", href: "#about" }
  ];

  return <main id="top" className="overflow-hidden">
    <header className="fixed top-0 z-50 w-full border-b border-white/[.07] bg-[#070b14]/85 backdrop-blur-xl">
      <div className="container flex h-[78px] items-center justify-between">
        <a href="#top" className="brand flex items-center gap-2 text-[22px] font-bold tracking-[-.06em]">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-blue-500 text-white"><Layers3 size={17}/></span>
          NEXARIS<span className="text-blue-400">.</span>
        </a>
        <nav className="desktop-nav flex items-center gap-6">
          {nav.map(item => <a key={item.label} href={item.href} className="nav-link">{item.label}</a>)}
        </nav>
        <a href="#contact" className="desktop-nav button-primary !px-5 !py-3">Let's talk <ArrowUpRight size={15}/></a>
        <button aria-label="Toggle navigation" className="mobile-menu rounded-full border border-white/10 p-2" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
      {menuOpen && <div className="border-t border-white/10 bg-[#0a101c] px-6 py-5 md:hidden"><div className="container flex flex-col gap-5">{nav.map(item => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">{item.label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)} className="button-primary w-fit">Let's talk <ArrowUpRight size={15}/></a></div></div>}
    </header>

    <section className="relative flex min-h-[780px] items-center pt-28">
      <div className="grid-bg absolute inset-0 opacity-70"/>
      <div className="hero-orb right-[-130px] top-[70px]"/>
      <div className="container relative z-10 grid hero-grid grid-cols-[1.04fr_.96fr] items-center gap-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <div className="eyebrow mb-7"><span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]"/> Technology. Strategy. Progress.</div>
          <h1 className="display max-w-[720px] text-[clamp(48px,6.2vw,78px)] font-semibold leading-[.99] tracking-[-.075em]">Make technology<br/>work <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-300 bg-clip-text text-transparent">for business.</span></h1>
          <p className="mt-7 max-w-[540px] text-[16px] leading-8 text-slate-400">NEXARIS helps organisations solve business challenges through AI, software, data and connected digital solutions — from the first idea to long-term improvement.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a className="button-primary" href="#contact">Discuss your project <ArrowUpRight size={16}/></a><a className="button-secondary" href="#services">Explore capabilities <ArrowRight size={15}/></a></div>
          <div className="mt-12 flex items-center gap-3 text-xs text-slate-500"><ShieldCheck size={17} className="text-blue-300"/> Practical solutions. Clear delivery. Long-term thinking.</div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:.93}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.12}} className="hero-visual relative flex min-h-[520px] items-center justify-center">
          <div className="hero-orb left-1/2 top-1/2 !h-[460px] !w-[460px] -translate-x-1/2 -translate-y-1/2"/>
          <div className="orbit h-[440px] w-[440px] animate-[spin_55s_linear_infinite]"/><div className="orbit h-[330px] w-[330px] animate-[spin_38s_linear_infinite_reverse]"/><div className="orbit h-[220px] w-[220px]"/>
          <div className="float relative z-10 flex h-36 w-36 items-center justify-center rounded-[38px] border border-blue-300/30 bg-gradient-to-br from-blue-500/30 to-slate-900/80 shadow-[0_0_100px_rgba(59,130,246,.24)] backdrop-blur-xl"><div className="absolute inset-3 rounded-[29px] border border-white/10"/><Layers3 size={58} strokeWidth={1.1} className="text-blue-200"/></div>
          <div className="float absolute left-[1%] top-[18%] rounded-2xl border border-white/10 bg-[#101a2b]/90 p-4 shadow-2xl backdrop-blur-xl" style={{animationDelay:"-2s"}}><div className="flex items-center gap-2 text-xs font-semibold"><BrainCircuit size={16} className="text-blue-300"/> Intelligent AI</div><div className="mt-2 text-[10px] text-slate-500">Ideas into capability</div></div>
          <div className="float absolute bottom-[17%] right-[-1%] rounded-2xl border border-white/10 bg-[#101a2b]/90 p-4 shadow-2xl backdrop-blur-xl" style={{animationDelay:"-4s"}}><div className="flex items-center gap-2 text-xs font-semibold"><Workflow size={16} className="text-cyan-300"/> Connected systems</div><div className="mt-2 text-[10px] text-slate-500">Technology that works</div></div>
          <div className="absolute bottom-[5%] left-[12%] rounded-2xl border border-white/10 bg-[#101a2b]/90 p-4 shadow-2xl backdrop-blur-xl"><div className="flex items-center gap-2 text-xs font-semibold"><BarChart3 size={16} className="text-indigo-300"/> Clear insights</div><div className="mt-2 text-[10px] text-slate-500">Decisions with direction</div></div>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-300/20 to-transparent"/>
    </section>

    <section className="border-y border-white/[.06] bg-[#0a101b] py-6"><div className="container flex flex-wrap items-center justify-between gap-5"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Connected capabilities</span><div className="marquee flex-1"><div className="marquee-track text-xs font-semibold tracking-wide text-slate-400"><span>ARTIFICIAL INTELLIGENCE</span><span className="text-blue-500">✳</span><span>SOFTWARE ENGINEERING</span><span className="text-blue-500">✳</span><span>BUSINESS INTELLIGENCE</span><span className="text-blue-500">✳</span><span>DIGITAL TRANSFORMATION</span><span className="text-blue-500">✳</span><span>ARTIFICIAL INTELLIGENCE</span><span className="text-blue-500">✳</span><span>SOFTWARE ENGINEERING</span><span className="text-blue-500">✳</span></div></div></div></section>

    <section id="solutions" className="section"><div className="container">
      <SectionIntro eyebrow="Solutions by business need" title="Start with the challenge." accent="Build toward the outcome." text="Technology is a means, not the starting point. Explore the business outcomes NEXARIS can help you work toward."/>
      <div className="grid gap-4 md:grid-cols-2">{solutions.map((s,i)=>{const Icon=s.icon;return <motion.a href={s.link} key={s.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} className="card group flex gap-5 p-7"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300"><Icon size={22}/></div><div className="flex-1"><h3 className="display text-xl font-semibold">{s.title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{s.text}</p><span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-blue-300">Explore solution <ArrowUpRight size={14}/></span></div></motion.a>})}</div>
    </div></section>

    <section id="services" className="section bg-[#0a101b]"><div className="container">
      <SectionIntro eyebrow="What we do" title="End-to-end capabilities." accent="One connected partner." text="Bring in the expertise you need for a focused project, or combine capabilities for a broader transformation."/>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{serviceGroups.map((s,i)=>{const Icon=s.icon;return <motion.article key={s.title} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:i*.05}} className="card flex min-h-[310px] flex-col p-7"><div className="flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300"><Icon size={21}/></div><span className="text-xs text-slate-600">0{i+1}</span></div><h3 className="display mt-6 text-xl font-semibold">{s.title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{s.description}</p><ul className="mt-5 space-y-2">{s.items.map(item=><li key={item} className="flex items-center gap-2 text-xs text-slate-400"><span className="h-1 w-1 rounded-full bg-blue-400"/>{item}</li>)}</ul></motion.article>})}</div>
    </div></section>

    <section id="industries" className="section"><div className="container">
      <SectionIntro eyebrow="Industries we support" title="Built around the way" accent="your business works." text="We work across business types and adapt the solution to the organisation, its customers and its operating context."/>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{industries.map((s,i)=>{const Icon=s.icon;return <motion.div key={s.name} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.04}} className="card p-6"><Icon size={21} className="text-blue-300"/><h3 className="mt-5 font-semibold">{s.name}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{s.text}</p></motion.div>})}</div>
    </div></section>

    <section id="about" className="section bg-[#0a101b]"><div className="container grid gap-14 md:grid-cols-[.9fr_1.1fr]">
      <div><div className="eyebrow mb-6">About NEXARIS</div><h2 className="section-title">Technology should create <span className="text-blue-400">business momentum.</span></h2></div>
      <div><p className="text-lg leading-8 text-slate-300">NEXARIS is an independent technology and digital solutions company focused on helping businesses solve meaningful problems with practical technology.</p><p className="mt-5 text-sm leading-8 text-slate-500">We bring together software engineering, AI, automation, data and business understanding. Our approach is collaborative and outcome-led: understand the context, choose the right solution, deliver with care and keep improving.</p><div className="mt-9 grid grid-cols-2 gap-6 border-t border-white/10 pt-7"><div><div className="display text-2xl font-semibold">Founder-led</div><p className="mt-2 text-xs text-slate-500">Direct communication and accountability.</p></div><div><div className="display text-2xl font-semibold">Business-first</div><p className="mt-2 text-xs text-slate-500">Technology selected for a clear purpose.</p></div></div></div>
    </div></section>

    <section id="approach" className="section"><div className="container">
      <SectionIntro eyebrow="Our approach" title="A clear path from" accent="challenge to change." text="A collaborative delivery process keeps expectations clear and work moving in the right direction."/>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{process.map(([num,title,text])=><div key={num} className="relative border-t border-blue-400/30 pt-6"><div className="display text-sm text-blue-400">{num}</div><h3 className="display mt-6 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{text}</p></div>)}</div>
    </div></section>

    <section id="work" className="section bg-[#0a101b]"><div className="container">
      <SectionIntro eyebrow="Our work" title="Solutions should speak" accent="through outcomes." text="We are building our public project portfolio. If you have a challenge in mind, let's discuss what a practical solution could look like."/>
      <div className="card grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10"><div><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-blue-300"><Sparkles size={15}/> Project showcase</div><h3 className="display mt-4 text-2xl font-semibold">Have a problem worth solving?</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">From an AI-enabled workflow to a custom business application, we can help shape the right approach and delivery plan. Public case studies will be added as projects are approved for publication.</p></div><a href="#contact" className="button-primary w-fit">Discuss a project <ArrowUpRight size={15}/></a></div>
    </div></section>

    <section id="insights" className="section"><div className="container">
      <SectionIntro eyebrow="Insights & perspectives" title="Ideas for a more" accent="intelligent business." text="Practical thinking on AI, software, data and digital transformation. Articles will be published here as the NEXARIS knowledge hub grows."/>
      <div className="grid gap-4 md:grid-cols-3">{insights.map(([tag,title,text],i)=><article key={title} className="card flex min-h-[250px] flex-col p-6"><span className="text-[10px] font-bold uppercase tracking-[.16em] text-blue-300">{tag}</span><h3 className="display mt-5 text-xl font-semibold leading-snug">{title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{text}</p><span className="mt-5 text-xs text-slate-600">Coming soon</span></article>)}</div>
    </div></section>

    <section className="border-y border-white/[.06] bg-[#0a101b] py-20"><div className="container grid items-center gap-10 md:grid-cols-[1fr_auto]"><div><div className="eyebrow mb-5">Let's move your business forward</div><h2 className="display max-w-[720px] text-4xl font-semibold tracking-[-.05em] md:text-5xl">The next step starts with <span className="text-blue-400">a conversation.</span></h2></div><a href="#contact" className="button-primary w-fit">Talk to NEXARIS <ArrowUpRight size={16}/></a></div></section>

    <section id="contact" className="section"><div className="container grid gap-16 md:grid-cols-[.85fr_1.15fr]">
      <div><div className="eyebrow mb-6">Contact NEXARIS</div><h2 className="section-title">Tell us what you want to <span className="text-blue-400">make possible.</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">Share a little about your business, project or challenge. We'll get back to understand your goals and discuss a useful next step.</p><div className="mt-10 flex items-center gap-3 text-sm text-slate-400"><Mail size={17} className="text-blue-300"/> hello@nexaris.co.in</div><div className="mt-6 flex gap-3"><a aria-label="LinkedIn" href="https://www.linkedin.com/" className="rounded-full border border-white/10 p-3 text-slate-400 hover:text-white"><Linkedin size={17}/></a><a aria-label="GitHub" href="https://github.com/abhitiwari12" className="rounded-full border border-white/10 p-3 text-slate-400 hover:text-white"><Github size={17}/></a></div></div>
      <ContactForm/>
    </div></section>

    <footer className="border-t border-white/[.07] bg-[#080d17] py-10"><div className="container">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div><a href="#top" className="brand text-xl font-bold tracking-[-.06em]">NEXARIS<span className="text-blue-400">.</span></a><p className="mt-4 max-w-xs text-xs leading-6 text-slate-500">Technology, strategy and digital solutions to help businesses move forward.</p></div>
        <div><h4 className="text-xs font-bold text-slate-200">Explore</h4><div className="mt-4 flex flex-col gap-3 text-xs text-slate-500"><a href="#solutions">Solutions</a><a href="#services">Services</a><a href="#industries">Industries</a><a href="#work">Our work</a></div></div>
        <div><h4 className="text-xs font-bold text-slate-200">Company</h4><div className="mt-4 flex flex-col gap-3 text-xs text-slate-500"><a href="#about">About NEXARIS</a><a href="#approach">Our approach</a><a href="#insights">Insights</a><a href="#contact">Contact</a></div></div>
        <div><h4 className="text-xs font-bold text-slate-200">Get in touch</h4><div className="mt-4 flex flex-col gap-3 text-xs text-slate-500"><a href="mailto:hello@nexaris.co.in">hello@nexaris.co.in</a><span>India · Working globally</span></div></div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[.07] pt-6"><p className="text-xs text-slate-600">© {new Date().getFullYear()} NEXARIS. All rights reserved.</p><a href="#top" className="text-xs text-slate-500 hover:text-white">Back to top ↑</a></div>
    </div></footer>
  </main>;
}

function ContactForm() {
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("AI & Automation");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`NEXARIS project enquiry — ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company}\nService: ${service}\n\nProject details:\n${message}`);
    window.location.href = `mailto:hello@nexaris.co.in?subject=${subject}&body=${body}`;
    setStatus("Your email application should open with the enquiry prepared. Review and send it there.");
  }

  return <form onSubmit={submit} className="card p-7 md:p-8">
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="text-xs font-semibold text-slate-300">Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
      <label className="text-xs font-semibold text-slate-300">Work email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
    </div>
    <label className="mt-5 block text-xs font-semibold text-slate-300">Company (optional)<input value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company name" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
    <label className="mt-5 block text-xs font-semibold text-slate-300">What do you need help with?<select value={service} onChange={e=>setService(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none focus:border-blue-400/60">{["AI & Automation","Software & Web Development","Data & Business Intelligence","Cloud & IT Infrastructure","Technology & Business Consulting","Digital Marketing","Something else"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label className="mt-5 block text-xs font-semibold text-slate-300">Tell us about your project<textarea required rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Your goals, challenge, timeline or idea..." className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
    <button type="submit" className="button-primary mt-6 w-full sm:w-auto">Send project enquiry <ArrowUpRight size={16}/></button>
    {status && <p role="status" className="mt-4 text-xs leading-6 text-emerald-300">{status}</p>}
    <p className="mt-4 text-[10px] leading-5 text-slate-600">This form prepares an email in your email application. It does not store or transmit your details on this website yet.</p>
  </form>;
}

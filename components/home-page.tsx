"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, BrainCircuit, Code2,
  BarChart3, Cloud, Workflow, Compass, Target, Layers3,
  Check, Mail, Linkedin, Github, Globe2
} from "lucide-react";

const services = [
  { icon: BrainCircuit, number: "01", title: "AI & Automation", text: "Put intelligent systems to work. From AI assistants to connected workflows, we help teams reduce repetitive work and unlock new capabilities.", tags: ["AI agents", "LLM applications", "Workflow automation"] },
  { icon: Code2, number: "02", title: "Software & Web Development", text: "Turn ideas into reliable digital products with thoughtful engineering, clear user experiences and scalable foundations.", tags: ["Web applications", "Custom software", "API integrations"] },
  { icon: BarChart3, number: "03", title: "Data & Business Intelligence", text: "Make better decisions with connected data, useful dashboards and reporting that makes performance easier to understand.", tags: ["BI dashboards", "Data analytics", "Reporting"] },
  { icon: Cloud, number: "04", title: "Cloud & IT Infrastructure", text: "Build a dependable technology foundation with cloud deployment, integrations, infrastructure planning and ongoing support.", tags: ["Cloud deployment", "System integration", "IT support"] },
  { icon: Compass, number: "05", title: "Technology & Business Consulting", text: "Find the right path from business challenge to practical execution with technology planning and process improvement.", tags: ["Digital transformation", "Process design", "Technology strategy"] },
  { icon: Target, number: "06", title: "Digital Marketing", text: "Bring your digital presence and growth activity together with strategy, measurement and purposeful execution.", tags: ["Digital strategy", "Campaign support", "Performance insights"] }
];

const process = [
  ["01", "Discover", "We listen, ask the right questions and understand the real business challenge."],
  ["02", "Strategise", "We define the scope, success measures, roadmap and delivery plan."],
  ["03", "Build", "We design, develop and validate the solution with you involved throughout."],
  ["04", "Evolve", "We launch, learn and keep improving as your business grows."]
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } }
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["Services", "#services"], ["About", "#about"], ["Approach", "#approach"], ["Contact", "#contact"]];

  return (
    <main className="overflow-hidden">
      <header className="fixed top-0 z-50 w-full border-b border-white/[.07] bg-[#070b14]/80 backdrop-blur-xl">
        <div className="container flex h-[76px] items-center justify-between">
          <a href="#" className="brand flex items-center gap-2 text-[22px] font-bold tracking-[-.06em]">
            <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-blue-500 text-white"><Layers3 size={17}/></span>
            NEXARIS<span className="text-blue-400">.</span>
          </a>
          <nav className="desktop-nav flex items-center gap-9">
            {nav.map(([label, href]) => <a className="nav-link" key={label} href={href}>{label}</a>)}
          </nav>
          <a href="#contact" className="desktop-nav button-primary !px-5 !py-3">Start a project <ArrowUpRight size={15}/></a>
          <button aria-label="Toggle navigation" className="mobile-menu rounded-full border border-white/10 p-2" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
        {menuOpen && <div className="border-t border-white/10 bg-[#0a101c] px-6 py-5 md:hidden">
          <div className="container flex flex-col gap-5">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">{label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)} className="button-primary w-fit">Start a project <ArrowUpRight size={15}/></a></div>
        </div>}
      </header>

      <section id="top" className="relative flex min-h-[790px] items-center pt-28">
        <div className="grid-bg absolute inset-0 opacity-70"/>
        <div className="hero-orb right-[-130px] top-[80px]"/>
        <div className="container relative z-10 grid hero-grid grid-cols-[1.06fr_.94fr] items-center gap-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="eyebrow mb-7"><span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]"/> Technology. Strategy. Progress.</div>
            <h1 className="display max-w-[720px] text-[clamp(48px,6.3vw,78px)] font-semibold leading-[.99] tracking-[-.075em]">
              Build smarter.<br/>Move <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-300 bg-clip-text text-transparent">faster.</span><br/>Grow further.
            </h1>
            <p className="mt-7 max-w-[530px] text-[16px] leading-8 text-slate-400">We help businesses turn complex challenges into intelligent digital solutions — combining AI, software engineering and practical business thinking.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="button-primary" href="#contact">Let&apos;s build something <ArrowUpRight size={16}/></a>
              <a className="button-secondary" href="#services">Explore our services <ArrowRight size={15}/></a>
            </div>
            <div className="mt-12 flex items-center gap-4 text-xs text-slate-500"><span className="flex -space-x-2">{["A","S","D"].map((x)=><span key={x} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#070b14] bg-slate-800 text-[10px] font-bold text-blue-200">{x}</span>)}</span><span>One partner for your next digital step.</span></div>
          </motion.div>

          <motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.15}} className="hero-visual relative flex min-h-[540px] items-center justify-center">
            <div className="hero-orb left-1/2 top-1/2 !h-[460px] !w-[460px] -translate-x-1/2 -translate-y-1/2"/>
            <div className="orbit h-[440px] w-[440px] animate-[spin_55s_linear_infinite]"/>
            <div className="orbit h-[330px] w-[330px] animate-[spin_38s_linear_infinite_reverse]"/>
            <div className="orbit h-[220px] w-[220px]"/>
            <div className="float relative z-10 flex h-36 w-36 items-center justify-center rounded-[38px] border border-blue-300/30 bg-gradient-to-br from-blue-500/30 to-slate-900/80 shadow-[0_0_100px_rgba(59,130,246,.24)] backdrop-blur-xl">
              <div className="absolute inset-3 rounded-[29px] border border-white/10"/>
              <Layers3 size={58} strokeWidth={1.1} className="text-blue-200"/>
            </div>
            <div className="float absolute left-[2%] top-[19%] rounded-2xl border border-white/10 bg-[#101a2b]/90 p-4 shadow-2xl backdrop-blur-xl" style={{animationDelay:"-2s"}}>
              <div className="flex items-center gap-2 text-xs font-semibold"><BrainCircuit size={16} className="text-blue-300"/> Intelligent AI</div><div className="mt-2 text-[10px] text-slate-500">Ideas into capability</div>
            </div>
            <div className="float absolute bottom-[18%] right-[-1%] rounded-2xl border border-white/10 bg-[#101a2b]/90 p-4 shadow-2xl backdrop-blur-xl" style={{animationDelay:"-4s"}}>
              <div className="flex items-center gap-2 text-xs font-semibold"><Workflow size={16} className="text-cyan-300"/> Connected systems</div><div className="mt-2 text-[10px] text-slate-500">Technology that works</div>
            </div>
            <div className="absolute bottom-[7%] left-[12%] rounded-2xl border border-white/10 bg-[#101a2b]/90 p-4 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-semibold"><BarChart3 size={16} className="text-indigo-300"/> Clear insights</div><div className="mt-2 text-[10px] text-slate-500">Decisions with direction</div>
            </div>
            <div className="absolute right-[8%] top-[10%] h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_20px_#60a5fa]"/>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-300/20 to-transparent"/>
      </section>

      <section className="border-y border-white/[.06] bg-[#0a101b] py-6">
        <div className="container flex flex-wrap items-center justify-between gap-5">
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Capabilities across the digital landscape</span>
          <div className="marquee flex-1"><div className="marquee-track text-xs font-semibold tracking-wide text-slate-400"><span>ARTIFICIAL INTELLIGENCE</span><span className="text-blue-500">✳</span><span>SOFTWARE ENGINEERING</span><span className="text-blue-500">✳</span><span>BUSINESS INTELLIGENCE</span><span className="text-blue-500">✳</span><span>DIGITAL TRANSFORMATION</span><span className="text-blue-500">✳</span><span>ARTIFICIAL INTELLIGENCE</span><span className="text-blue-500">✳</span><span>SOFTWARE ENGINEERING</span><span className="text-blue-500">✳</span></div></div>
        </div>
      </section>

      <section id="about" className="section relative">
        <div className="container grid gap-16 md:grid-cols-[.85fr_1.15fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeUp}>
            <div className="eyebrow mb-6">A different kind of technology partner</div>
            <h2 className="section-title">Technology is only powerful when it <span className="text-blue-400">moves business forward.</span></h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeUp} className="pt-2">
            <p className="text-lg leading-8 text-slate-300">NEXARIS is an independent technology and digital solutions company built around a simple belief: good technology should make business clearer, faster and more capable.</p>
            <p className="mt-5 leading-8 text-slate-500">We bring together engineering, intelligent automation, data and business understanding to help organisations take their next step with confidence. From a focused improvement to a complete digital initiative, we work from the problem outward.</p>
            <a href="#approach" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200">How we work <ArrowUpRight size={16}/></a>
            <div className="mt-12 grid grid-cols-2 gap-7 border-t border-white/10 pt-7">
              <div><div className="display text-3xl font-semibold">01<span className="text-blue-400">.</span></div><div className="mt-2 text-xs text-slate-500">A founder-led approach</div></div>
              <div><div className="display text-3xl font-semibold">360°</div><div className="mt-2 text-xs text-slate-500">Business-first perspective</div></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="section bg-[#0a101b]">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div><div className="eyebrow mb-6">What we do</div><h2 className="section-title">Solutions built around <span className="text-blue-400">what matters.</span></h2></div>
            <p className="max-w-[340px] pb-2 text-sm leading-7 text-slate-500">A connected set of capabilities to help you plan, build and improve your digital operations.</p>
          </div>
          <div className="service-grid mt-14 grid grid-cols-3 gap-4">
            {services.map((s,i)=>{const Icon=s.icon;return <motion.article key={s.number} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5,delay:i*.07}} className="card group flex min-h-[300px] flex-col p-7">
              <div className="flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300"><Icon size={21}/></div><span className="text-xs text-slate-600">{s.number}</span></div>
              <h3 className="display mt-7 text-xl font-semibold tracking-tight">{s.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{s.text}</p>
              <div className="mt-6 flex flex-wrap gap-2">{s.tags.map(t=><span key={t} className="rounded-full border border-white/[.08] px-2.5 py-1 text-[10px] text-slate-400">{t}</span>)}</div>
            </motion.article>})}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow mb-6">Why NEXARIS</div>
          <div className="grid gap-14 md:grid-cols-[1fr_1fr]">
            <h2 className="section-title">Clear thinking.<br/><span className="text-blue-400">Thoughtful execution.</span></h2>
            <div className="grid gap-7 sm:grid-cols-2">
              {[["Business-first thinking","We start with the outcome, not the technology."],["Practical innovation","We choose tools that solve real problems."],["Built to evolve","Solutions designed to adapt as you grow."],["Direct collaboration","Clear communication and shared ownership."]].map(([title,text])=><div key={title} className="border-t border-white/10 pt-5"><Check size={17} className="text-blue-400"/><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="section bg-[#0a101b]">
        <div className="container">
          <div className="eyebrow mb-6">How we work</div>
          <div className="flex flex-wrap items-end justify-between gap-7"><h2 className="section-title">From first question<br/>to <span className="text-blue-400">real-world impact.</span></h2><p className="max-w-[330px] text-sm leading-7 text-slate-500">A straightforward process that keeps the work focused, collaborative and moving forward.</p></div>
          <div className="process-grid mt-16 grid grid-cols-4 gap-4">{process.map(([num,title,text])=><div key={num} className="relative border-t border-blue-400/30 pt-6"><div className="display text-sm text-blue-400">{num}</div><h3 className="display mt-6 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{text}</p></div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container grid items-center gap-14 md:grid-cols-[.9fr_1.1fr]">
          <div><div className="eyebrow mb-6">Who we work with</div><h2 className="section-title">Built for businesses at <span className="text-blue-400">every stage.</span></h2><p className="mt-6 max-w-md text-sm leading-7 text-slate-500">Whether you are shaping a new idea, improving an established operation or exploring what AI can make possible, we can help you find a practical next step.</p></div>
          <div className="grid grid-cols-2 gap-3">{[["Startups","Move from concept to product."],["Small businesses","Make everyday operations simpler."],["Growing teams","Connect systems and scale processes."],["Established organisations","Modernise with clarity and control."]].map(([t,d])=><div key={t} className="card p-5"><Globe2 size={18} className="text-blue-300"/><h3 className="mt-5 font-semibold">{t}</h3><p className="mt-2 text-xs leading-6 text-slate-500">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="border-y border-white/[.06] bg-[#0a101b] py-20">
        <div className="container grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div><div className="eyebrow mb-5">Have a challenge in mind?</div><h2 className="display max-w-[700px] text-4xl font-semibold tracking-[-.05em] md:text-5xl">Let&apos;s turn your next idea into <span className="text-blue-400">something real.</span></h2></div>
          <a href="#contact" className="button-primary w-fit">Talk to NEXARIS <ArrowUpRight size={16}/></a>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container grid gap-16 md:grid-cols-[.85fr_1.15fr]">
          <div><div className="eyebrow mb-6">Start a conversation</div><h2 className="section-title">What are you looking to <span className="text-blue-400">make possible?</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-slate-500">Tell us a little about your project, challenge or idea. We&apos;ll get back to you to understand what a useful next step could look like.</p><div className="mt-10 flex items-center gap-3 text-sm text-slate-400"><Mail size={17} className="text-blue-300"/> hello@nexaris.co.in</div><div className="mt-6 flex gap-3"><a aria-label="LinkedIn" href="https://www.linkedin.com/" className="rounded-full border border-white/10 p-3 text-slate-400 hover:text-white"><Linkedin size={17}/></a><a aria-label="GitHub" href="https://github.com/" className="rounded-full border border-white/10 p-3 text-slate-400 hover:text-white"><Github size={17}/></a></div></div>
          <ContactForm/>
        </div>
      </section>

      <footer className="border-t border-white/[.07] bg-[#080d17] py-9">
        <div className="container flex flex-wrap items-center justify-between gap-5">
          <a href="#" className="brand text-lg font-bold tracking-[-.06em]">NEXARIS<span className="text-blue-400">.</span></a>
          <p className="text-xs text-slate-600">© {new Date().getFullYear()} NEXARIS. All rights reserved.</p>
          <a href="#top" className="text-xs text-slate-500 hover:text-white">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("AI & Automation");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`NEXARIS project enquiry — ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`);
    window.location.href = `mailto:hello@nexaris.co.in?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your enquiry prepared. You can review and send it there.");
  }

  return <form onSubmit={submit} className="card p-7 md:p-8">
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="text-xs font-semibold text-slate-300">Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
      <label className="text-xs font-semibold text-slate-300">Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
    </div>
    <label className="mt-5 block text-xs font-semibold text-slate-300">What can we help with?<select value={service} onChange={e=>setService(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none focus:border-blue-400/60">{["AI & Automation","Software & Web Development","Data & Business Intelligence","Cloud & IT Infrastructure","Technology & Business Consulting","Digital Marketing","Something else"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label className="mt-5 block text-xs font-semibold text-slate-300">Tell us about your project<textarea required rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="A little context about your goals, challenge or idea..." className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#080e19] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/60"/></label>
    <button type="submit" className="button-primary mt-6 w-full sm:w-auto">Prepare enquiry <ArrowUpRight size={16}/></button>
    {status && <p role="status" className="mt-4 text-xs leading-6 text-emerald-300">{status}</p>}
    <p className="mt-4 text-[10px] leading-5 text-slate-600">This form opens your email application; it does not store or transmit your details on this website.</p>
  </form>;
}

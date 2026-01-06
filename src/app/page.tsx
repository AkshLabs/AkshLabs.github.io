"use client";

import { motion } from "framer-motion";
import { Rocket, ShieldCheck, Code2, PenTool, Workflow, Sparkles, Mail } from "lucide-react";

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`w-full max-w-4xl mx-auto px-4 py-16 ${className}`}>{children}</section>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col items-center min-h-screen w-full bg-black text-zinc-100 font-sans">
      {/* Hero Section */}
      <Section className="relative flex flex-col items-center justify-center text-center gap-8 glass glow-cyan">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-cyan-400 drop-shadow-lg">
            Engineering Digital Systems That Endure
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-zinc-300">
            Research-driven, precision-engineered, built for scalability and security.
          </p>
          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <a href="#contact" className="rounded-full px-8 py-3 bg-cyan-500 text-black font-semibold shadow-lg transition hover:glow-cyan">Start a Project</a>
            <a href="#work" className="rounded-full px-8 py-3 bg-zinc-900 text-cyan-400 font-semibold border border-cyan-400 transition hover:glow-cyan">Explore Our Work</a>
          </div>
        </motion.div>
        {/* Animated abstract background (placeholder) */}
        <motion.div className="absolute inset-0 -z-10 pointer-events-none" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}>
          <div className="w-full h-full bg-gradient-to-br from-cyan-900/30 via-violet-900/20 to-black/80 blur-2xl" />
        </motion.div>
      </Section>

      {/* About AkshLabs */}
      <Section className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 glass p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">What does &quot;Aksh&quot; mean?</h2>
          <p className="text-zinc-300 mb-4">“Aksh” means imperishable — our philosophy is to build digital systems that last, with engineering discipline and long-term thinking.</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><Sparkles className="text-violet-400" size={20}/> Engineering discipline</li>
            <li className="flex items-center gap-2"><ShieldCheck className="text-cyan-400" size={20}/> Reliability & security</li>
            <li className="flex items-center gap-2"><Workflow className="text-violet-400" size={20}/> Long-term scalability</li>
          </ul>
        </div>
        <div className="flex-1 glass p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">Our Philosophy</h2>
          <ul className="space-y-4">
            <li className="font-semibold text-zinc-200">Research-oriented development</li>
            <li className="font-semibold text-zinc-200">Security-first mindset</li>
            <li className="font-semibold text-zinc-200">Clean, maintainable code</li>
            <li className="font-semibold text-zinc-200">Scalable architectures</li>
          </ul>
        </div>
      </Section>

      {/* Services */}
      <Section className="grid grid-cols-1 md:grid-cols-3 gap-8" id="services">
        {[
          { icon: <Code2 size={32} className="text-cyan-400" />, title: "Web Development", desc: "Next.js, React, modern stacks." },
          { icon: <ShieldCheck size={32} className="text-violet-400" />, title: "Backend & APIs", desc: "Scalable, secure architectures." },
          { icon: <Rocket size={32} className="text-cyan-400" />, title: "Cybersecurity", desc: "Secure engineering, threat modeling." },
          { icon: <PenTool size={32} className="text-violet-400" />, title: "UI/UX Engineering", desc: "Design systems, accessibility." },
          { icon: <Workflow size={32} className="text-cyan-400" />, title: "Automation & Tools", desc: "Internal tools, process automation." },
        ].map((svc, i) => (
          <motion.div key={svc.title} whileHover={{ scale: 1.04, boxShadow: "0 0 24px #00eaff99" }} className="glass p-6 flex flex-col items-center gap-4 transition-all">
            {svc.icon}
            <h3 className="text-lg font-bold text-cyan-300">{svc.title}</h3>
            <p className="text-zinc-400 text-center text-sm">{svc.desc}</p>
          </motion.div>
        ))}
      </Section>

      {/* Process / Methodology */}
      <Section className="flex flex-col items-center gap-8">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">Our Process</h2>
        <div className="flex flex-row flex-wrap gap-6 justify-center">
          {[
            { icon: <Sparkles size={24} className="text-cyan-400" />, label: "Research" },
            { icon: <PenTool size={24} className="text-violet-400" />, label: "Design" },
            { icon: <Code2 size={24} className="text-cyan-400" />, label: "Build" },
            { icon: <ShieldCheck size={24} className="text-violet-400" />, label: "Secure" },
            { icon: <Rocket size={24} className="text-cyan-400" />, label: "Scale" },
          ].map((step, i) => (
            <motion.div key={step.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass px-6 py-4 flex flex-col items-center gap-2">
              {step.icon}
              <span className="font-semibold text-zinc-200">{step.label}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured Work / Case Studies */}
      <Section className="grid grid-cols-1 md:grid-cols-2 gap-8" id="work">
        {[1,2,3].map((i) => (
          <motion.div key={i} whileHover={{ scale: 1.03, boxShadow: "0 0 24px #7c3aed99" }} className="glass glow-violet p-6 flex flex-col gap-2">
            <h3 className="text-lg font-bold text-cyan-300">Project Name {i}</h3>
            <p className="text-zinc-400 text-sm">Tech Stack: Next.js, TypeScript, Tailwind</p>
            <p className="text-zinc-300 text-xs">Impact: Placeholder for real case study.</p>
          </motion.div>
        ))}
      </Section>

      {/* Why AkshLabs */}
      <Section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">Why AkshLabs?</h2>
          <ul className="space-y-2">
            <li className="font-semibold text-zinc-200">Research-driven development</li>
            <li className="font-semibold text-zinc-200">Security-first mindset</li>
            <li className="font-semibold text-zinc-200">Clean, maintainable code</li>
            <li className="font-semibold text-zinc-200">Long-term scalability</li>
          </ul>
        </div>
        <div className="glass p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">Our Differentiators</h2>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><ShieldCheck className="text-cyan-400" size={20}/> Security & reliability</li>
            <li className="flex items-center gap-2"><Code2 className="text-violet-400" size={20}/> Engineering rigor</li>
            <li className="flex items-center gap-2"><Workflow className="text-cyan-400" size={20}/> Scalable solutions</li>
          </ul>
        </div>
      </Section>

      {/* Call to Action */}
      <Section className="flex flex-col items-center gap-6 glass glow-cyan">
        <h2 className="text-3xl font-bold text-cyan-400">Ready to build something imperishable?</h2>
        <p className="text-zinc-300 text-lg">Let’s engineer your next digital system for longevity and impact.</p>
        <a href="#contact" className="rounded-full px-8 py-3 bg-cyan-500 text-black font-semibold shadow-lg transition hover:glow-cyan">Start a Project</a>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="flex flex-col items-center gap-8 glass p-8">
        <h2 className="text-2xl font-bold text-cyan-400">Contact AkshLabs</h2>
        <form className="flex flex-col gap-4 w-full max-w-md">
          <input type="text" name="name" placeholder="Name" className="rounded bg-zinc-900 text-zinc-100 px-4 py-3 border border-zinc-700 focus:border-cyan-400 outline-none" required />
          <input type="email" name="email" placeholder="Email" className="rounded bg-zinc-900 text-zinc-100 px-4 py-3 border border-zinc-700 focus:border-cyan-400 outline-none" required />
          <textarea name="details" placeholder="Project Details" rows={4} className="rounded bg-zinc-900 text-zinc-100 px-4 py-3 border border-zinc-700 focus:border-cyan-400 outline-none" required />
          <button type="submit" className="rounded-full px-8 py-3 bg-cyan-500 text-black font-semibold shadow-lg transition hover:glow-cyan flex items-center gap-2"><Mail size={20}/> Send</button>
        </form>
      </Section>

      {/* Footer */}
      <footer className="w-full py-8 text-center text-zinc-500 bg-black border-t border-zinc-800 mt-16">
        <div className="mb-2 font-bold text-cyan-400">AkshLabs</div>
        <div className="mb-2 text-xs">Digital solutions built to last forever</div>
        <div className="flex justify-center gap-4 text-zinc-400">
          {/* Social links placeholder */}
          <a href="#" className="hover:text-cyan-400">Twitter</a>
          <a href="#" className="hover:text-cyan-400">LinkedIn</a>
          <a href="#" className="hover:text-cyan-400">GitHub</a>
        </div>
      </footer>
    </main>
  );
}

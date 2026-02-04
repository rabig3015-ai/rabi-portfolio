"use client";
import { motion } from "framer-motion";
import { DATA } from "@/data/content";
import { Award, Code2, Users, Cpu, GraduationCap, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Experience } from "@/components/Experience";
import { ProjectCard } from "@/components/ProjectCard";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-emerald-500/30">
      <Navbar />

      {/* Hero Section */}
      <section id="about" className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent_50%)]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center max-w-4xl"
        >
          <div className="mb-6 flex justify-center">
            <span className="px-4 py-1.5 rounded-full border border-emerald-500/30 text-emerald-400 text-sm font-medium bg-emerald-500/5 animate-pulse">
              Winner of National ICT Award 2082
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            {DATA.name}.
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            {DATA.role} currently at <span className="text-white font-semibold">Hybrid.co</span>. <br />
            {DATA.description}
          </p>

          <div className="flex gap-4 justify-center">
            <a href="#experience" className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-emerald-400 transition-all flex items-center gap-2">
              Explore Journey <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-6 pb-24 border-b border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DATA.stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 md:p-8 rounded-3xl bg-[#111] border border-white/5 text-center"
            >
              <h3 className="text-3xl font-bold text-emerald-500 mb-1">{stat.value}</h3>
              <p className="text-gray-500 text-sm uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold mb-16 flex items-center gap-3">
          <Users className="text-emerald-500" /> Career Journey
        </h2>
        <Experience />
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-24 border-t border-white/5">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <Cpu className="text-emerald-500" /> Key Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {DATA.projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-[#0f0f0f] py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-emerald-500 font-bold mb-6 flex items-center gap-2"><Code2 size={20} /> Languages</h3>
              <div className="flex flex-wrap gap-2">
                {DATA.skills.languages.map(s => <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-400">{s}</span>)}
              </div>
            </div>
            <div>
              <h3 className="text-emerald-500 font-bold mb-6 flex items-center gap-2"><Award size={20} /> Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {DATA.skills.frameworks.map(s => <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-400">{s}</span>)}
              </div>
            </div>
            <div>
              <h3 className="text-emerald-500 font-bold mb-6 flex items-center gap-2"><Users size={20} /> Tools & Soft Skills</h3>
              <div className="flex flex-wrap gap-2 text-gray-400">
                {DATA.skills.tools.concat(DATA.skills.soft).map(s => <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-400">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="max-w-4xl mx-auto px-6 py-24 border-t border-white/5">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
          <GraduationCap className="text-emerald-500" /> Education
        </h2>
        {DATA.education.map((edu, i) => (
          <div key={i} className="flex justify-between items-center bg-[#111] p-6 rounded-2xl border border-white/5">
            <div>
              <h3 className="font-bold text-xl">{edu.degree}</h3>
              <p className="text-gray-400">{edu.institution}</p>
            </div>
            <div className="text-right text-sm text-gray-500">
              {edu.location}
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-gray-600 text-sm bg-black">
        <p>© 2024 Rabi Ghimire. All rights reserved.</p>
        <p className="mt-2 text-xs">Built with Next.js & Tailwind</p>
      </footer>
    </main>
  );
}

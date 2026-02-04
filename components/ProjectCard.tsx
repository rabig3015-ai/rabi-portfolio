"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProjectProps {
    title: string;
    desc: string;
    tech: string[];
}

export function ProjectCard({ project, index }: { project: ProjectProps, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group p-8 rounded-3xl bg-[#111] border border-white/5 hover:border-emerald-500/50 transition-all hover:shadow-2xl hover:shadow-emerald-500/10"
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                <ExternalLink size={20} className="text-gray-600 group-hover:text-white transition-colors" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">{project.desc}</p>
            <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-md bg-white/5 text-xs font-mono text-gray-300 border border-white/5">
                        {t}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}

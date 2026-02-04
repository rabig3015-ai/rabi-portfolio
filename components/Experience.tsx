"use client";
import { motion } from "framer-motion";
import { DATA } from "@/data/content";

export function Experience() {
    return (
        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
            {DATA.experience.map((exp, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 md:pl-12"
                >
                    {/* Dot */}
                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-black" />

                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <span className="text-emerald-500 font-mono text-sm">{exp.company}</span>
                        <span className="text-gray-500 text-xs md:ml-auto border border-white/10 px-2 py-1 rounded">{exp.period}</span>
                    </div>

                    <p className="text-gray-400 leading-relaxed mb-4">{exp.description}</p>

                    {exp.achievements && (
                        <ul className="list-disc list-inside space-y-1 text-gray-500 text-sm">
                            {exp.achievements.map((item, j) => (
                                <li key={j}>{item}</li>
                            ))}
                        </ul>
                    )}
                </motion.div>
            ))}
        </div>
    );
}

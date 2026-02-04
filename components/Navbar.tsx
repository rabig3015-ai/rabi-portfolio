"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { DATA } from "@/data/content";

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/5"
        >
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <span className="font-bold text-xl tracking-tighter">RG.</span>

                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                    <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                </div>

                <div className="flex gap-4">
                    <a href={DATA.contact.linkedin} target="_blank" className="text-gray-400 hover:text-white transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${DATA.contact.email}`} className="text-gray-400 hover:text-white transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </motion.nav>
    );
}

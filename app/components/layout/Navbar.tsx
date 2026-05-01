"use client";

import { motion } from "framer-motion";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 mix-blend-difference"
    >
      <div className="text-white font-serif text-xl tracking-widest uppercase">
        Studio A<span className="text-[#BFA27E]">V</span>
      </div>
      
      <div className="hidden md:flex items-center space-x-12 text-sm tracking-widest text-white">
        <a href="#about" className="hover:text-[#BFA27E] transition-colors">PHILOSOPHY</a>
        <a href="#projects" className="hover:text-[#BFA27E] transition-colors">PROJECTS</a>
        <a href="#services" className="hover:text-[#BFA27E] transition-colors">SERVICES</a>
      </div>

      <button className="text-white hover:text-[#BFA27E] transition-colors">
        <Menu strokeWidth={1} size={28} />
      </button>
    </motion.nav>
  );
}

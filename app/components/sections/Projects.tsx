"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const allProjects = [
  { id: 1, title: "The Onyx Penthouse", category: "Residential", color: "from-[#2A2A2A] to-[#111]", image: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%231a1a1a%22/%3E%3C/svg%3E')" },
  { id: 2, title: "Lumina Gallery", category: "Commercial", color: "from-[#1A1A1A] to-[#050505]", image: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23222%22/%3E%3C/svg%3E')" },
  { id: 3, title: "Aura Residence", category: "Residential", color: "from-[#332e29] to-[#1a1714]", image: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%232a2420%22/%3E%3C/svg%3E')" },
  { id: 4, title: "Vanguard Office", category: "Commercial", color: "from-[#111] to-[#000]", image: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23111%22/%3E%3C/svg%3E')" },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>("All");
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -250]);

  const filteredProjects = allProjects.filter(p => filter === "All" || p.category === filter);

  return (
    <section id="projects" ref={containerRef} className="py-40 px-8 md:px-12 bg-[#050505] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <h2 className="text-4xl md:text-6xl font-serif tracking-wide">Selected Works</h2>
          
          <div className="flex gap-6 text-sm tracking-widest uppercase opacity-70">
            {["All", "Residential", "Commercial"].map((cat) => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`transition-colors duration-500 pb-1 border-b ${filter === cat ? "border-[#BFA27E] text-[#BFA27E]" : "border-transparent hover:text-white"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          <div className="space-y-12 md:space-y-24 mt-0 md:mt-24">
            <AnimatePresence mode="popLayout">
              {filteredProjects.filter((_, i) => i % 2 === 0).map((project) => (
                <motion.div 
                  key={project.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ y: y1 }} 
                  className="group cursor-pointer block [perspective:1000px]"
                >
                  <motion.div 
                    whileHover={{ scale: 0.98, rotateX: 2, rotateY: -2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative overflow-hidden w-full aspect-[4/5] bg-neutral-900 mb-6"
                  >
                    <div 
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} bg-cover bg-center transition-transform duration-1000 group-hover:scale-110`}
                      style={{ backgroundImage: project.image }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-700" />
                    
                    {/* Hover Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <span className="text-sm tracking-[0.3em] uppercase mb-4 text-[#BFA27E]">View Project</span>
                    </div>
                  </motion.div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <h3 className="text-xl md:text-2xl font-serif group-hover:text-[#BFA27E] transition-colors duration-500">{project.title}</h3>
                    <span className="text-xs tracking-widest opacity-50 uppercase">{project.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="space-y-12 md:space-y-24">
            <AnimatePresence mode="popLayout">
              {filteredProjects.filter((_, i) => i % 2 !== 0).map((project) => (
                <motion.div 
                  key={project.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ y: y2 }} 
                  className="group cursor-pointer block [perspective:1000px]"
                >
                  <motion.div 
                    whileHover={{ scale: 0.98, rotateX: 2, rotateY: -2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative overflow-hidden w-full aspect-[4/5] bg-neutral-900 mb-6"
                  >
                    <div 
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} bg-cover bg-center transition-transform duration-1000 group-hover:scale-110`}
                      style={{ backgroundImage: project.image }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-700" />
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <span className="text-sm tracking-[0.3em] uppercase mb-4 text-[#BFA27E]">View Project</span>
                    </div>
                  </motion.div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <h3 className="text-xl md:text-2xl font-serif group-hover:text-[#BFA27E] transition-colors duration-500">{project.title}</h3>
                    <span className="text-xs tracking-widest opacity-50 uppercase">{project.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

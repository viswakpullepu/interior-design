"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Interior Design",
    description: "Curating private residences that reflect the deepest essence of their inhabitants. We focus on natural light, bespoke materials, and seamless transitions between spaces."
  },
  {
    id: "02",
    title: "Turnkey Projects",
    description: "From architectural concept to the final placement of curated art pieces, we handle every detail of the spatial realization process."
  },
  {
    id: "03",
    title: "Space Planning",
    description: "Optimizing the flow and function of your environment. Every layout is intentionally crafted to maximize volume and create an effortless lifestyle."
  },
  {
    id: "04",
    title: "Renovation",
    description: "Transforming existing structures into modern architectural masterpieces while respecting their foundational heritage and original soul."
  }
];

export default function Services() {
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <section id="services" className="py-40 px-8 md:px-24 bg-[#050505] text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif mb-16 tracking-wide">Expertise</h2>
        
        <div className="border-t border-white/10">
          {services.map((service) => (
            <div key={service.id} className="border-b border-white/10">
              <button 
                onClick={() => setOpenId(openId === service.id ? null : service.id)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-8">
                  <span className="text-sm tracking-widest opacity-50 group-hover:text-[#BFA27E] transition-colors">{service.id}</span>
                  <span className="text-2xl md:text-4xl font-serif group-hover:text-[#BFA27E] transition-colors">{service.title}</span>
                </div>
                <div className="text-[#BFA27E]">
                  {openId === service.id ? <Minus strokeWidth={1} /> : <Plus strokeWidth={1} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openId === service.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 pl-16 max-w-2xl text-lg font-light opacity-70 leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

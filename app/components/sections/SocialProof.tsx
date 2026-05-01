"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Projects Delivered", value: "50+" },
  { label: "Design Awards", value: "12" },
  { label: "Countries", value: "8" }
];

const testimonials = [
  {
    quote: "They didn't just redesign our home; they redefined how we live in it. The attention to light and space is nothing short of masterful.",
    author: "Elena M.",
    role: "Private Residence Client"
  },
  {
    quote: "A rare combination of artistic vision and architectural rigor. The spaces they create evoke a deep sense of calm and effortless luxury.",
    author: "Marcus T.",
    role: "Boutique Hotel Developer"
  }
];

export default function SocialProof() {
  return (
    <section className="py-40 px-8 md:px-24 bg-[#0A0A0A] text-white">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-white/10 py-16 mb-32">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <div className="text-5xl md:text-7xl font-serif text-[#BFA27E] mb-4">{stat.value}</div>
              <div className="text-sm tracking-widest uppercase opacity-50">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col justify-between"
            >
              <p className="text-xl md:text-3xl font-serif font-light leading-relaxed mb-12">
                "{t.quote}"
              </p>
              <div>
                <div className="text-lg tracking-wide">{t.author}</div>
                <div className="text-sm text-[#BFA27E] tracking-widest uppercase mt-2">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

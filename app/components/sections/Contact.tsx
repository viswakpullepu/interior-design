"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-40 px-8 md:px-24 bg-[#050505] text-white z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="flex-1">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif mb-8 leading-tight"
          >
            Initiate a Project.
          </motion.h2>
          <p className="text-lg md:text-xl opacity-70 font-light max-w-md leading-relaxed">
            We take on a select number of commissions each year to ensure uncompromising quality. Contact us to discuss your vision.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-1 relative"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-10"
              >
                <div className="border-b border-white/20 pb-4 group relative">
                  <input 
                    type="text" 
                    required
                    placeholder="Name" 
                    className="w-full bg-transparent outline-none placeholder-white/30 text-xl focus:placeholder-white/60 transition-all font-light peer relative z-10"
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] bg-[#BFA27E] w-0 peer-focus:w-full transition-all duration-700 ease-out" />
                </div>
                <div className="border-b border-white/20 pb-4 group relative">
                  <input 
                    type="email" 
                    required
                    placeholder="Email" 
                    className="w-full bg-transparent outline-none placeholder-white/30 text-xl focus:placeholder-white/60 transition-all font-light peer relative z-10"
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] bg-[#BFA27E] w-0 peer-focus:w-full transition-all duration-700 ease-out" />
                </div>
                <div className="border-b border-white/20 pb-4 group relative">
                  <input 
                    type="text" 
                    placeholder="Project Type (e.g. Residential, Commercial)" 
                    className="w-full bg-transparent outline-none placeholder-white/30 text-xl focus:placeholder-white/60 transition-all font-light peer relative z-10"
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] bg-[#BFA27E] w-0 peer-focus:w-full transition-all duration-700 ease-out" />
                </div>
                
                <div className="mt-4">
                  <button type="submit" className="group relative w-fit py-5 px-10 border border-white/20 overflow-hidden">
                    <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
                    <span className="relative z-10 group-hover:text-[#050505] tracking-[0.2em] text-sm transition-colors duration-700 font-medium uppercase">Submit Inquiry</span>
                  </button>
                  <p className="text-xs tracking-[0.2em] text-white/40 uppercase mt-6">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full flex flex-col justify-center border-l border-[#BFA27E]/30 pl-10"
              >
                <h3 className="text-3xl font-serif text-[#BFA27E] mb-4">Inquiry Received.</h3>
                <p className="text-lg opacity-70 font-light leading-relaxed">
                  Thank you for reaching out. A partner from our studio will contact you shortly to discuss your vision in detail.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

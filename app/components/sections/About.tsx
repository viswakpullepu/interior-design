"use client";

"use client";
import { motion } from "framer-motion";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    }
  }
};

const wordAnimation: any = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function About() {
  const headingWords = "We don't just design spaces. We craft experiences.".split(" ");
  const paragraphWords = "A space should resonate with the deepest parts of who you are. We focus on the unseen—the flow of light, the texture of shadows, and the emotional weight of a room.".split(" ");

  return (
    <section id="about" className="relative py-40 px-8 md:px-24 bg-[#050505] text-white">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[#BFA27E] tracking-[0.3em] text-sm mb-8 uppercase"
        >
          Our Philosophy
        </motion.p>
        
        <motion.h2 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif mb-12 flex flex-wrap justify-center gap-x-4 gap-y-2"
        >
          {headingWords.map((word, i) => (
            <motion.span key={i} variants={wordAnimation} className="inline-block">
              {word}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="text-lg md:text-2xl leading-relaxed font-light max-w-3xl opacity-80 flex flex-wrap justify-center gap-x-2 gap-y-1"
        >
          {paragraphWords.map((word, i) => (
            <motion.span key={i} variants={wordAnimation} className="inline-block">
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </section>
  );
}

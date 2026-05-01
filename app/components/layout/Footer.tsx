"use client";

import AmbientVisual from "../ui/AmbientVisual";

export default function Footer() {
  return (
    <footer className="relative h-[80vh] bg-[#050505] flex flex-col items-center justify-center overflow-hidden">
      <AmbientVisual />
      
      <div className="relative z-10 flex flex-col items-center text-center px-8">
        <h2 className="text-6xl md:text-9xl font-serif text-white opacity-90 tracking-widest mb-8">
          Studio A<span className="text-[#BFA27E]">V</span>
        </h2>
        
        <div className="flex gap-8 text-sm tracking-widest text-white opacity-70 uppercase mb-20">
          <a href="#" className="hover:text-[#BFA27E] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#BFA27E] transition-colors">Behance</a>
          <a href="#" className="hover:text-[#BFA27E] transition-colors">LinkedIn</a>
        </div>
        
        <p className="text-xs tracking-widest text-white opacity-30 uppercase">
          &copy; {new Date().getFullYear()} Studio AV. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

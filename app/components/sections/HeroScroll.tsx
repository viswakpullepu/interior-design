"use client";

import { useRef, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useImagePreloader } from "@/app/hooks/useImagePreloader";

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameCount = 99;
  const { images, loaded } = useImagePreloader(frameCount, "/sequence-1/");
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.8], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]); // Cinematic slow zoom
  const blur = useTransform(scrollYProgress, [0, 0.1], [10, 0]); // Subtle blur -> sharp transition

  useEffect(() => {
    if (!canvasRef.current || !images.length) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const index = Math.round(frameIndex.get());
      const img = images[index];

      // Handle Resize
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      if (img && img.complete && img.naturalWidth !== 0) {
        // Draw object-cover style
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Apply blur filter if supported
        const blurValue = blur.get();
        if (blurValue > 0 && typeof ctx.filter !== "undefined") {
          ctx.filter = `blur(${blurValue}px)`;
        } else {
          ctx.filter = "none";
        }
        
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        ctx.filter = "none"; // reset
      } else {
        // Fallback procedural animation for missing images (enhanced luxury tone)
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        const progress = index / frameCount;
        gradient.addColorStop(0, `#050505`);
        gradient.addColorStop(0.5, `hsl(35, 20%, ${5 + progress * 8}%)`); 
        gradient.addColorStop(1, `#020202`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add subtle volumetric light effect
        const radial = ctx.createRadialGradient(canvas.width/2, 0, 0, canvas.width/2, 0, canvas.height);
        radial.addColorStop(0, `rgba(191, 162, 126, ${0.1 + progress * 0.1})`);
        radial.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    // Subscribing to framer motion value changes
    const unsubscribe = frameIndex.on("change", render);
    const unsubscribeBlur = blur.on("change", render);
    
    // Initial render
    render();
    window.addEventListener("resize", render);

    return () => {
      unsubscribe();
      unsubscribeBlur();
      window.removeEventListener("resize", render);
    };
  }, [images, frameIndex, blur]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0 w-full h-full origin-center">
          <canvas ref={canvasRef} className="w-full h-full" />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/40 pointer-events-none" />
        
        {/* Overlays */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4">
          <motion.div style={{ opacity }} className="absolute text-center flex flex-col items-center">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif text-white tracking-wide mb-6 drop-shadow-2xl">
              Designing Spaces That Define You
            </h1>
            <p className="text-[#BFA27E] tracking-[0.3em] uppercase text-sm md:text-lg opacity-80">
              Where vision meets reality
            </p>
          </motion.div>
        </div>
        
        {/* Loading Indicator */}
        {!loaded && (
          <div className="absolute bottom-10 right-10 text-white/50 font-sans text-xs tracking-[0.2em] uppercase">
            Loading Cinematic Sequence
          </div>
        )}
      </div>
    </div>
  );
}

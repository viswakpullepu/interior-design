"use client";

import { useRef, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useImagePreloader } from "@/app/hooks/useImagePreloader";

export default function SpaceMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameCount = 150;
  const { images, loaded } = useImagePreloader(frameCount, "/sequence-2/");
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3, 0.4], [0, 1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.7, 0.85, 1], [0, 1, 1]);

  useEffect(() => {
    if (!canvasRef.current || !images.length) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const index = Math.round(frameIndex.get());
      const img = images[index];

      // Handle Resize with High DPI Support
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      if (img && img.complete && img.naturalWidth !== 0) {
        const imgRatio = img.width / img.height;
        const canvasDisplayRatio = window.innerWidth / window.innerHeight;
        let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

        if (canvasDisplayRatio > imgRatio) {
          drawWidth = window.innerWidth * dpr;
          drawHeight = (window.innerWidth / imgRatio) * dpr;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = (window.innerHeight * imgRatio) * dpr;
          drawHeight = window.innerHeight * dpr;
          offsetX = (canvas.width - drawWidth) / 2;
        }
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      } else {
        // Fallback procedural animation for SpaceMorph
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const progress = index / frameCount;
        
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = `rgba(191, 162, 126, ${progress * 0.5})`; // Muted Bronze forming
        ctx.lineWidth = 2;
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.max(canvas.width, canvas.height) * progress;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.strokeStyle = "rgba(232, 227, 217, 0.1)";
        ctx.beginPath();
        ctx.moveTo(centerX - radius, centerY);
        ctx.lineTo(centerX + radius, centerY);
        ctx.stroke();
      }
    };

    const unsubscribe = frameIndex.on("change", render);
    
    render();
    window.addEventListener("resize", render);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", render);
    };
  }, [images, frameIndex, loaded]);

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full mix-blend-screen opacity-80" />
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.h2 
            style={{ opacity: opacity1 }} 
            className="text-4xl md:text-6xl font-serif text-[#BFA27E] tracking-wider absolute text-center"
          >
            From Vision.
          </motion.h2>
          
          <motion.h2 
            style={{ opacity: opacity2 }} 
            className="text-4xl md:text-6xl font-serif text-[#BFA27E] tracking-wider absolute text-center"
          >
            Through Precision.
          </motion.h2>

          <motion.h2 
            style={{ opacity: opacity3 }} 
            className="text-4xl md:text-6xl font-serif text-[#BFA27E] tracking-wider absolute text-center"
          >
            To Reality.
          </motion.h2>
        </div>
      </div>
    </div>
  );
}

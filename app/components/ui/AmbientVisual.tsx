"use client";

import { useEffect, useRef, useState } from "react";

export default function AmbientVisual() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy or missing file
        setError(true);
      });
    }
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {!error && (
        <video
          ref={videoRef}
          src="/globe-loop.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="object-cover w-full h-full opacity-20 mix-blend-luminosity"
          onError={() => setError(true)}
        />
      )}
      {error && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#1a1714] to-[#050505] opacity-50 animate-pulse duration-10000" />
      )}
    </div>
  );
}

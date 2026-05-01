"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function AbstractArchitecture() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse, camera } = useThree();

  useFrame(() => {
    // Subtle parallax effect based on mouse movement
    const targetX = (mouse.x * 0.5);
    const targetY = (mouse.y * 0.5);
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#FFFFFF" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#BFA27E" />
      
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <torusKnotGeometry args={[1.5, 0.4, 128, 64]} />
          <MeshDistortMaterial 
            color="#1A1A1A" 
            envMapIntensity={1} 
            clearcoat={1} 
            clearcoatRoughness={0.1} 
            metalness={0.9} 
            roughness={0.2}
            distort={0.3}
            speed={1.5}
          />
        </mesh>
      </Float>
      
      {/* Background architectural elements */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[-4, 2, -5]}>
          <boxGeometry args={[2, 6, 2]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.7} metalness={0.2} />
        </mesh>
      </Float>
      
      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh position={[4, -2, -3]}>
          <boxGeometry args={[3, 4, 1]} />
          <meshStandardMaterial color="#BFA27E" roughness={0.3} metalness={0.8} />
        </mesh>
      </Float>

      <Environment preset="city" />
    </>
  );
}

export default function ThreeScene() {
  return (
    <section className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
          <AbstractArchitecture />
        </Canvas>
      </div>
      
      <div className="relative z-10 pointer-events-none text-center px-6">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[#BFA27E] tracking-[0.3em] text-sm mb-6 uppercase"
        >
          The Third Dimension
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-white max-w-4xl mx-auto leading-tight"
        >
          Luxury is not seen. <br/>
          <span className="italic text-white/70">It is felt.</span>
        </motion.h2>
      </div>
    </section>
  );
}

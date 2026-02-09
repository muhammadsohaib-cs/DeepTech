'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Fixed initialPos typing to allow both numbers and strings (for percentages) to avoid TypeScript errors
const WireframeShape = ({ 
  delay = 0, 
  initialPos = { x: 0, y: 0 } 
}: { 
  delay?: number; 
  initialPos?: { x: number | string; y: number | string } 
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
    animate={{ 
      opacity: [0, 0.2, 0.2, 0],
      scale: [0.8, 1.1, 0.8],
      rotate: 360,
      x: [0, 100, 0],
      y: [0, -150, 0]
    }}
    transition={{ 
      duration: 30, 
      repeat: Infinity, 
      delay,
      ease: "linear"
    }}
    className="absolute pointer-events-none z-0"
    style={{ left: initialPos.x, top: initialPos.y }}
  >
    <svg width="200" height="200" viewBox="0 0 100 100" className="text-white/20">
      <path
        d="M20 20 L80 20 L80 80 L20 80 Z M35 35 L65 35 L65 65 L35 65 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      />
      <line x1="20" y1="20" x2="35" y2="35" stroke="currentColor" strokeWidth="0.5" />
      <line x1="80" y1="20" x2="65" y2="35" stroke="currentColor" strokeWidth="0.5" />
      <line x1="80" y1="80" x2="65" y2="65" stroke="currentColor" strokeWidth="0.5" />
      <line x1="20" y1="80" x2="35" y2="65" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  </motion.div>
);

export const Background: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black pointer-events-none">
      {/* Base Grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.15]" />
      
      {/* Floating 3D-inspired Wireframes */}
      <WireframeShape delay={0} initialPos={{ x: '5%', y: '10%' }} />
      <WireframeShape delay={5} initialPos={{ x: '80%', y: '20%' }} />
      <WireframeShape delay={10} initialPos={{ x: '15%', y: '70%' }} />
      <WireframeShape delay={15} initialPos={{ x: '75%', y: '75%' }} />

      {/* Dust Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle animate-float opacity-0"
            style={{
              width: Math.random() * 2.5 + 'px',
              height: Math.random() * 2.5 + 'px',
              left: Math.random() * 100 + '%',
              top: '100%',
              animationDelay: Math.random() * 25 + 's',
              animationDuration: 20 + Math.random() * 15 + 's'
            }}
          />
        ))}
      </div>

      {/* Animated Spotlight Mouse Gradient */}
      <div 
        className="absolute inset-0 transition-opacity duration-700 opacity-40 pointer-events-none"
        style={{
          background: `radial-gradient(1000px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 85, 255, 0.15), transparent 70%)`
        }}
      />
      
      {/* Stationary Ambient Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-brand-blue/10 rounded-full blur-[180px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-brand-blue/10 rounded-full blur-[180px]" />
    </div>
  );
};
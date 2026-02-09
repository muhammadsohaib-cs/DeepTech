
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Mic2, 
  MessageSquare, 
  BookOpen, 
  Globe, 
  Users, 
  DollarSign, 
  Cpu, 
  Zap,
  Dna,
  TrendingUp,
  Briefcase,
  ShieldCheck
} from 'lucide-react';

const perks = [
  { label: "Open Mic Sessions", icon: <Mic2 size={16} /> },
  { label: "High-Stakes Debates", icon: <MessageSquare size={16} /> },
  { label: "Strategic Seminars", icon: <BookOpen size={16} /> },
  { label: "Global Webinars", icon: <Globe size={16} /> },
  { label: "In-Person Consultation", icon: <Users size={16} /> },
  { label: "VC Matchmaking", icon: <DollarSign size={16} /> }
];

const people = [
  { label: "DeepTech Engineers", icon: <Cpu size={16} /> },
  { label: "Venture Capitalists", icon: <Zap size={16} /> },
  { label: "Startup Founders", icon: <TrendingUp size={16} /> },
  { label: "Research Scientists", icon: <Dna size={16} /> },
  { label: "Policy Makers", icon: <Briefcase size={16} /> },
  { label: "Medical Innovators", icon: <ShieldCheck size={16} /> }
];

const WarpSpeedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars: any[] = [];
    let animationFrame: number;
    const starCount = 400;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: (Math.random() - 0.5) * canvas.width,
          y: (Math.random() - 0.5) * canvas.height,
          z: Math.random() * canvas.width,
          pz: 0
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      
      stars.forEach(s => {
        s.z -= 15; // Speed factor
        if (s.z <= 0) {
          s.z = canvas.width;
          s.x = (Math.random() - 0.5) * canvas.width;
          s.y = (Math.random() - 0.5) * canvas.height;
        }

        const sx = (s.x / s.z) * canvas.width;
        const sy = (s.y / s.z) * canvas.height;
        const r = (1 - s.z / canvas.width) * 2;
        
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 242, 255, ${1 - s.z / canvas.width})`;
        ctx.fill();

        // Draw streak
        if (s.pz > 0) {
           const psx = (s.x / s.pz) * canvas.width;
           const psy = (s.y / s.pz) * canvas.width;
           ctx.beginPath();
           ctx.moveTo(sx, sy);
           ctx.lineTo(psx, psy);
           ctx.strokeStyle = `rgba(0, 85, 255, ${(1 - s.z / canvas.width) * 0.3})`;
           ctx.lineWidth = r / 2;
           ctx.stroke();
        }
        s.pz = s.z;
      });
      
      ctx.restore();
      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-0" 
    />
  );
};

// Using React.FC to fix children and key related TypeScript errors
const FloatingGlassIcon: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  delay?: number; 
}> = ({ 
  children, 
  className, 
  delay = 0 
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
    animate={{ 
      opacity: [0.2, 0.4, 0.2],
      y: [0, -40, 0],
      rotateZ: [0, 10, 0],
      rotateX: [0, 20, 0]
    }}
    transition={{ 
      duration: 10, 
      repeat: Infinity, 
      delay,
      ease: "easeInOut" 
    }}
    className={`absolute pointer-events-none z-10 ${className}`}
  >
    <div className="p-8 rounded-[2rem] bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(0,85,255,0.1)]">
      {children}
    </div>
  </motion.div>
);

// Using React.FC to fix key property related TypeScript error
const Tag: React.FC<{ 
  text: string; 
  icon: React.ReactNode; 
}> = ({ text, icon }) => (
  <div className="flex items-center gap-4 px-10 py-5 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-full whitespace-nowrap group hover:border-brand-blue/60 transition-all duration-300 shadow-[0_0_20px_rgba(0,85,255,0.05)] relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    <span className="text-brand-cyan group-hover:blue-neon-glow transition-all duration-300">
      {icon}
    </span>
    <span className="text-[11px] font-mono font-black tracking-[0.2em] uppercase text-white/50 group-hover:text-white transition-colors">
      {text}
    </span>
  </div>
);

export const WhyJoin: React.FC = () => {
  return (
    <section 
      id="architects-of-change" 
      className="relative py-[180px] bg-black overflow-hidden flex flex-col items-center scroll-mt-[100px]"
    >
      {/* Cinematic Warp-Speed Hub Foundation */}
      <WarpSpeedBackground />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,85,255,0.15)_0%,rgba(0,0,0,1)_80%)] z-0" />

      {/* Rizz Illustrations: Floating 3D Assets */}
      <FloatingGlassIcon className="top-20 left-20" delay={0}>
        <Cpu size={48} className="text-brand-blue opacity-60" strokeWidth={1} />
      </FloatingGlassIcon>
      <FloatingGlassIcon className="bottom-40 right-20" delay={2}>
        <Dna size={48} className="text-brand-cyan opacity-60" strokeWidth={1} />
      </FloatingGlassIcon>
      <FloatingGlassIcon className="top-1/2 left-10" delay={4}>
        <TrendingUp size={40} className="text-brand-purple opacity-60" strokeWidth={1} />
      </FloatingGlassIcon>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <span className="text-[12px] font-black text-brand-blue tracking-[0.8em] uppercase block mb-2 font-mono">
              The Collective
            </span>
            
            <h2 className="text-5xl md:text-[6.5rem] font-syncopate font-bold tracking-[-0.05em] uppercase italic leading-[0.95] flex flex-col items-center">
              <span className="text-white block">WHY JOIN THE</span>
              <span className="bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent px-4 py-2 drop-shadow-[0_0_20px_rgba(0,242,255,0.5)]">
                ARCHITECTS
              </span>
              <span className="text-white block">OF CHANGE?</span>
            </h2>
          </div>

          <div className="max-w-[900px] mx-auto p-12 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl">
            <p className="text-slate-300 text-lg md:text-2xl font-sans font-light leading-[1.8] tracking-wide italic">
              'Bridging the gap between Pakistan’s technical brilliance and global market reality. 
              We are shattering the silos—<span className="text-white font-bold">DeepTech 2026</span> is the mainstream nexus where brilliant technical minds meet the world’s most aggressive capital. This is your laboratory for scale.'
            </p>
          </div>
        </motion.div>
      </div>

      {/* Content Slider: Parallax Kinetic Marquees */}
      <div className="relative w-full space-y-12 overflow-hidden py-10 z-20">
        {/* Track 1: Fast (The Perks) */}
        <div className="flex w-max">
          <motion.div 
            animate={{ x: [0, -1200] }}
            // Fix: Removed invalid x and y properties from transition to resolve Type 'number' has no properties in common with type 'ValueTransition' errors
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-10 pr-10"
          >
            {[...perks, ...perks].map((p, i) => <Tag key={i} text={p.label} icon={p.icon} />)}
          </motion.div>
        </div>

        {/* Track 2: Slow (The People) */}
        <div className="flex w-max">
          <motion.div 
            animate={{ x: [-1200, 0] }}
            // Fix: Removed invalid x and y properties from transition to resolve Type 'number' has no properties in common with type 'ValueTransition' errors
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="flex gap-10 pr-10"
          >
            {[...people, ...people].map((p, i) => <Tag key={i} text={p.label} icon={p.icon} />)}
          </motion.div>
        </div>
      </div>

      {/* Decorative Navigation Point */}
      <div className="relative z-20 w-full flex justify-center mt-20">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-4 opacity-30"
        >
          <span className="text-[9px] font-black tracking-[0.6em] uppercase text-white">System Sync</span>
          <div className="w-px h-16 bg-gradient-to-b from-brand-blue to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

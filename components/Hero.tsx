'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const tickerItems = ["BIOTECH", "QUANTUM", "AI", "SUSTAINABILITY", "ROBOTICS", "NEURAL SYSTEMS", "MATERIALS"];

const PulseWaveform = () => (
  <svg viewBox="0 0 100 40" className="w-full h-12">
    <motion.path
      d="M0 20 L20 20 L25 10 L30 30 L35 20 L50 20 L55 5 L65 35 L70 20 L100 20"
      fill="none"
      stroke="#0055FF"
      strokeWidth="2"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ 
        pathLength: [0, 1], 
        opacity: [0, 1, 1, 0],
        x: [0, 0] 
      }}
      transition={{ 
        duration: 3, 
        repeat: Infinity, 
        ease: "linear" 
      }}
    />
    <motion.path
      d="M0 20 L20 20 L25 10 L30 30 L35 20 L50 20 L55 5 L65 35 L70 20 L100 20"
      fill="none"
      stroke="#0055FF"
      strokeWidth="1"
      opacity="0.3"
    />
  </svg>
);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section id="hero" ref={containerRef} className="relative h-screen flex items-center px-6 md:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 glass-card bg-white/5 backdrop-blur-xl rounded-full text-[10px] font-bold tracking-[0.4em] text-brand-blue uppercase border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse"></span>
            NETWORK STATUS: ACTIVE
          </div>

          <div className="space-y-4">
            <h2 className="text-sm md:text-xl font-medium tracking-[0.4em] text-white/40 uppercase">
              Building Pakistan’s First
            </h2>
            <h1 className="font-impact text-6xl md:text-[8rem] tracking-tighter leading-[0.85] uppercase">
              <span className="text-white block">DEEPTECH</span>
              <span className="blue-neon-glow block">ECOSYSTEM</span>
            </h1>
          </div>

          <p className="max-w-xl text-lg md:text-xl text-white/60 leading-relaxed font-light tracking-wide">
            Bringing Pakistan's Biggest Ideas to Life. We take groundbreaking science out of the lab and into the real world.
          </p>

          <div className="flex items-center gap-6 pt-4">
            {/* Button Fixes applied: w-auto, min-w-fit, px-8, py-4, whitespace-nowrap, tracking-wide */}
            <a href="#about" className="w-auto min-w-fit px-10 py-4 bg-white text-black rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-brand-blue hover:text-white hover:scale-105 transition-all duration-500 shadow-2xl group whitespace-nowrap">
              <span className="flex items-center gap-2">
                INITIATE EXPLORE
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </span>
            </a>
            <div className="hidden md:block h-px w-24 bg-white/10" />
            <span className="hidden md:block text-[9px] font-black tracking-[0.3em] text-white/20 uppercase">
              Lab to Market • Research to Revenue
            </span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden lg:flex justify-end relative"
        >
          <div className="w-full max-w-sm p-12 glass-card bg-black/40 backdrop-blur-3xl rounded-[3rem] space-y-10 relative overflow-hidden group border border-white/10 hover:border-brand-blue/30 transition-all duration-700">
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-blue/10 blur-[60px] rounded-full group-hover:bg-brand-blue/20 transition-all duration-700" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-black text-brand-blue tracking-[0.4em] uppercase">Ecosystem Pulse</h4>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
                  <span className="text-[9px] font-bold text-green-500 uppercase tracking-widest">Live</span>
                </div>
              </div>
              <PulseWaveform />
            </div>

            <div className="space-y-6 pt-6 border-t border-white/5">
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase">Connectivity</h4>
                <p className="text-3xl font-impact text-white italic uppercase tracking-tighter">98.4%</p>
              </div>

              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold text-white/30 tracking-[0.4em] uppercase">Phase</h4>
                  <p className="text-sm font-mono text-brand-blue uppercase tracking-widest">Launch_Prep</p>
                </div>
                <div className="text-[9px] font-mono text-white/20 uppercase tracking-tighter">V.2026.0.1</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full py-8 border-t border-white/5 bg-black/60 backdrop-blur-md overflow-hidden z-20">
        <div className="flex animate-ticker whitespace-nowrap gap-12">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="text-[11px] font-black tracking-[0.6em] text-white/10 hover:text-brand-blue transition-colors uppercase">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
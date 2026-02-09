'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, Users, Globe, Rocket } from 'lucide-react';

const protocols = [
  {
    id: '01',
    label: 'MISSION PROTOCOL 01',
    title: 'ENGINEERING THE FUTURE OF PAKISTAN',
    description: 'Pakistan is full of brilliant scientists and researchers whose work never leaves the library. We are here to ensure that groundbreaking science moves beyond the lab and into the multi-million dollar market.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600'
  },
  {
    id: '02',
    label: 'MISSION PROTOCOL 02',
    title: 'COMMUNITY',
    description: 'A sanctuary for technical collaboration. Building the first DeepTech Hub for sovereign scientific growth in the region.',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600'
  },
  {
    id: '03',
    label: 'MISSION PROTOCOL 03',
    title: 'GLOBAL IMPACT',
    description: 'Connecting local talent with international high-tier venture nodes. Bridging Pakistan\'s intellectual capital with global market liquidity.',
    icon: Globe,
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600'
  },
  {
    id: '04',
    label: 'MISSION PROTOCOL 04',
    title: 'SCALE',
    description: 'Transforming prototypes into multi-national entities with sovereign asset value and national strategic dominance.',
    icon: Rocket,
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=1600'
  }
];

export const AboutSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = protocols.length - 1;
      if (nextIndex >= protocols.length) nextIndex = 0;
      return nextIndex;
    });
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      filter: 'brightness(0.5) blur(10px)',
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: 'brightness(1) blur(0px)',
      scale: 1,
      transition: {
        // Use 'as const' to ensure 'spring' is inferred as the literal type
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.6 },
        filter: { duration: 0.8 },
        // Cast easing array to tuple [number, number, number, number] to match CubicBezier type
        scale: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      filter: 'brightness(0.5) blur(10px)',
      scale: 0.9,
      transition: {
        // Use 'as const' for literal string compatibility
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    })
  };

  const currentProtocol = protocols[index];

  return (
    <section 
      id="about" 
      className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center scroll-mt-0"
      style={{ scrollMarginTop: '0px' }}
    >
      {/* Top Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/5 z-50">
        <motion.div 
          className="h-full bg-brand-blue shadow-[0_0_15px_#0055FF]"
          initial={false}
          animate={{ width: `${((index + 1) / protocols.length) * 100}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 flex items-center justify-center overflow-visible"
        >
          {/* Background Layer with Glitch-like Cinematic Feel */}
          <div className="absolute inset-0 z-0">
            <img 
              src={currentProtocol.image} 
              alt="" 
              className="w-full h-full object-cover brightness-[0.25] grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
            
            {/* Radar Pulse Effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] bg-[radial-gradient(circle,rgba(0,85,255,0.1)_0%,transparent_70%)] animate-pulse" />
               <div className="absolute inset-0 grid-bg opacity-20" />
            </div>
          </div>

          {/* Content Layer */}
          <div className="relative z-10 w-full max-w-7xl px-8 md:px-24 flex flex-col items-center text-center overflow-visible">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-10 w-full flex flex-col items-center overflow-visible"
            >
              <div className="space-y-2 flex flex-col items-center">
                <div className="w-12 h-px bg-brand-blue mb-4" />
                <span className="text-[12px] font-black text-brand-blue tracking-[1.2em] uppercase block">
                  {currentProtocol.label}
                </span>
              </div>

              <div className="overflow-visible px-4 md:px-10">
                <h2 
                  style={{ 
                    fontSize: 'clamp(2.5rem, 8vw, 6rem)', 
                    lineHeight: '1.5', 
                    overflow: 'visible',
                    paddingBottom: '20px' 
                  }}
                  className="font-impact text-white tracking-tighter uppercase italic silver-gradient-text !overflow-visible block"
                >
                  {currentProtocol.title === 'ENGINEERING THE FUTURE OF PAKISTAN' ? (
                    <>ENGINEERING THE <br className="hidden md:block" /> <span className="blue-neon-glow">FUTURE</span> OF PAKISTAN</>
                  ) : (
                    currentProtocol.title
                  )}
                </h2>
              </div>

              <p className="text-slate-400 text-xl md:text-2xl font-light leading-relaxed tracking-[0.05em] font-sans max-w-3xl mx-auto bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                {currentProtocol.description}
              </p>

              <div className="pt-12">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 rounded-full border border-brand-blue/30 flex items-center justify-center text-brand-blue"
                >
                  <currentProtocol.icon size={40} strokeWidth={1} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-50 flex justify-between px-6 md:px-12 pointer-events-none">
        <button 
          onClick={() => paginate(-1)}
          className="w-20 h-20 rounded-full border border-white/5 bg-black/40 backdrop-blur-xl flex items-center justify-center text-white/40 hover:text-white hover:border-brand-blue/50 hover:bg-brand-blue/20 transition-all pointer-events-auto group"
        >
          <ChevronLeft size={48} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={() => paginate(1)}
          className="w-20 h-20 rounded-full border border-white/5 bg-black/40 backdrop-blur-xl flex items-center justify-center text-white/40 hover:text-white hover:border-brand-blue/50 hover:bg-brand-blue/20 transition-all pointer-events-auto group"
        >
          <ChevronRight size={48} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Bottom Protocol Indicator */}
      <div className="absolute bottom-12 left-12 z-50 hidden md:flex flex-col gap-4">
        {protocols.map((p, i) => (
          <button
            key={p.id}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className="flex items-center gap-4 group"
          >
            <div className={`h-px transition-all duration-500 ${index === i ? 'w-12 bg-brand-blue' : 'w-4 bg-white/20 group-hover:w-8 group-hover:bg-white/40'}`} />
            <span className={`text-[9px] font-black tracking-widest uppercase transition-colors ${index === i ? 'text-brand-blue' : 'text-white/20 group-hover:text-white/60'}`}>
              NODE_0{p.id}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
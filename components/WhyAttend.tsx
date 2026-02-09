'use client';

import React from 'react';
import { motion } from 'framer-motion';

const audiences = [
  { 
    id: 'tech', 
    title: 'Tech enthusiasts', 
    text: 'Witness hardware prototypes that defy current engineering limits.', 
    icon: '⚡', 
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'ai', 
    title: 'AI enthusiasts', 
    text: 'Explore neural systems designed for national sovereignty.', 
    icon: '🧠', 
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'biotech', 
    title: 'Biotech pioneers', 
    text: 'Syn-bio breakthroughs that will redefine longevity and healthcare.', 
    icon: '🧬', 
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'quantum', 
    title: 'Quantum analysts', 
    text: 'Hardware-level sensing and computation for high-frontier tasks.', 
    icon: '💠', 
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'vc', 
    title: 'Venture capitalists', 
    text: 'Access the pipeline of Pakistan’s first deeptech unicorns.', 
    icon: '💰', 
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'sustainability', 
    title: 'Climate strategists', 
    text: 'Scalable energy solutions and sustainable materials science.', 
    icon: '🌍', 
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800' 
  },
];

export const WhyAttend: React.FC = () => {
  return (
    <section id="why-attend" className="py-40 bg-black px-6 md:px-24 overflow-hidden antialiased">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-[10px] font-black text-brand-blue tracking-[0.8em] uppercase block mb-4 font-syncopate">Audience Nodes</span>
          <div className="clipping-fix mx-auto">
            <h2 className="text-5xl md:text-8xl font-syncopate font-bold text-white tracking-widest uppercase italic silver-gradient-text pb-4 leading-tight">
              WHY <span className="blue-neon-glow">ATTEND?</span>
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {audiences.map((audience, idx) => (
            <motion.div
              key={audience.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring", 
                stiffness: 100, 
                damping: 20, 
                delay: idx * 0.05 
              }}
              whileHover={{ 
                scale: 1.02, 
                y: -8,
                backgroundColor: "rgba(255, 255, 255, 0.05)"
              }}
              className="group relative flex flex-col justify-end min-h-[480px] bg-black border border-white/10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:border-brand-blue/50 hover:shadow-[0_0_30px_rgba(0,85,255,0.2)]"
            >
              {/* Image Background with Dark Gradient Overlay */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src={audience.image} 
                  alt={audience.title} 
                  className="w-full h-full object-cover grayscale brightness-[0.3] group-hover:grayscale-0 group-hover:brightness-75 group-hover:scale-110 transition-all duration-1000" 
                />
                {/* Dark Vignette for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
              </div>

              {/* Card Content - Aligned Bottom Left */}
              <div className="relative z-20 p-10 space-y-6 text-left">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-brand-blue/20 group-hover:border-brand-blue/30 transition-all duration-500">
                  {audience.icon}
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-3xl font-montserrat font-black text-white tracking-[0.1em] transition-colors leading-tight uppercase">
                    {audience.title}
                  </h3>
                  <p className="text-slate-300 text-base font-sans font-light leading-relaxed tracking-wide group-hover:text-white transition-colors max-w-[280px]">
                    {audience.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
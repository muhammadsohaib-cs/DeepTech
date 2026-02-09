'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const metrics = [
  { value: 20, suffix: "+", title: "STRATEGIC PARTNERS", subtitle: "Global Tech Alliances" },
  { value: 50, suffix: "+", title: "DEEPTECH STARTUPS", subtitle: "Scaling Innovation" },
  { value: 100, suffix: "+", title: "INDUSTRY MENTORS", subtitle: "Expert Guidance" },
  { prefix: "PKR ", value: 5, suffix: "B+", title: "MARKET POTENTIAL", subtitle: "Projected Ecosystem Value", highlight: true },
];

const CountUp = ({ value, prefix = "", suffix = "", highlight = false }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  
  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(latest) {
          setCount(Math.floor(latest));
        },
      });
      return () => controls.stop();
    } else {
      setCount(0);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className={`font-impact text-5xl md:text-6xl lg:text-7xl tracking-tighter flex items-baseline justify-center transition-all duration-500 ${highlight ? 'blue-neon-glow' : 'silver-gradient-text'}`}>
      {prefix && <span className="text-2xl md:text-3xl mr-1 text-white/20 font-sans font-black italic">{prefix}</span>}
      <span>{count.toLocaleString()}</span>
      <span className={`opacity-80 ml-0.5 ${highlight ? 'animate-pulse-fast' : ''}`}>{suffix}</span>
    </div>
  );
};

export const Impact: React.FC = () => {
  return (
    <section id="impact" className="relative py-32 bg-slate-900/40 border-y border-white/5 z-20">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 scanline-effect animate-scanline opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-[10px] font-black text-brand-blue tracking-[0.8em] uppercase mb-4 block">Ecosystem Analysis</span>
          <h2 className="text-4xl md:text-5xl font-impact text-white tracking-tighter uppercase italic">
            ECOSYSTEM <span className="blue-neon-glow">IMPACT</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 border-white/10">
          {metrics.map((metric, idx) => (
            <div 
              key={idx} 
              className="group py-16 px-8 flex flex-col items-center text-center transition-all duration-500 hover:bg-white/[0.01] border-white/10 md:border-l first:border-l-0"
            >
              <div className="h-28 flex items-center justify-center mb-6">
                <CountUp 
                  value={metric.value} 
                  prefix={metric.prefix} 
                  suffix={metric.suffix}
                  highlight={metric.highlight}
                />
              </div>
              
              <div className="space-y-3">
                <h4 className="text-[11px] font-black tracking-[0.3em] text-white uppercase group-hover:text-brand-blue transition-colors">
                  {metric.title}
                </h4>
                <p className="text-[10px] font-bold text-white/30 tracking-[0.2em] uppercase leading-relaxed max-w-[180px] mx-auto">
                  {metric.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
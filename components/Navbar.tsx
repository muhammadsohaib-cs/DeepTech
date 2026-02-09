'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Summit 2026', href: '#summit-2026' },
  { name: 'Core', href: '#core' },
  { name: 'Join', href: '#architects-of-change' },
  { name: 'Team', href: '#team' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const scrollPos = window.scrollY + 200;
      const sections = navLinks.map(link => link.href.substring(1));

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (window.location.hash.startsWith('#/why-attend/')) {
      window.location.hash = '/';
      return;
    }

    if (href.startsWith('#')) {
      e.preventDefault();
      const sectionId = href.substring(1);
      const element = document.getElementById(sectionId);
      
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 z-[100] w-full px-4 md:px-10 py-6">
      <nav className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-700 ${
        scrolled 
        ? 'bg-black/80 backdrop-blur-2xl border border-white/10 px-8 py-4 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)]' 
        : 'bg-transparent px-8 py-4'
      }`}>
        
        <a href="#hero" onClick={(e) => handleClick(e, '#hero')} className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_8px_rgba(0,85,255,0.6)]">
              <path d="M50 18 L75 33 L75 67 L50 82 L25 67 L25 33 Z" fill="#0055FF" />
            </svg>
          </div>
          <div className="flex items-center gap-1 font-impact tracking-tighter uppercase italic text-white group-hover:blue-neon-glow transition-all">
            <span className="text-lg">DEEP</span>
            <span className="text-white/40 text-lg group-hover:text-white/60">Tech</span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8 md:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`text-[10px] font-black tracking-[0.4em] uppercase transition-all duration-500 relative py-2 ${
                activeSection === link.href.substring(1) 
                ? 'text-brand-blue blue-neon-glow' 
                : 'text-white/60 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.href.substring(1) && (
                <motion.span 
                  layoutId="navActive"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-blue shadow-[0_0_12px_#0055FF]" 
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button 
            onClick={() => {
              const el = document.getElementById('contact');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black tracking-widest uppercase hover:bg-brand-blue hover:border-brand-blue hover:text-white transition-all"
          >
            Join Summit
          </button>
        </div>
      </nav>
    </header>
  );
};
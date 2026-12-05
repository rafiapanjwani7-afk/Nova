import React, { useRef, Suspense } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { ArrowDown, Sparkles } from 'lucide-react';
import { HeroScene } from '../3d/HeroScene';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-badge', { y: 30, opacity: 0, duration: 0.8, delay: 0.2 })
      .from('.hero-title', { y: 50, opacity: 0, duration: 1 }, '-=0.4')
      .from('.hero-desc', { y: 30, opacity: 0, duration: 0.8 }, '-=0.6')
      .from('.hero-cta', { y: 20, opacity: 0, stagger: 0.2, duration: 0.8 }, '-=0.4')
      .from('.hero-stats', { y: 20, opacity: 0, duration: 0.8 }, '-=0.4')
      .from('.hero-canvas-wrapper', { scale: 0.95, opacity: 0, duration: 1.2 }, '-=1');
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Text Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          
          <div className={`hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 ${
            isDark 
              ? 'bg-[#12101C] text-[#A78BFA] border border-white/10' 
              : 'bg-purple-100 text-purple-700 border border-purple-200'
          }`}>
            <Sparkles size={14} /> Interactive Studio & Digital Lab
          </div>

          <h1 className={`hero-title font-heading font-extrabold text-4xl sm:text-6xl xl:text-7xl leading-[1.1] tracking-tight mb-6 ${
            isDark ? 'text-[#F7F4FF]' : 'text-slate-900'
          }`}>
            Design Beyond the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#C084FC] to-purple-400">
              Ordinary.
            </span>
          </h1>

          <p className={`hero-desc text-base sm:text-lg max-w-xl leading-relaxed mb-8 ${
            isDark ? 'text-[#A5A0B5]' : 'text-slate-600'
          }`}>
            Exploring the space where creative design, immersive visuals and digital experiences meet. Crafting bespoke 3D applications and award-winning interactive interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#experiments"
              className="hero-cta px-8 py-4 rounded-full font-semibold text-sm tracking-wide bg-gradient-to-r from-[#A78BFA] to-[#C084FC] text-[#080710] shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
            >
              Explore the Work
            </a>
            <a
              href="#about"
              className={`hero-cta px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 ${
                isDark 
                  ? 'bg-[#12101C] text-[#F7F4FF] hover:bg-white/10 border border-white/10' 
                  : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Our Studio
            </a>
          </div>

          {/* Bottom Indicators */}
          <div className="hero-stats mt-16 flex items-center gap-8 pt-8 border-t border-white/10 w-full max-w-md">
            <div>
              <p className={`text-xs uppercase tracking-wider font-semibold ${isDark ? 'text-[#A5A0B5]' : 'text-slate-500'}`}>Est. Studio</p>
              <p className="font-heading text-lg font-bold">2026 / LAB</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div>
              <p className={`text-xs uppercase tracking-wider font-semibold ${isDark ? 'text-[#A5A0B5]' : 'text-slate-500'}`}>Core Stack</p>
              <p className="font-heading text-lg font-bold">R3F + WebGL</p>
            </div>
          </div>

        </div>

        {/* Right 3D Visual Container */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px] w-full hero-canvas-wrapper">
          <div className={`relative w-full h-full rounded-3xl overflow-hidden border backdrop-blur-sm ${
            isDark ? 'bg-[#12101C]/40 border-white/10 shadow-2xl' : 'bg-white/60 border-slate-200 shadow-xl'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#A78BFA]/10 via-transparent to-[#C084FC]/10 pointer-events-none z-10" />
            
            <Suspense fallback={
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA] animate-pulse">
                  Loading 3D Environment...
                </span>
              </div>
            }>
              <HeroScene />
            </Suspense>

            <div className="absolute bottom-4 left-4 right-4 text-center z-20 pointer-events-none">
              <p className={`text-[10px] font-mono tracking-widest uppercase ${isDark ? 'text-[#A5A0B5]/70' : 'text-slate-500/70'}`}>
                [ Interactive WebGL Sculpture • Drag to Rotate ]
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] tracking-widest uppercase font-mono">Scroll</span>
        <ArrowDown size={14} className="animate-bounce text-[#A78BFA]" />
      </div>
    </section>
  );
};
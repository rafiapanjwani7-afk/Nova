import React, { useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Eye, Shield, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const About = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from('.about-content', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      },
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.from('.about-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      },
      x: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Editorial Headline */}
          <div className="lg:col-span-6 about-content">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A78BFA] block mb-3">
              About NOVA
            </span>
            <h2 className={`font-heading text-3xl sm:text-5xl font-extrabold leading-tight mb-6 ${
              isDark ? 'text-[#F7F4FF]' : 'text-slate-900'
            }`}>
              Where code meets spatial imagination.
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed mb-6 ${
              isDark ? 'text-[#A5A0B5]' : 'text-slate-600'
            }`}>
              NOVA is an independent creative experience studio. We bridge the gap between flat web design and immersive three-dimensional environments.
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-[#A5A0B5]/80' : 'text-slate-500'}`}>
              Our philosophy centers on performance, beauty, and emotional impact. We don't build generic web pages; we engineer interactive digital moments.
            </p>
          </div>

          {/* Key Value Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className={`about-card p-6 rounded-2xl border ${
              isDark ? 'bg-[#12101C] border-white/10' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <Zap className="text-[#A78BFA] mb-4" size={28} />
              <h3 className="font-heading font-bold text-lg mb-2">High Performance</h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#A5A0B5]' : 'text-slate-600'}`}>
                Optimized WebGL rendering pipeline ensuring 60FPS across modern desktop and mobile browsers.
              </p>
            </div>

            <div className={`about-card p-6 rounded-2xl border ${
              isDark ? 'bg-[#12101C] border-white/10' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <Eye className="text-[#C084FC] mb-4" size={28} />
              <h3 className="font-heading font-bold text-lg mb-2">Cinematic Design</h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#A5A0B5]' : 'text-slate-600'}`}>
                Meticulous focus on lighting, typography, spatial depth, and interactive camera movement.
              </p>
            </div>

            <div className={`about-card sm:col-span-2 p-6 rounded-2xl border ${
              isDark ? 'bg-[#12101C] border-white/10' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <Shield className="text-[#A78BFA] mb-4" size={28} />
              <h3 className="font-heading font-bold text-lg mb-2">Modern Architecture</h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#A5A0B5]' : 'text-slate-600'}`}>
                Built with React, Three.js, GSAP, and modular state management to ensure long-term scalability.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
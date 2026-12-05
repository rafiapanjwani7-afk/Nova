import React, { useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Compass, Cpu, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const Process = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef(null);

  const steps = [
    {
      number: '01',
      title: 'Discover',
      icon: Compass,
      description: 'Uncovering core brand identity, defining 3D aesthetics, camera angles, and interactive goals.'
    },
    {
      number: '02',
      title: 'Design',
      icon: Cpu,
      description: 'Prototyping shaders, geometry compositions, spatial layouts, and motion behaviors.'
    },
    {
      number: '03',
      title: 'Experience',
      icon: Sparkles,
      description: 'Engineering high-performance React Three Fiber scenes with smooth GSAP animations.'
    }
  ];

  useGSAP(() => {
    gsap.from('.process-header', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.from('.process-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="process" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="process-header text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A78BFA] block mb-3">
            Workflow
          </span>
          <h2 className={`font-heading text-3xl sm:text-5xl font-extrabold ${isDark ? 'text-[#F7F4FF]' : 'text-slate-900'}`}>
            Creative Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`process-card relative p-8 rounded-2xl border transition-all duration-300 hover:border-[#A78BFA]/50 ${
                  isDark ? 'bg-[#12101C] border-white/10' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-heading font-extrabold text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#C084FC]">
                    {step.number}
                  </span>
                  <div className={`p-3 rounded-full ${isDark ? 'bg-white/5 text-[#A78BFA]' : 'bg-purple-50 text-purple-600'}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className={`font-heading text-2xl font-bold mb-3 ${isDark ? 'text-[#F7F4FF]' : 'text-slate-900'}`}>
                  {step.title}
                </h3>

                <p className={`text-sm leading-relaxed ${isDark ? 'text-[#A5A0B5]' : 'text-slate-600'}`}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
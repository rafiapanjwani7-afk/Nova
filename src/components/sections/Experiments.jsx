import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { fetchProjects } from '../../services/projectService';
import { ArrowUpRight, Layers, Loader2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const Experiments = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef(null);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetchProjects().then((data) => {
      if (isMounted) {
        setProjects(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useGSAP(() => {
    gsap.from('.experiment-header', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    if (!loading) {
      gsap.from('.experiment-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
      });
    }
  }, { scope: containerRef, dependencies: [loading] });

  return (
    <section ref={containerRef} id="experiments" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="experiment-header flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A78BFA] mb-3">
              <Layers size={14} /> Selected Work
            </div>
            <h2 className={`font-heading text-3xl sm:text-5xl font-extrabold ${isDark ? 'text-[#F7F4FF]' : 'text-slate-900'}`}>
              Featured Experiments
            </h2>
          </div>
          <p className={`max-w-md text-sm sm:text-base ${isDark ? 'text-[#A5A0B5]' : 'text-slate-600'}`}>
            A curation of real-time 3D environments, custom GLSL shaders, and interactive web prototypes.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="animate-spin text-[#A78BFA]" size={36} />
          </div>
        ) : (
          /* Project Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`experiment-card group relative rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 ${
                  isDark 
                    ? 'bg-[#12101C] border-white/10 hover:border-[#A78BFA]/50' 
                    : 'bg-white border-slate-200 hover:border-purple-300 shadow-md'
                }`}
              >
                {/* Visual Showcase Gradient Area */}
                <div className={`h-64 relative overflow-hidden bg-gradient-to-br ${project.previewGradient} flex items-center justify-center p-6`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                  
                  {/* Decorative Abstract Geometry for Thumbnail */}
                  <div className="w-32 h-32 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md transform rotate-12 group-hover:rotate-45 group-hover:scale-110 transition-all duration-700 flex items-center justify-center">
                    <span className="font-mono text-2xl font-bold text-white/40">3D</span>
                  </div>

                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-mono px-3 py-1 rounded-full border border-white/10">
                    {project.year}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <span className="text-xs font-semibold text-[#A78BFA] uppercase tracking-wider block mb-2">
                    {project.category}
                  </span>
                  
                  <h3 className={`font-heading text-xl font-bold mb-2 group-hover:text-[#A78BFA] transition-colors ${
                    isDark ? 'text-[#F7F4FF]' : 'text-slate-900'
                  }`}>
                    {project.title}
                  </h3>

                  <p className={`text-xs leading-relaxed mb-6 line-clamp-3 ${
                    isDark ? 'text-[#A5A0B5]' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-md ${
                          isDark 
                            ? 'bg-white/5 text-[#A5A0B5] border border-white/5' 
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link Footer */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider pt-4 border-t w-full justify-between group-hover:text-[#A78BFA] transition-colors ${
                      isDark ? 'border-white/10 text-white' : 'border-slate-100 text-slate-800'
                    }`}
                  >
                    View Case Study
                    <ArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Experiments', href: '#experiments' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' }
  ];

  const isDark = theme === 'dark';

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#080710]/85 backdrop-blur-md border-b border-white/10 py-4 shadow-lg shadow-black/20'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="font-heading font-extrabold text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#C084FC]">
            NOVA
          </span>
          <span className="w-2 h-2 rounded-full bg-[#A78BFA] group-hover:scale-125 transition-transform duration-300" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm font-medium transition-colors hover:text-[#A78BFA] cursor-pointer ${
                isDark ? 'text-[#A5A0B5]' : 'text-slate-600'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className={`p-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              isDark
                ? 'bg-[#12101C] text-[#A78BFA] hover:bg-white/10 border border-white/10'
                : 'bg-slate-100 text-purple-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#C084FC] text-[#080710] hover:opacity-95 transition-opacity cursor-pointer"
          >
            Let's Talk <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Toggle Buttons */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme Mobile"
            className={`p-2 rounded-full cursor-pointer ${
              isDark ? 'bg-[#12101C] text-[#A78BFA]' : 'bg-slate-100 text-purple-600'
            }`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className={`cursor-pointer ${isDark ? 'text-[#F7F4FF]' : 'text-slate-900'}`}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden absolute top-full left-0 right-0 p-6 border-b shadow-xl transition-all ${
            isDark
              ? 'bg-[#080710]/95 border-white/10 text-white'
              : 'bg-white/95 border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-medium hover:text-[#A78BFA] py-1 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-2 text-center text-sm font-semibold uppercase tracking-wider px-5 py-3 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#C084FC] text-[#080710] cursor-pointer"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
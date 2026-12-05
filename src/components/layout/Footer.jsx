import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faTwitter, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

export const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 border-t ${
      isDark ? 'bg-[#080710] border-white/10 text-[#A5A0B5]' : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="font-heading font-extrabold text-xl text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#C084FC]">
            NOVA
          </span>
          <span className="text-xs">© {new Date().getFullYear()} NOVA Studio. All rights reserved.</span>
        </div>

        {/* Font Awesome Social Icons */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#A78BFA] transition-colors text-lg"
            aria-label="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#A78BFA] transition-colors text-lg"
            aria-label="Twitter"
          >
            <FontAwesomeIcon icon={faTwitter} />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#A78BFA] transition-colors text-lg"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedinIn} />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className={`p-3 rounded-full transition-colors cursor-pointer ${
            isDark ? 'bg-[#12101C] hover:bg-white/10 text-[#F7F4FF]' : 'bg-white hover:bg-slate-200 text-slate-900 border border-slate-200'
          }`}
          aria-label="Back to Top"
        >
          <FontAwesomeIcon icon={faArrowUp} />
        </button>

      </div>
    </footer>
  );
};
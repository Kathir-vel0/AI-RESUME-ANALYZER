import React from 'react';
import { Sun, Moon, Cpu, Globe, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ onDocsOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-8 pointer-events-none">
      <div className="container mx-auto max-w-[1400px] flex justify-between items-center pointer-events-auto">
        {/* Logo Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 group cursor-pointer"
          onClick={(e) => handleNavClick(e, '#root')}
        >
          <div className="p-3 bg-saas-accent/10 rounded-2xl border border-saas-accent/20 group-hover:neon-glow transition-all duration-500">
            <Cpu size={28} className="text-saas-accent group-hover:rotate-[360deg] transition-transform duration-1000" />
          </div>
          <span className="text-3xl font-black tracking-tighter text-saas-text">
            AI RESUME <span className="text-saas-accent">ANALYZER</span>
          </span>
        </motion.div>

        {/* Action Controls */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          {/* Glass Navigation Bar */}
          <div className="hidden lg:flex items-center gap-10 px-10 py-4 glass-panel rounded-full border border-saas-border shadow-saas mr-4">
            <button onClick={(e) => handleNavClick(e, '#features')} className="text-[11px] font-black uppercase tracking-[0.3em] text-saas-muted hover:text-saas-accent transition-colors">Cluster Analysis</button>
            <button onClick={(e) => handleNavClick(e, '#upload')} className="text-[11px] font-black uppercase tracking-[0.3em] text-saas-muted hover:text-saas-accent transition-colors">Resume Intelligence</button>
            <div className="w-[1px] h-4 bg-saas-border" />
            <div className="flex items-center gap-2 text-[10px] font-black text-saas-accent uppercase tracking-[0.2em]">
               <Globe size={14} />
               <span>v2.0.4 Online</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             {/* Theme Toggle */}
             <button
              onClick={toggleTheme}
              className="p-4 glass-card rounded-2xl border border-saas-border text-saas-muted hover:text-saas-accent hover:border-saas-accent/30 hover:neon-glow transition-all active:scale-90"
              title={theme === 'dark' ? "Initialize Photonic Mode" : "Initialize AI Darkness"}
            >
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>

            {/* Premium CTA */}
            <button 
              onClick={(e) => handleNavClick(e, '#upload')}
              className="hidden md:flex neon-btn px-8 py-4 text-black font-black rounded-2xl flex items-center gap-3 group text-sm"
            >
              Initialize Sync
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;

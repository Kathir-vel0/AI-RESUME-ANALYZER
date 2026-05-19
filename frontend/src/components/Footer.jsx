import React from 'react';
import { Github, Linkedin, Cpu, Twitter, Globe, Shield } from 'lucide-react';

const Footer = ({ onDocsOpen }) => {
  return (
    <footer className="relative pt-32 pb-16 overflow-hidden bg-saas-bg">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-saas-border to-transparent opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-8 group cursor-pointer">
              <div className="p-2.5 bg-saas-accent/10 rounded-xl border border-saas-accent/20 group-hover:neon-glow transition-all">
                <Cpu size={24} className="text-saas-accent" />
              </div>
              <span className="text-2xl font-black tracking-tight text-saas-text">
                AI RESUME <span className="text-saas-accent">ANALYZER</span>
              </span>
            </div>
            <p className="text-saas-muted text-lg font-light max-w-sm leading-relaxed mb-10">
              The world's most advanced AI resume analyzer. Decoding human 
              experience for the automated recruitment era.
            </p>
            <div className="flex items-center gap-6">
              {[Github, Linkedin, Twitter, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 glass-card rounded-xl flex items-center justify-center border border-saas-border text-saas-muted hover:text-saas-accent hover:border-saas-accent/30 hover:neon-glow transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-saas-text mb-8">Ecosystem</h4>
            <ul className="space-y-4 text-saas-muted font-medium text-sm">
              <li><button onClick={onDocsOpen} className="hover:text-saas-accent transition-colors">AI Analysis Engine</button></li>
              <li><button onClick={onDocsOpen} className="hover:text-saas-accent transition-colors">Cluster Analysis</button></li>
              <li><button onClick={onDocsOpen} className="hover:text-saas-accent transition-colors">JD Sync Protocol</button></li>
              <li><button onClick={onDocsOpen} className="hover:text-saas-accent transition-colors">API Documentation</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-saas-text mb-8">Security</h4>
            <div className="glass-card p-6 rounded-2xl border border-saas-border mb-4">
              <div className="flex items-center gap-3 mb-4 text-saas-accent">
                <Shield size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">v2.0 Compliant</span>
              </div>
              <p className="text-[10px] text-saas-muted leading-relaxed font-bold">
                Analysis data is encrypted using 256-bit AES protocols and purged 
                immediately after report generation unless archival is requested.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-saas-border/30">
          <p className="text-saas-muted text-xs font-bold tracking-widest uppercase">
            © {new Date().getFullYear()} AI RESUME ANALYZER • ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-saas-muted">
             <a href="#" className="hover:text-saas-accent transition-colors">Privacy Protocol</a>
             <a href="#" className="hover:text-saas-accent transition-colors">Terms of Analysis</a>
             <a href="#" className="hover:text-saas-accent transition-colors">System Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

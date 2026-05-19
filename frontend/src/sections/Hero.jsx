import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Activity, Terminal, Shield } from 'lucide-react';

const Hero = ({ onDocsOpen }) => {
  return (
    <section id="home" className="relative min-h-[110vh] pt-48 pb-32 overflow-hidden flex items-center justify-center">
      {/* Background Cinematic Atmosphere - Fixed z-index to stay back */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-saas-accent/10 blur-[150px] rounded-full animate-pulse-slow opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-saas-bg to-transparent z-0" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass-card border border-saas-accent/20 mb-12 shadow-glow"
        >
          <div className="relative">
            <Sparkles size={16} className="text-saas-accent animate-pulse" />
            <div className="absolute inset-0 blur-md bg-saas-accent/40" />
          </div>
          <span className="text-xs font-black tracking-[0.3em] text-saas-text uppercase">AI RESUME ANALYSIS v2.1</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
          className="text-6xl md:text-[9rem] font-black mb-8 leading-[0.9] tracking-tighter text-saas-text"
        >
          ENGINEERED FOR <br />
          <span className="bg-gradient-to-r from-saas-accent via-saas-accent-blue to-saas-accent-purple bg-clip-text text-transparent neon-text">
            HIREABILITY.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-saas-muted max-w-4xl mx-auto text-xl md:text-2xl mb-16 leading-relaxed font-light"
        >
          The next-generation AI orchestrator that optimizes your career trajectory. 
          Analyze, simulate, and outperform automated recruitment systems with 
          precision-weighted intelligence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <button 
            onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
            className="neon-btn px-14 py-6 text-black font-black rounded-2xl transition-all flex items-center gap-4 group text-xl shadow-glow-lg"
          >
            Launch AI Analysis
            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
          </button>
          
          <button 
            onClick={onDocsOpen}
            className="px-14 py-6 glass-panel rounded-2xl font-black transition-all border border-saas-border text-saas-text hover:bg-saas-accent/5 text-xl flex items-center gap-3"
          >
            <Terminal size={20} className="text-saas-accent" />
            Documentation
          </button>
        </motion.div>
        
        {/* Floating Metrics Preview */}
        <div className="mt-32 relative max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-saas border border-saas-border p-4 md:p-12 shadow-saas relative group overflow-hidden"
          >
             <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
             <div className="absolute inset-0 bg-gradient-to-br from-saas-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
             
             <div className="flex items-center justify-between mb-12 relative z-10">
               <div className="flex gap-2.5">
                 <div className="w-4 h-4 rounded-full bg-red-500/30 border border-red-500/50" />
                 <div className="w-4 h-4 rounded-full bg-yellow-500/30 border border-yellow-500/50" />
                 <div className="w-4 h-4 rounded-full bg-green-500/30 border border-green-500/50" />
               </div>
               <div className="px-6 py-2 glass-card rounded-full border border-saas-border text-[12px] font-bold text-saas-muted flex items-center gap-3">
                 <Shield size={14} className="text-saas-accent" />
                 Secure Protocol: analysis_cluster_a1
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10 text-left">
                {[
                  { icon: Activity, label: "ATS Compatibility", val: "94.2%", color: "text-saas-accent" },
                  { icon: Sparkles, label: "AI Match Score", val: "88.7%", color: "text-saas-accent-blue" },
                  { icon: Terminal, label: "Response Latency", val: "420ms", color: "text-saas-accent-purple" }
                ].map((stat, i) => (
                  <div key={i} className="p-8 glass-card rounded-[2rem] border-saas-border/30 hover:border-saas-accent/40 transition-all group/stat">
                    <stat.icon className={`${stat.color} mb-6 group-hover/stat:scale-110 transition-transform`} size={32} />
                    <p className="text-saas-muted text-xs font-black uppercase tracking-widest mb-2">{stat.label}</p>
                    <h4 className="text-4xl font-black text-saas-text">{stat.val}</h4>
                    <div className="mt-6 w-full h-1.5 bg-saas-bg rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         whileInView={{ width: '80%' }}
                         className={`h-full bg-gradient-to-r from-transparent to-${stat.color.split('-')[1]}-500 opacity-50`}
                       />
                    </div>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

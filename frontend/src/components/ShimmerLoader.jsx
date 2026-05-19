import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, Terminal, Activity } from 'lucide-react';

const ShimmerLoader = () => {
  return (
    <div className="w-full h-full min-h-[400px] flex flex-col items-center justify-center p-12 absolute inset-0 z-50 bg-saas-bg/95 backdrop-blur-xl rounded-saas overflow-hidden">
      {/* Background Cinematic Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-saas-accent/10 blur-[120px] rounded-full animate-pulse" />
      </div>

      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 90, 180, 270, 360]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="relative mb-16"
      >
        <div className="w-32 h-32 bg-saas-accent/10 rounded-[2.5rem] flex items-center justify-center border border-saas-accent/30 shadow-glow-lg relative overflow-hidden">
          <Cpu className="text-saas-accent" size={48} />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-transparent via-saas-accent/20 to-transparent"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="absolute -top-4 -right-4">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="text-saas-accent-blue" size={32} />
          </motion.div>
        </div>
      </motion.div>
      
      <div className="text-center relative z-10">
        <h3 className="text-4xl font-black text-saas-text mb-4 tracking-tighter uppercase">Initializing <span className="text-saas-accent">Analysis</span></h3>
        <p className="text-saas-muted font-black tracking-[0.3em] uppercase text-[10px] mb-16">Synchronizing AI analysis models with source documentation</p>
      </div>

      {/* Futuristic Log Shimmer */}
      <div className="w-full max-w-md space-y-4 px-8 relative z-10">
        {[
          { icon: Terminal, label: "AI Extraction..." },
          { icon: Activity, label: "Pattern Matching..." },
          { icon: Sparkles, label: "Synthesis Engine..." }
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-6 p-4 glass-card rounded-2xl border border-saas-border relative overflow-hidden">
             <step.icon size={16} className="text-saas-accent/60" />
             <div className="flex-1">
                <div className="h-1 bg-saas-border rounded-full overflow-hidden relative">
                  <motion.div 
                    className="absolute top-0 bottom-0 left-0 w-1/2 bg-saas-accent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, ease: "linear" }}
                  />
                </div>
             </div>
             <span className="text-[8px] font-black text-saas-muted uppercase tracking-widest">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShimmerLoader;

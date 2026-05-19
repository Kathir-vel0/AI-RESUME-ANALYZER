import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="glass-panel p-10 rounded-saas group relative overflow-hidden border border-saas-border hover:glow-border transition-all duration-500 shadow-saas h-full"
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-saas-accent/5 blur-[80px] group-hover:bg-saas-accent/15 transition-all rounded-full -mr-24 -mt-24 pointer-events-none" />
      
      <div className="w-20 h-20 bg-saas-accent/10 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-saas-accent/20 group-hover:neon-glow transition-all duration-500 border border-saas-accent/20">
        <Icon size={36} className="text-saas-accent group-hover:scale-110 transition-transform" />
      </div>
      
      <h3 className="text-2xl font-black text-saas-text mb-5 group-hover:text-saas-accent transition-colors tracking-tight">
        {title}
      </h3>
      <p className="text-saas-muted leading-relaxed text-lg font-light">
        {description}
      </p>
      
      <div className="mt-10 flex items-center gap-3 text-saas-accent text-sm font-black tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
        EXPLORE MODULE <span className="text-lg">→</span>
      </div>
    </motion.div>
  );
};

export default FeatureCard;

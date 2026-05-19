import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Lightbulb, ShieldCheck, ArrowUpRight } from 'lucide-react';

const AnalysisCards = ({ 
  topSkills = [], 
  missingKeywords = [], 
  keyStrengths = [], 
  identifiedGaps = [], 
  matchedSkills = [], 
  actionableSteps = [] 
}) => {
  const data = [
    {
      title: "Core Strengths",
      icon: ShieldCheck,
      color: "text-green-500",
      accent: "rgba(34, 197, 94, 0.4)",
      items: (keyStrengths && keyStrengths.length > 0) ? keyStrengths : ["Analysis pending core synthesis."]
    },
    {
      icon: Zap,
      title: "Skill Matches",
      color: "text-saas-accent",
      accent: "rgba(0, 242, 255, 0.4)",
      items: (matchedSkills && matchedSkills.length > 0) ? matchedSkills : ["Direct JD correlation not established."],
      isTagCloud: true
    },
    {
      title: "Risk Parameters",
      icon: Target,
      color: "text-red-500",
      accent: "rgba(239, 68, 68, 0.4)",
      items: (missingKeywords && missingKeywords.length > 0) ? missingKeywords : ["System detected zero critical gaps."]
    },
    {
      title: "Tactical Response",
      icon: Lightbulb,
      color: "text-amber-500",
      accent: "rgba(245, 158, 11, 0.4)",
      items: (actionableSteps && actionableSteps.length > 0) ? actionableSteps : ["Operational standards maintained."]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
      {data.map((card, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="glass-panel p-10 rounded-[2.5rem] border border-saas-border transition-all duration-500 hover:shadow-glow hover:scale-[1.01] relative group h-full"
        >
          <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-10 blur-[40px] rounded-full transition-opacity" style={{ backgroundColor: card.accent }} />
          
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 glass-card rounded-2xl flex items-center justify-center border border-saas-border group-hover:neon-glow transition-all`}>
                {React.createElement(card.icon, { className: card.color, size: 28 })}
              </div>
              <h3 className="text-2xl font-black text-saas-text tracking-tighter">{card.title}</h3>
            </div>
            <ArrowUpRight className="text-saas-muted group-hover:text-saas-accent transition-colors" size={20} />
          </div>
          
          {card.isTagCloud ? (
            <div className="flex flex-wrap gap-3">
              {(Array.isArray(card.items) ? card.items : []).map((item, i) => (
                <span key={i} className={`px-5 py-2.5 rounded-2xl text-xs font-black border transition-all glass-card ${card.color} border-saas-border group-hover:border-saas-accent/40`}>
                  {item}
                </span>
              ))}
            </div>
          ) : (
            <ul className="space-y-6">
              {(Array.isArray(card.items) ? card.items : []).map((item, i) => (
                <li key={i} className="flex items-start gap-4 group/li">
                  <div className={`w-2 h-2 rounded-full mt-2.5 shrink-0 transition-transform group-hover/li:scale-150`} style={{ backgroundColor: card.accent.replace('0.4', '1') }} />
                  <span className="text-saas-muted group-hover/li:text-saas-text transition-colors text-lg font-light leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default AnalysisCards;

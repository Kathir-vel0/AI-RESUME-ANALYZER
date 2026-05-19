import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, ShieldCheck, Activity, Target, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ATSScoreCard = ({ score = 85, topSkills = [], missingKeywords = [] }) => {
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const getScoreColor = (s) => {
    if (s >= 80) return '#22c55e'; // Green
    if (s >= 60) return '#eab308'; // Yellow
    return '#ef4444'; // Red
  };

  const scoreColor = getScoreColor(score);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass-panel p-12 md:p-16 rounded-saas border border-saas-border relative overflow-hidden shadow-saas"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-saas-accent/5 blur-[150px] rounded-full -mr-64 -mt-64 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-saas-accent/30 to-transparent opacity-40" />
      
      <div className="flex flex-col xl:flex-row items-center gap-16 relative z-10">
        {/* Cinematic Score Ring */}
        <div className="relative w-80 h-80 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_20px_rgba(0,242,255,0.1)]">
            <circle
              cx="160"
              cy="160"
              r="80"
              fill="transparent"
              stroke={isLight ? "rgba(0,0,0,0.03)" : "rgba(255, 255, 255, 0.03)"}
              strokeWidth="24"
            />
            <motion.circle
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset: strokeDashoffset }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
              cx="160"
              cy="160"
              r="80"
              fill="transparent"
              stroke={scoreColor}
              strokeWidth="24"
              strokeDasharray={circumference}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 25px ${scoreColor}80)` }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center"
            >
              <span className="text-8xl font-black text-saas-text tracking-tighter leading-none">{score}</span>
              <span className="text-[12px] font-black tracking-[0.4em] text-saas-muted uppercase mt-4">Match Index</span>
            </motion.div>
          </div>
        </div>

        {/* Detailed Metrics Panel */}
        <div className="flex-1 w-full space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-saas-border pb-10">
            <div>
              <div className="inline-flex items-center gap-3 px-4 py-1.5 glass-card rounded-full border border-saas-accent/20 mb-4">
                <Activity size={14} className="text-saas-accent" />
                <span className="text-[10px] font-black tracking-widest text-saas-accent uppercase">AI Output</span>
              </div>
              <h4 className="text-5xl font-black text-saas-text tracking-tighter flex items-center gap-6">
                Core Compliance
                <ShieldCheck className="text-saas-accent neon-text" size={40} />
              </h4>
              <p className="text-saas-muted text-xl font-light mt-3">Statistical alignment with target role parameters.</p>
            </div>
            <div className={`px-10 py-4 rounded-[1.5rem] border font-black text-lg tracking-[0.2em] uppercase shadow-glow transition-all ${
              score >= 80 ? 'bg-green-500/10 text-green-500 border-green-500/30' : 
              score >= 60 ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/30' : 
              'bg-red-500/10 text-red-500 border-red-500/30'
            }`}>
              {score >= 80 ? 'Optimized' : score >= 60 ? 'Developmental' : 'Critical'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Matches */}
            <div className="glass-card p-8 rounded-[2rem] border border-saas-accent/10 flex items-start gap-6 group hover:border-saas-accent/30 transition-all duration-500">
              <div className="w-16 h-16 bg-saas-accent/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:neon-glow transition-all">
                <Zap size={28} className="text-saas-accent" />
              </div>
              <div>
                <p className="text-xs text-saas-accent font-black uppercase tracking-[0.2em] mb-4">Positive Reinforcement</p>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(topSkills) ? topSkills : []).slice(0, 5).map((skill, i) => (
                    <span key={i} className="text-xs bg-saas-accent/10 text-saas-accent px-4 py-1.5 rounded-xl border border-saas-accent/20 font-bold">{skill}</span>
                  ))}
                  {(!Array.isArray(topSkills) || topSkills.length === 0) && <p className="text-saas-text font-black">Zero detection</p>}
                </div>
              </div>
            </div>
            
            {/* Missing */}
            <div className="glass-card p-8 rounded-[2rem] border border-yellow-500/10 flex items-start gap-6 group hover:border-yellow-500/30 transition-all duration-500">
              <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.2)] transition-all">
                <Target size={28} className="text-yellow-600" />
              </div>
              <div>
                <p className="text-xs text-yellow-600 font-black uppercase tracking-[0.2em] mb-4">Parameter Gaps</p>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(missingKeywords) && missingKeywords.length > 0 && !String(missingKeywords[0]).includes("matches") ? (
                    missingKeywords.slice(0, 4).map((kw, i) => (
                      <span key={i} className="text-xs bg-yellow-500/10 text-yellow-600 px-4 py-1.5 rounded-xl border border-yellow-500/20 font-bold">{kw}</span>
                    ))
                  ) : <p className="text-saas-text font-black italic opacity-60">AI density matches JD requirements.</p>}
                </div>
              </div>
            </div>
          </div>
          
          {/* Strength visualization */}
          <div className="relative pt-6">
            <div className="flex justify-between mb-5 px-2">
              <span className="text-sm font-black text-saas-muted uppercase tracking-[0.3em]">AI Saturation</span>
              <span className="text-lg font-black text-saas-accent">{score}%</span>
            </div>
            <div className="w-full bg-saas-bg/50 h-5 rounded-full overflow-hidden border border-saas-border p-1.5 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${score}%` }}
                transition={{ duration: 2.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full relative"
                style={{ 
                  background: `linear-gradient(90deg, ${scoreColor}40, ${scoreColor})`,
                  boxShadow: `0 0 20px ${scoreColor}40`
                }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] animate-shimmer" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ATSScoreCard;

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Eye, Key, TrendingUp, Cpu, Layers } from 'lucide-react';

const AdvancedMetrics = ({ targetRole, skillMatch, projectScore, experienceScore, summary, categorizedSkills }) => {
  return (
    <div className="space-y-20">
      {/* Executive Summary Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-panel p-12 md:p-20 rounded-saas border border-saas-accent/20 relative overflow-hidden shadow-saas"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-saas-accent/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-saas-accent-blue/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start gap-12 relative z-10">
          <div className="w-20 h-20 bg-saas-accent/10 rounded-[2rem] flex items-center justify-center border border-saas-accent/20 shadow-glow shrink-0">
             <Cpu size={36} className="text-saas-accent" />
          </div>
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-1 glass-card rounded-full border border-saas-accent/20 mb-6">
              <Layers size={14} className="text-saas-accent" />
              <span className="text-[10px] font-black tracking-[0.4em] text-saas-accent uppercase">Executive Synthesis</span>
            </div>
            <p className="text-2xl md:text-4xl font-black text-saas-text leading-[1.2] tracking-tight">
              "{summary || "AI analysis successfully synthesized from source documentation."}"
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tri-Metric Cluster */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <MetricCard 
          title="AI Skill Match" 
          value={skillMatch} 
          subtitle={targetRole || "System Architecture"}
          icon={Briefcase}
          color="text-saas-accent"
          accent="rgba(0, 242, 255, 0.4)"
        />
        <MetricCard 
          title="Project Complexity" 
          value={projectScore} 
          subtitle="Implementation Depth"
          icon={Eye}
          color="text-saas-accent-blue"
          accent="rgba(59, 130, 246, 0.4)"
        />
        <MetricCard 
          title="Experience Tenure" 
          value={experienceScore} 
          subtitle="Chronological Alignment"
          icon={Key}
          color="text-saas-accent-purple"
          accent="rgba(139, 92, 246, 0.4)"
        />
      </div>

      {/* Skill Matrix Grid */}
      {categorizedSkills && Object.keys(categorizedSkills).length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-16 rounded-saas border border-saas-border shadow-saas relative"
        >
          <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
          
          <div className="flex items-center gap-6 mb-16 relative z-10">
            <div className="w-16 h-16 bg-saas-accent/10 rounded-2xl flex items-center justify-center border border-saas-accent/20 shadow-glow">
              <TrendingUp className="text-saas-accent" size={32} />
            </div>
            <div>
              <h3 className="text-4xl font-black text-saas-text tracking-tighter">Skill Correlation Matrix</h3>
              <p className="text-saas-muted font-medium uppercase tracking-[0.2em] text-xs mt-1">Hierarchical cluster classification</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 relative z-10">
            {Object.entries(categorizedSkills).map(([category, skills], idx) => (
              <div key={idx} className="space-y-8 group">
                <div className="flex items-center gap-4">
                   <div className="w-2 h-8 bg-saas-accent/30 rounded-full group-hover:bg-saas-accent transition-colors" />
                   <h4 className="text-lg font-black text-saas-text uppercase tracking-widest">{category}</h4>
                </div>
                <div className="flex flex-wrap gap-3">
                  {(Array.isArray(skills) ? skills : []).map((skill, i) => (
                    <span key={i} className="px-5 py-2.5 glass-card border border-saas-border rounded-xl text-sm font-black text-saas-muted hover:border-saas-accent/40 hover:text-saas-accent hover:shadow-glow transition-all cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const MetricCard = ({ title, value, subtitle, icon: Icon, color, accent }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -15 }}
      className="glass-panel p-10 rounded-[3rem] border border-saas-border relative group shadow-saas overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 blur-[50px] rounded-full group-hover:opacity-20 transition-opacity" style={{ backgroundColor: accent }} />
      
      <div className="flex justify-between items-start mb-10">
        <div>
          <h4 className="text-saas-muted font-black text-xs uppercase tracking-[0.3em] mb-2">{title}</h4>
          <p className="text-sm text-saas-text font-black tracking-tight">{subtitle}</p>
        </div>
        <div className={`w-14 h-14 glass-card rounded-2xl flex items-center justify-center border border-saas-border/50 group-hover:neon-glow transition-all`}>
          <Icon className={color} size={28} />
        </div>
      </div>
      
      <div className="flex items-baseline gap-3 mb-8">
        <span className="text-7xl font-black text-saas-text tracking-tighter">{value || 0}</span>
        <span className="text-2xl font-black text-saas-muted">%</span>
      </div>
      
      {/* Visual Meter */}
      <div className="w-full h-3 bg-saas-bg/50 rounded-full overflow-hidden border border-saas-border p-1">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${value || 0}%` }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className={`h-full rounded-full`}
          style={{ 
            background: `linear-gradient(90deg, ${accent.replace('0.4', '0.1')}, ${accent.replace('0.4', '1')})`,
            boxShadow: `0 0 15px ${accent}`
          }}
        />
      </div>
    </motion.div>
  );
};

export default AdvancedMetrics;

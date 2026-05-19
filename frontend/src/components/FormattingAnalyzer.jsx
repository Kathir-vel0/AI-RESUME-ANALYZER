import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Info, FileSearch } from 'lucide-react';

const FormattingAnalyzer = ({ analysis }) => {
  if (!analysis) return null;

  const { score, warnings = [], tips = [], isAtsCompatible, confidenceLabel } = analysis;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-panel p-12 rounded-saas border border-saas-border shadow-saas relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-saas-accent/5 blur-[80px] -mr-32 -mt-32 pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8 relative z-10">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-saas-accent/10 rounded-2xl flex items-center justify-center border border-saas-accent/20 shadow-glow">
            <FileSearch className="text-saas-accent" size={32} />
          </div>
          <div>
            <h3 className="text-3xl font-black text-saas-text tracking-tighter">Structural Integrity</h3>
            <p className="text-saas-muted text-sm font-medium uppercase tracking-[0.2em] mt-1">{confidenceLabel || "Digital Parsing Optimization"}</p>
          </div>
        </div>
        <div className={`px-10 py-4 rounded-[2rem] border font-black text-2xl tracking-tighter shadow-glow transition-all ${isAtsCompatible ? 'border-green-500/30 text-green-500 bg-green-500/10' : 'border-yellow-500/30 text-yellow-600 bg-yellow-500/10'}`}>
          {score}% <span className="text-xs uppercase tracking-widest ml-1 opacity-60">Verified</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        {/* Warnings Section */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 text-red-500 font-black text-xs uppercase tracking-[0.4em] mb-4">
            <AlertTriangle size={16} />
            Structural Anomalies
          </div>
          <div className="space-y-6">
            {Array.isArray(warnings) && warnings.length > 0 ? warnings.map((warning, i) => (
              <motion.div 
                key={i} 
                whileHover={{ x: 10 }}
                className="flex gap-6 p-6 rounded-[2rem] bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="text-red-500" size={20} />
                </div>
                <p className="text-saas-muted text-lg font-light leading-relaxed">{warning}</p>
              </motion.div>
            )) : (
              <div className="flex gap-6 p-6 rounded-[2rem] bg-green-500/5 border border-green-500/10">
                <CheckCircle className="text-green-500 shrink-0" size={24} />
                <p className="text-saas-muted text-lg font-light">Architecture is compliant. No anomalies detected.</p>
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 text-saas-accent font-black text-xs uppercase tracking-[0.4em] mb-4">
            <Info size={16} />
            Strategic Optimizations
          </div>
          <div className="space-y-6">
            {Array.isArray(tips) && tips.length > 0 ? tips.map((tip, i) => (
              <motion.div 
                key={i} 
                whileHover={{ x: 10 }}
                className="flex gap-6 p-6 rounded-[2rem] bg-saas-accent/5 border border-saas-accent/10 hover:border-saas-accent/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-saas-accent/20 flex items-center justify-center shrink-0 shadow-glow">
                  <CheckCircle className="text-saas-accent" size={20} />
                </div>
                <p className="text-saas-muted text-lg font-light leading-relaxed">{tip}</p>
              </motion.div>
            )) : (
              <div className="flex gap-6 p-6 rounded-[2rem] bg-saas-accent/5 border border-saas-accent/10">
                <CheckCircle className="text-saas-accent shrink-0" size={24} />
                <p className="text-saas-muted text-lg font-light">Structure is optimized. No strategic improvements detected.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FormattingAnalyzer;

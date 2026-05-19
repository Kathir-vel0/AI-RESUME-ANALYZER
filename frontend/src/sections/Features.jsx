import React from 'react';
import { motion } from 'framer-motion';
import FeatureCard from '../components/FeatureCard';
import { BarChart3, Search, Lightbulb, FileCheck, Target, Zap, ShieldCheck, Globe, Cpu } from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: "ATS Optimization",
    description: "Align your profile with complex Applicant Tracking System algorithms used by 99% of global hiring platforms."
  },
  {
    icon: Search,
    title: "Semantic Analysis",
    description: "Advanced AI detection of industry keywords and semantic clusters missing from your experience history."
  },
  {
    icon: Target,
    title: "Gap Mitigation",
    description: "Intelligent comparison of skill distribution to identify and neutralize competitive experience gaps."
  },
  {
    icon: Lightbulb,
    title: "Strategic Insights",
    description: "Contextual, AI-generated rephrasing suggestions designed to maximize professional conversion rates."
  },
  {
    icon: Zap,
    title: "Real-time Scoring",
    description: "Instantaneous match-index calculation against live job descriptions with precision weighted metrics."
  },
  {
    icon: FileCheck,
    title: "Visual Auditing",
    description: "Comprehensive formatting and density report to ensure your resume is structurally sound for digital parsing."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-48 relative overflow-hidden bg-grid">
      <div className="container mx-auto px-6">
        <div className="text-center mb-32 relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-saas-accent/5 blur-[100px] -z-10"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 glass-card rounded-full border-saas-accent/20 mb-8"
          >
            <Cpu size={16} className="text-saas-accent" />
            <span className="text-xs font-black tracking-[0.4em] text-saas-muted uppercase">Intelligence Suite</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-black mb-10 text-saas-text tracking-tighter"
          >
            SYSTEM <span className="text-saas-accent neon-text">CAPABILITIES</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-saas-muted max-w-3xl mx-auto text-xl md:text-2xl font-light leading-relaxed"
          >
            Unleash the power of our proprietary AI analysis engine to dismantle 
            recruitment barriers and fast-track your career trajectory.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              index={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        {/* Cinematic Badge Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-48 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto opacity-40 hover:opacity-100 transition-opacity duration-700"
        >
           {[
             { icon: ShieldCheck, text: "Enterprise Security" },
             { icon: Zap, text: "Low-Latency Engine" },
             { icon: Globe, text: "Global Standards" },
             { icon: Cpu, text: "AI Matching" }
           ].map((badge, i) => (
             <div key={i} className="flex flex-col items-center gap-4">
               <badge.icon size={32} className="text-saas-accent" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-saas-muted">{badge.text}</span>
             </div>
           ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;

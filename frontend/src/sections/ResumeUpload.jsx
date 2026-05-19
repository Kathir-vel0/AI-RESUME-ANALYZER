import React from 'react';
import { motion } from 'framer-motion';
import UploadBox from '../components/UploadBox';
import HistoryDashboard from '../components/HistoryDashboard';
import { Terminal, Database, Shield } from 'lucide-react';

const ResumeUpload = ({ onAnalysisComplete }) => {
  const [activeEmail, setActiveEmail] = React.useState('');

  const handleUploadSuccess = (data) => {
    onAnalysisComplete(data);
  };

  return (
    <section id="upload" className="py-16 md:py-20 relative overflow-hidden bg-grid">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-saas-accent/5 blur-[180px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-10 md:mb-12">
           <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 text-saas-text tracking-tighter"
          >
            RESUME <span className="text-saas-accent neon-text">INTELLIGENCE</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-saas-muted text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Initiate the parsing sequence for your career documentation or retrieve 
            stored analysis from our secure repository.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 max-w-[1400px] mx-auto">
          {/* Upload Section */}
          <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
            <UploadBox onAnalysisComplete={handleUploadSuccess} onEmailChange={setActiveEmail} />
            
            <div className="grid grid-cols-3 gap-4 w-full">
               {[
                 { step: 1, label: "AI Parsing", icon: Terminal },
                 { step: 2, label: "Cluster Analysis", icon: Database },
                 { step: 3, label: "Strategy Output", icon: Shield }
               ].map(s => (
                 <motion.div 
                   key={s.step} 
                   whileHover={{ y: -3 }}
                   className="flex flex-col items-center text-center gap-3 p-5 glass-card rounded-3xl border border-saas-border hover:border-saas-accent/30 transition-all shadow-saas"
                 >
                    <div className="w-10 h-10 rounded-xl bg-saas-accent/10 border border-saas-accent/20 flex items-center justify-center">
                       <s.icon size={18} className="text-saas-accent" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-saas-accent/60 uppercase tracking-[0.3em] mb-0.5 block">Phase 0{s.step}</span>
                      <h4 className="font-bold text-saas-text text-[10px] uppercase tracking-widest">{s.label}</h4>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>

          {/* History Section */}
          <div className="lg:col-span-5">
            <div className="h-full">
               <HistoryDashboard userEmail={activeEmail} onSelectResume={onAnalysisComplete} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeUpload;

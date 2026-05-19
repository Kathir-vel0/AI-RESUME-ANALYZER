import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Book, Cpu, Shield, Zap, Target, FileText, Activity, Terminal, CheckCircle } from 'lucide-react';

const DocsModal = ({ isOpen, onClose }) => {
  const sections = [
    {
      title: "Project Overview",
      icon: Book,
      content: "AI Resume Analyzer is a next-generation career optimization platform designed to decode the algorithms of modern Applicant Tracking Systems (ATS). Our system provides high-fidelity feedback to ensure your professional narrative resonates with both AI filters and human recruiters."
    },
    {
      title: "Resume Analysis Workflow",
      icon: Zap,
      steps: [
        { label: "Secure Uplink", text: "Upload your resume in PDF or DOCX format." },
        { label: "JD Synchronization", text: "Paste the target Job Description for contextual matching." },
        { label: "AI Parsing", text: "Our analysis engine decomposes your resume into semantic clusters." },
        { label: "Strategic Output", text: "Receive a comprehensive report with ATS scores and actionable steps." }
      ]
    },
    {
      title: "ATS Score Explanation",
      icon: Activity,
      content: "The Match Index is a weighted calculation (0-100%) based on: ",
      list: [
        "Keyword Saturation: Density of industry-specific terms found in the JD.",
        "Skill Correlation: Semantic alignment between your experience and required competencies.",
        "Structural Integrity: Formatting audit to ensure machine-readability.",
        "Experience Depth: Analysis of role tenure and complexity."
      ]
    },
    {
      title: "AI Matching System",
      icon: Cpu,
      content: "Unlike basic keyword counters, our proprietary AI Analysis Engine uses semantic clustering to identify equivalent skills (e.g., 'RESTful APIs' matches 'API Integration'). This eliminates false missing keywords and provides a more accurate representation of your capabilities."
    },
    {
      title: "Security & Privacy",
      icon: Shield,
      content: "Your data is handled with enterprise-grade security. All uploaded resumes are encrypted during transmission and analysis. We follow a strict 'Zero-Retention' policy where session data is purged after report generation unless explicitly archived in your history."
    },
    {
      title: "How Skill Matching Works",
      icon: Target,
      content: "The system categorizes skills into Technical, Soft, and Domain-specific clusters. We then map these against the Job Description requirements, identifying matches, partial overlaps, and critical gaps that need addressing to improve your hireability."
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[1000] bg-saas-bg/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-[1001] flex items-center justify-center p-4 md:p-10 pointer-events-none"
          >
            <div className="w-full max-w-5xl max-h-[90vh] glass-panel border border-saas-border rounded-[2.5rem] shadow-glow-lg overflow-hidden flex flex-col pointer-events-auto relative">
              {/* Header */}
              <div className="p-8 md:p-10 border-b border-saas-border bg-saas-card/30 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-saas-accent/10 rounded-2xl flex items-center justify-center border border-saas-accent/20 shadow-glow">
                    <Book className="text-saas-accent" size={28} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-saas-text tracking-tighter uppercase">System <span className="text-saas-accent">Documentation</span></h2>
                    <p className="text-saas-muted text-[10px] font-black uppercase tracking-[0.4em] mt-1">Version 2.1.0 • AI Analysis Core</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-saas-muted hover:text-red-500 hover:border-red-500/30 transition-all active:scale-90"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {sections.map((section, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="glass-card p-8 rounded-[2rem] border border-saas-border/50 hover:border-saas-accent/30 transition-all group"
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 bg-saas-bg border border-saas-border rounded-xl flex items-center justify-center group-hover:neon-glow transition-all">
                          <section.icon className="text-saas-accent" size={20} />
                        </div>
                        <h3 className="text-xl font-black text-saas-text tracking-tight uppercase">{section.title}</h3>
                      </div>
                      
                      {section.content && (
                        <p className="text-saas-muted text-sm leading-relaxed font-light mb-4">
                          {section.content}
                        </p>
                      )}

                      {section.list && (
                        <ul className="space-y-3">
                          {section.list.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle size={14} className="text-saas-accent mt-1 shrink-0" />
                              <span className="text-saas-muted text-xs font-medium">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.steps && (
                        <div className="space-y-4">
                          {section.steps.map((step, i) => (
                            <div key={i} className="flex gap-4">
                              <div className="flex flex-col items-center gap-1">
                                <div className="w-6 h-6 rounded-full bg-saas-accent text-black text-[10px] font-black flex items-center justify-center shadow-glow">
                                  {i + 1}
                                </div>
                                {i < section.steps.length - 1 && <div className="w-[1px] flex-1 bg-saas-accent/20" />}
                              </div>
                              <div>
                                <h4 className="text-[10px] font-black text-saas-accent uppercase tracking-widest">{step.label}</h4>
                                <p className="text-saas-muted text-[11px] mt-0.5">{step.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack Banner */}
                <div className="mt-12 p-8 glass-panel border border-saas-accent/10 rounded-[2rem] text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Terminal size={18} className="text-saas-accent" />
                    <span className="text-[10px] font-black text-saas-accent uppercase tracking-[0.5em]">Engine Stack</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-6 text-[10px] font-black text-saas-muted uppercase tracking-widest">
                    <span>Spring Boot 4.0</span>
                    <span className="text-saas-border">•</span>
                    <span>Gemini 2.0 Flash</span>
                    <span className="text-saas-border">•</span>
                    <span>React 18</span>
                    <span className="text-saas-border">•</span>
                    <span>Tailwind CSS</span>
                    <span className="text-saas-border">•</span>
                    <span>Framer Motion</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-8 border-t border-saas-border bg-saas-card/30 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 text-[10px] font-black text-saas-muted uppercase tracking-[0.2em]">
                  <Shield size={14} className="text-saas-accent" />
                  GDPR & ATS COMPLIANT
                </div>
                <button 
                  onClick={onClose}
                  className="px-8 py-3 neon-btn text-black font-black rounded-xl text-xs hover:scale-105 transition-all"
                >
                  Understood
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DocsModal;

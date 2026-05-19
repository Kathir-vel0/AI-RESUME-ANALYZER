import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Features from './sections/Features';
import ResumeUpload from './sections/ResumeUpload';
import AnalysisPreview from './sections/AnalysisPreview';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import { normalizeAnalysisResult } from './utils/dataNormalization';
import { motion, AnimatePresence } from 'framer-motion';
import DocsModal from './components/DocsModal';
import { ToastContainer } from './components/Toast';
import InterviewSimulator from './pages/InterviewSimulator';

// Main Landing/Upload Page Component
const HomePage = ({ onAnalysisComplete, onDocsOpen }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero onDocsOpen={onDocsOpen} />
    <Features />
    <div id="upload-section">
      <ResumeUpload onAnalysisComplete={onAnalysisComplete} />
    </div>

    {/* Call to Action Section - Moved inside HomePage */}
    <section className="py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-16 md:p-32 rounded-saas text-center relative overflow-hidden glow-border shadow-saas"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-saas-accent/10 via-transparent to-saas-accent-blue/5 pointer-events-none" />

        <h2 className="text-5xl md:text-8xl font-black mb-10 relative z-10 leading-[1.1] tracking-tighter">
          Ready to <span className="text-saas-accent neon-text">Transcend</span> <br />
          The Hiring Filter?
        </h2>
        <p className="text-saas-muted max-w-2xl mx-auto mb-16 text-xl md:text-2xl relative z-10 leading-relaxed font-light">
          Deploy our AI analysis engine to decode applicant tracking systems
          and secure your competitive advantage in the modern job market.
        </p>
        <div className="relative z-10 flex justify-center">
          <button
            onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
            className="neon-btn px-16 py-6 text-black font-black rounded-2xl hover:scale-105 active:scale-95 transition-all text-xl"
          >
            Initialize Analysis
          </button>
        </div>
      </motion.div>
    </section>
  </motion.div>
);

// Results Page Component
const ResultsPage = () => {
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedResult = localStorage.getItem('lastAnalysis');
    if (savedResult) {
      try {
        const parsed = JSON.parse(savedResult);
        console.log("[AIAnalysisEngine] Loading report from cache...");
        setResult(normalizeAnalysisResult(parsed));
      } catch (err) {
        console.error("[AIAnalysisEngine] Cache corruption detected:", err);
        navigate('/');
      }
    } else {
      console.warn("[AIAnalysisEngine] No active report in cache. Redirecting...");
      navigate('/');
    }
  }, [navigate]);

  if (!result) return (
    <div className="min-h-screen flex items-center justify-center bg-saas-bg">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-saas-accent/20 border-t-saas-accent rounded-full animate-spin" />
        <div className="absolute inset-0 blur-xl bg-saas-accent/20 animate-pulse" />
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-20 pb-24"
    >
      <AnalysisPreview result={result} />

      <div className="container mx-auto px-6 py-16 text-center">
        <button
          onClick={() => {
            localStorage.removeItem('lastAnalysis'); // Clear state when going back
            navigate('/');
          }}
          className="group px-10 py-4 glass-card rounded-2xl text-saas-muted hover:text-saas-text transition-all flex items-center gap-3 mx-auto border border-saas-border hover:border-saas-accent/30 shadow-saas"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Return to AI Analysis
        </button>
      </div>
    </motion.div>
  );
};

function AppContent() {
  const navigate = useNavigate();
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  const handleAnalysisComplete = (data) => {
    console.log("[AIAnalysisEngine] Pipeline complete. Transitioning state...");
    const normalizedData = normalizeAnalysisResult(data);
    localStorage.setItem('lastAnalysis', JSON.stringify(normalizedData));

    // Brief delay to ensure localStorage is committed before navigation
    setTimeout(() => {
      navigate('/results');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-saas-bg text-saas-text selection:bg-saas-accent/30 selection:text-saas-accent relative">
      {/* Dynamic Background Elements - Forced to back */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-saas-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-saas-accent-blue/5 blur-[100px] rounded-full" />
        <div className="absolute top-[40%] right-[10%] w-[20%] h-[20%] bg-saas-accent-purple/5 blur-[80px] rounded-full" />
      </div>

      <Navbar onDocsOpen={() => setIsDocsOpen(true)} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage onAnalysisComplete={handleAnalysisComplete} onDocsOpen={() => setIsDocsOpen(true)} />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/interview/:resumeId" element={<InterviewSimulator />} />
            {/* Fallback route */}
            <Route path="*" element={<HomePage onAnalysisComplete={handleAnalysisComplete} onDocsOpen={() => setIsDocsOpen(true)} />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer onDocsOpen={() => setIsDocsOpen(true)} />
      <DocsModal isOpen={isDocsOpen} onClose={() => setIsDocsOpen(false)} />
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Router>
          <AppContent />
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
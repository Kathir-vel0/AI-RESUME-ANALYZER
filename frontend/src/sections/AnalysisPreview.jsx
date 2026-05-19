import React from 'react';
import { motion } from 'framer-motion';
import ATSScoreCard from '../components/ATSScoreCard';
import AnalysisCards from '../components/AnalysisCards';
import AdvancedMetrics from '../components/AdvancedMetrics';
import CategoryAnalytics from '../components/CategoryAnalytics';
import FormattingAnalyzer from '../components/FormattingAnalyzer';
import html2pdf from 'html2pdf.js';
import { Download, Share2, Printer, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../components/Toast';

const AnalysisPreview = ({ result }) => {
  const navigate = useNavigate();

  const handleShareReport = () => {
    if (navigator.share) {
      navigator.share({
        title: "AI Resume Analyzer Report",
        text: "Check out my ATS resume analysis report.",
        url: window.location.href
      })
      .then(() => {
        showToast("Report shared successfully", "success");
      })
      .catch((err) => {
        console.error("[Share] Error sharing:", err);
        if (err.name !== 'AbortError') {
          showToast("Unable to share report. Please try again.", "error");
        }
      });
    } else {
      navigator.clipboard.writeText(window.location.href)
        .then(() => {
          showToast("Report link copied to clipboard", "success");
        })
        .catch((err) => {
          console.error("[Share] Clipboard error:", err);
          showToast("Unable to share report. Please try again.", "error");
        });
    }
  };

  const handleSimulateInterview = () => {
    const resumeId = result?.resumeId;
    if (resumeId) {
      navigate(`/interview/${resumeId}`);
    } else {
      const savedResult = localStorage.getItem('lastAnalysis');
      if (savedResult) {
        try {
          const parsed = JSON.parse(savedResult);
          if (parsed?.resumeId) {
            navigate(`/interview/${parsed.resumeId}`);
            return;
          }
        } catch (e) {
          console.error(e);
        }
      }
      showToast("Please analyze a resume first.", "error");
    }
  };

  if (!result) return (
    <section className="py-48 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-xl mx-auto p-20 glass-panel rounded-saas border-dashed border-saas-border opacity-30">
          <p className="text-saas-muted font-black uppercase tracking-[0.4em]">Awaiting Analysis Matrix...</p>
        </div>
      </div>
    </section>
  );

  const handleDownloadPDF = async () => {
    try {
      showToast("Initializing report download...", "info");
      
      const id = result?.resumeId || localStorage.getItem("latestResumeId");

      if (!id) {
        showToast("Please analyze a resume first.", "error");
        return;
      }

      const response = await fetch(`http://localhost:8080/api/reports/${id}/download`, {
        method: "GET",
        headers: {
          Accept: "application/pdf",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to download report");
      }

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/pdf")) {
        throw new Error("Invalid file type received from server");
      }

      const blob = await response.blob();

      if (blob.size < 1000) {
        throw new Error("Downloaded PDF is empty or corrupted");
      }

      const fileURL = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = fileURL;
      link.download = `resume-analysis-report-${id}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(fileURL);

      showToast("Report downloaded successfully", "success");
    } catch (error) {
      console.error("[Download] Error downloading report:", error);
      showToast("Unable to download report. Please try again.", "error");
    }
  };

  return (
    <section id="results" className="relative pt-24 pb-48 overflow-hidden bg-saas-bg">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-saas-accent/10 blur-[150px] rounded-full pointer-events-none opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10" id="results-content">
        {/* Cinematic Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-32"
        >
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-4 px-6 py-2 glass-card rounded-full border border-saas-accent/20 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-saas-accent animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.4em] text-saas-muted uppercase">SESSION LOG ID: #{result.resumeId}</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-8 text-saas-text tracking-tighter leading-[0.9]">
            RESUME <span className="text-saas-accent neon-text">DIAGNOSTICS.</span>
          </h2>
          <p className="text-saas-muted max-w-3xl mx-auto text-xl md:text-2xl font-light leading-relaxed">
            Advanced AI analysis complete. We've mapped your professional DNA 
            against the target role parameters to generate your performance profile.
          </p>

          <div className="mt-16 flex items-center justify-center gap-6">
             <button onClick={handleDownloadPDF} className="neon-btn px-10 py-4 text-black font-black rounded-2xl flex items-center gap-3 group transition-all">
                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                Download Report
             </button>
             <button onClick={handleShareReport} className="px-10 py-4 glass-card rounded-2xl border border-saas-border text-saas-text font-black hover:bg-saas-accent/5 transition-all flex items-center gap-3">
                <Share2 size={20} className="text-saas-accent" />
                Share
             </button>
          </div>
        </motion.div>
 
        <div className="space-y-32">
          {/* Phase 1: Core Metrics */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 px-2">
              <span className="text-[10px] font-black text-saas-accent tracking-[0.5em] uppercase">Phase 01</span>
              <div className="h-[1px] flex-1 bg-saas-border opacity-30" />
              <span className="text-[10px] font-black text-saas-muted tracking-[0.5em] uppercase">Core Integrity</span>
            </div>
            <ATSScoreCard 
              score={result.atsScore} 
              topSkills={result.matchingSkills || []}
              missingKeywords={result.missingKeywords || []}
            />
          </div>

          {/* Phase 2: Structural Analysis */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 px-2">
              <span className="text-[10px] font-black text-saas-accent tracking-[0.5em] uppercase">Phase 02</span>
              <div className="h-[1px] flex-1 bg-saas-border opacity-30" />
              <span className="text-[10px] font-black text-saas-muted tracking-[0.5em] uppercase">Clustering Matrix</span>
            </div>
            <CategoryAnalytics metrics={result.categoryMetrics} />
          </div>
          
          {/* Phase 3: Synthesis */}
          <div className="space-y-12">
             <div className="flex items-center gap-4 px-2">
              <span className="text-[10px] font-black text-saas-accent tracking-[0.5em] uppercase">Phase 03</span>
              <div className="h-[1px] flex-1 bg-saas-border opacity-30" />
              <span className="text-[10px] font-black text-saas-muted tracking-[0.5em] uppercase">Strategic Output</span>
            </div>
            <AdvancedMetrics 
              targetRole={result.targetRole}
              skillMatch={result.skillMatchScore}
              projectScore={result.projectScore}
              experienceScore={result.experienceScore}
              summary={result.summary}
              categorizedSkills={result.categorizedSkills}
            />
          </div>

          {/* Phase 4: Verification */}
          <div className="space-y-12">
             <div className="flex items-center gap-4 px-2">
              <span className="text-[10px] font-black text-saas-accent tracking-[0.5em] uppercase">Phase 04</span>
              <div className="h-[1px] flex-1 bg-saas-border opacity-30" />
              <span className="text-[10px] font-black text-saas-muted tracking-[0.5em] uppercase">Structural Audit</span>
            </div>
            <FormattingAnalyzer analysis={result.formattingAnalysis} />
          </div>

          {/* Phase 5: Actionable Intelligence */}
          <div className="space-y-12">
             <div className="flex items-center gap-4 px-2">
              <span className="text-[10px] font-black text-saas-accent tracking-[0.5em] uppercase">Phase 05</span>
              <div className="h-[1px] flex-1 bg-saas-border opacity-30" />
              <span className="text-[10px] font-black text-saas-muted tracking-[0.5em] uppercase">Tactical Response</span>
            </div>
            <AnalysisCards 
              topSkills={result.skills} 
              missingKeywords={result.missingKeywords || []} 
              keyStrengths={result.strengths}
              identifiedGaps={result.gaps}
              matchedSkills={result.matchingSkills || []}
              actionableSteps={result.recommendations} 
            />
          </div>
        </div>
      </div>
          
      {/* Cinematic Footer CTA */}
      <div className="container mx-auto px-6 relative z-10 mt-64">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass-panel p-16 md:p-32 rounded-saas text-center relative overflow-hidden glow-border shadow-saas"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-saas-accent/10 via-transparent to-transparent opacity-50" />
          <h3 className="text-5xl md:text-7xl font-black mb-10 text-saas-text tracking-tighter leading-none">
            Ready to <span className="text-saas-accent neon-text">Deploy?</span>
          </h3>
          <p className="text-saas-muted max-w-2xl mx-auto mb-16 text-xl font-light">
            Your profile has been optimized for peak ATS performance. 
            Finalize your career strategy and initialize your job hunt sequence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button 
              onClick={handleDownloadPDF}
              className="neon-btn px-16 py-6 text-black font-black rounded-2xl hover:scale-110 active:scale-95 transition-all text-xl shadow-glow-lg flex items-center gap-4"
            >
              Export Intelligence <Printer size={24} />
            </button>
            <button onClick={handleSimulateInterview} className="px-16 py-6 glass-panel rounded-2xl border border-saas-border text-saas-text font-black hover:bg-saas-accent/5 transition-all text-xl">
              Simulate Interview
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AnalysisPreview;

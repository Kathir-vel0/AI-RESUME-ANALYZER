import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle, AlertTriangle, User, Mail, Phone, Lock, Activity, ChevronRight } from 'lucide-react';
import axios from 'axios';
import ShimmerLoader from './ShimmerLoader';
import { useNavigate } from 'react-router-dom';
import { normalizeAnalysisResult } from '../utils/dataNormalization';

const UploadBox = ({ onAnalysisComplete, onEmailChange }) => {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', jobDescription: '' });
  const navigate = useNavigate();

  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'email' && onEmailChange) onEmailChange(value);
  };

  const handleFile = (selectedFile) => {
    setError(null);
    if (!selectedFile) return;
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (validTypes.includes(selectedFile.type)) {
      setFile(selectedFile);
    } else {
      setError("Protocol Mismatch: Please upload a PDF or DOCX file.");
    }
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    console.log("[AIAnalysisEngine] Initiating analysis sequence...");

    if (!file) {
      console.warn("[AIAnalysisEngine] Abort: No file detected.");
      return setError("Analysis aborted: No file detected.");
    }
    if (!formData.name || !formData.email || !formData.phone) {
      console.warn("[AIAnalysisEngine] Abort: Missing credentials.");
      return setError("Incomplete credentials.");
    }

    setIsAnalyzing(true);
    setError(null);

    const data = new FormData();
    data.append('file', file);
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    data.append('jobDescription', formData.jobDescription);

    console.log("[AIAnalysisEngine] Dispatching payload to uplink...");

    try {
      const response = await axios.post('http://localhost:8080/api/resumes/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 90000 // Extended timeout for deep AI analysis
      });

      console.log("[AIAnalysisEngine] Response received:", response.status, response.data);

      // Support both success flag and direct data structure
      const isSuccess = response.data && (response.data.success || response.data.atsScore !== undefined);

      if (isSuccess) {
        console.log("[AIAnalysisEngine] Analysis successful. Synchronizing state...");
        const normalized = normalizeAnalysisResult(response.data);

        // Delegate to parent for centralized state management and navigation
        if (onAnalysisComplete) {
          onAnalysisComplete(normalized);
        } else {
          console.error("[AIAnalysisEngine] Critical: onAnalysisComplete handler missing.");
          setError("State synchronization failure.");
        }
      } else {
        const errorMsg = response.data.message || "AI processing anomaly detected.";
        console.error("[AIAnalysisEngine] Processing failure:", errorMsg);
        setError(errorMsg);
      }
    } catch (err) {
      console.error("[AIAnalysisEngine] Critical link failure:", err);
      const serverMessage = err.response?.data?.message || err.message;
      setError(`Link Failure: ${serverMessage || "Check node status."}`);
    } finally {
      setIsAnalyzing(false);
      console.log("[AIAnalysisEngine] Analysis sequence terminated.");
    }
  };

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="glass-panel p-1.5 rounded-[2.5rem] border border-saas-border shadow-saas overflow-hidden">
          <div
            className={`relative rounded-[2.4rem] p-6 md:p-8 border-2 border-dashed transition-all duration-700 flex flex-col items-center justify-center min-h-[420px] md:min-h-[480px] overflow-hidden ${dragActive ? 'border-saas-accent bg-saas-accent/5 scale-[0.99]' : 'border-saas-border/30 hover:border-saas-accent/20 bg-saas-bg/40'
              }`}
            onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); setDragActive(false); handleFile(e.dataTransfer.files[0]); }}
          >
            {isAnalyzing && <ShimmerLoader />}

            {!file ? (
              <div className="text-center w-full relative z-10 py-6">
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 md:w-32 md:h-32 bg-saas-accent/10 rounded-[2.2rem] flex items-center justify-center mb-6 md:mb-8 mx-auto border border-saas-accent/20 shadow-glow relative group cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={36} className="text-saas-accent group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 blur-2xl bg-saas-accent/20 animate-pulse" />
                </motion.div>

                <h3 className="text-3xl md:text-4xl font-black mb-3 md:mb-4 tracking-tighter text-saas-text">
                  SECURE <span className="text-saas-accent">UPLINK</span>
                </h3>

                <p className="text-saas-muted mb-6 md:mb-8 max-w-sm mx-auto leading-relaxed text-base font-light">
                  Deploy your career documentation to our AI analysis engine for deep-scan analysis.
                </p>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="neon-btn px-12 py-4 text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all text-lg shadow-glow-lg flex items-center gap-3 mx-auto"
                >
                  Initialize Link
                  <ChevronRight size={20} />
                </button>

                <input ref={fileInputRef} type="file" className="hidden" accept=".pdf,.docx" onChange={(e) => handleFile(e.target.files[0])} />

                <div className="mt-8 md:mt-10 flex items-center justify-center gap-6 text-[9px] font-black text-saas-muted tracking-[0.4em] uppercase opacity-40">
                  <span className="flex items-center gap-2"><Lock size={12} className="text-saas-accent" /> PDF.ENCRYPTED</span>
                  <span className="flex items-center gap-2"><Lock size={12} className="text-saas-accent" /> DOCX.SYNCED</span>
                </div>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-2xl relative z-10 py-2">
                {/* File Preview Card */}
                <div className="glass-card p-5 md:p-6 rounded-3xl border border-saas-accent/30 mb-6 md:mb-8 relative group shadow-glow">
                  <div className="absolute inset-0 bg-saas-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                  <div className="flex items-center gap-6 md:gap-8 relative z-10">
                    <div className="w-16 h-16 bg-saas-accent/10 rounded-2xl flex items-center justify-center shrink-0 border border-saas-accent/20 shadow-glow">
                      <FileText className="text-saas-accent" size={28} />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <p className="text-xl md:text-2xl font-black text-saas-text truncate tracking-tight">{file.name}</p>
                      <p className="text-[10px] text-saas-accent font-black tracking-[0.2em] uppercase mt-1 flex items-center gap-2">
                        <CheckCircle size={12} />
                        {(file.size / 1024 / 1024).toFixed(2)} MB • READY FOR EXTRACTION
                      </p>
                    </div>
                    {!isAnalyzing && (
                      <button onClick={removeFile} className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-red-500/10 transition-all text-saas-muted hover:text-red-500 border border-saas-border hover:border-red-500/30">
                        <X size={20} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4 md:space-y-5 mb-8 md:mb-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-saas-accent uppercase tracking-[0.3em] ml-2">Identifier</label>
                      <div className="relative group/input">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-saas-muted group-focus-within/input:text-saas-accent transition-colors" size={16} />
                        <input type="text" name="name" placeholder="FULL NAME" value={formData.name} onChange={handleInputChange} className="w-full bg-saas-input border border-saas-border rounded-2xl py-3.5 pl-12 pr-6 focus:outline-none focus:border-saas-accent/50 transition-all text-saas-text font-bold tracking-tight text-sm shadow-saas" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-saas-accent uppercase tracking-[0.3em] ml-2">Uplink Address</label>
                      <div className="relative group/input">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-saas-muted group-focus-within/input:text-saas-accent transition-colors" size={16} />
                        <input type="email" name="email" placeholder="EMAIL ADDRESS" value={formData.email} onChange={handleInputChange} className="w-full bg-saas-input border border-saas-border rounded-2xl py-3.5 pl-12 pr-6 focus:outline-none focus:border-saas-accent/50 transition-all text-saas-text font-bold tracking-tight text-sm shadow-saas" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-saas-accent uppercase tracking-[0.3em] ml-2">Comms Frequency</label>
                    <div className="relative group/input">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-saas-muted group-focus-within/input:text-saas-accent transition-colors" size={16} />
                      <input type="tel" name="phone" placeholder="PHONE NUMBER" value={formData.phone} onChange={handleInputChange} className="w-full bg-saas-input border border-saas-border rounded-2xl py-3.5 pl-12 pr-6 focus:outline-none focus:border-saas-accent/50 transition-all text-saas-text font-bold tracking-tight text-sm shadow-saas" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-saas-accent uppercase tracking-[0.3em] ml-2">Target Parameters</label>
                    <div className="relative group/input">
                      <FileText className="absolute left-4 top-5 text-saas-muted group-focus-within/input:text-saas-accent transition-colors" size={16} />
                      <textarea name="jobDescription" placeholder="PASTE JOB DESCRIPTION HERE..." value={formData.jobDescription} onChange={handleInputChange} rows={3} className="w-full bg-saas-input border border-saas-border rounded-[1.2rem] py-4 pl-12 pr-6 focus:outline-none focus:border-saas-accent/50 transition-all text-saas-text font-medium tracking-tight text-sm resize-none shadow-saas leading-relaxed" />
                    </div>
                  </div>
                </div>

                <button onClick={handleAnalyze} disabled={isAnalyzing} className={`w-full py-5 neon-btn text-black font-black rounded-2xl shadow-glow-lg hover:scale-[1.01] active:scale-99 transition-all flex items-center justify-center gap-6 text-xl ${isAnalyzing ? 'opacity-70 cursor-not-allowed' : ''}`}>
                  {isAnalyzing ? (
                    <>
                      <div className="w-6 h-6 border-3 border-black/30 border-t-black rounded-full animate-spin" />
                      <span>SYNCHRONIZING...</span>
                    </>
                  ) : (
                    <>
                      <span>EXECUTE ANALYSIS</span>
                      <Activity size={24} />
                    </>
                  )}
                </button>
              </motion.div>
            )}

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} className="absolute -bottom-8 left-0 right-0 flex items-center justify-center gap-3 text-red-500 font-black text-[10px] tracking-widest bg-red-500/10 py-3 rounded-2xl border border-red-500/20 px-6 backdrop-blur-xl shadow-glow-lg z-20">
                  <AlertTriangle size={18} className="shrink-0" />
                  {error.toUpperCase()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UploadBox;

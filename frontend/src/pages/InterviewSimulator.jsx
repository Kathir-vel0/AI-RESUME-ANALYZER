import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { 
  Brain, 
  Sparkles, 
  Send, 
  ChevronRight, 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Award, 
  TrendingUp, 
  RefreshCw,
  BookOpen,
  Info
} from 'lucide-react';
import { showToast } from '../components/Toast';

const InterviewSimulator = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();

  // Loading, questions, state
  const [loading, setLoading] = useState(true);
  const [targetRole, setTargetRole] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // User responses
  const [answers, setAnswers] = useState({}); // questionId -> answerText
  const [feedbacks, setFeedbacks] = useState({}); // questionId -> feedbackResponseObject
  const [currentAnswer, setCurrentAnswer] = useState('');

  // Overall screen mode: 'simulating' | 'completed'
  const [mode, setMode] = useState('simulating');

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        console.log(`[InterviewSimulator] Fetching questions for resume ID: ${resumeId}`);
        const response = await axios.get(`http://localhost:8080/api/interview/${resumeId}/questions`);
        
        if (response.data && response.data.questions && response.data.questions.length > 0) {
          setQuestions(response.data.questions);
          setTargetRole(response.data.targetRole || 'Software Professional');
        } else {
          showToast("No interview questions could be generated. Please try again.", "error");
          navigate('/results');
        }
      } catch (err) {
        console.error("[InterviewSimulator] Error loading questions:", err);
        showToast("Unable to initialize interview simulator. Please try again.", "error");
        navigate('/results');
      } finally {
        setLoading(false);
      }
    };

    if (resumeId) {
      fetchQuestions();
    } else {
      showToast("Invalid analysis session.", "error");
      navigate('/');
    }
  }, [resumeId, navigate]);

  const handleTextareaChange = (e) => {
    setCurrentAnswer(e.target.value);
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) {
      showToast("Please enter an answer before submitting.", "warning");
      return;
    }

    const currentQuestion = questions[currentIdx];
    try {
      setSubmitting(true);
      console.log(`[InterviewSimulator] Submitting answer for question ${currentQuestion.id}`);
      
      const payload = {
        resumeId: parseInt(resumeId),
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        answer: currentAnswer,
        expectedKeywords: currentQuestion.expectedKeywords
      };

      const response = await axios.post('http://localhost:8080/api/interview/feedback', payload);
      
      if (response.data) {
        setAnswers(prev => ({ ...prev, [currentQuestion.id]: currentAnswer }));
        setFeedbacks(prev => ({ ...prev, [currentQuestion.id]: response.data }));
        showToast("Answer evaluated successfully!", "success");
      } else {
        showToast("Failed to process feedback.", "error");
      }
    } catch (err) {
      console.error("[InterviewSimulator] Feedback submission error:", err);
      showToast("Unable to submit answer. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      const nextQuestionId = questions[currentIdx + 1].id;
      setCurrentAnswer(answers[nextQuestionId] || '');
    } else {
      setMode('completed');
    }
  };

  // Helper colors
  const getScoreColor = (score) => {
    if (score >= 8) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5';
    if (score >= 5) return 'text-amber-400 border-amber-500/30 bg-amber-500/5';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/5';
  };

  const getScoreBanner = (score) => {
    if (score >= 8) return 'bg-emerald-500';
    if (score >= 5) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  // Summary analysis calculations
  const calculateFinalScores = () => {
    const feedbackList = Object.values(feedbacks);
    if (feedbackList.length === 0) return { avg: 0, rating: 'N/A', strengths: [], weaknesses: [], preps: [] };

    const totalScore = feedbackList.reduce((acc, f) => acc + (f.score || 0), 0);
    const avg = Math.round((totalScore / feedbackList.length) * 10) / 10;

    let rating = 'Standard';
    if (avg >= 8.5) rating = 'Elite Candidate';
    else if (avg >= 7.0) rating = 'Strong Fit';
    else if (avg >= 5.0) rating = 'Competent';
    else rating = 'Requires Prep';

    // Grouping strengths and weaknesses
    const strengthsSet = new Set();
    const weaknessesSet = new Set();
    const preparationTopics = new Set();

    questions.forEach((q) => {
      const fb = feedbacks[q.id];
      if (fb) {
        if (fb.score >= 7) {
          strengthsSet.add(q.category || 'General Technical');
        } else {
          weaknessesSet.add(q.category || 'Core Skillset');
          if (fb.missingPoints && fb.missingPoints.length > 0) {
            fb.missingPoints.forEach(p => preparationTopics.add(p));
          }
        }
      }
    });

    return {
      avg,
      rating,
      strengths: Array.from(strengthsSet),
      weaknesses: Array.from(weaknessesSet),
      preps: Array.from(preparationTopics).slice(0, 8)
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-saas-bg relative overflow-hidden px-6">
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-saas-accent/10 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          className="w-20 h-20 rounded-full border-4 border-t-saas-accent border-saas-accent/20 relative"
        >
          <div className="absolute inset-0 rounded-full blur-md bg-saas-accent/30 animate-pulse" />
        </motion.div>
        
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-black mt-10 text-saas-text tracking-widest text-center uppercase"
        >
          Calibrating Neural Interview Environment...
        </motion.h3>
        <p className="text-saas-muted mt-3 font-light max-w-md text-center">
          Synthesizing resume skills, experience logs, and JD gaps to compile custom simulation vectors.
        </p>
      </div>
    );
  }

  if (mode === 'completed') {
    const { avg, rating, strengths, weaknesses, preps } = calculateFinalScores();

    return (
      <div className="min-h-screen bg-saas-bg py-24 px-6 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-saas-accent/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-8 md:p-16 rounded-saas glow-border shadow-saas text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-saas-accent/5 via-transparent to-transparent pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-5 py-2 glass-card rounded-full border border-saas-accent/20 mb-8">
              <Award className="text-saas-accent w-5 h-5 animate-pulse" />
              <span className="text-xs font-black tracking-widest text-saas-muted uppercase">EVALUATION SUMMARY</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black mb-4 text-saas-text tracking-tighter leading-none">
              INTERVIEW <span className="text-saas-accent neon-text">COMPLETE.</span>
            </h2>
            <p className="text-saas-muted text-lg max-w-xl mx-auto mb-16 font-light">
              Simulation sequence complete. Our neural scoring matrix has compiled your answers against expected industry criteria.
            </p>

            {/* Circular Holographic Radial Score */}
            <div className="relative w-48 h-48 mx-auto mb-12 flex items-center justify-center rounded-full glass-card border border-saas-accent/10 shadow-saas">
              {/* Spinning decorative ring */}
              <div className="absolute inset-2 border-2 border-dashed border-saas-accent/20 rounded-full animate-spin-slow" />
              
              {/* Glowing inner shadow */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-saas-accent/10 to-transparent blur-md pointer-events-none" />

              <div className="text-center z-10">
                <span className="text-xs font-black tracking-[0.2em] text-saas-muted uppercase block mb-1">READINESS</span>
                <span className="text-5xl md:text-6xl font-black text-saas-text">{avg}</span>
                <span className="text-lg font-bold text-saas-accent">/10</span>
              </div>
            </div>

            {/* Rating Tag */}
            <div className="mb-16">
              <span className={`px-6 py-2 rounded-full border text-sm font-black uppercase tracking-wider ${getScoreColor(avg)}`}>
                {rating}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-16">
              {/* Strengths Card */}
              <div className="glass-panel p-8 rounded-2xl border border-saas-border flex flex-col">
                <h4 className="text-lg font-black text-emerald-400 mb-6 uppercase tracking-wider flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" /> Key Strengths
                </h4>
                {strengths.length > 0 ? (
                  <ul className="space-y-4">
                    {strengths.map((str, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-saas-text font-medium text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {str}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-saas-muted text-sm font-light">Complete more technical questions cleanly to showcase category strengths.</p>
                )}
              </div>

              {/* Weak Areas Card */}
              <div className="glass-panel p-8 rounded-2xl border border-saas-border flex flex-col">
                <h4 className="text-lg font-black text-rose-400 mb-6 uppercase tracking-wider flex items-center gap-3">
                  <XCircle className="w-5 h-5 flex-shrink-0" /> Development Gaps
                </h4>
                {weaknesses.length > 0 ? (
                  <ul className="space-y-4">
                    {weaknesses.map((weak, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-saas-text font-medium text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        {weak}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-saas-muted text-sm font-light">Excellent coverage across all tested categories!</p>
                )}
              </div>
            </div>

            {/* Suggested Prep Topics */}
            {preps.length > 0 && (
              <div className="glass-panel p-8 rounded-2xl border border-saas-border text-left mb-16">
                <h4 className="text-lg font-black text-saas-accent mb-6 uppercase tracking-wider flex items-center gap-3">
                  <BookOpen className="w-5 h-5 flex-shrink-0 text-saas-accent" /> Custom Study Planner
                </h4>
                <p className="text-saas-muted text-sm font-light mb-6">
                  Based on missing keywords in your answers, prioritize studying the following targeted technical parameters before real interviews:
                </p>
                <div className="flex flex-wrap gap-3">
                  {preps.map((prep, idx) => (
                    <span 
                      key={idx} 
                      className="px-4 py-2 rounded-xl glass-card border border-saas-border hover:border-saas-accent/30 text-xs font-semibold text-saas-text transition-colors"
                    >
                      {prep}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Back Button */}
            <div className="flex justify-center gap-6">
              <button
                onClick={() => navigate('/results')}
                className="neon-btn px-12 py-5 text-black font-black rounded-2xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all text-lg shadow-glow"
              >
                <ArrowLeft size={20} /> Back to Diagnostic Report
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Active Simulating Screen
  const currentQuestion = questions[currentIdx];
  const isAnswered = answers[currentQuestion?.id] !== undefined;
  const feedback = feedbacks[currentQuestion?.id];

  return (
    <div className="min-h-screen bg-saas-bg py-24 px-6 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute top-[15%] left-[10%] w-[400px] h-[400px] bg-saas-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] w-[350px] h-[350px] bg-saas-accent-blue/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Top Header */}
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => navigate('/results')}
            className="group px-6 py-3 glass-card rounded-xl text-saas-muted hover:text-saas-text transition-all flex items-center gap-2 border border-saas-border hover:border-saas-accent/20 text-sm font-bold"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span> Escape Simulation
          </button>
          
          <div className="flex items-center gap-3 text-right">
            <span className="text-[10px] font-black uppercase text-saas-muted tracking-[0.2em] block">Target Role</span>
            <span className="px-4 py-1.5 rounded-lg glass-card border border-saas-accent/15 text-xs font-black text-saas-accent uppercase tracking-wider">
              {targetRole}
            </span>
          </div>
        </div>

        {/* Progress Tracker Banner */}
        <div className="glass-card border border-saas-border rounded-2xl p-6 mb-8 flex items-center justify-between shadow-saas">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-saas-accent/10 border border-saas-accent/20 rounded-xl">
              <Brain className="w-6 h-6 text-saas-accent animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-black text-saas-muted tracking-[0.3em] uppercase block mb-1">SIMULATION PROGRESS</span>
              <h4 className="text-lg font-black text-saas-text">
                Question {currentIdx + 1} <span className="text-saas-muted font-light">of {questions.length}</span>
              </h4>
            </div>
          </div>
          
          {/* Circular mini progress display */}
          <div className="text-xs font-black tracking-widest text-saas-accent bg-saas-accent/5 px-4 py-2 border border-saas-accent/10 rounded-xl">
            {Math.round(((currentIdx + 1) / questions.length) * 100)}% COMPLETE
          </div>
        </div>

        {/* Question Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="glass-panel p-8 md:p-12 rounded-saas border border-saas-border glow-border shadow-saas mb-8"
          >
            {/* Header info */}
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-saas-accent/10 text-saas-accent border border-saas-accent/20 rounded-md text-[10px] font-black uppercase tracking-[0.2em]">
                {currentQuestion.category || 'Technical'}
              </span>
              <span className="text-[10px] font-black text-saas-muted tracking-widest uppercase">
                DIFFICULTY: {currentQuestion.difficulty || 'Medium'}
              </span>
            </div>

            {/* Question Text */}
            <h3 className="text-2xl md:text-3xl font-black text-saas-text leading-tight mb-10 tracking-tight">
              {currentQuestion.question}
            </h3>

            {/* Expected Keywords Tooltip */}
            <div className="mb-10 p-4 rounded-xl bg-white/5 border border-saas-border/40 flex items-start gap-3">
              <Info className="w-5 h-5 text-saas-accent flex-shrink-0 mt-0.5" />
              <div className="text-xs text-saas-muted leading-relaxed font-light">
                <span className="font-bold text-saas-text">Pro-Tip:</span> A highly professional response should address key technical constructs. Expected target tags include: 
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentQuestion.expectedKeywords?.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-saas-bg border border-saas-border text-[10px] font-semibold text-saas-muted">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Answer Text Area */}
            <div className="space-y-4">
              <label className="text-xs font-black text-saas-muted tracking-widest uppercase block">
                YOUR DEPLOYED RESPONSE
              </label>
              
              <textarea
                value={currentAnswer}
                onChange={handleTextareaChange}
                disabled={isAnswered || submitting}
                placeholder="Formulate your professional response here... (Explain architecture, key commands, dependencies, testing tools, or exact methodologies for a premium score.)"
                rows={6}
                className="w-full glass-panel border border-saas-border focus:border-saas-accent focus:shadow-[0_0_15px_rgba(0,242,255,0.1)] p-5 rounded-xl text-saas-text placeholder:text-saas-placeholder outline-none resize-none font-light leading-relaxed disabled:opacity-70 disabled:cursor-not-allowed text-base"
              />

              {/* Subtitle / Controls */}
              <div className="flex justify-between items-center pt-2">
                <span className="text-xs text-saas-muted">
                  Character count: <span className="font-semibold text-saas-text">{currentAnswer.length}</span> (suggested min. 50 characters)
                </span>
                
                {!isAnswered && (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={submitting || currentAnswer.trim().length < 5}
                    className="neon-btn px-8 py-3.5 text-black font-black rounded-xl hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all text-sm flex items-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" /> Evaluating...
                      </>
                    ) : (
                      <>
                        Submit Response <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic Inline Feedback Section */}
        <AnimatePresence>
          {isAnswered && feedback && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="glass-panel p-8 md:p-12 rounded-saas border border-saas-border shadow-saas space-y-8 relative overflow-hidden"
            >
              {/* Decorative top strip showing score color */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 ${getScoreBanner(feedback.score)}`} />

              {/* Header metrics */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-saas-border/40 pb-6">
                <div>
                  <span className="text-[10px] font-black text-saas-muted tracking-[0.3em] uppercase block mb-1">EVALUATION METRIC</span>
                  <h4 className="text-xl font-black text-saas-text">Response Analysis Complete</h4>
                </div>

                <div className="flex items-center gap-4">
                  <div className={`px-4 py-2 border rounded-xl flex items-center gap-3 text-lg font-black uppercase ${getScoreColor(feedback.score)}`}>
                    <Award className="w-5 h-5 flex-shrink-0" />
                    SCORE: {feedback.score} / 10
                  </div>
                </div>
              </div>

              {/* Feedback Description */}
              <div className="space-y-3">
                <span className="text-xs font-black text-saas-muted tracking-widest uppercase block">FEEDBACK RATIONALE</span>
                <p className="text-saas-text text-base leading-relaxed font-light">{feedback.feedback}</p>
              </div>

              {/* Keywords Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {/* Matched Keywords */}
                <div className="space-y-3 p-5 glass-card rounded-xl border border-emerald-500/10">
                  <span className="text-xs font-black text-emerald-400 tracking-widest uppercase flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" /> Deployed Keywords
                  </span>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {currentQuestion.expectedKeywords?.filter(kw => currentAnswer.toLowerCase().includes(kw.toLowerCase())).map((kw, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
                        {kw}
                      </span>
                    )) || []}
                    {currentQuestion.expectedKeywords?.filter(kw => currentAnswer.toLowerCase().includes(kw.toLowerCase())).length === 0 && (
                      <span className="text-xs text-saas-muted font-light">None. Expand details to hit expected topics.</span>
                    )}
                  </div>
                </div>

                {/* Missing Keywords */}
                <div className="space-y-3 p-5 glass-card rounded-xl border border-rose-500/10">
                  <span className="text-xs font-black text-rose-400 tracking-widest uppercase flex items-center gap-2">
                    <XCircle className="w-4 h-4 flex-shrink-0" /> Missing Points
                  </span>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {feedback.missingPoints?.map((kw, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-400">
                        {kw}
                      </span>
                    )) || []}
                    {(!feedback.missingPoints || feedback.missingPoints.length === 0) && (
                      <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Full coverage achieved!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Suggested Answer */}
              {feedback.suggestedAnswer && (
                <div className="space-y-3 pt-4 border-t border-saas-border/40">
                  <span className="text-xs font-black text-saas-accent tracking-widest uppercase block">SUGGESTED OPTIMIZED ANSWER</span>
                  <div className="p-5 glass-panel rounded-xl border border-saas-border text-sm font-light text-saas-muted leading-relaxed select-text bg-saas-bg/30">
                    {feedback.suggestedAnswer}
                  </div>
                </div>
              )}

              {/* Next Question Navigation */}
              <div className="flex justify-end pt-4 border-t border-saas-border/40">
                <button
                  onClick={handleNext}
                  className="neon-btn px-10 py-4 text-black font-black rounded-xl hover:scale-105 active:scale-95 transition-all text-sm flex items-center gap-2 shadow-glow"
                >
                  {currentIdx === questions.length - 1 ? "Complete Simulation" : "Next Question"} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InterviewSimulator;

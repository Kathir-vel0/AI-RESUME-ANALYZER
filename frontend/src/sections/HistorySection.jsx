import React, { useState } from 'react';
import axios from 'axios';
import { Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { normalizeAnalysisResult, formatNeuralDate } from '../utils/dataNormalization';

const HistorySection = () => {
  const [email, setEmail] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchHistory = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`http://localhost:8080/api/resumes/history?email=${email}`);
      setHistory(response.data);
      if (response.data.length === 0) {
        setError('No previous analyses found for this email.');
      }
    } catch (err) {
      setError('Failed to fetch history. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (resume) => {
    const normalized = normalizeAnalysisResult(resume);
    localStorage.setItem('lastAnalysis', JSON.stringify(normalized));
    navigate('/results');
  };

  return (
    <section className="py-24 relative overflow-hidden" id="history">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-black text-xs tracking-[0.4em] uppercase mb-4 block">Archive</span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Your Analysis <span className="text-cyan-400">History</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Track your resume improvements over time. Enter your email to retrieve your past reports.</p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={fetchHistory} className="flex gap-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-cyan-500 text-black px-8 py-4 rounded-2xl font-bold hover:bg-cyan-400 transition-colors disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
          {error && <p className="text-red-400 mt-4 text-sm font-medium text-center">{error}</p>}
        </div>

        {history.length > 0 && (
          <div className="max-w-4xl mx-auto space-y-6">
            {history.map((resume, idx) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black ${resume.atsScore >= 80 ? 'bg-green-500/20 text-green-400' :
                      resume.atsScore >= 60 ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                    }`}>
                    {resume.atsScore}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{resume.targetRole || 'Software Engineer'}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Clock size={14} /> {formatNeuralDate(resume.analyzedAt)}</span>
                      <span>Target Match: {resume.roleMatchPercentage || 0}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleViewDetails(resume)}
                    className="text-cyan-400 hover:text-cyan-300 font-bold text-sm flex items-center gap-1 transition-colors"
                  >
                    View Details <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HistorySection;

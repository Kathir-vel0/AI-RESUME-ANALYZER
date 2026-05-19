import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, FileText, ChevronRight, Activity, Clock } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { normalizeAnalysisResult, formatNeuralDate } from '../utils/dataNormalization';

const HistoryDashboard = ({ userEmail, onSelectResume }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (userEmail) fetchHistory();
  }, [userEmail]);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/resumes/history?email=${userEmail}`);
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (item) => {
    console.log("[AISync] Retrieving historical log:", item.id);
    const normalized = normalizeAnalysisResult(item);
    if (onSelectResume) {
      onSelectResume(normalized);
    }
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-saas border border-saas-border h-full overflow-hidden flex flex-col shadow-saas relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-saas-accent/5 blur-[80px] -mr-32 -mt-32 pointer-events-none" />

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-saas-accent/10 rounded-xl flex items-center justify-center border border-saas-accent/20 shadow-glow">
            <History className="text-saas-accent" size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black text-saas-text tracking-tighter">Analysis History</h3>
            <p className="text-saas-muted text-[8px] font-black uppercase tracking-[0.2em] mt-0.5">Staged analysis logs</p>
          </div>
        </div>
        <div className="px-3 py-1 glass-card rounded-full border border-saas-border text-[8px] font-black text-saas-muted uppercase tracking-widest">
          {history.length} RECORDS
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar relative z-10 max-h-[600px]">
        {loading ? (
          [1, 2, 3, 4, 5].map(i => <div key={i} className="h-20 bg-saas-card/50 rounded-2xl animate-pulse border border-saas-border/30" />)
        ) : history.length === 0 ? (
          <div className="text-center py-20 opacity-30 flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-saas-muted flex items-center justify-center">
              <FileText size={32} className="text-saas-muted" />
            </div>
            <p className="text-saas-muted font-black tracking-widest text-[10px] uppercase">No historical data found</p>
          </div>
        ) : (
          <AnimatePresence>
            {history.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                onClick={() => handleSelect(item)}
                className="group flex items-center gap-4 p-4 rounded-2xl glass-card border border-saas-border hover:border-saas-accent/40 hover:bg-saas-accent/5 transition-all duration-500 cursor-pointer relative overflow-hidden shadow-saas"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-saas-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center font-black text-lg border relative z-10 transition-all group-hover:scale-105 shrink-0 ${item.atsScore >= 80 ? 'bg-green-500/10 text-green-500 border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.15)]' :
                    item.atsScore >= 60 ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 shadow-[0_0_10px_rgba(234,179,8,0.15)]' :
                      'bg-red-500/10 text-red-500 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.15)]'
                  }`}>
                  {item.atsScore}%
                  <span className="text-[6px] uppercase tracking-tighter opacity-60">Score</span>
                </div>

                <div className="flex-1 min-w-0 relative z-10">
                  <h4 className="text-sm font-black text-saas-text truncate tracking-tight group-hover:text-saas-accent transition-colors">{item.targetRole || 'AI Specialist'}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1 text-[8px] font-bold text-saas-muted">
                      <Clock size={10} />
                      {formatNeuralDate(item.analyzedAt)}
                    </div>
                    <div className="flex items-center gap-1 text-[8px] font-bold text-saas-muted">
                      <Activity size={10} />
                      v2.1
                    </div>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-saas-bg border border-saas-border group-hover:border-saas-accent/50 group-hover:neon-glow transition-all relative z-10 shrink-0">
                  <ChevronRight className="text-saas-muted group-hover:text-saas-accent" size={14} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default HistoryDashboard;

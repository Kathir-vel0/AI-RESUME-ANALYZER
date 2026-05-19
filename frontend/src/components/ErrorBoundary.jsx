import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("AI System Crash Detected:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 text-center">
          <div className="max-w-xl w-full p-12 rounded-[2.5rem] bg-white/5 border border-red-500/20 backdrop-blur-xl">
            <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-500/30">
              <span className="text-red-500 text-4xl font-bold">!</span>
            </div>
            <h1 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">AI Link Severed</h1>
            <p className="text-gray-400 mb-10 leading-relaxed font-light">
              A critical runtime anomaly has interrupted the analysis sequence. 
              The AI orchestrator is attempting to re-establish connectivity.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-12 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-lg shadow-red-500/20"
            >
              Restart System
            </button>
            <div className="mt-8 pt-8 border-t border-white/5 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              Error Log: {this.state.error?.message || "Internal Kernel Panic"}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

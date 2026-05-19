import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ATSProgressCircle = ({ score }) => {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const intervalTime = 20;
    const steps = duration / intervalTime;
    const increment = score / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setCurrentScore(score);
        clearInterval(timer);
      } else {
        setCurrentScore(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [score]);

  const circleLength = 283; // 2 * pi * r (45)
  const strokeDashoffset = circleLength - (circleLength * score) / 100;
  
  let colorClass = "text-red-500";
  if (score >= 60) colorClass = "text-yellow-400";
  if (score >= 80) colorClass = "text-green-400";

  return (
    <div className="relative w-48 h-48 flex items-center justify-center mx-auto mb-8">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle 
          className="text-white/5 stroke-current" 
          strokeWidth="8" 
          cx="50" 
          cy="50" 
          r="45" 
          fill="transparent" 
        />
        <motion.circle 
          className={`${colorClass} stroke-current drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]`}
          strokeWidth="8" 
          strokeLinecap="round"
          cx="50" 
          cy="50" 
          r="45" 
          fill="transparent"
          strokeDasharray={circleLength}
          initial={{ strokeDashoffset: circleLength }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-5xl font-black text-white">{currentScore}%</span>
        <span className="text-xs uppercase tracking-widest text-gray-400 mt-1 font-bold">ATS Match</span>
      </div>
    </div>
  );
};

export default ATSProgressCircle;

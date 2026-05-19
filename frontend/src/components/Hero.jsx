import React from "react";
import { motion } from "framer-motion";

const headingVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: "spring" } },
};

const subheadingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.7 } },
};

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0a192f] pt-32 pb-16 px-4">
      <motion.h1
        className="text-5xl md:text-7xl font-extrabold text-cyan-400 drop-shadow-glow text-center mb-6"
        variants={headingVariants}
        initial="hidden"
        animate="visible"
      >
        Futuristic <span className="text-blue-500">AI Resume</span> Analyzer
      </motion.h1>
      <motion.p
        className="text-lg md:text-2xl text-cyan-100 max-w-2xl text-center mb-8"
        variants={subheadingVariants}
        initial="hidden"
        animate="visible"
      >
        Instantly analyze your resume with AI-powered ATS insights. Get actionable feedback, optimize your CV, and boost your job search success.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.07, boxShadow: "0 0 24px 4px #06b6d4" }}
        whileTap={{ scale: 0.97 }}
        className="px-8 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-700 text-white font-bold text-lg shadow-cyber border border-cyan-400/40 hover:from-cyan-400 hover:to-blue-600 transition-all duration-200"
      >
        Get Started
      </motion.button>
    </section>
  );
};

export default Hero;

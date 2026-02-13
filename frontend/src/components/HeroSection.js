import { motion } from "framer-motion";
import { Rocket, TrendingUp, ArrowDown } from "lucide-react";
import { AnimatedCounter } from "./MetricCard";
import { SourceLink } from "./SourceLink";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-glow" data-testid="hero-section">
      {/* Background image with parallax */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1759808418292-f65b69f3ca48?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwyfHxyb2NrZXQlMjBsYXVuY2glMjBuaWdodCUyMHNwYWNlfGVufDB8fHx8MTc3MTAxOTY4Mnww&ixlib=rb-4.1.0&q=85"
          alt="Rocket launch representing AI growth"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/60 via-[#030014]/80 to-[#030014]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-xs font-mono tracking-widest uppercase text-[#94A3B8]">
            <span className="w-2 h-2 rounded-full bg-[#00FF94] animate-pulse" />
            A Data-Driven Story
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold leading-[1.05] tracking-tight max-w-5xl"
          data-testid="hero-title"
        >
          The AI Explosion
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF94] via-[#6366F1] to-[#A855F7]">
            You Can't Outrun
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body"
          data-testid="hero-subtitle"
        >
          In the last 36 months, artificial intelligence hasn't just advanced — it has erupted.
          Models got{" "}
          <SourceLink href="https://epoch.ai/data-insights/llm-inference-price-trends" tip="Epoch AI — LLM inference price trends analysis" className="text-[#00FF94] font-semibold decoration-[#00FF94]/30 hover:decoration-[#00FF94]/80" testId="hero-link-cost">100x cheaper</SourceLink>,{" "}
          <SourceLink href="https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance" tip="Stanford HAI AI Index 2025 — Technical performance report" className="text-[#6366F1] font-semibold decoration-[#6366F1]/30 hover:decoration-[#6366F1]/80" testId="hero-link-params">142x smaller</SourceLink>, and{" "}
          <SourceLink href="https://www.swebench.com" tip="SWE-bench — Software engineering benchmark for real-world coding tasks" className="text-[#A855F7] font-semibold decoration-[#A855F7]/30 hover:decoration-[#A855F7]/80" testId="hero-link-coding">16x better at coding</SourceLink>.
          This is the story of exponential growth — and why your brain was never built to see it coming.
        </motion.p>

        {/* Hero metrics row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl"
          data-testid="hero-metrics"
        >
          <div className="glass-card p-6 text-center">
            <TrendingUp className="mx-auto mb-3 text-[#00FF94]" size={24} strokeWidth={1.5} />
            <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#00FF94]">
              <AnimatedCounter value={100} suffix="x" decimals={0} duration={2500} />
            </div>
            <p className="text-xs text-[#94A3B8] mt-2 font-body">Cost reduction in 2 years</p>
          </div>
          <div className="glass-card p-6 text-center">
            <ArrowDown className="mx-auto mb-3 text-[#6366F1]" size={24} strokeWidth={1.5} />
            <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#6366F1]">
              <AnimatedCounter value={142} suffix="x" decimals={0} duration={2500} />
            </div>
            <p className="text-xs text-[#94A3B8] mt-2 font-body">Fewer parameters needed</p>
          </div>
          <div className="glass-card p-6 text-center">
            <Rocket className="mx-auto mb-3 text-[#A855F7]" size={24} strokeWidth={1.5} />
            <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#A855F7]">
              <AnimatedCounter value={2} suffix=" mo" decimals={0} duration={2000} />
            </div>
            <p className="text-xs text-[#94A3B8] mt-2 font-body">To 100 million users</p>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-[#475569]"
          >
            <span className="text-xs font-mono tracking-widest uppercase">Scroll to explore</span>
            <div className="w-5 h-8 rounded-full border border-[#475569]/50 flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-[#475569]"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

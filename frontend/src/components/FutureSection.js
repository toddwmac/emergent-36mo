import { motion } from "framer-motion";
import { sectionVariants, staggerContainer, staggerItem } from "../hooks/useStoryAnimations";
import { Sparkles, TrendingUp, Layers, Eye } from "lucide-react";

const FutureSection = () => {
  const projections = [
    {
      icon: TrendingUp,
      title: "MMLU-Pro hitting 90%+",
      description: "By early 2026, frontier models are projected to reach 90% on MMLU-Pro — the harder variant of the benchmark that was supposed to stay out of reach for years.",
      color: "#6366F1",
      sourceUrl: "https://pricepertoken.com/leaderboards/benchmark/mmlu-pro",
      sourceLabel: "MMLU-Pro Leaderboard"
    },
    {
      icon: Layers,
      title: "Cost approaching zero",
      description: "At the current 10x annual decline, GPT-4-class inference will cost fractions of a penny per conversation by 2027. AI becomes a utility — like electricity.",
      color: "#00FF94",
      sourceUrl: "https://epoch.ai/data-insights/llm-inference-price-trends",
      sourceLabel: "Epoch AI — Inference Price Trends"
    },
    {
      icon: Eye,
      title: "Multimodal everything",
      description: "Image generation went from 3 minutes to 5 seconds. GUI understanding went from 10% to 24%. The next frontier is AI that sees, hears, and acts — simultaneously.",
      color: "#A855F7",
      sourceUrl: "https://arxiv.org/html/2602.09007v1",
      sourceLabel: "GEBench — Image-as-GUI Benchmark"
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden" data-testid="future-section">
      {/* Glow */}
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 30%, rgba(0, 255, 148, 0.06) 0%, transparent 60%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[#00FF94]/30 text-xs font-mono tracking-widest uppercase text-[#00FF94] mb-6">
            What's Next
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            The Curve Isn't
            <br />
            <span className="text-[#00FF94]">Slowing Down</span>
          </h2>
          <p className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body">
            If you feel like you can't keep up — you're right. The pace is unprecedented, and the gap between
            what AI could do a year ago and what it can do today is widening, not narrowing.
            Here's what the data points toward.
          </p>
        </motion.div>

        {/* Projection cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {projections.map((proj, i) => (
            <motion.div
              key={proj.title}
              variants={staggerItem}
              className="glass-card p-8 relative overflow-hidden group"
              data-testid={`projection-card-${i}`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: `radial-gradient(circle at 50% 100%, ${proj.color}08, transparent 60%)` }} />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: `${proj.color}12`, color: proj.color }}>
                  <proj.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#E2E8F0] mb-3">{proj.title}</h3>
                <p className="text-sm text-[#94A3B8] font-body leading-relaxed">{proj.description}</p>
                {proj.sourceUrl && (
                  <a
                    href={proj.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-xs font-mono underline decoration-current/30 hover:decoration-current/80"
                    style={{ color: proj.color }}
                    data-testid={`projection-source-${projections.indexOf(proj)}`}
                  >
                    {proj.sourceLabel || "Source"}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-24 text-center max-w-3xl mx-auto"
          data-testid="closing-statement"
        >
          <Sparkles className="mx-auto mb-6 text-[#00FF94]" size={32} strokeWidth={1.5} />
          <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#E2E8F0] leading-snug mb-6">
            The question isn't whether AI will transform your world.
            <br />
            <span className="text-[#00FF94]">It's whether you'll be ready when it does.</span>
          </h3>
          <p className="text-base text-[#94A3B8] font-body leading-relaxed">
            This story was built with real data from{" "}
            <a href="https://hai.stanford.edu/ai-index/2025-ai-index-report" target="_blank" rel="noopener noreferrer" className="text-[#E2E8F0] underline decoration-white/20 hover:decoration-white/60" data-testid="link-stanford-hai">Stanford HAI</a>,{" "}
            <a href="https://epoch.ai/data-insights/llm-inference-price-trends" target="_blank" rel="noopener noreferrer" className="text-[#E2E8F0] underline decoration-white/20 hover:decoration-white/60" data-testid="link-epoch-closing">Epoch AI</a>, and industry benchmarks.
            The numbers are staggering not because we cherry-picked them — but because the growth itself is staggering.
          </p>
        </motion.div>

        {/* Sources */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-white/5"
          data-testid="sources-section"
        >
          <p className="text-xs font-mono text-[#475569] uppercase tracking-widest mb-4">Data Sources</p>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Stanford HAI AI Index 2025", url: "https://hai.stanford.edu/ai-index/2025-ai-index-report" },
              { label: "Epoch AI", url: "https://epoch.ai/data-insights/llm-inference-price-trends" },
              { label: "SWE-bench", url: "https://www.swebench.com" },
              { label: "MMLU Leaderboard", url: "https://llm-stats.com/benchmarks/mmlu" },
              { label: "MMLU-Pro Leaderboard", url: "https://pricepertoken.com/leaderboards/benchmark/mmlu-pro" },
              { label: "Artificial Analysis", url: "https://artificialanalysis.ai" },
              { label: "Introl.com", url: "https://introl.com/blog/inference-unit-economics-true-cost-per-million-tokens-guide" },
              { label: "GEBench (arXiv)", url: "https://arxiv.org/html/2602.09007v1" },
              { label: "Procyon AI Benchmark", url: "https://benchmarks.ul.com/procyon/ai-image-generation-benchmark" },
            ].map(src => (
              <a
                key={src.label}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full border border-white/5 text-xs text-[#475569] font-mono hover:border-[#00FF94]/30 hover:text-[#94A3B8] transition-colors duration-300"
                data-testid={`source-link-${src.label.toLowerCase().replace(/\s/g, '-')}`}
              >
                {src.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FutureSection;

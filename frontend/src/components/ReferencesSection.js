import { motion } from "framer-motion";
import { sectionVariants, staggerContainer, staggerItem } from "../hooks/useStoryAnimations";
import { BookOpen, ExternalLink } from "lucide-react";

const REFERENCES = [
  {
    id: 1,
    title: "Stanford HAI AI Index Report 2025",
    authors: "Stanford Institute for Human-Centered Artificial Intelligence",
    description: "Comprehensive annual report tracking AI progress across technical performance, economy, policy, and public opinion. Primary source for MMLU benchmark trends, parameter efficiency data, and technology adoption comparisons.",
    url: "https://hai.stanford.edu/ai-index/2025-ai-index-report",
    sections: ["Capability", "Efficiency", "Adoption", "Historical Comparisons"]
  },
  {
    id: 2,
    title: "LLM Inference Price Trends",
    authors: "Epoch AI",
    description: "Research tracking the rapid decline in LLM inference costs, finding 10x-50x annual price reductions. Source for the $20 to $0.20 per million tokens cost collapse data and future projections.",
    url: "https://epoch.ai/data-insights/llm-inference-price-trends",
    sections: ["Efficiency", "Future Projections"]
  },
  {
    id: 3,
    title: "SWE-bench: Evaluating LLMs on Real-World Software Engineering",
    authors: "Jimenez, C.E., Yang, J., Wettig, A., et al.",
    description: "Benchmark evaluating language models on real-world GitHub issues. Documents the leap from 4.4% to 71.7% solve rate on verified tasks, demonstrating a 16x coding capability improvement.",
    url: "https://www.swebench.com",
    sections: ["Capability"]
  },
  {
    id: 4,
    title: "MMLU Benchmark Leaderboard",
    authors: "LLM-Stats.com",
    description: "Live leaderboard tracking model performance on MMLU (Massive Multitask Language Understanding) — a benchmark spanning 57 academic subjects from mathematics to law. Source for frontier model accuracy trends.",
    url: "https://llm-stats.com/benchmarks/mmlu",
    sections: ["Capability"]
  },
  {
    id: 5,
    title: "MMLU-Pro Benchmark Leaderboard",
    authors: "PricePerToken.com",
    description: "Leaderboard for MMLU-Pro, a harder variant of MMLU with more challenging questions and reasoning requirements. Used for future projection data showing frontier models approaching 90% accuracy.",
    url: "https://pricepertoken.com/leaderboards/benchmark/mmlu-pro",
    sections: ["Future Projections"]
  },
  {
    id: 6,
    title: "OpenAI's o3: The 2024 Finale of AI",
    authors: "Nathan Lambert — Interconnects",
    description: "In-depth analysis of OpenAI o3's benchmark-breaking performance on SWE-bench Verified, achieving 71.7% solve rate and setting new standards for AI coding capability.",
    url: "https://www.interconnects.ai/p/openais-o3-the-2024-finale-of-ai",
    sections: ["Capability"]
  },
  {
    id: 7,
    title: "OpenAI Confirms New Frontier Models o3 and o3-mini",
    authors: "VentureBeat",
    description: "News coverage confirming OpenAI o3 and o3-mini frontier model performance results across multiple benchmarks including SWE-bench Verified.",
    url: "https://venturebeat.com/ai/openai-confirms-new-frontier-models-o3-and-o3-mini",
    sections: ["Capability"]
  },
  {
    id: 8,
    title: "Inference Unit Economics: True Cost Per Million Tokens Guide",
    authors: "Introl.com",
    description: "Deep analysis of inference unit economics, breaking down the true cost structure of serving LLM requests at scale. Provides independent cost validation for GPT-4 equivalent quality inference.",
    url: "https://introl.com/blog/inference-unit-economics-true-cost-per-million-tokens-guide",
    sections: ["Efficiency"]
  },
  {
    id: 9,
    title: "GEBench: Benchmarking Image Generation as GUI",
    authors: "arXiv preprint (2602.09007v1)",
    description: "Research paper introducing GEBench for evaluating image generation models on structured GUI tasks. Documents improvement from 10% to 23.9% goal achievement score, tracking multimodal AI progress.",
    url: "https://arxiv.org/html/2602.09007v1",
    sections: ["Future Projections"]
  },
  {
    id: 10,
    title: "Procyon AI Image Generation Benchmark",
    authors: "UL Solutions",
    description: "Industry-standard benchmark for AI image generation performance, measuring speed and quality improvements. Source for the 36x image generation speedup data (180 seconds to 5 seconds).",
    url: "https://benchmarks.ul.com/procyon/ai-image-generation-benchmark",
    sections: ["Efficiency"]
  },
  {
    id: 11,
    title: "Artificial Analysis — AI Model Quality & Pricing",
    authors: "Artificial Analysis",
    description: "Independent platform providing quality evaluations and pricing comparisons across AI models and providers. Used for cross-referencing inference cost and performance data.",
    url: "https://artificialanalysis.ai",
    sections: ["Efficiency", "Capability"]
  },
];

const sectionColors = {
  "Capability": "#6366F1",
  "Efficiency": "#00FF94",
  "Adoption": "#A855F7",
  "Historical Comparisons": "#EF4444",
  "Future Projections": "#F59E0B",
};

const ReferencesSection = () => {
  return (
    <section className="relative py-32 overflow-hidden" data-testid="references-section">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.04) 0%, transparent 50%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#6366F1]/10 flex items-center justify-center">
              <BookOpen size={20} strokeWidth={1.5} className="text-[#6366F1]" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full border border-[#6366F1]/30 text-xs font-mono tracking-widest uppercase text-[#6366F1]">
                References
              </span>
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            Sources &<br /><span className="text-[#6366F1]">References</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body">
            Every claim in this story is backed by data. Below are the primary sources, research papers,
            benchmarks, and analyses used throughout. All links open in a new tab.
          </p>
        </motion.div>

        {/* Reference list */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 space-y-4"
        >
          {REFERENCES.map((ref) => (
            <motion.a
              key={ref.id}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={staggerItem}
              className="glass-card p-6 lg:p-8 block group relative overflow-hidden cursor-pointer"
              data-testid={`reference-${ref.id}`}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "radial-gradient(circle at 95% 50%, rgba(99, 102, 241, 0.06), transparent 50%)" }} />

              <div className="relative z-10 flex items-start gap-5">
                {/* Reference number */}
                <div className="flex-shrink-0 w-8 h-8 rounded-md bg-[#6366F1]/10 flex items-center justify-center">
                  <span className="text-xs font-mono font-bold text-[#6366F1]">{ref.id}</span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Title row */}
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-base font-heading font-bold text-[#E2E8F0] underline decoration-[#E2E8F0]/50 group-hover:decoration-[#6366F1] underline-offset-2 transition-colors duration-300">
                      {ref.title}
                    </h4>
                    <ExternalLink size={16} strokeWidth={1.5} className="flex-shrink-0 mt-1 text-[#475569] group-hover:text-[#6366F1] transition-colors duration-300" />
                  </div>

                  {/* Authors */}
                  <p className="text-sm text-[#94A3B8] font-body mt-1">{ref.authors}</p>

                  {/* Description */}
                  <p className="text-sm text-[#475569] font-body mt-3 leading-relaxed">{ref.description}</p>

                  {/* Section tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {ref.sections.map(section => (
                      <span
                        key={section}
                        className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wide uppercase border"
                        style={{
                          color: sectionColors[section] || "#94A3B8",
                          borderColor: `${sectionColors[section] || "#94A3B8"}30`,
                          backgroundColor: `${sectionColors[section] || "#94A3B8"}08`
                        }}
                      >
                        {section}
                      </span>
                    ))}
                  </div>

                  {/* URL preview */}
                  <p className="text-xs font-mono text-[#475569] mt-3 truncate group-hover:text-[#94A3B8] transition-colors duration-300 underline decoration-[#475569]/40 underline-offset-2">
                    {ref.url}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
          data-testid="references-footer"
        >
          <p className="text-xs font-mono text-[#475569] leading-relaxed max-w-xl mx-auto">
            Data collected January 2023 through February 2026. All benchmarks and figures reflect publicly available
            results at time of publication. Links verified as of February 2026.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ReferencesSection;

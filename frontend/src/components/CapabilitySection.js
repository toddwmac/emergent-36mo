import { motion } from "framer-motion";
import { sectionVariants } from "../hooks/useStoryAnimations";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Brain, Code } from "lucide-react";
import { MetricCard } from "./MetricCard";
import { SourceLink } from "./SourceLink";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#030014]/90 border border-[#00FF94]/30 rounded-lg p-3 shadow-[0_0_15px_rgba(0,255,148,0.2)] text-xs font-mono">
      <p className="text-[#94A3B8] mb-1">{label}</p>
      <p className="text-[#00FF94] font-bold">{payload[0].value}%</p>
    </div>
  );
};

const CapabilitySection = ({ data }) => {
  const mmluSeries = data?.series?.find(s => s.series_id === "llm_mmlu_frontier_accuracy");
  const sweSeries = data?.series?.find(s => s.series_id === "coding_swebench_solve_rate");

  const mmluChartData = mmluSeries?.points?.map(p => ({
    date: new Date(p.t).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    value: p.v
  })) || [
    { date: "Dec 2022", value: 75 },
    { date: "Dec 2023", value: 85 },
    { date: "Jan 2025", value: 90 },
  ];

  const sweChartData = sweSeries?.points?.map(p => ({
    date: new Date(p.t).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    value: p.v
  })) || [
    { date: "Mar 2023", value: 4.4 },
    { date: "Dec 2024", value: 71.7 },
  ];

  const barColors = ["#6366F1", "#A855F7", "#00FF94"];

  return (
    <section className="relative py-32 overflow-hidden section-gradient-1" data-testid="capability-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[#00FF94]/30 text-xs font-mono tracking-widest uppercase text-[#00FF94] mb-6">
            Capability
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            Smarter Than Yesterday,
            <br />
            <span className="text-[#00FF94]">Every Single Day</span>
          </h2>
          <p className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body">
            Frontier AI models have been climbing the{" "}
            <SourceLink href="https://llm-stats.com/benchmarks/mmlu" tip="LLM-Stats — MMLU benchmark leaderboard with model rankings" className="text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-mmlu-intro">MMLU benchmark</SourceLink>
            {" "}— a massive test spanning 57 academic subjects —
            at a pace that shocks even researchers. Meanwhile, coding ability went from near-zero to solving 7 out of 10
            real-world{" "}
            <SourceLink href="https://www.swebench.com" tip="SWE-bench — Evaluating LLMs on real GitHub issues" className="text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-swebench-intro">software engineering tasks</SourceLink>.
          </p>
        </motion.div>

        {/* MMLU Chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 glass-card p-6 lg:p-10"
          data-testid="mmlu-chart"
        >
          <div className="flex items-center gap-3 mb-6">
            <Brain size={20} strokeWidth={1.5} className="text-[#6366F1]" />
            <SourceLink href="https://llm-stats.com/benchmarks/mmlu" tip="View MMLU benchmark leaderboard — 57 academic subject evaluations" className="text-lg font-heading font-bold text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-mmlu-chart">MMLU Benchmark Accuracy</SourceLink>
            <SourceLink href="https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance" tip="Stanford HAI AI Index 2025 — Full technical performance report" className="text-xs font-mono text-[#475569] decoration-[#475569]/30 hover:decoration-[#475569]/80" testId="link-hai-mmlu">57 academic subjects — Stanford HAI</SourceLink>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mmluChartData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: 'rgba(255,255,255,0.08)' }} />
              <YAxis domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: 'rgba(255,255,255,0.08)' }} tickFormatter={(v) => `${v}%`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={80}>
                {mmluChartData.map((entry, i) => (
                  <Cell key={i} fill={barColors[i % barColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* SWE-bench Chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 glass-card p-6 lg:p-10"
          data-testid="swebench-chart"
        >
          <div className="flex items-center gap-3 mb-6">
            <Code size={20} strokeWidth={1.5} className="text-[#A855F7]" />
            <SourceLink href="https://www.swebench.com" tip="SWE-bench Verified — Real-world software engineering benchmark" className="text-lg font-heading font-bold text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-swebench-chart">SWE-bench: Real-World Coding Tasks Solved</SourceLink>
            <SourceLink href="https://www.interconnects.ai/p/openais-o3-the-2024-finale-of-ai" tip="Interconnects — Analysis of OpenAI o3 benchmark-breaking performance" className="text-xs font-mono text-[#475569] decoration-[#475569]/30 hover:decoration-[#475569]/80" testId="link-o3-source">OpenAI o3 — Interconnects</SourceLink>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={sweChartData} barCategoryGap="40%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: 'rgba(255,255,255,0.08)' }} />
              <YAxis domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: 'rgba(255,255,255,0.08)' }} tickFormatter={(v) => `${v}%`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={100}>
                <Cell fill="#475569" />
                <Cell fill="#A855F7" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-4 text-sm text-[#94A3B8] font-body">
            From solving <span className="text-[#475569] font-semibold font-mono">4.4%</span> of tasks to{" "}
            <SourceLink href="https://venturebeat.com/ai/openai-confirms-new-frontier-models-o3-and-o3-mini" tip="VentureBeat — OpenAI confirms o3 and o3-mini frontier model results" className="text-[#A855F7] font-semibold font-mono decoration-[#A855F7]/30 hover:decoration-[#A855F7]/80" testId="link-swebench-result">71.7%</SourceLink> — a{" "}
            <span className="text-[#00FF94] font-semibold">16x improvement</span> in under two years.{" "}
            <SourceLink href="https://www.swebench.com" tip="Official SWE-bench Verified benchmark results and methodology" className="text-[#475569] decoration-[#475569]/30 hover:decoration-[#475569]/80 font-mono text-xs" testId="link-swebench-source">Source: SWE-bench Verified</SourceLink>
          </p>
        </motion.div>

        {/* Summary metrics */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <MetricCard
            label="MMLU Accuracy"
            value={90}
            suffix="%"
            sublabel="Frontier model, Jan 2025"
            sourceUrl="https://llm-stats.com/benchmarks/mmlu"
            sourceLabel="MMLU Leaderboard"
            sourceTip="View current MMLU benchmark rankings across all models"
            accentColor="#6366F1"
            icon={Brain}
            delay={0}
          />
          <MetricCard
            label="Coding Tasks Solved"
            value={71.7}
            suffix="%"
            sublabel="SWE-bench Verified, Dec 2024"
            sourceUrl="https://www.swebench.com"
            sourceLabel="SWE-bench"
            sourceTip="SWE-bench — Evaluating LLMs on real-world GitHub issues"
            accentColor="#A855F7"
            icon={Code}
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
};

export default CapabilitySection;

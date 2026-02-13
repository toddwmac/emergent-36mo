import { motion } from "framer-motion";
import { sectionVariants } from "../hooks/useStoryAnimations";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Cpu, DollarSign, Timer } from "lucide-react";
import { MetricCard } from "./MetricCard";
import { SourceLink } from "./SourceLink";

const CustomTooltip = ({ active, payload, label, prefix = "$", suffix = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#030014]/90 border border-[#00FF94]/30 rounded-lg p-3 shadow-[0_0_15px_rgba(0,255,148,0.2)] text-xs font-mono">
      <p className="text-[#94A3B8] mb-1">{label}</p>
      <p className="text-[#00FF94] font-bold">{prefix}{payload[0].value}{suffix}</p>
    </div>
  );
};

const EfficiencySection = ({ data }) => {
  const priceSeries = data?.series?.find(s => s.series_id === "llm_inference_price_per_mtoken");

  const priceChartData = priceSeries?.points?.map(p => ({
    date: new Date(p.t).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    value: p.v
  })) || [
    { date: "Dec 2022", value: 20.0 },
    { date: "Dec 2023", value: 2.0 },
    { date: "Dec 2024", value: 0.20 },
  ];

  return (
    <section className="relative py-32 overflow-hidden section-gradient-3" data-testid="efficiency-section">
      {/* Background image */}
      <div className="absolute right-0 top-0 w-1/2 h-full z-0 hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1680992045563-2ab442f3feee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHw0fHxmdXR1cmlzdGljJTIwc2VydmVyJTIwcm9vbSUyMG5lb24lMjBsaWdodHN8ZW58MHx8fHwxNzcxMDE5Njg0fDA&ixlib=rb-4.1.0&q=85"
          alt="Futuristic server room"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#030014]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[#A855F7]/30 text-xs font-mono tracking-widest uppercase text-[#A855F7] mb-6">
            Efficiency
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            Doing More,
            <br />
            <span className="text-[#A855F7]">With Impossibly Less</span>
          </h2>
          <p className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body">
            In 2022, reaching 60% accuracy on{" "}
            <SourceLink href="https://llm-stats.com/benchmarks/mmlu" tip="MMLU — Massive Multitask Language Understanding benchmark" className="text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-mmlu-efficiency">MMLU</SourceLink>
            {" "}required <span className="text-[#E2E8F0] font-semibold">540 billion parameters</span> (Google's PaLM).
            By mid-2024, models with just <span className="text-[#00FF94] font-semibold">3.8 billion parameters</span> matched it.
            That's a{" "}
            <SourceLink href="https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance" tip="Stanford HAI AI Index 2025 — Parameter efficiency trends in LLMs" className="text-[#00FF94] font-bold decoration-[#00FF94]/30 hover:decoration-[#00FF94]/80" testId="link-param-reduction">142x reduction</SourceLink>
            {" "}in model size. Simultaneously, the{" "}
            <SourceLink href="https://epoch.ai/data-insights/llm-inference-price-trends" tip="Epoch AI — Tracking the rapid decline in LLM inference costs" className="text-[#94A3B8] decoration-[#94A3B8]/30 hover:decoration-[#94A3B8]/80" testId="link-cost-intro">cost of running these models</SourceLink>
            {" "}has collapsed.
          </p>
        </motion.div>

        {/* Parameter shrinkage visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 glass-card p-6 lg:p-10"
          data-testid="param-comparison"
        >
          <h3 className="text-lg font-heading font-bold text-[#E2E8F0] mb-8 flex items-center gap-3">
            <Cpu size={20} strokeWidth={1.5} className="text-[#00FF94]" />
            <SourceLink href="https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance" tip="Stanford HAI AI Index 2025 — How parameter efficiency has evolved" className="decoration-white/20 hover:decoration-white/60" testId="link-param-chart-source">Parameters Needed for 60% MMLU Accuracy</SourceLink>
          </h3>
          <div className="flex flex-col gap-6">
            {/* 2022 bar */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-sm font-body text-[#94A3B8]">Dec 2022 — PaLM</span>
                <span className="text-lg font-mono font-bold text-[#EF4444]">540B params</span>
              </div>
              <div className="h-12 w-full rounded-lg overflow-hidden bg-white/5">
                <motion.div
                  className="h-full rounded-lg bg-gradient-to-r from-[#EF4444] to-[#EF4444]/60"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>

            {/* 2024 bar */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-sm font-body text-[#94A3B8]">Jun 2024 — Modern Small Models</span>
                <span className="text-lg font-mono font-bold text-[#00FF94]">3.8B params</span>
              </div>
              <div className="h-12 w-full rounded-lg overflow-hidden bg-white/5">
                <motion.div
                  className="h-full rounded-lg bg-gradient-to-r from-[#00FF94] to-[#00FF94]/60"
                  initial={{ width: 0 }}
                  whileInView={{ width: "0.7%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                />
              </div>
            </div>
          </div>
          <p className="mt-6 text-sm text-[#475569] font-mono text-right">142x smaller to achieve the same result</p>
        </motion.div>

        {/* Cost chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 glass-card p-6 lg:p-10"
          data-testid="cost-chart"
        >
          <div className="flex items-center gap-3 mb-6">
            <DollarSign size={20} strokeWidth={1.5} className="text-[#00FF94]" />
            <SourceLink href="https://epoch.ai/data-insights/llm-inference-price-trends" tip="Epoch AI — Comprehensive data on LLM inference cost trends" className="text-lg font-heading font-bold text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-cost-chart">Cost Per Million Tokens</SourceLink>
            <SourceLink href="https://introl.com/blog/inference-unit-economics-true-cost-per-million-tokens-guide" tip="Introl — Deep dive into true inference unit economics" className="text-xs font-mono text-[#475569] decoration-[#475569]/30 hover:decoration-[#475569]/80" testId="link-cost-introl">GPT-4 equiv. — Introl</SourceLink>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={priceChartData}>
              <defs>
                <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00FF94" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00FF94" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: 'rgba(255,255,255,0.08)' }} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 12, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: 'rgba(255,255,255,0.08)' }} tickFormatter={(v) => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" stroke="#00FF94" strokeWidth={2} fill="url(#costGradient)" />
            </AreaChart>
          </ResponsiveContainer>
          <p className="mt-4 text-sm text-[#94A3B8] font-body">
            From <span className="text-[#EF4444] font-mono font-bold">$20.00</span> per million tokens to{" "}
            <span className="text-[#00FF94] font-mono font-bold">$0.20</span> — a{" "}
            <SourceLink href="https://epoch.ai/data-insights/llm-inference-price-trends" tip="Epoch AI — Price per token decline: 10x-50x annually" className="text-[#00FF94] font-semibold decoration-[#00FF94]/30 hover:decoration-[#00FF94]/80" testId="link-100x-collapse">100x price collapse</SourceLink>
            {" "}in just two years. AI inference costs are falling faster than Moore's Law ever predicted for transistors.{" "}
            <SourceLink href="https://epoch.ai/data-insights/llm-inference-price-trends" tip="Epoch AI — Full inference pricing dataset and methodology" className="text-[#475569] decoration-[#475569]/30 hover:decoration-[#475569]/80 font-mono text-xs" testId="link-epoch-source">Source: Epoch AI</SourceLink>
          </p>
        </motion.div>

        {/* Summary metrics */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <MetricCard
            label="Parameter Reduction"
            value={142}
            suffix="x"
            sublabel="540B to 3.8B parameters"
            sourceUrl="https://hai.stanford.edu/ai-index/2025-ai-index-report/technical-performance"
            sourceLabel="Stanford HAI"
            sourceTip="Stanford HAI AI Index 2025 — Parameter efficiency data"
            accentColor="#00FF94"
            icon={Cpu}
            delay={0}
          />
          <MetricCard
            label="Cost Collapse"
            value={100}
            suffix="x"
            sublabel="$20 to $0.20 per 1M tokens"
            sourceUrl="https://epoch.ai/data-insights/llm-inference-price-trends"
            sourceLabel="Epoch AI"
            sourceTip="Epoch AI — LLM inference price trend data and analysis"
            accentColor="#A855F7"
            icon={DollarSign}
            delay={0.1}
          />
          <MetricCard
            label="Image Gen Speed"
            value={36}
            suffix="x"
            sublabel="3 min to 5 sec per image"
            sourceUrl="https://benchmarks.ul.com/procyon/ai-image-generation-benchmark"
            sourceLabel="Procyon AI"
            sourceTip="Procyon AI Image Generation Benchmark by UL Solutions"
            accentColor="#6366F1"
            icon={Timer}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
};

export default EfficiencySection;

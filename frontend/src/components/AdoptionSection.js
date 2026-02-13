import { motion } from "framer-motion";
import { sectionVariants, staggerContainer, staggerItem } from "../hooks/useStoryAnimations";
import { Users, Zap } from "lucide-react";
import { SourceLink } from "./SourceLink";

const AdoptionSection = ({ data }) => {
  const adoptionData = data?.adoption_speed?.length ? data.adoption_speed : [
    { name: "ChatGPT", months_to_100m: 2, color: "#00FF94" },
    { name: "TikTok", months_to_100m: 9, color: "#A855F7" },
    { name: "Instagram", months_to_100m: 30, color: "#3B82F6" },
    { name: "Spotify", months_to_100m: 72, color: "#22C55E" },
    { name: "Netflix", months_to_100m: 120, color: "#EF4444" },
    { name: "Telephone", months_to_100m: 900, color: "#F59E0B" },
  ];

  const milestones = data?.user_milestones?.length ? data.user_milestones : [
    { date: "2022-11-30", event: "ChatGPT launches", users: "0" },
    { date: "2023-01-30", event: "ChatGPT hits 100M users", users: "100M" },
    { date: "2023-11-01", event: "ChatGPT weekly active: 100M", users: "100M WAU" },
    { date: "2024-08-01", event: "ChatGPT weekly active: 200M", users: "200M WAU" },
    { date: "2025-03-01", event: "ChatGPT weekly active: 400M", users: "400M WAU" },
    { date: "2025-12-01", event: "ChatGPT weekly active: 600M (est.)", users: "600M WAU" },
  ];

  const maxMonths = Math.max(...adoptionData.map(d => d.months_to_100m));

  return (
    <section className="relative py-32 overflow-hidden section-gradient-2" data-testid="adoption-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[#00FF94]/30 text-xs font-mono tracking-widest uppercase text-[#00FF94] mb-6">
            Adoption
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            The Fastest Adoption
            <br />
            <span className="text-[#00FF94]">in Human History</span>
          </h2>
          <p className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body">
            It took the telephone <span className="text-[#F59E0B] font-semibold">75 years</span> to reach 100 million users.
            Netflix needed <span className="text-[#EF4444] font-semibold">10 years</span>.
            ChatGPT did it in{" "}
            <SourceLink href="https://hai.stanford.edu/ai-index/2025-ai-index-report" tip="Stanford HAI AI Index 2025 — Technology adoption speed comparison" className="text-[#00FF94] font-semibold decoration-[#00FF94]/30 hover:decoration-[#00FF94]/80" testId="link-chatgpt-adoption">2 months</SourceLink>.
            Then it doubled. And doubled again.
          </p>
        </motion.div>

        {/* Race bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 glass-card p-6 lg:p-10"
          data-testid="adoption-race-chart"
        >
          <div className="flex items-center gap-3 mb-8">
            <Zap size={20} strokeWidth={1.5} className="text-[#00FF94]" />
            <SourceLink href="https://hai.stanford.edu/ai-index/2025-ai-index-report" tip="Stanford HAI AI Index 2025 — Comparative technology adoption rates" className="text-lg font-heading font-bold text-[#E2E8F0] decoration-white/20 hover:decoration-white/60" testId="link-adoption-chart-title">Months to 100 Million Users</SourceLink>
          </div>

          <div className="space-y-5">
            {adoptionData.map((item, i) => {
              const widthPercent = Math.max((item.months_to_100m / maxMonths) * 100, 2);
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  data-testid={`adoption-bar-${item.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className="text-sm font-body text-[#E2E8F0] font-semibold">{item.name}</span>
                    <span className="text-sm font-mono" style={{ color: item.color }}>
                      {item.months_to_100m >= 12
                        ? `${Math.round(item.months_to_100m / 12)} years`
                        : `${item.months_to_100m} months`}
                    </span>
                  </div>
                  <div className="h-8 w-full rounded-md overflow-hidden bg-white/5">
                    <motion.div
                      className="h-full rounded-md"
                      style={{ backgroundColor: item.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${widthPercent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* User growth timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 glass-card p-6 lg:p-10"
          data-testid="user-milestones"
        >
          <div className="flex items-center gap-3 mb-8">
            <Users size={20} strokeWidth={1.5} className="text-[#6366F1]" />
            <h3 className="text-lg font-heading font-bold text-[#E2E8F0]">ChatGPT User Growth Timeline</h3>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#6366F1] via-[#00FF94] to-[#A855F7]" />

            <div className="space-y-6">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="flex items-start gap-6 pl-12 relative"
                  data-testid={`milestone-${i}`}
                >
                  {/* Dot */}
                  <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full border-2"
                    style={{
                      borderColor: i === 0 ? '#6366F1' : i === milestones.length - 1 ? '#A855F7' : '#00FF94',
                      backgroundColor: i === milestones.length - 1 ? '#A855F7' : 'transparent'
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="text-xs font-mono text-[#475569]">
                        {new Date(m.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </span>
                      <span className="text-base font-body text-[#E2E8F0]">{m.event}</span>
                    </div>
                    <span className="inline-block mt-1 text-sm font-mono font-bold text-[#00FF94]">{m.users}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdoptionSection;

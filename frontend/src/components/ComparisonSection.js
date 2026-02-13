import { motion } from "framer-motion";
import { sectionVariants, staggerContainer, staggerItem } from "../hooks/useStoryAnimations";
import { Printer, Zap, Globe, Smartphone, Brain } from "lucide-react";

const iconMap = {
  Printer,
  Zap,
  Globe,
  Smartphone,
  Brain,
};

const ComparisonSection = ({ data }) => {
  const comparisons = data?.comparisons?.length ? data.comparisons : [
    { name: "Printing Press", years_to_mass_adoption: 100, year_invented: 1440, impact: "Democratized knowledge, triggered the Renaissance & Reformation", icon: "Printer" },
    { name: "Electricity", years_to_mass_adoption: 46, year_invented: 1882, impact: "Powered the Second Industrial Revolution", icon: "Zap" },
    { name: "The Internet", years_to_mass_adoption: 7, year_invented: 1991, impact: "Connected the world, created the digital economy", icon: "Globe" },
    { name: "Smartphones", years_to_mass_adoption: 4, year_invented: 2007, impact: "Put a supercomputer in every pocket", icon: "Smartphone" },
    { name: "Generative AI", years_to_mass_adoption: 0.17, year_invented: 2022, impact: "100M users in 2 months. Fastest adoption in human history.", icon: "Brain" },
  ];

  const maxYears = Math.max(...comparisons.map(c => c.years_to_mass_adoption));

  return (
    <section className="relative py-32 overflow-hidden section-gradient-1" data-testid="comparison-section">
      {/* Background image */}
      <div className="absolute left-0 top-0 w-1/3 h-full z-0 hidden lg:block overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1744126175546-d7c5366e94f9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHx2aW50YWdlJTIwcHJpbnRpbmclMjBwcmVzcyUyMG1hY2hpbmV8ZW58MHx8fHwxNzcxMDE5NjgzfDA&ixlib=rb-4.1.0&q=85"
          alt="Vintage printing press"
          className="w-full h-full object-cover opacity-[0.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030014]/50 to-[#030014]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[#EF4444]/30 text-xs font-mono tracking-widest uppercase text-[#EF4444] mb-6">
            Historical Context
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            Nothing in History
            <br />
            <span className="text-[#EF4444]">Compares</span>
          </h2>
          <p className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body">
            Every transformative technology followed a similar pattern: invention, slow adoption, then exponential spread.
            But the timescale has been compressing — from centuries, to decades, to years.
            AI broke the pattern entirely.
          </p>
        </motion.div>

        {/* Timeline comparison cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 space-y-4"
          data-testid="comparison-timeline"
        >
          {comparisons.map((item, i) => {
            const IconComponent = iconMap[item.icon] || Brain;
            const isAI = item.name === "Generative AI";
            const barWidth = Math.max((item.years_to_mass_adoption / maxYears) * 100, 1);
            const accentColor = isAI ? "#00FF94" : i === 0 ? "#F59E0B" : i === 1 ? "#EF4444" : i === 2 ? "#3B82F6" : "#A855F7";

            return (
              <motion.div
                key={item.name}
                variants={staggerItem}
                className={`glass-card p-6 lg:p-8 relative overflow-hidden ${isAI ? 'border-[#00FF94]/30' : ''}`}
                data-testid={`comparison-card-${item.name.toLowerCase().replace(/\s/g, '-')}`}
              >
                {isAI && (
                  <div className="absolute inset-0 bg-[#00FF94]/[0.03]" />
                )}
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: `${accentColor}15`, color: accentColor }}>
                      <IconComponent size={20} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-lg font-heading font-bold text-[#E2E8F0]">{item.name}</h4>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-mono text-[#475569]">{item.year_invented}</span>
                          <span className="text-lg font-heading font-extrabold" style={{ color: accentColor }}>
                            {item.years_to_mass_adoption >= 1
                              ? `${item.years_to_mass_adoption} years`
                              : `${Math.round(item.years_to_mass_adoption * 12)} months`}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-[#94A3B8] mt-1 font-body">{item.impact}</p>
                    </div>
                  </div>

                  {/* Bar */}
                  <div className="h-3 w-full rounded-full overflow-hidden bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: accentColor }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${barWidth}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Punchline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 glass-card p-8 lg:p-12 border-l-2 border-l-[#EF4444] max-w-3xl"
          data-testid="comparison-insight"
        >
          <p className="text-base sm:text-lg text-[#E2E8F0] font-body leading-relaxed">
            The printing press took a century to reshape society. Electricity took decades.
            The internet took years. AI took <span className="text-[#00FF94] font-bold">weeks</span>.
            We are not on a faster train — we are on a rocket, and it's still accelerating.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;

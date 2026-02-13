import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SourceLink } from "./SourceLink";

export const AnimatedCounter = ({ value, suffix = "", prefix = "", decimals = 0, className = "", duration = 2000 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <span ref={ref} className={`counter-value inline-block ${className}`} data-testid="animated-counter">
      {isInView ? <CountUp end={value} decimals={decimals} duration={duration} prefix={prefix} suffix={suffix} /> : `${prefix}0${suffix}`}
    </span>
  );
};

const CountUp = ({ end, decimals, duration, prefix, suffix }) => {
  const ref = useRef(null);
  const startRef = useRef(performance.now());
  const frameRef = useRef(null);

  const animate = () => {
    const elapsed = performance.now() - startRef.current;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = eased * end;

    if (ref.current) {
      ref.current.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
    }
    if (progress < 1) {
      frameRef.current = requestAnimationFrame(animate);
    }
  };

  if (!frameRef.current) {
    frameRef.current = requestAnimationFrame(animate);
  }

  return <span ref={ref}>{`${prefix}0${suffix}`}</span>;
};

export const MetricCard = ({ label, value, suffix = "", prefix = "", decimals = 0, sublabel, sourceUrl, sourceLabel, sourceTip, accentColor = "#00FF94", icon: Icon, delay = 0 }) => {
  return (
    <motion.div
      className="glass-card p-6 lg:p-8 group relative overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      data-testid="metric-card"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: `radial-gradient(circle at 50% 50%, ${accentColor}08, transparent 70%)` }} />

      <div className="relative z-10">
        {Icon && (
          <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg"
            style={{ background: `${accentColor}15`, color: accentColor }}>
            <Icon size={20} strokeWidth={1.5} />
          </div>
        )}
        <p className="text-sm font-body text-[#94A3B8] tracking-wide uppercase mb-2">{label}</p>
        <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight" style={{ color: accentColor }}>
          <AnimatedCounter value={value} suffix={suffix} prefix={prefix} decimals={decimals} />
        </div>
        {sublabel && <p className="mt-3 text-sm text-[#475569] font-body">{sublabel}</p>}
        {sourceUrl && (
          <SourceLink
            href={sourceUrl}
            tip={sourceTip || `View source: ${sourceLabel || "Reference"}`}
            className="mt-2 inline-block text-xs font-mono text-[#475569] decoration-[#475569]/30 hover:decoration-[#475569]/80 hover:text-[#94A3B8]"
            testId="metric-card-source-link"
          >
            {sourceLabel || "Source"}
          </SourceLink>
        )}
      </div>
    </motion.div>
  );
};

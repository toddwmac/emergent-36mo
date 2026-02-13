import { motion } from "framer-motion";
import { sectionVariants, staggerContainer, staggerItem } from "../hooks/useStoryAnimations";

const ScaleSection = () => {
  const doublings = [
    { step: 1, grains: "1", label: "1 grain" },
    { step: 10, grains: "512", label: "A handful" },
    { step: 20, grains: "524,288", label: "A small bag" },
    { step: 30, grains: "536M", label: "20 trucks" },
    { step: 40, grains: "549B", label: "Mount Everest" },
    { step: 50, grains: "562T", label: "All the beaches on Earth" },
    { step: 64, grains: "9.2 quintillion", label: "Covers the entire planet 2 inches deep" },
  ];

  return (
    <section className="relative py-32 overflow-hidden section-gradient-2" data-testid="scale-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-[#6366F1]/30 text-xs font-mono tracking-widest uppercase text-[#6366F1] mb-6">
            The Problem
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight max-w-4xl">
            Your Brain Wasn't Built
            <br />
            <span className="text-[#6366F1]">for Exponential</span>
          </h2>
        </motion.div>

        <motion.p
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-body"
        >
          Humans evolved to think linearly. If you walk 30 linear steps, you go 30 meters.
          But 30 <em>doubling</em> steps? That takes you around the Earth — 26 times. The ancient parable of rice on a chessboard
          illustrates this perfectly:
        </motion.p>

        {/* Rice on chessboard visualization */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {doublings.map((d, i) => (
            <motion.div
              key={d.step}
              variants={staggerItem}
              className="glass-card p-5 relative overflow-hidden group"
              data-testid={`rice-step-${d.step}`}
            >
              <div className="absolute top-0 right-0 w-16 h-16 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(135deg, transparent, ${i === doublings.length - 1 ? '#00FF94' : '#6366F1'}15)` }} />
              <p className="text-xs font-mono text-[#475569] mb-2">Square {d.step}</p>
              <p className="text-2xl font-heading font-bold" style={{ color: i === doublings.length - 1 ? '#00FF94' : '#E2E8F0' }}>
                {d.grains}
              </p>
              <p className="text-sm text-[#94A3B8] mt-1 font-body">{d.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Key insight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 glass-card p-8 lg:p-12 border-l-2 border-l-[#00FF94] max-w-3xl"
          data-testid="scale-insight"
        >
          <p className="text-base sm:text-lg text-[#E2E8F0] font-body leading-relaxed">
            AI is on the chessboard — and we're past square 30. In the last 36 months, AI capabilities
            haven't just improved. They've <span className="text-[#00FF94] font-semibold">doubled, and doubled again, and again</span>.
            Most people are still thinking linearly about what comes next.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ScaleSection;

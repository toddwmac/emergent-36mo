import { useEffect } from "react";
import { motion } from "framer-motion";
import "@/App.css";

import { useScrollProgress, useFetchStoryData } from "./hooks/useStoryAnimations";
import HeroSection from "./components/HeroSection";
import ScaleSection from "./components/ScaleSection";
import CapabilitySection from "./components/CapabilitySection";
import EfficiencySection from "./components/EfficiencySection";
import AdoptionSection from "./components/AdoptionSection";
import ComparisonSection from "./components/ComparisonSection";
import FutureSection from "./components/FutureSection";
import ReferencesSection from "./components/ReferencesSection";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  const { scaleX } = useScrollProgress();
  const { data, loading } = useFetchStoryData(BACKEND_URL);

  return (
    <div className="App">
      {/* Scroll progress bar */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        data-testid="scroll-progress"
      />

      {loading ? (
        <div className="min-h-screen flex items-center justify-center" data-testid="loading-state">
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-[#00FF94]/20 border-t-[#00FF94] rounded-full animate-spin" />
            <p className="text-sm font-mono text-[#475569]">Loading story data...</p>
          </div>
        </div>
      ) : (
        <>
          <HeroSection />
          <ScaleSection />
          <CapabilitySection data={data} />
          <EfficiencySection data={data} />
          <AdoptionSection data={data} />
          <ComparisonSection data={data} />
          <FutureSection />
          <ReferencesSection />
        </>
      )}
    </div>
  );
}

export default App;

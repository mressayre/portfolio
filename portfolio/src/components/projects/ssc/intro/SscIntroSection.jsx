import { useState } from "react";
import { INTRO_KPIS, KPI_MODES } from "../../../../data/sscData/introSectionData";
import IntroHeroBanner from "./IntroHeroBanner";
import KpiGrid from "./KpiGrid";
import "./SscIntroComponents.css";

export default function SscIntroSection() {
  const [kpiMode, setKpiMode] = useState("delta");

  return (
    <section
      id="ssc-intro-section"
      className="ssc-intro-section"
      aria-label="Synthèse expérimentale SSC"
    >
      <IntroHeroBanner />
      <KpiGrid
        kpis={INTRO_KPIS}
        modes={KPI_MODES}
        mode={kpiMode}
        onSelectMode={setKpiMode}
      />
    </section>
  );
}

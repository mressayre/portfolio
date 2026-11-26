import { useState } from "react";
import KpiMetricCard from "./KpiMetricCard";
import KpiModeSwitcher from "./KpiModeSwitcher";

export default function KpiGrid({ kpis, modes, mode, onSelectMode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeKpi = kpis[activeIndex];

  const showPrevious = () => setActiveIndex((i) => (i - 1 + kpis.length) % kpis.length);
  const showNext = () => setActiveIndex((i) => (i + 1) % kpis.length);

  return (
    <div className="ssc-kpi-box">
      <div className="ssc-kpi-toolbar">
        <div className="ssc-kpi-nav" role="group" aria-label="Choix de la métrique">
          <button
            type="button"
            className="ssc-kpi-nav-btn"
            onClick={showPrevious}
            aria-label="Métrique précédente"
          >
            ‹
          </button>

          <div className="ssc-kpi-nav-current" aria-live="polite">
            <span className="ssc-kpi-label">{activeKpi.label}</span>
            <span className="ssc-kpi-counter">
              {activeIndex + 1} / {kpis.length}
            </span>
          </div>

          <button
            type="button"
            className="ssc-kpi-nav-btn"
            onClick={showNext}
            aria-label="Métrique suivante"
          >
            ›
          </button>
        </div>

        <KpiModeSwitcher modes={modes} activeMode={mode} onSelectMode={onSelectMode} />
      </div>

      <KpiMetricCard kpi={activeKpi} mode={mode} />
    </div>
  );
}

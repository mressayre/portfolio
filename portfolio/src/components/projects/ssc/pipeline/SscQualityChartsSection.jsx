import { useMemo, useState } from "react";
import { QUALITY_CHARTS } from "../../../../data/sscData/sscPreprocessingData";
import QualityModalityTabs from "./QualityModalityTabs";
import QualityChartInspector from "./QualityChartsInspector";
import "./SscPipeline.css";

export default function SscQualityChartsSection() {
  const [activeTab, setActiveTab] = useState("ALL");
  const [selectedId, setSelectedId] = useState(QUALITY_CHARTS[0]?.id ?? null);
  const [notesByChartId, setNotesByChartId] = useState({});

  const filteredCharts = useMemo(() => {
    if (activeTab === "ALL") return QUALITY_CHARTS;
    return QUALITY_CHARTS.filter((chart) => chart.modality === activeTab);
  }, [activeTab]);

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    const nextList =
      nextTab === "ALL"
        ? QUALITY_CHARTS
        : QUALITY_CHARTS.filter((chart) => chart.modality === nextTab);
    setSelectedId(nextList[0]?.id ?? null);
  };

  const activeChart =
    filteredCharts.find((chart) => chart.id === selectedId) ??
    filteredCharts[0] ??
    null;

  const currentIndex = activeChart
    ? filteredCharts.findIndex((chart) => chart.id === activeChart.id)
    : -1;

  const handleNoteChange = (chartId, value) => {
    setNotesByChartId((prev) => ({ ...prev, [chartId]: value }));
  };

  return (
    <section
      id="ssc-graphiques-qualite"
      className="ssc-pipe-section"
      aria-labelledby="ssc-graphiques-title"
    >
      <header className="ssc-pipe-header">
        <h2 id="ssc-graphiques-title" className="ssc-pipe-title">Contrôle visuel : graphiques HRV et Eye-Tracker</h2>
        <p className="ssc-pipe-text">
          Sélectionne un graphique ou navigue d'un visuel à l'autre pour inspecter le fichier source et ajouter tes remarques de lecture.
        </p>
      </header>

      <QualityModalityTabs activeTab={activeTab} onTabChange={handleTabChange} />

      <div className="ssc-pipe-thumbs">
        {filteredCharts.map((chart) => {
          const isSelected = activeChart?.id === chart.id;
          return (
            <button
              key={chart.id}
              type="button"
              className="ssc-pipe-thumb"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(chart.id)}
            >
              <img className="ssc-pipe-thumb-img" src={chart.src} alt={chart.title} width="120" />
              <span className="ssc-pipe-thumb-label">
                {chart.title} (<code className="ssc-pipe-code">{chart.file}</code> — {chart.modality})
              </span>
            </button>
          );
        })}
      </div>

      <QualityChartInspector
        chart={activeChart}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex >= 0 && currentIndex < filteredCharts.length - 1}
        onPrev={() => {
          if (currentIndex > 0) setSelectedId(filteredCharts[currentIndex - 1].id);
        }}
        onNext={() => {
          if (currentIndex < filteredCharts.length - 1) {
            setSelectedId(filteredCharts[currentIndex + 1].id);
          }
        }}
        customNote={activeChart ? notesByChartId[activeChart.id] || "" : ""}
        onNoteChange={handleNoteChange}
      />
    </section>
  );
}
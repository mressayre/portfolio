import { useState } from "react";
import {
  CONCLUSION_CARDS,
  RESULT_DIMENSIONS,
  RESULT_ROWS,
  RESULT_VIEWS,
} from "../../../../data/sscData/sscResultsData";
import ResultsFilterBar from "./ResultsFilterBar";
import ResultsTable from "./ResultsTable";
import SscConclusionGrid from "./SscConclusionGrid";
import "./SscResults.css";

export default function SscResultsSection() {
  const [dimension, setDimension] = useState("ALL");
  const [view, setView] = useState("summary");
  const [expandedId, setExpandedId] = useState(RESULT_ROWS[0].id);

  const visibleRows =
    dimension === "ALL" ? RESULT_ROWS : RESULT_ROWS.filter((row) => row.dimension === dimension);

  const handleToggleRow = (rowId) => {
    setExpandedId((current) => (current === rowId ? null : rowId));
  };

  return (
    <section id="ssc-resultats" className="ssc-res-section" aria-labelledby="ssc-resultats-title">
      <header className="ssc-res-header">
        <h2 id="ssc-resultats-title" className="ssc-res-heading">
          Résultats, observations & conclusions
        </h2>
        <p className="ssc-res-intro">
          Explore les résultats par dimension cognitive, puis bascule en vue statistique pour voir
          les tests, p-values et tailles d'effet de chaque métrique.
        </p>
      </header>

      <div className="ssc-res-box">
        <ResultsFilterBar
          dimensions={RESULT_DIMENSIONS}
          activeDimension={dimension}
          onDimensionChange={setDimension}
          views={RESULT_VIEWS}
          activeView={view}
          onViewChange={setView}
        />
        <ResultsTable
          rows={visibleRows}
          view={view}
          expandedId={expandedId}
          onToggleRow={handleToggleRow}
        />
      </div>

      <SscConclusionGrid cards={CONCLUSION_CARDS} />
    </section>
  );
}

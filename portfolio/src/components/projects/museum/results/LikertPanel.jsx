import { LIKERT_INSIGHT, LIKERT_SCORES, LIKERT_TONES } from "../../../../data/museumData/museumResultsData";
import LikertBarChart from "./LikertBarChart";

export default function LikertPanel() {
  return (
    <div className="mus-res-panel-content">
      <div className="mus-res-panel-header">
        <h3 className="mus-subheading">Perception globale de l'expérience</h3>
        <p className="mus-res-meta">Scores moyens sur une échelle de Likert de 1 à 5 · N = 13 répondants</p>
      </div>

      <ul className="mus-legend" aria-label="Légende">
        {Object.entries(LIKERT_TONES).map(([tone, label]) => (
          <li key={tone} className="mus-legend-item">
            <span className={`mus-legend-swatch mus-legend-swatch--${tone}`} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>

      <LikertBarChart scores={LIKERT_SCORES} max={5} />

      <p className="mus-quote">
        <strong>Insight clé : </strong>
        {LIKERT_INSIGHT}
      </p>
    </div>
  );
}

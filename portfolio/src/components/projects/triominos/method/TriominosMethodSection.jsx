import {
  FIELD_APPROACHES,
  GRID_FRICTIONS,
  GRID_STRENGTHS,
  LIKERT_LEVELS,
  PRINCIPLES,
} from "../../../../data/triominosData/triominosMethodData";
import FieldApproachCard from "./FieldApproachCard";
import UniversalGridExplorer from "./UniversalGridExplorer";
import GridFindings from "./GridFindings";
import "../TriominosShared.css";
import "./TriominosMethod.css";

export default function TriominosMethodSection() {
  return (
    <section id="tri-methode" className="tri-section" aria-labelledby="tri-methode-title">
      <header className="tri-section-header">
        <h2 id="tri-methode-title" className="tri-heading">
          Méthode expérimentale & analyse d'usage
        </h2>
        <p className="tri-lead">
          Deux démarches qualitatives complémentaires : jouer avec des personnes âgées pour des
          retours authentiques, et confronter le jeu à des limitations simulées pour isoler chaque
          frein.
        </p>
      </header>

      <div className="tri-approach-grid">
        {FIELD_APPROACHES.map((approach) => (
          <FieldApproachCard key={approach.id} approach={approach} />
        ))}
      </div>

      <div id="tri-grille" className="tri-grid-block">
        <div className="tri-section-header">
          <h3 className="tri-subheading">Grille de conception universelle (analyse heuristique)</h3>
          <p className="tri-lead">
            7 principes, 29 items notés sur une échelle de Likert. Filtre par principe pour voir la
            répartition des évaluations et le détail de chaque item.
          </p>
        </div>
        <UniversalGridExplorer principles={PRINCIPLES} levels={LIKERT_LEVELS} />
        <GridFindings strengths={GRID_STRENGTHS} frictions={GRID_FRICTIONS} />
      </div>
    </section>
  );
}

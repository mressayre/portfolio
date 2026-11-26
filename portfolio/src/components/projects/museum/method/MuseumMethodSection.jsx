import { DIMENSIONS, FIELD_PILLARS, TOOL_LABELS } from "../../../../data/museumData/museumMethodData";
import DimensionExplorer from "./DimensionExplorer";
import FieldPillarCard from "./FieldPillarCard";
import "../MuseumShared.css";
import "./MuseumMethod.css";

export default function MuseumMethodSection() {
  return (
    <section id="mus-methode" className="mus-section" aria-labelledby="mus-methode-title">
      <header className="mus-section-header">
        <h2 id="mus-methode-title" className="mus-heading">
          Méthode expérimentale
        </h2>
        <p className="mus-lead">
          Chaque outil de terrain découle directement du cadre scientifique. Sélectionne une des 6
          dimensions de Jarrier & Bourgeon-Renault (2020) pour voir comment elle a été mesurée.
        </p>
      </header>

      <DimensionExplorer dimensions={DIMENSIONS} toolLabels={TOOL_LABELS} />

      <div id="mus-piliers" className="mus-method-pillars">
        <h3 className="mus-subheading">Triangulation terrain : les 3 piliers de collecte</h3>
        <div className="mus-pillar-grid">
          {FIELD_PILLARS.map((pillar, index) => (
            <FieldPillarCard key={pillar.id} pillar={pillar} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  ACM_PROFILES,
  HEATMAP_NOTE,
  HEATMAP_TOOLS,
  HEATMAP_TYPES,
} from "../../../../data/museumData/museumResultsData";
import ToolHeatmap from "./ToolHeatmap";
import AcmProfileCard from "./AcmProfileCard";

export default function AuditPanel() {
  return (
    <div className="mus-res-panel-content">
      <div className="mus-res-panel-header">
        <h3 className="mus-subheading">Audit matériel : cartographie des points chauds</h3>
        <p className="mus-res-meta">
          Nombre de frictions observées par outil et par type · clique sur une case pour le détail
        </p>
      </div>

      <ToolHeatmap tools={HEATMAP_TOOLS} types={HEATMAP_TYPES} />

      <p className="mus-quote">{HEATMAP_NOTE}</p>

      <div className="mus-res-panel-header">
        <h3 className="mus-subheading">Profils comportementaux (ACM)</h3>
        <p className="mus-res-meta">
          Analyse des Correspondances Multiples entre comportements et profils de visite
        </p>
      </div>

      <div className="mus-acm-grid">
        {ACM_PROFILES.map((profile) => (
          <AcmProfileCard key={profile.id} profile={profile} />
        ))}
      </div>
    </div>
  );
}

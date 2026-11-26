import { useState } from "react";
import AxisColumn from "./AxisColumn";

export default function AxisExplorer({ axes }) {
  const [activeId, setActiveId] = useState(axes[0].id);
  const axis = axes.find((item) => item.id === activeId);

  return (
    <div className="tri-panel tri-axis-explorer">
      <div className="tri-axis-tabs" role="group" aria-label="Axes d'analyse">
        {axes.map((item) => (
          <button
            key={item.id}
            type="button"
            className="tri-pill"
            aria-pressed={item.id === activeId}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div key={axis.id} className="tri-axis-grid" aria-live="polite">
        <AxisColumn step="1" title="Signes cliniques liés à l'âge" entries={axis.signs} variant="sign" />
        <div className="tri-axis-impact">
          <span className="tri-eyebrow">2 · Impact potentiel sur le jeu</span>
          <p className="tri-quote">{axis.impact}</p>
        </div>
        <AxisColumn step="3" title="Ce que le Triominos sollicite" entries={axis.modalities} variant="modality" />
      </div>
    </div>
  );
}

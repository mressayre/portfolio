import MeasureItem from "./MeasureItem";

export default function OperationalizationCard({ dimension, index, toolLabels }) {
  return (
    <article className="mus-op-card" aria-live="polite">
      <div className="mus-op-header">
        <span className="mus-eyebrow">Dimension {index} · Fiche d'opérationnalisation</span>
        <h4 className="mus-op-title">{dimension.label}</h4>
        <p className="mus-op-description">{dimension.description}</p>
      </div>

      <div className="mus-op-arrow" aria-hidden="true">
        ↓ mesurée sur le terrain par
      </div>

      <ul className="mus-op-measures">
        {dimension.measures.map((measure) => (
          <MeasureItem key={measure.content} measure={measure} toolLabel={toolLabels[measure.tool]} />
        ))}
      </ul>
    </article>
  );
}

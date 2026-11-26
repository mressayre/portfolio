export default function FieldApproachCard({ approach }) {
  return (
    <article className="tri-panel tri-approach-card">
      <div className="tri-approach-header">
        <span className="tri-eyebrow">{approach.tag}</span>
        <h3 className="tri-approach-title">{approach.title}</h3>
      </div>

      <div className="tri-approach-kpi">
        <span className="tri-approach-kpi-value">{approach.kpi.value}</span>
        <span className="tri-approach-kpi-label">{approach.kpi.label}</span>
      </div>

      {approach.blocks && (
        <ul className="tri-approach-list">
          {approach.blocks.map((block) => (
            <li key={block.title} className="tri-approach-item">
              <strong>{block.title}</strong>
              <span>{block.text}</span>
            </li>
          ))}
        </ul>
      )}

      {approach.simulators && (
        <ul className="tri-approach-list">
          {approach.simulators.map((simulator) => (
            <li key={simulator.id} className="tri-approach-item tri-approach-item--sim">
              <span className="tri-sim-count" aria-label={`${simulator.count} personne(s)`}>
                ×{simulator.count}
              </span>
              <span className="tri-sim-text">
                <strong>{simulator.title}</strong>
                <span>{simulator.gear}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

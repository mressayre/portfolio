export default function FieldPillarCard({ pillar, index }) {
  return (
    <article className="mus-panel mus-pillar-card">
      <span className="mus-eyebrow">Pilier {index}</span>
      <h4 className="mus-pillar-title">{pillar.title}</h4>

      <div className="mus-pillar-kpi">
        <span className="mus-pillar-kpi-value">{pillar.kpi.value}</span>
        <span className="mus-pillar-kpi-label">{pillar.kpi.label}</span>
      </div>

      <p className="mus-pillar-focus">{pillar.focus}</p>

      <ul className="mus-pillar-indicators" aria-label="Indicateurs relevés">
        {pillar.indicators.map((indicator) => (
          <li key={indicator} className="mus-chip">
            {indicator}
          </li>
        ))}
      </ul>
    </article>
  );
}

// Barre empilée divergente : désaccord (ambre) → neutre (gris) → accord (rose).
export default function RatingDistributionBar({ counts, total }) {
  return (
    <div className="tri-dist">
      <div className="tri-dist-bar" role="img" aria-label={counts.map((c) => `${c.label} : ${c.count}`).join(", ")}>
        {counts
          .filter((level) => level.count > 0)
          .map((level) => (
            <span
              key={level.id}
              className={`tri-dist-segment tri-rating--${level.id}`}
              style={{ flexGrow: level.count }}
              title={`${level.label} : ${level.count} / ${total}`}
            />
          ))}
      </div>

      <ul className="tri-dist-legend">
        {counts.map((level) => (
          <li key={level.id} className={`tri-dist-legend-item ${level.count === 0 ? "is-empty" : ""}`}>
            <span className={`tri-dist-swatch tri-rating--${level.id}`} aria-hidden="true" />
            {level.label}
            <strong>{level.count}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

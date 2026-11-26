export default function DimensionSelector({ dimensions, activeId, onSelect }) {
  return (
    <div className="mus-dim-selector" role="group" aria-label="Dimensions de l'expérience muséale">
      <span className="mus-eyebrow">Cadre théorique · 6 dimensions</span>
      <ul className="mus-dim-list">
        {dimensions.map((dimension, index) => (
          <li key={dimension.id}>
            <button
              type="button"
              className="mus-dim-button"
              aria-pressed={dimension.id === activeId}
              onClick={() => onSelect(dimension.id)}
            >
              <span className="mus-dim-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="mus-dim-text">
                <strong>{dimension.label}</strong>
                <span>{dimension.concept}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

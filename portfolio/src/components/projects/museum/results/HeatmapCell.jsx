export default function HeatmapCell({ value, max, label, isSelected, onSelect }) {
  // Échelle séquentielle à une seule teinte : plus la valeur est forte, plus le rose est opaque.
  const intensity = value / max;
  const background = value === 0 ? undefined : `rgba(217, 75, 184, ${0.15 + intensity * 0.8})`;

  return (
    <td className="mus-heatmap-cell-wrap">
      <button
        type="button"
        className={`mus-heatmap-cell ${value === 0 ? "is-empty" : ""} ${intensity >= 0.4 ? "is-strong" : ""}`}
        style={{ background }}
        aria-label={label}
        aria-pressed={isSelected}
        title={label}
        onClick={onSelect}
      >
        {value}
      </button>
    </td>
  );
}

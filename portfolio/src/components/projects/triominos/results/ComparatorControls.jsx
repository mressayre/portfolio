const MODES = [
  { id: "before", label: "Avant · Standard" },
  { id: "after", label: "Après · Adapté" },
];

export default function ComparatorControls({ categories, activeCategory, onCategoryChange, mode, onModeChange }) {
  return (
    <div className="tri-comparator-controls">
      <div className="tri-comparator-pills" role="group" aria-label="Filtrer par catégorie">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="tri-pill"
            aria-pressed={activeCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="tri-toggle" role="group" aria-label="Version affichée">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`tri-toggle-btn tri-toggle-btn--${item.id}`}
            aria-pressed={mode === item.id}
            onClick={() => onModeChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

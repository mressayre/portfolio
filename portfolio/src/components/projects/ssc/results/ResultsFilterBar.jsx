export default function ResultsFilterBar({ dimensions, activeDimension, onDimensionChange, views, activeView, onViewChange }) {
  return (
    <div className="ssc-res-controls">
      <div className="ssc-res-pills" role="group" aria-label="Filtrer par dimension cognitive">
        {dimensions.map((dimension) => (
          <button
            key={dimension.id}
            type="button"
            className="ssc-res-pill"
            aria-pressed={activeDimension === dimension.id}
            onClick={() => onDimensionChange(dimension.id)}
          >
            {dimension.label}
          </button>
        ))}
      </div>

      <div className="ssc-res-toggle" role="group" aria-label="Mode d'affichage du tableau">
        {views.map((view) => (
          <button
            key={view.id}
            type="button"
            className="ssc-res-toggle-btn"
            aria-pressed={activeView === view.id}
            onClick={() => onViewChange(view.id)}
          >
            {view.label}
          </button>
        ))}
      </div>
    </div>
  );
}

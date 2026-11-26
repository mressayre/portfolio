export default function KpiModeSwitcher({ modes, activeMode, onSelectMode }) {
  return (
    <div className="ssc-mode-switcher" role="group" aria-label="Mode d'affichage des métriques">
      {modes.map((mode) => {
        const isActive = mode.id === activeMode;
        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => onSelectMode(mode.id)}
            aria-pressed={isActive}
            className={`ssc-mode-btn ${isActive ? "ssc-mode-btn--active" : ""}`}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}
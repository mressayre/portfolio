export default function ResultsTabs({ tabs, activeTab, onChange }) {
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = tabs[(activeIndex + direction + tabs.length) % tabs.length];
    onChange(nextTab.id);
    document.getElementById(`mus-res-tab-${nextTab.id}`)?.focus();
  };

  return (
    <div className="mus-res-tabs" role="tablist" aria-label="Vues des résultats" onKeyDown={handleKeyDown}>
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            id={`mus-res-tab-${tab.id}`}
            type="button"
            role="tab"
            className="mus-pill"
            aria-selected={isActive}
            aria-controls={`mus-res-panel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
          >
            <span className="mus-res-tab-index">{index + 1}</span>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

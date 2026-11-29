export default function ArchitectureTabs({ tabs, activeId, onChange }) {
  const activeIndex = tabs.findIndex((tab) => tab.id === activeId);

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = tabs[(activeIndex + direction + tabs.length) % tabs.length];
    onChange(nextTab.id);
    document.getElementById(`onb-archi-tab-${nextTab.id}`)?.focus();
  };

  return (
    <div className="onb-archi-tabs" role="tablist" aria-label="Briques de l'architecture" onKeyDown={handleKeyDown}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            id={`onb-archi-tab-${tab.id}`}
            type="button"
            role="tab"
            className="onb-pill"
            aria-selected={isActive}
            aria-controls={`onb-archi-panel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

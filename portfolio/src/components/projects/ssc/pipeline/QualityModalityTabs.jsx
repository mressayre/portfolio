
const TABS = [
  { id: "ALL", label: "Tous les graphiques (8)" },
  { id: "HRV", label: "HRV" },
  { id: "Eye-Tracker", label: "Eye-Tracker" },
];

export default function QualityModalityTabs({ activeTab, onTabChange }) {
  return (
    <div className="ssc-pipe-pills" role="tablist" aria-label="Filtrer les graphiques par modalité">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          className="ssc-pipe-pill"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
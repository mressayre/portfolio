export default function RejectionFilterBar({
  subjects,
  selectedSubject,
  onSelectSubject,
  threshold,
  onThresholdChange,
  sortBy,
  onSortByChange,
}) {
  return (
    <div className="ssc-pipe-panel ssc-pipe-controls" role="region" aria-label="Contrôles des taux de rejet">
      <div className="ssc-pipe-pills" role="group" aria-label="Filtrer par sujet">
        <button
          type="button"
          className="ssc-pipe-pill"
          aria-pressed={selectedSubject === "ALL"}
          onClick={() => onSelectSubject("ALL")}
        >
          Tous les sujets
        </button>
        {subjects.map((subject) => (
          <button
            key={subject}
            type="button"
            className="ssc-pipe-pill"
            aria-pressed={selectedSubject === subject}
            onClick={() => onSelectSubject(subject)}
          >
            {subject}
          </button>
        ))}
      </div>

      <div className="ssc-pipe-control-row">
        <div className="ssc-pipe-field">
          <label htmlFor="seuil-rejet-input" className="ssc-pipe-label">
            Seuil de vigilance (%) : <strong>{threshold}%</strong>
          </label>
          <input
            id="seuil-rejet-input"
            className="ssc-pipe-range"
            type="range"
            min="1"
            max="50"
            step="1"
            value={threshold}
            onChange={(e) => onThresholdChange(Number(e.target.value))}
          />
        </div>

        <div className="ssc-pipe-field">
          <label htmlFor="tri-rejet-select" className="ssc-pipe-label">Trier par : </label>
          <select
            id="tri-rejet-select"
            className="ssc-pipe-select"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
          >
            <option value="subject">Ordre des sujets</option>
            <option value="withDesc">Condition AVEC (décroissant)</option>
            <option value="withoutDesc">Condition SANS (décroissant)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

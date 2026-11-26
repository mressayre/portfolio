
export default function QualityChartInspector({
  chart,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  customNote,
  onNoteChange,
}) {
  if (!chart) {
    return <p className="ssc-pipe-text">Aucun graphique disponible pour ce filtre.</p>;
  }

  return (
    <aside className="ssc-pipe-panel ssc-pipe-inspector" aria-live="polite">
      <div className="ssc-pipe-pills">
        <button type="button" className="ssc-pipe-pill" onClick={onPrev} disabled={!hasPrev}>
          Graphique précédent
        </button>
        <button type="button" className="ssc-pipe-pill" onClick={onNext} disabled={!hasNext}>
          Graphique suivant
        </button>
      </div>

      <figure className="ssc-pipe-figure">
        <img className="ssc-pipe-figure-img" src={chart.src} alt={`${chart.title} — ${chart.file}`} />
        <figcaption className="ssc-pipe-figcaption">
          <strong>{chart.title}</strong> (<code className="ssc-pipe-code">{chart.file}</code> — {chart.modality}) :{" "}
          {chart.caption}
        </figcaption>
      </figure>

      <div className="ssc-pipe-field">
        <label htmlFor={`note-${chart.id}`} className="ssc-pipe-label">
          Observation / commentaire d'analyse pour ce graphique :
        </label>
        <textarea
          className="ssc-pipe-textarea"
          id={`note-${chart.id}`}
          rows="2"
          placeholder="Ajoute ici ce que ce graphique montre..."
          value={customNote}
          onChange={(e) => onNoteChange(chart.id, e.target.value)}
        />
      </div>
    </aside>
  );
}
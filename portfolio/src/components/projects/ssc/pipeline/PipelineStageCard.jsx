export default function PipelineStageCard({ stage, isSelected, onSelect }) {
  return (
    <article
      className={`ssc-pipe-stage ${isSelected ? "is-selected" : ""}`}
      data-stage-id={stage.id}
      aria-expanded={isSelected}
    >
      <button type="button" className="ssc-pipe-stage-toggle" onClick={() => onSelect(stage.id)}>
        <span className="ssc-pipe-stage-step">Étape {stage.step}</span>
        <strong className="ssc-pipe-stage-title">{stage.title}</strong>
        <span className="ssc-pipe-tag">{stage.modality}</span>
      </button>

      <p className="ssc-pipe-text">{stage.summary}</p>

      <div className="ssc-pipe-files">
        <h4 className="ssc-pipe-subtitle">Fichiers et filtres associés</h4>
        <ul className="ssc-pipe-file-list">
          {stage.files.map((file) => (
            <li key={file.name} className="ssc-pipe-file">
              <code className="ssc-pipe-code">{file.name}</code>
              <span className="ssc-pipe-file-kind">[{file.kind}]</span>
              <span className="ssc-pipe-file-note">{file.note}</span>
            </li>
          ))}
        </ul>
      </div>

      {isSelected && (
        <aside className="ssc-pipe-note">
          <p>
            <strong>Intérêt dans le projet SSC :</strong> {stage.keyTakeaway}
          </p>
        </aside>
      )}
    </article>
  );
}

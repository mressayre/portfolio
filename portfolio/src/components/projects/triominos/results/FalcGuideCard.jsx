import DownloadFile from "../../../DownloadFile";

export default function FalcGuideCard({ guide }) {
  return (
    <article className="tri-panel tri-falc">
      <div className="tri-falc-header">
        <span className="tri-eyebrow">Livrable complémentaire</span>
        <h3 className="tri-subheading">
          {guide.title} <span className="tri-falc-subtitle">· {guide.subtitle}</span>
        </h3>
        <p className="tri-lead">{guide.text}</p>
      </div>

      <div className="tri-falc-grid">
        <div className="tri-falc-block">
          <span className="tri-falc-label">Principes appliqués</span>
          <ul className="tri-falc-chips">
            {guide.principles.map((principle) => (
              <li key={principle} className="tri-chip">
                {principle}
              </li>
            ))}
          </ul>
        </div>

        <div className="tri-falc-block">
          <span className="tri-falc-label">Sommaire du guide</span>
          <ol className="tri-falc-chapters">
            {guide.chapters.map((chapter) => (
              <li key={chapter}>{chapter}</li>
            ))}
          </ol>
        </div>
      </div>

      <blockquote className="tri-quote">
        <p className="tri-falc-example">Extrait : {guide.example}</p>
      </blockquote>

      <DownloadFile
        filePath={guide.pdf}
        fileName={guide.pdfName}
        label="Télécharger les règles en FALC"
        className="tri-falc-download"
      />
    </article>
  );
}

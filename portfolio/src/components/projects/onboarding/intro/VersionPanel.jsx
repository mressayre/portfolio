import RichText from "../RichText";

export default function VersionPanel({ version }) {
  return (
    <div className="onb-version-panel onb-animate" aria-live="polite">
      <div className="onb-version-head">
        <span className="onb-eyebrow">{version.tab}</span>
        <h3 className="onb-subheading">{version.title}</h3>
      </div>

      <div className="onb-version-grid">
        <div className="onb-version-block">
          <span className="onb-version-label">Intention</span>
          <p className="onb-quote">
            <RichText text={version.intent} />
          </p>
        </div>

        <div className="onb-version-block">
          <span className="onb-version-label">Choix techniques</span>
          <ul className="onb-version-choices">
            {version.choices.map((choice) => (
              <li key={choice}>
                <RichText text={choice} />
              </li>
            ))}
          </ul>
        </div>

        <div className="onb-version-block onb-version-block--limits">
          <span className="onb-version-label">
            {version.id === "v1" ? "Limites à adresser" : "Limites adressées"}
          </span>
          <p className="onb-version-limits">{version.limits}</p>
        </div>
      </div>
    </div>
  );
}

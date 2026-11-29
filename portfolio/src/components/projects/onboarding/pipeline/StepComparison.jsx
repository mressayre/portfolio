import RichText from "../RichText";

function VersionColumn({ tag, version, variant }) {
  return (
    <div className={`onb-compare-col onb-compare-col--${variant}`}>
      <span className="onb-compare-tag">{tag}</span>
      <p className="onb-compare-summary">{version.summary}</p>
      <ul className="onb-compare-points">
        {version.points.map((point) => (
          <li key={point}>
            <RichText text={point} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StepComparison({ v1, v2 }) {
  return (
    <div className="onb-compare">
      <VersionColumn tag="V1 · Juillet 2026" version={v1} variant="v1" />
      <span className="onb-compare-arrow" aria-hidden="true">
        →
      </span>
      <VersionColumn tag="V2 · Novembre 2026" version={v2} variant="v2" />
    </div>
  );
}

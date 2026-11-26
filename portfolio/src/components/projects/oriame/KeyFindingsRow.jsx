import './OriameResearchComponents.css'

function renderFindingIcon(iconName) {
  if (iconName === "layers") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

export default function KeyFindingsRow({ findings = [] }) {
  if (findings.length === 0) return null;

  return (
    <div className="oriame-findings-row">
      {findings.map((item) => (
        <article key={item.id} className="oriame-finding-card">
          <div className="oriame-finding-header">
            <span className="oriame-finding-logo">{renderFindingIcon(item.icon)}</span>
            <div>
              <strong className="oriame-finding-metric">{item.metric}</strong>
              <h3 className="oriame-finding-label">{item.label}</h3>
            </div>
          </div>
          <p className="oriame-finding-text">{item.explanation}</p>
        </article>
      ))}
    </div>
  );
}
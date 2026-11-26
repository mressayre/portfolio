export default function AdaptationCard({ adaptation, index, categoryLabel, mode, delay }) {
  const state = adaptation[mode];
  const isAfter = mode === "after";

  return (
    <li className={`tri-adapt-card ${isAfter ? "is-after" : "is-before"}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="tri-adapt-header">
        <span className="tri-eyebrow">
          {String(index).padStart(2, "0")} · {categoryLabel}
        </span>
        <h4 className="tri-adapt-title">{adaptation.title}</h4>
      </div>

      <div key={mode} className="tri-adapt-state">
        <span className="tri-adapt-mode">{isAfter ? "Version adaptée" : "Version standard"}</span>
        <span className="tri-adapt-value">{state.value}</span>
        <p className="tri-adapt-text">{state.text}</p>
      </div>

      {isAfter && (
        <p className="tri-adapt-benefit">
          <strong>Bénéfice : </strong>
          {adaptation.benefit}
        </p>
      )}
    </li>
  );
}

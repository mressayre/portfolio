export default function AxisColumn({ step, title, entries, variant }) {
  return (
    <div className={`tri-axis-column tri-axis-column--${variant}`}>
      <span className="tri-eyebrow">
        {step} · {title}
      </span>
      <ul className="tri-axis-list">
        {entries.map((entry) => (
          <li key={entry.title} className="tri-axis-item">
            <strong>{entry.title}</strong>
            <span>{entry.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

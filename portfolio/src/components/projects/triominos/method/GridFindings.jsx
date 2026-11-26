export default function GridFindings({ strengths, frictions }) {
  return (
    <div className="tri-findings">
      <article className="tri-panel tri-findings-card tri-findings-card--strength">
        <h4 className="tri-findings-title">Points forts validés</h4>
        <ul className="tri-findings-strengths">
          {strengths.map((strength) => (
            <li key={strength} className="tri-chip">
              {strength}
            </li>
          ))}
        </ul>
      </article>

      <article className="tri-panel tri-findings-card tri-findings-card--friction">
        <h4 className="tri-findings-title">Points de friction critiques</h4>
        <ul className="tri-findings-frictions">
          {frictions.map((friction) => (
            <li key={friction.id} className="tri-friction-item">
              <span className="tri-friction-items">{friction.items}</span>
              <strong>{friction.title}</strong>
              <span>{friction.text}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

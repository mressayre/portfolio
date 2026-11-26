export default function ConclusionOutcomes({ outcomes }) {
  return (
    <ul className="tri-conclusion-outcomes" aria-label="Effets des adaptations">
      {outcomes.map((outcome, index) => (
        <li key={outcome.id} className="tri-conclusion-outcome">
          <span className="tri-conclusion-index">{String(index + 1).padStart(2, "0")}</span>
          {outcome.label}
        </li>
      ))}
    </ul>
  );
}

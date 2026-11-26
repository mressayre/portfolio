import { CONCLUSION } from "../../../../data/triominosData/triominosConclusionData";
import ConclusionOutcomes from "./ConclusionOutcomes";
import "../TriominosShared.css";
import "./TriominosConclusion.css";

export default function TriominosConclusionSection() {
  return (
    <section
      id="tri-conclusion"
      className="tri-section tri-conclusion-section"
      aria-labelledby="tri-conclusion-title"
    >
      <header className="tri-section-header">
        <h2 id="tri-conclusion-title" className="tri-heading">
          Conclusion
        </h2>
      </header>

      <div className="tri-panel tri-conclusion-card">
        <p className="tri-conclusion-message">{CONCLUSION.message}</p>
        <p className="tri-lead">{CONCLUSION.text}</p>
        <ConclusionOutcomes outcomes={CONCLUSION.outcomes} />
      </div>
    </section>
  );
}

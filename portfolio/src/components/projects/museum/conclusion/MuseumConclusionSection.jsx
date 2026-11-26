import { CONCLUSION, REFERENCES } from "../../../../data/museumData/museumConclusionData";
import ConclusionRoles from "./ConclusionRoles";
import ReferenceList from "./ReferenceList";
import "../MuseumShared.css";
import "./MuseumConclusion.css";

export default function MuseumConclusionSection() {
  return (
    <section id="mus-conclusion" className="mus-section mus-conclusion-section" aria-labelledby="mus-conclusion-title">
      <header className="mus-section-header">
        <h2 id="mus-conclusion-title" className="mus-heading">
          Conclusion
        </h2>
      </header>

      <div className="mus-panel mus-conclusion-card">
        <p className="mus-conclusion-message">{CONCLUSION.message}</p>
        <p className="mus-lead">{CONCLUSION.text}</p>
        <ConclusionRoles roles={CONCLUSION.roles} />
      </div>

      <ReferenceList references={REFERENCES} />
    </section>
  );
}

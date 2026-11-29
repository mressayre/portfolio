import { CONCLUSION, NEXT_STEPS } from "../../../../data/onboardingData/onboardingConclusionData";
import NextStepCard from "./NextStepCard";
import "../OnboardingShared.css";
import "./OnboardingConclusion.css";

export default function OnboardingConclusionSection() {
  return (
    <section
      id="onb-conclusion"
      className="onb-section onb-conclusion-section"
      aria-labelledby="onb-conclusion-title"
    >
      <header className="onb-section-header">
        <h2 id="onb-conclusion-title" className="onb-heading">
          Conclusion & perspectives
        </h2>
      </header>

      <div className="onb-panel onb-conclusion-card">
        <p className="onb-conclusion-message">{CONCLUSION.message}</p>
        <p className="onb-lead">{CONCLUSION.text}</p>
      </div>

      <div className="onb-next">
        <h3 className="onb-subheading">Prochaines étapes</h3>
        <ul className="onb-next-grid">
          {NEXT_STEPS.map((step, index) => (
            <NextStepCard key={step.id} step={step} index={index + 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}

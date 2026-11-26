import { useState } from "react";
import RecommendationStepper from "./RecommendationStepper";

export default function RecommendationCard({ recommendation, steps, index }) {
  const [activeStep, setActiveStep] = useState(steps[0].id);
  const activeIndex = steps.findIndex((step) => step.id === activeStep);
  const isLast = activeIndex === steps.length - 1;

  const goNext = () => setActiveStep(steps[isLast ? 0 : activeIndex + 1].id);

  return (
    <article className="mus-panel mus-reco-card">
      <div className="mus-reco-header">
        <span className="mus-eyebrow">Levier {index}</span>
        <h3 className="mus-reco-title">{recommendation.title}</h3>
        <span className="mus-chip">Dimension : {recommendation.dimension}</span>
      </div>

      <RecommendationStepper
        steps={steps}
        activeStep={activeStep}
        onChange={setActiveStep}
        idPrefix={recommendation.id}
      />

      <p
        id={`${recommendation.id}-panel`}
        className={`mus-reco-content mus-reco-content--${activeStep}`}
        aria-live="polite"
      >
        {recommendation[activeStep]}
      </p>

      <button type="button" className="mus-reco-next" onClick={goNext}>
        {isLast ? "↺ Revenir au problème" : `Étape suivante : ${steps[activeIndex + 1].label} →`}
      </button>
    </article>
  );
}

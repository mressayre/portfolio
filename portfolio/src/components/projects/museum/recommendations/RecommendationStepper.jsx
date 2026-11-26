export default function RecommendationStepper({ steps, activeStep, onChange, idPrefix }) {
  const activeIndex = steps.findIndex((step) => step.id === activeStep);

  return (
    <ol className="mus-reco-stepper" aria-label="Chaîne problème, solution, bénéfice">
      {steps.map((step, index) => {
        const isActive = step.id === activeStep;
        const isDone = index < activeIndex;
        return (
          <li key={step.id} className={`mus-reco-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}>
            <button
              type="button"
              className="mus-reco-step-button"
              aria-pressed={isActive}
              aria-controls={`${idPrefix}-panel`}
              onClick={() => onChange(step.id)}
            >
              <span className="mus-reco-step-dot" aria-hidden="true">
                {index + 1}
              </span>
              {step.label}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

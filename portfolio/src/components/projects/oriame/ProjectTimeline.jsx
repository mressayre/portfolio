import { useState } from 'react';

function findStepIndex(steps, activeId) {
  const index = steps.findIndex((step) => step.id === activeId);
  return index >= 0 ? index : 0;
}

function getNextStepIndex(currentIndex, totalSteps, direction) {
  if (totalSteps === 0) return 0;
  return (currentIndex + direction + totalSteps) % totalSteps;
}

export default function ProjectTimeline({ title, steps = [] }) {
  const [activeId, setActiveId] = useState(steps[0]?.id ?? '');

  if (steps.length === 0) return null;

  const activeIndex = findStepIndex(steps, activeId);
  const activeStep = steps[activeIndex];

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = getNextStepIndex(activeIndex, steps.length, 1);
      setActiveId(steps[nextIndex].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = getNextStepIndex(activeIndex, steps.length, -1);
      setActiveId(steps[prevIndex].id);
    }
  }

  return (
    <div className="oriame-timeline-block">
      {title && <h3 className="oriame-timeline-title">{title}</h3>}

      <ol
        className="oriame-timeline-track"
        aria-label="Étapes du plan de projet"
        onKeyDown={handleKeyDown}
      >
        {steps.map((step, index) => {
          const isActive = step.id === activeStep.id;
          const isCompleted = index < activeIndex;

          return (
            <li
              key={step.id}
              className={`oriame-timeline-item ${isActive ? 'is-active' : ''} ${
                isCompleted ? 'is-completed' : ''
              }`}
            >
              <button
                type="button"
                className="oriame-timeline-node"
                aria-pressed={isActive}
                onClick={() => setActiveId(step.id)}
              >
                <span className="oriame-timeline-period">{step.period}</span>
                <span className="oriame-timeline-label">{step.title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="oriame-timeline-detail" aria-live="polite">
        <div className="oriame-timeline-detail-header">
          <strong>{activeStep.title}</strong>
          <span>{activeStep.period}</span>
        </div>
        <p>{activeStep.summary}</p>
      </div>
    </div>
  );
}
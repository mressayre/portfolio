function scrollToSection(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
}

export default function RoadmapDetail({ step, total }) {
  return (
    <div className="mus-panel mus-road-detail" aria-live="polite">
      <div className="mus-road-detail-header">
        <span className="mus-eyebrow">
          Étape {step.step} / {total} · {step.phase}
        </span>
        <h3 className="mus-subheading">{step.title}</h3>
      </div>
      <p className="mus-quote">{step.summary}</p>
      {step.targetId && (
        <button type="button" className="mus-road-link" onClick={() => scrollToSection(step.targetId)}>
          Voir la section correspondante ↓
        </button>
      )}
    </div>
  );
}

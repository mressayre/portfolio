function scrollToSection(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
}

export default function RoadmapDetail({ step, total }) {
  return (
    <div className="tri-panel tri-road-detail" aria-live="polite">
      <div className="tri-road-detail-header">
        <span className="tri-eyebrow">
          Étape {step.step} / {total} · {step.phase}
        </span>
        <h3 className="tri-subheading">{step.title}</h3>
      </div>
      <p className="tri-quote">{step.summary}</p>
      {step.targetId && (
        <button type="button" className="tri-road-link" onClick={() => scrollToSection(step.targetId)}>
          Voir la section correspondante ↓
        </button>
      )}
    </div>
  );
}

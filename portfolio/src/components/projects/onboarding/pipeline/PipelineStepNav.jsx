export default function PipelineStepNav({ steps, activeId, onSelect }) {
  const activeIndex = steps.findIndex((step) => step.id === activeId);

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    onSelect(steps[(activeIndex + direction + steps.length) % steps.length].id);
  };

  return (
    <ol className="onb-pipe-nav" aria-label="Étapes du pipeline" onKeyDown={handleKeyDown}>
      {steps.map((step, index) => (
        <li
          key={step.id}
          className={`onb-pipe-nav-item ${index === activeIndex ? "is-active" : ""} ${index < activeIndex ? "is-done" : ""}`}
        >
          <button
            type="button"
            className="onb-pipe-nav-btn"
            aria-pressed={index === activeIndex}
            onClick={() => onSelect(step.id)}
          >
            <span className="onb-pipe-nav-num">{step.step}</span>
            <span className="onb-pipe-nav-label">{step.label}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

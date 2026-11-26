import RoadmapIcon from "./RoadmapIcon";

export default function RoadmapStepCard({ step, isActive, isDone, onSelect }) {
  const stateClass = `${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`;

  return (
    <li className={`mus-road-item ${stateClass}`}>
      <button
        type="button"
        className="mus-road-card"
        aria-pressed={isActive}
        onClick={() => onSelect(step.id)}
      >
        <span className="mus-road-card-top">
          <span className="mus-road-number">{String(step.step).padStart(2, "0")}</span>
          <RoadmapIcon name={step.icon} />
        </span>
        <span className="mus-road-phase">{step.phase}</span>
        <span className="mus-road-title">{step.title}</span>
      </button>
    </li>
  );
}

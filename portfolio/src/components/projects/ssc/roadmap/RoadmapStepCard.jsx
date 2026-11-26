import RoadmapIcon from "./RoadmapIcon";

export default function RoadmapStepCard({ step, isActive, isDone, onSelect }) {
  const stateClass = `${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`;

  return (
    <li className={`ssc-road-item ${stateClass}`}>
      <button
        type="button"
        className="ssc-road-card"
        aria-pressed={isActive}
        onClick={() => onSelect(step.id)}
      >
        <span className="ssc-road-card-top">
          <span className="ssc-road-number">{String(step.step).padStart(2, "0")}</span>
          <RoadmapIcon name={step.icon} />
        </span>
        <span className="ssc-road-phase">{step.phase}</span>
        <span className="ssc-road-title">{step.title}</span>
      </button>
    </li>
  );
}

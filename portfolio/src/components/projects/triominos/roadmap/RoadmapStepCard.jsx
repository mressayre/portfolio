import RoadmapIcon from "./RoadmapIcon";

export default function RoadmapStepCard({ step, isActive, isDone, onSelect }) {
  const stateClass = `${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`;

  return (
    <li className={`tri-road-item ${stateClass}`}>
      <button
        type="button"
        className="tri-road-card"
        aria-pressed={isActive}
        onClick={() => onSelect(step.id)}
      >
        <span className="tri-road-card-top">
          <span className="tri-road-number">{String(step.step).padStart(2, "0")}</span>
          <RoadmapIcon name={step.icon} />
        </span>
        <span className="tri-road-phase">{step.phase}</span>
        <span className="tri-road-title">{step.title}</span>
      </button>
    </li>
  );
}

import RichText from "../RichText";

export default function NextStepCard({ step, index }) {
  return (
    <li className="onb-panel onb-next-card">
      <span className="onb-next-index">{String(index).padStart(2, "0")}</span>
      <h4 className="onb-next-title">{step.title}</h4>
      <p className="onb-next-text">
        <RichText text={step.text} />
      </p>
    </li>
  );
}

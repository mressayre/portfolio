import { useState } from "react";
import { PIPELINE_STEPS } from "../../../../data/onboardingData/onboardingPipelineData";
import PipelineStepNav from "./PipelineStepNav";
import StepComparison from "./StepComparison";
import AgentGraph from "./AgentGraph";
import RichText from "../RichText";
import "../OnboardingShared.css";
import "./OnboardingPipeline.css";

export default function OnboardingPipelineSection() {
  const [activeId, setActiveId] = useState(PIPELINE_STEPS[0].id);
  const step = PIPELINE_STEPS.find((item) => item.id === activeId);

  return (
    <section id="onb-pipeline" className="onb-section" aria-labelledby="onb-pipeline-title">
      <header className="onb-section-header">
        <h2 id="onb-pipeline-title" className="onb-heading">
          Architecture RAG & ingénierie IA
        </h2>
        <p className="onb-lead">
          Le pipeline en 4 étapes. Sélectionne une étape pour comparer l'approche initiale et les
          améliorations apportées en V2.
        </p>
      </header>

      <div className="onb-panel onb-pipe-box">
        <PipelineStepNav steps={PIPELINE_STEPS} activeId={activeId} onSelect={setActiveId} />

        <div key={step.id} className="onb-pipe-detail onb-animate" aria-live="polite">
          <div className="onb-pipe-head">
            <span className="onb-eyebrow">
              Étape {step.step} / {PIPELINE_STEPS.length}
            </span>
            <h3 className="onb-subheading">{step.title}</h3>
          </div>

          {step.shared && (
            <p className="onb-quote">
              <RichText text={step.shared} />
            </p>
          )}

          {step.v1 && <StepComparison v1={step.v1} v2={step.v2} />}
          {step.graph && <AgentGraph step={step} />}

          <ul className="onb-code-list" aria-label="Paramètres clés">
            {step.keys.map((key) => (
              <li key={key}>
                <code className="onb-code">{key}</code>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

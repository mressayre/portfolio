import { useState } from "react";
import { ROADMAP_STEPS } from "../../../../data/sscData/sscRoadmapData";
import RoadmapStepCard from "./RoadmapStepCard";
import "./SscRoadmap.css";

function scrollToSection(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
}

export default function SscRoadmapSection() {
  const [activeId, setActiveId] = useState(ROADMAP_STEPS[0].id);
  const activeIndex = ROADMAP_STEPS.findIndex((step) => step.id === activeId);
  const activeStep = ROADMAP_STEPS[activeIndex];

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (activeIndex + direction + ROADMAP_STEPS.length) % ROADMAP_STEPS.length;
    setActiveId(ROADMAP_STEPS[nextIndex].id);
  };

  return (
    <section id="ssc-plan" className="ssc-road-section" aria-labelledby="ssc-plan-title">
      <header className="ssc-road-header">
        <h2 id="ssc-plan-title" className="ssc-road-heading">
          Plan du projet
        </h2>
        <p className="ssc-road-intro">
          Les 8 étapes de l'étude, de la revue de littérature aux recommandations ergonomiques.
          Sélectionne une étape pour en voir le détail.
        </p>
      </header>

      <ol className="ssc-road-track" aria-label="Étapes du projet SSC" onKeyDown={handleKeyDown}>
        {ROADMAP_STEPS.map((step, index) => (
          <RoadmapStepCard
            key={step.id}
            step={step}
            isActive={index === activeIndex}
            isDone={index < activeIndex}
            onSelect={setActiveId}
          />
        ))}
      </ol>

      <div className="ssc-road-detail" aria-live="polite">
        <div className="ssc-road-detail-header">
          <span className="ssc-road-detail-step">
            Étape {activeStep.step} / {ROADMAP_STEPS.length} · {activeStep.phase}
          </span>
          <h3 className="ssc-road-detail-title">{activeStep.title}</h3>
        </div>
        <p className="ssc-road-detail-text">{activeStep.summary}</p>
        {activeStep.targetId && (
          <button
            type="button"
            className="ssc-road-link"
            onClick={() => scrollToSection(activeStep.targetId)}
          >
            Voir la section correspondante ↓
          </button>
        )}
      </div>
    </section>
  );
}

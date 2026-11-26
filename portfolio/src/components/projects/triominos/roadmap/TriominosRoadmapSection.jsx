import { useState } from "react";
import { ROADMAP_STEPS } from "../../../../data/triominosData/triominosRoadmapData";
import RoadmapStepCard from "./RoadmapStepCard";
import RoadmapDetail from "./RoadmapDetail";
import "../TriominosShared.css";
import "./TriominosRoadmap.css";

export default function TriominosRoadmapSection() {
  const [activeId, setActiveId] = useState(ROADMAP_STEPS[0].id);
  const activeIndex = ROADMAP_STEPS.findIndex((step) => step.id === activeId);

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (activeIndex + direction + ROADMAP_STEPS.length) % ROADMAP_STEPS.length;
    setActiveId(ROADMAP_STEPS[nextIndex].id);
  };

  return (
    <section id="tri-plan" className="tri-section" aria-labelledby="tri-plan-title">
      <header className="tri-section-header">
        <h2 id="tri-plan-title" className="tri-heading">
          Plan des étapes suivies
        </h2>
        <p className="tri-lead">
          Les 5 étapes du projet, du choix du jeu aux propositions d'adaptation. Sélectionne une
          étape pour en voir le détail.
        </p>
      </header>

      <ol className="tri-road-track" aria-label="Étapes du projet" onKeyDown={handleKeyDown}>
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

      <RoadmapDetail step={ROADMAP_STEPS[activeIndex]} total={ROADMAP_STEPS.length} />
    </section>
  );
}

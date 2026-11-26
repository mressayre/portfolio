import { useState } from "react";
import { ROADMAP_STEPS } from "../../../../data/museumData/museumRoadmapData";
import RoadmapStepCard from "./RoadmapStepCard";
import RoadmapDetail from "./RoadmapDetail";
import "../MuseumShared.css";
import "./MuseumRoadmap.css";

export default function MuseumRoadmapSection() {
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
    <section id="mus-plan" className="mus-section" aria-labelledby="mus-plan-title">
      <header className="mus-section-header">
        <h2 id="mus-plan-title" className="mus-heading">
          Plan des étapes suivies
        </h2>
        <p className="mus-lead">
          Les 6 étapes de l'étude, de la revue de littérature aux recommandations IA. Sélectionne
          une étape pour en voir le détail.
        </p>
      </header>

      <ol className="mus-road-track" aria-label="Étapes de l'étude" onKeyDown={handleKeyDown}>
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

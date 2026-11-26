import { useMemo, useState } from "react";
import { PIPELINE_STAGES } from "../../../../data/sscData/sscPreprocessingData";
import PipelineStageCard from "./PipelineStageCard";
import "./SscPipeline.css";

const MODALITIES = ["Tous", "HRV", "Eye-Tracker", "IMU / Capteurs"];

export default function SscPipelineSection() {
  const [selectedModality, setSelectedModality] = useState("Tous");
  const [activeStageId, setActiveStageId] = useState(PIPELINE_STAGES[0].id);

  const visibleStages = useMemo(() => {
    if (selectedModality === "Tous") return PIPELINE_STAGES;
    return PIPELINE_STAGES.filter((stage) => stage.modality === selectedModality);
  }, [selectedModality]);

  const handleSelectStage = (id) => {
    setActiveStageId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="ssc-pretraitement"
      className="ssc-pipe-section"
      aria-labelledby="ssc-pretraitement-title"
    >
      <header className="ssc-pipe-header">
        <h2 id="ssc-pretraitement-title" className="ssc-pipe-title">
          Prétraitement des données : HRV et Eye-Tracker
        </h2>
        <p className="ssc-pipe-text">
          Avant d'extraire les indicateurs du projet SSC, chaque modalité suit un nettoyage structuré afin d'écarter les artefacts, pertes de regard et valeurs aberrantes.
        </p>
      </header>

      <div className="ssc-pipe-pills" role="group" aria-label="Filtrer les étapes par modalité">
        {MODALITIES.map((modality) => (
          <button
            key={modality}
            type="button"
            className="ssc-pipe-pill"
            aria-pressed={selectedModality === modality}
            onClick={() => setSelectedModality(modality)}
          >
            {modality}
          </button>
        ))}
      </div>

      <div className="ssc-pipe-stage-list">
        {visibleStages.map((stage) => (
          <PipelineStageCard
            key={stage.id}
            stage={stage}
            isSelected={activeStageId === stage.id}
            onSelect={handleSelectStage}
          />
        ))}
      </div>
    </section>
  );
}

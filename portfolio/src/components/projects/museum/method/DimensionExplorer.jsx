import { useState } from "react";
import DimensionSelector from "./DimensionSelector";
import OperationalizationCard from "./OperationalizationCard";

export default function DimensionExplorer({ dimensions, toolLabels }) {
  const [activeId, setActiveId] = useState(dimensions[0].id);
  const activeIndex = dimensions.findIndex((dimension) => dimension.id === activeId);

  return (
    <div className="mus-panel mus-dim-explorer">
      <DimensionSelector dimensions={dimensions} activeId={activeId} onSelect={setActiveId} />
      <OperationalizationCard
        dimension={dimensions[activeIndex]}
        index={activeIndex + 1}
        toolLabels={toolLabels}
      />
    </div>
  );
}

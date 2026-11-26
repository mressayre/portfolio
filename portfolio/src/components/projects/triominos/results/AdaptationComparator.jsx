import { useState } from "react";
import ComparatorControls from "./ComparatorControls";
import AdaptationCard from "./AdaptationCard";

export default function AdaptationComparator({ categories, adaptations }) {
  const [category, setCategory] = useState("ALL");
  const [mode, setMode] = useState("after");

  const visible =
    category === "ALL" ? adaptations : adaptations.filter((adaptation) => adaptation.category === category);
  const categoryLabel = (id) => categories.find((item) => item.id === id)?.label;

  return (
    <div className="tri-panel tri-comparator">
      <ComparatorControls
        categories={categories}
        activeCategory={category}
        onCategoryChange={setCategory}
        mode={mode}
        onModeChange={setMode}
      />

      <ul className="tri-adapt-grid">
        {visible.map((adaptation, index) => (
          <AdaptationCard
            key={adaptation.id}
            adaptation={adaptation}
            index={adaptations.indexOf(adaptation) + 1}
            categoryLabel={categoryLabel(adaptation.category)}
            mode={mode}
            delay={index * 50}
          />
        ))}
      </ul>
    </div>
  );
}

import { useState } from "react";
import RatingDistributionBar from "./RatingDistributionBar";
import GridItemList from "./GridItemList";

export default function UniversalGridExplorer({ principles, levels }) {
  const [principleId, setPrincipleId] = useState("ALL");

  const visiblePrinciples =
    principleId === "ALL" ? principles : principles.filter((principle) => principle.id === principleId);
  const visibleItems = visiblePrinciples.flatMap((principle) => principle.items);

  const counts = levels.map((level) => ({
    ...level,
    count: visibleItems.filter((item) => item.rating === level.id).length,
  }));

  return (
    <div className="tri-panel tri-grid-explorer">
      <div className="tri-grid-filters" role="group" aria-label="Filtrer par principe">
        <button
          type="button"
          className="tri-pill"
          aria-pressed={principleId === "ALL"}
          onClick={() => setPrincipleId("ALL")}
        >
          Tous les principes
        </button>
        {principles.map((principle) => (
          <button
            key={principle.id}
            type="button"
            className="tri-pill"
            aria-pressed={principleId === principle.id}
            title={principle.title}
            onClick={() => setPrincipleId(principle.id)}
          >
            P{principle.id}
          </button>
        ))}
      </div>

      <div className="tri-grid-summary">
        <span className="tri-eyebrow">
          {principleId === "ALL"
            ? `Répartition globale · ${visibleItems.length} items`
            : `Principe ${principleId} · ${visiblePrinciples[0].title} · ${visibleItems.length} items`}
        </span>
        <RatingDistributionBar counts={counts} total={visibleItems.length} />
      </div>

      <GridItemList key={principleId} principles={visiblePrinciples} levels={levels} />
    </div>
  );
}

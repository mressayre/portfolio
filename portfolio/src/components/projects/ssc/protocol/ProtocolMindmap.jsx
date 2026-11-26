// Mindmap : nœud central relié aux branches par des courbes de Bézier (SVG).
// Le SVG utilise un viewBox 0–100 étiré sur le canevas : les positions des
// nœuds (en %) et des courbes restent alignées quelle que soit la taille.

function buildCurve(position) {
  const midX = (50 + position.x) / 2;
  return `M 50 50 C ${midX} 50, ${midX} ${position.y}, ${position.x} ${position.y}`;
}

export default function ProtocolMindmap({ center, branches, activeBranchId, onSelectBranch }) {
  return (
    <div className="ssc-proto-canvas">
      <svg
        className="ssc-proto-links"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {branches.map((branch) => (
          <path
            key={branch.id}
            d={buildCurve(branch.position)}
            className={`ssc-proto-link ${branch.id === activeBranchId ? "is-active" : ""}`}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="ssc-proto-center">
        <strong>{center.title}</strong>
        <span>{center.subtitle}</span>
      </div>

      {branches.map((branch, index) => {
        const isActive = branch.id === activeBranchId;
        return (
          <button
            key={branch.id}
            type="button"
            className={`ssc-proto-branch ${isActive ? "is-active" : ""}`}
            style={{ left: `${branch.position.x}%`, top: `${branch.position.y}%` }}
            aria-pressed={isActive}
            onClick={() => onSelectBranch(branch.id)}
          >
            <span className="ssc-proto-branch-index">Branche {index + 1}</span>
            <span className="ssc-proto-branch-title">{branch.title}</span>
          </button>
        );
      })}
    </div>
  );
}

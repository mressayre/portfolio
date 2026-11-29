export default function ArchitectureFlow({ nodes }) {
  return (
    <ol className="onb-flow" aria-label="Schéma de communication">
      {nodes.map((node, index) => (
        <li key={node} className={`onb-flow-node ${index === nodes.length - 1 ? "is-last" : ""}`}>
          <span className="onb-flow-box">{node}</span>
        </li>
      ))}
    </ol>
  );
}

export default function ProtocolDetailPanel({ branch, activeNodeId, onSelectNode }) {
  const activeNode = branch.nodes.find((node) => node.id === activeNodeId) ?? branch.nodes[0];

  return (
    <div className="ssc-proto-panel">
      <h3 className="ssc-proto-panel-title">{branch.title}</h3>

      <div className="ssc-proto-nodes" role="group" aria-label={`Sous-nœuds : ${branch.title}`}>
        {branch.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className="ssc-proto-node"
            aria-pressed={node.id === activeNode.id}
            onClick={() => onSelectNode(node.id)}
          >
            {node.label}
          </button>
        ))}
      </div>

      <div className="ssc-proto-detail" aria-live="polite">
        <span className="ssc-proto-detail-label">{activeNode.label}</span>
        <ul className="ssc-proto-detail-list">
          {activeNode.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

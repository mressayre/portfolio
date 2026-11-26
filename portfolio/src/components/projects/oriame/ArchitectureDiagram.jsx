import { useState } from 'react';
import './OriameArchitectureComponents.css';

function findNodeById(nodes, nodeId) {
  return nodes.find((node) => node.id === nodeId) || nodes[0];
}

export default function ArchitectureDiagram({ nodes = [] }) {
  const [selectedId, setSelectedId] = useState(nodes[0]?.id || '');

  if (nodes.length === 0) return null;

  const activeNode = findNodeById(nodes, selectedId);

  return (
    <div className="arch-diagram-box">
      <div className="arch-diagram-hint">
        Cliquez sur un composant pour inspecter son rôle et ses échanges de données.
      </div>

      <div className="arch-flow-grid" role="group" aria-label="Composants de l'architecture Azure">
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode.id;
          return (
            <div key={node.id} className="arch-flow-step">
              <button
                type="button"
                className={`arch-node-btn ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
              >
                <span className="arch-node-layer">{node.layer}</span>
                <strong className="arch-node-title">{node.label}</strong>
              </button>
              {index < nodes.length - 1 && (
                <span className="arch-flow-arrow" aria-hidden="true">
                  ⇄
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="arch-node-inspector" aria-live="polite">
        <div className="arch-inspector-top">
          <h4>{activeNode.label}</h4>
          <span>{activeNode.layer}</span>
        </div>

        <dl className="arch-inspector-details">
          <div>
            <dt>Rôle dans l'architecture</dt>
            <dd>{activeNode.summary}</dd>
          </div>
          <div>
            <dt>Échanges de données</dt>
            <dd>{activeNode.exchanges}</dd>
          </div>
          <div>
            <dt>Point d'ancrage terrain</dt>
            <dd>{activeNode.fieldNote}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
import { useState } from 'react';
import './OriameArchitectureComponents.css';

function findBranchById(branches, branchId) {
  return branches.find((branch) => branch.id === branchId) || branches[0];
}

export default function ArchitectureMindmap({ branches = [] }) {
  const [activeBranchId, setActiveBranchId] = useState(branches[0]?.id || '');

  if (branches.length === 0) return null;

  const activeBranch = findBranchById(branches, activeBranchId);

  return (
    <div className="arch-mindmap-box" aria-label="Mindmap récapitulative de l'architecture">
      <div className="arch-mindmap-layout">
        <div className="arch-mindmap-center">
          <span>Architecture ORIAME</span>
        </div>

        <ul className="arch-mindmap-branches">
          {branches.map((branch) => {
            const isActive = branch.id === activeBranch.id;
            return (
              <li key={branch.id}>
                <button
                  type="button"
                  className={`arch-branch-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveBranchId(branch.id)}
                >
                  {branch.title}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="arch-mindmap-panel" aria-live="polite">
        <h4>{activeBranch.title}</h4>
        <ul>
          {activeBranch.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
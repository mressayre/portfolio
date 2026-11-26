import { useState } from 'react';
import './OriameIntroComponents.css'

function getActivePerspective(perspectives, selectedId) {
  return perspectives.find((item) => item.id === selectedId) || perspectives[0];
}

export default function PerspectiveSwitch({ perspectives, defaultId }) {
  const [selectedId, setSelectedId] = useState(defaultId || perspectives[0]?.id);
  const activePerspective = getActivePerspective(perspectives, selectedId);

  return (
    <div className="oriame-perspective-box">
        <div className="oriame-perspective-tabs" role="tablist" aria-label="Angles de la problématique">
        {perspectives.map((item) => {
          const isSelected = item.id === activePerspective.id;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`oriame-perspective-tab ${isSelected ? 'is-active' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {/* Toutes les perspectives sont empilées dans la même cellule de grille :
          le panneau prend la taille de la plus grande et ne bouge plus au changement */}
      <div className="oriame-perspective-panel">
        {perspectives.map((item) => {
          const isActive = item.id === activePerspective.id;

          return (
            <div
              key={item.id}
              className={`oriame-perspective-content ${isActive ? 'is-active' : ''}`}
              role="tabpanel"
              aria-hidden={!isActive}
            >
              <h4>{item.heading}</h4>
              <p>{item.description}</p>
            </div>
          );
        })}
      </div>
      
    </div>
  );
}
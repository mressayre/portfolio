import { useState } from 'react';
import './OriameResearchComponents.css'

function getSelectedPersona(personas, selectedId) {
  return personas.find((persona) => persona.id === selectedId) || personas[0];
}

export default function PersonasExplorer({ personas = [], defaultId }) {
  const [selectedId, setSelectedId] = useState(defaultId || personas[0]?.id);

  if (personas.length === 0) return null;

  const activePersona = getSelectedPersona(personas, selectedId);

  function handleSelectPersona(personaId) {
    setSelectedId(personaId);
  }

  return (
    <div className="oriame-personas-wrapper">
      <div className="oriame-personas-avatars" role="group" aria-label="Choisir un persona">
        {personas.map((persona) => {
          const isSelected = persona.id === activePersona.id;

          return (
            <div
              key={persona.id}
              className={`oriame-persona-selector ${isSelected ? 'is-selected' : ''}`}
            >
              <button
                type="button"
                className="oriame-avatar-square-btn"
                aria-pressed={isSelected}
                aria-label={`Afficher les détails de ${persona.name}, ${persona.role}`}
                onClick={() => handleSelectPersona(persona.id)}
              >
                <img
                  src={persona.avatarUrl}
                  alt={persona.avatarAlt}
                  className="oriame-avatar-square-img"
                />
              </button>
              <span className="oriame-avatar-caption">{persona.name}</span>
            </div>
          );
        })}
      </div>

      <div className="oriame-persona-details" aria-live="polite">
        <div className="oriame-persona-heading">
          <h4>{activePersona.name}</h4>
          <span>{activePersona.role}</span>
        </div>

        <dl className="oriame-persona-grid">
          <div>
            <dt>Besoin principal</dt>
            <dd>{activePersona.goal}</dd>
          </div>
          <div>
            <dt>Point de friction</dt>
            <dd>{activePersona.friction}</dd>
          </div>
          <div>
            <dt>Réponse de l'interface</dt>
            <dd>{activePersona.interfaceNeed}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
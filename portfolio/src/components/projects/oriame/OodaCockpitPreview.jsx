import { useState } from 'react';
import './OriameOodaComponents.css'

function getStepById(steps, stepId) {
  return steps.find((step) => step.id === stepId) || steps[0];
}

export default function OodaCockpitPreview({ steps = [] }) {
  const [activeStepId, setActiveStepId] = useState(steps[0]?.id || 'observe');
  const [pinnedFacts, setPinnedFacts] = useState([
    "45 min passées sur la consolidation manuelle hebdomadaire"
  ]);
  const [isZoomedPerception, setIsZoomedPerception] = useState(false);
  const [selectedScenarioId, setSelectedScenarioId] = useState('augmented');
  const [checkedTasks, setCheckedTasks] = useState({ 'task-1': true });

  if (steps.length === 0) return null;

  const currentStep = getStepById(steps, activeStepId);
  const currentIndex = steps.findIndex((s) => s.id === currentStep.id);

  function togglePinFact(factText) {
    setPinnedFacts((prev) =>
      prev.includes(factText)
        ? prev.filter((item) => item !== factText)
        : [...prev, factText]
    );
  }

  function triggerPerceptiveRefinement() {
    setIsZoomedPerception(true);
    setActiveStepId('observe');
  }

  function toggleTask(taskId) {
    setCheckedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  }

  return (
    <div className="ooda-window" role="region" aria-label="Aperçu interactif du cockpit OODA ORIAME">
      {/* Barre supérieure du cockpit */}
      <header className="ooda-window-topbar">
        <div className="ooda-window-brand">
          <span className="ooda-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>ORIAME // Cockpit Apprenant</span>
        </div>

        <nav className="ooda-stepper" aria-label="Phases de la boucle OODA">
          {steps.map((step, index) => {
            const isActive = step.id === currentStep.id;
            return (
              <button
                key={step.id}
                type="button"
                className={`ooda-step-btn is-${step.id} ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => setActiveStepId(step.id)}
              >
                <span className="ooda-step-badge">{index + 1}</span>
                <span>{step.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Corps du cockpit : Mémoire de travail à gauche + Vue active à droite */}
      <div className="ooda-window-body">
        <aside className="ooda-working-memory" aria-label="Mémoire de travail">
          <div className="ooda-memory-header">
            <strong>Mémoire de travail</strong>
            <span>{pinnedFacts.length} fait(s)</span>
          </div>
          <p className="ooda-memory-hint">
            Conservée lors de vos allers-retours entre phases.
          </p>

          {pinnedFacts.length === 0 ? (
            <p className="ooda-memory-empty">Aucun fait épinglé pour le moment.</p>
          ) : (
            <ul className="ooda-memory-list">
              {pinnedFacts.map((fact) => (
                <li key={fact}>
                  <span>{fact}</span>
                  <button
                    type="button"
                    aria-label={`Retirer "${fact}" de la mémoire de travail`}
                    onClick={() => togglePinFact(fact)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}

          {isZoomedPerception && (
            <div className="ooda-zoom-badge">
              Mode affinage perceptif actif
            </div>
          )}
        </aside>

        {/* Zone principale adaptative selon l'étape */}
        <div className="ooda-stage" aria-live="polite">
          <div className="ooda-stage-header">
            <div>
              <span className="ooda-stage-kicker">
                Étape {currentStep.number} · {currentStep.subtitle}
              </span>
              <h3>{currentStep.label}</h3>
            </div>
            <p className="ooda-stage-ux-note">{currentStep.uxNote}</p>
          </div>

          {/* 1. VUE OBSERVATION */}
          {currentStep.id === 'observe' && (
            <div className="ooda-view-observe">
              {isZoomedPerception && (
                <div className="ooda-refinement-banner">
                  <span>
                    Affinage perceptif déclenché depuis l'Orientation : détail granulaire affiché.
                  </span>
                  <button type="button" onClick={() => setIsZoomedPerception(false)}>
                    Vue standard
                  </button>
                </div>
              )}

              <ul className="ooda-signal-list">
                {currentStep.signals.map((signal) => {
                  const isPinned = pinnedFacts.includes(signal.text);
                  return (
                    <li key={signal.id} className="ooda-signal-card">
                      <div>
                        <span className="ooda-signal-tag">{signal.tag}</span>
                        <p className="ooda-signal-text">{signal.text}</p>
                        {isZoomedPerception && (
                          <p className="ooda-signal-detail">{signal.detail}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        className={`ooda-pin-btn ${isPinned ? 'is-pinned' : ''}`}
                        onClick={() => togglePinFact(signal.text)}
                      >
                        {isPinned ? 'Épinglé' : 'Épingler'}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* 2. VUE ORIENTATION */}
          {currentStep.id === 'orient' && (
            <div className="ooda-view-orient">
              <div className="ooda-orient-card">
                <span className="ooda-weather-pill">{currentStep.weather}</span>
                <p>{currentStep.diagnosis}</p>
                <div className="ooda-cognitive-box">
                  <strong>Éclairage cognitif :</strong> {currentStep.cognitiveInsight}
                </div>
              </div>

              <div className="ooda-orient-actions">
                <button
                  type="button"
                  className="ooda-refinement-trigger"
                  onClick={triggerPerceptiveRefinement}
                >
                  Affiner la perception (Zoomer dans Observation ↩)
                </button>
              </div>
            </div>
          )}

          {/* 3. VUE DÉCISION */}
          {currentStep.id === 'decide' && (
            <div className="ooda-view-decide">
              {currentStep.scenarios.map((scenario) => {
                const isSelected = scenario.id === selectedScenarioId;
                return (
                  <article
                    key={scenario.id}
                    className={`ooda-scenario-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <span className="ooda-scenario-badge">{scenario.badge}</span>
                    <h4>{scenario.title}</h4>
                    <ol className="ooda-scenario-steps">
                      {scenario.steps.map((stepText) => (
                        <li key={stepText}>{stepText}</li>
                      ))}
                    </ol>
                    <div className="ooda-scenario-footer">
                      <span>Fiabilité : {scenario.reliability}% · Charge : {scenario.cognitiveLoad}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedScenarioId(scenario.id)}
                      >
                        {isSelected ? 'Scénario retenu ✓' : 'Choisir'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* 4. VUE ACTION */}
          {currentStep.id === 'act' && (
            <div className="ooda-view-act">
              <div className="ooda-checklist-box">
                <h4>Micro-checklist d'exécution</h4>
                <ul>
                  {currentStep.checklist.map((task) => {
                    const checked = Boolean(checkedTasks[task.id]);
                    return (
                      <li key={task.id}>
                        <label>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTask(task.id)}
                          />
                          <span className={checked ? 'is-done' : ''}>{task.label}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="ooda-launchpad-box">
                <h4>Launchpad outils</h4>
                <div className="ooda-launchpad-pills">
                  {currentStep.launchpad.map((tool) => (
                    <span key={tool} className="ooda-tool-pill">
                      {tool} ↗
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Pied de navigation fluide */}
          <footer className="ooda-stage-footer">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setActiveStepId(steps[currentIndex - 1].id)}
            >
              ← Étape précédente
            </button>
            <button
              type="button"
              disabled={currentIndex === steps.length - 1}
              onClick={() => setActiveStepId(steps[currentIndex + 1].id)}
            >
              Étape suivante →
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
export default function AgentGraph({ step }) {
  return (
    <div className="onb-graph">
      <div className="onb-graph-block">
        <span className="onb-compare-tag">Graphe LangGraph · StateGraph</span>
        <ol className="onb-graph-flow" aria-label="Enchaînement des nœuds du graphe">
          {step.graph.map((node) => (
            <li key={node} className={`onb-graph-node ${node === "END" ? "is-end" : ""}`}>
              <code>{node}</code>
            </li>
          ))}
        </ol>
      </div>

      <div className="onb-graph-columns">
        <div className="onb-graph-block">
          <span className="onb-compare-tag">{step.modesTitle}</span>
          <ol className="onb-graph-modes">
            {step.modes.map((mode) => (
              <li key={mode}>{mode}</li>
            ))}
          </ol>
        </div>

        <div className="onb-graph-block">
          <span className="onb-compare-tag">Garde-fous pédagogiques</span>
          <ul className="onb-graph-guards">
            {step.guardrails.map((guardrail) => (
              <li key={guardrail} className="onb-chip">
                {guardrail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function GameAnatomyCard({ facts, figures }) {
  return (
    <article className="tri-panel tri-anatomy">
      <div className="tri-anatomy-header">
        <span className="tri-eyebrow">Anatomie du jeu</span>
        <h3 className="tri-subheading">Le Triominos en un coup d'œil</h3>
        <p className="tri-lead">
          Un dérivé triangulaire du domino, édité par Goliath : on pose des tuiles en faisant
          coïncider les chiffres de leurs côtés. Chaque tuile rapporte la somme de ses trois
          chiffres, plus un bonus pour les figures spéciales.
        </p>
      </div>

      <ul className="tri-anatomy-facts">
        {facts.map((fact) => (
          <li key={fact.id} className="tri-anatomy-fact">
            <span className="tri-anatomy-value">{fact.value}</span>
            <span className="tri-anatomy-label">{fact.label}</span>
          </li>
        ))}
      </ul>

      <div className="tri-anatomy-figures">
        <span className="tri-eyebrow">Figures spéciales</span>
        <ul className="tri-anatomy-figure-list">
          {figures.map((figure) => (
            <li key={figure.id} className="tri-anatomy-figure">
              <span className="tri-anatomy-bonus">{figure.bonus}</span>
              {figure.label}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

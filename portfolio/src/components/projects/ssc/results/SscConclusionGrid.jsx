export default function SscConclusionGrid({ cards }) {
  return (
    <div className="ssc-res-conclusions">
      <h3 className="ssc-res-subheading">Synthèse des conclusions & limites</h3>
      <div className="ssc-res-grid">
        {cards.map((card, index) => (
          <article key={card.id} className="ssc-res-card">
            <span className="ssc-res-card-index">{String(index + 1).padStart(2, "0")}</span>
            <h4 className="ssc-res-card-title">{card.title}</h4>
            <p className="ssc-res-card-text">{card.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

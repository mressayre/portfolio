export default function GridItemList({ principles, levels }) {
  const levelLabel = (ratingId) => levels.find((level) => level.id === ratingId)?.label;

  return (
    <div className="tri-grid-items">
      {principles.map((principle) => (
        <div key={principle.id} className="tri-grid-principle">
          <h4 className="tri-grid-principle-title">
            Principe {principle.id} · {principle.title}
          </h4>
          <ul className="tri-grid-item-list">
            {principle.items.map((item) => (
              <li key={item.id} className="tri-grid-item">
                <span className="tri-grid-item-id">{item.id}</span>
                <span className="tri-grid-item-text">
                  <strong>{item.text}</strong>
                  <span>{item.comment}</span>
                </span>
                <span className="tri-grid-item-rating">
                  <span className={`tri-dist-swatch tri-rating--${item.rating}`} aria-hidden="true" />
                  {levelLabel(item.rating)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

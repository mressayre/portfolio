import FrictionBlock from "./FrictionBlock";

export default function ObservationSynthesis({ works, blocks }) {
  return (
    <div className="tri-synthesis">
      <article className="tri-panel tri-synthesis-card tri-synthesis-card--works">
        <h3 className="tri-synthesis-title">
          <span className="tri-synthesis-icon" aria-hidden="true">
            ✓
          </span>
          Ce qui fonctionne
        </h3>
        <ul className="tri-synthesis-list">
          {works.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="tri-panel tri-synthesis-card tri-synthesis-card--blocks">
        <h3 className="tri-synthesis-title">
          <span className="tri-synthesis-icon" aria-hidden="true">
            !
          </span>
          Ce qui freine
        </h3>
        <div className="tri-synthesis-blocks">
          {blocks.map((block) => (
            <FrictionBlock key={block.id} block={block} />
          ))}
        </div>
      </article>
    </div>
  );
}

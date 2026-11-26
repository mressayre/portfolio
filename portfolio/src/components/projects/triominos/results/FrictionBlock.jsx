export default function FrictionBlock({ block }) {
  return (
    <div className="tri-friction-block">
      <h4 className="tri-friction-block-title">{block.title}</h4>
      <ul className="tri-friction-block-list">
        {block.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {block.quotes &&
        block.quotes.map((quote) => (
          <blockquote key={quote} className="tri-quote tri-friction-quote">
            <p>{quote}</p>
          </blockquote>
        ))}
    </div>
  );
}

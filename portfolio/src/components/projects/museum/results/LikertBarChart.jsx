const formatScore = (score) => score.toFixed(2).replace(".", ",");

export default function LikertBarChart({ scores, max }) {
  return (
    <ul className="mus-bars" aria-label={`Scores moyens sur ${max}`}>
      {scores.map((item, index) => (
        <li key={item.id} className="mus-bar-row">
          <span className="mus-bar-label">
            <span className="mus-bar-tag">{item.tag}</span>
            {item.label}
          </span>
          <span className="mus-bar-track">
            <span
              className={`mus-bar-fill mus-bar-fill--${item.tone}`}
              style={{ width: `${(item.score / max) * 100}%`, animationDelay: `${index * 60}ms` }}
            />
          </span>
          <span className="mus-bar-value">
            {formatScore(item.score)}
            <span className="mus-bar-unit"> / {max}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

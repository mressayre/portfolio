export default function FrictionBarChart({ frictions }) {
  const maxCount = Math.max(...frictions.map((item) => item.count));

  return (
    <ul className="mus-bars" aria-label="Nombre d'observations par type de friction">
      {frictions.map((item, index) => (
        <li key={item.id} className="mus-bar-row">
          <span className="mus-bar-label">{item.label}</span>
          <span className="mus-bar-track">
            {item.count > 0 && (
              <span
                className="mus-bar-fill mus-bar-fill--experience"
                style={{ width: `${(item.count / maxCount) * 100}%`, animationDelay: `${index * 60}ms` }}
              />
            )}
          </span>
          <span className="mus-bar-value">
            {item.count}
            <span className="mus-bar-unit"> obs.</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

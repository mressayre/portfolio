export default function AcmProfileCard({ profile }) {
  return (
    <article className="mus-acm-card">
      <div className="mus-acm-header">
        <h4 className="mus-acm-title">{profile.title}</h4>
        <span className="mus-chip">Accroche : {profile.approach}</span>
      </div>

      <div className="mus-acm-figure">
        <span className="mus-acm-figure-value">{profile.figure.value}</span>
        <span className="mus-acm-figure-label">{profile.figure.label}</span>
      </div>

      <p className="mus-acm-text">{profile.text}</p>

      <ul className="mus-acm-tags" aria-label="Modalités associées">
        {profile.associated.map((tag) => (
          <li key={tag} className="mus-chip">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

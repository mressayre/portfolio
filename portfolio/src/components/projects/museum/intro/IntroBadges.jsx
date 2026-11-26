export default function IntroBadges({ badges }) {
  return (
    <div className="mus-badges-row" aria-label="Catégories du projet">
      {badges.map((badge) => (
        <span key={badge.id} className={`mus-badge mus-badge--${badge.variant}`}>
          {badge.label}
        </span>
      ))}
    </div>
  );
}

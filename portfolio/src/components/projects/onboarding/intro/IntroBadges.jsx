export default function IntroBadges({ badges }) {
  return (
    <div className="onb-badges-row" aria-label="Catégories du projet">
      {badges.map((badge) => (
        <span key={badge.id} className={`onb-badge onb-badge--${badge.variant}`}>
          {badge.label}
        </span>
      ))}
    </div>
  );
}

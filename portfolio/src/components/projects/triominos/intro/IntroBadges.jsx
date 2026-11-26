export default function IntroBadges({ badges }) {
  return (
    <div className="tri-badges-row" aria-label="Catégories du projet">
      {badges.map((badge) => (
        <span key={badge.id} className={`tri-badge tri-badge--${badge.variant}`}>
          {badge.label}
        </span>
      ))}
    </div>
  );
}


export default function MethodBadges({ badges }) {
  return (
    <div className="ssc-badges-row" aria-label="Repères méthodologiques">
      {badges.map((badge) => (
        <span key={badge.id} className={`ssc-badge ssc-badge--${badge.variant}`}>
          {badge.label}
        </span>
      ))}
    </div>
  );
}
// Icônes minimalistes (trait) pour les étapes du plan du projet.
const ICON_PATHS = {
  dice: ["M4 4h16v16H4z", "M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"],
  users: ["M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M3 20a6 6 0 0 1 12 0", "M16 5a3 3 0 0 1 0 6", "M18 14a5 5 0 0 1 3 5"],
  grid: ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M14 17l2 2 4-4"],
  tool: ["M12 3l9 16H3z", "M12 9v4", "M9 16h6"],
  flag: ["M5 21V4", "M5 4h11l-2 4 2 4H5"],
};

export default function RoadmapIcon({ name }) {
  const paths = ICON_PATHS[name] ?? ICON_PATHS.flag;

  return (
    <svg
      className="tri-road-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

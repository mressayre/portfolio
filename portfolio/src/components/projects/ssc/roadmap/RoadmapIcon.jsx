// Icônes minimalistes (trait) pour les étapes du plan de projet.
const ICON_PATHS = {
  book: ["M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z", "M4 21V5", "M8 7h6"],
  chip: ["M7 7h10v10H7z", "M10 10h4v4h-4z", "M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"],
  clipboard: ["M9 4h6v3H9z", "M7 5H5v16h14V5h-2", "M8 12h8M8 16h5"],
  users: ["M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M3 20a6 6 0 0 1 12 0", "M16 5a3 3 0 0 1 0 6", "M18 14a5 5 0 0 1 3 5"],
  plane: ["M2 13l8-2 4-7h2l-2 7 6 1 2-2h1l-1 4 1 4h-1l-2-2-6 1 2 7h-2l-4-7-8-2z"],
  filter: ["M3 5h18l-7 8v6l-4 2v-8z"],
  chart: ["M4 20V4", "M4 20h16", "M8 16v-4M12 16V8M16 16v-6"],
  flag: ["M5 21V4", "M5 4h11l-2 4 2 4H5"],
};

export default function RoadmapIcon({ name }) {
  const paths = ICON_PATHS[name] ?? ICON_PATHS.flag;

  return (
    <svg
      className="ssc-road-icon"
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

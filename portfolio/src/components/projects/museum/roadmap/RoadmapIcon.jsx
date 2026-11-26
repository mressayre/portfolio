// Icônes minimalistes (trait) pour les étapes du plan de l'étude.
const ICON_PATHS = {
  book: ["M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z", "M4 21V5", "M8 7h6"],
  clipboard: ["M9 4h6v3H9z", "M7 5H5v16h14V5h-2", "M8 12h8M8 16h5"],
  museum: ["M3 9l9-5 9 5", "M4 9h16", "M6 9v9M10 9v9M14 9v9M18 9v9", "M3 20h18"],
  chart: ["M4 20V4", "M4 20h16", "M8 16v-4M12 16V8M16 16v-6"],
  alert: ["M12 3l9 17H3z", "M12 10v4", "M12 17h.01"],
  spark: ["M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z", "M19 3v4M17 5h4"],
};

export default function RoadmapIcon({ name }) {
  const paths = ICON_PATHS[name] ?? ICON_PATHS.book;

  return (
    <svg
      className="mus-road-icon"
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

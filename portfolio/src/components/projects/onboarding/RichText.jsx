// Affiche un texte où les segments entre `backticks` deviennent des pastilles de code.
export default function RichText({ text }) {
  const parts = text.split(/(`[^`]+`)/g);

  return parts.map((part, index) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={index} className="onb-code">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

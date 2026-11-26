export default function ReferenceList({ references }) {
  return (
    <details className="mus-references">
      <summary className="mus-references-summary">Bibliographie ({references.length})</summary>
      <ul className="mus-references-list">
        {references.map((reference) => (
          <li key={reference.id}>
            {reference.text}{" "}
            {reference.url && (
              <a href={reference.url} target="_blank" rel="noreferrer">
                {reference.url.replace("https://", "")}
              </a>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}

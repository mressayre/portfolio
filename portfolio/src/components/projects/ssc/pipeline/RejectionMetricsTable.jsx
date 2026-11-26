export default function RejectionMetricsTable({ rows, threshold }) {
  return (
    <div className="ssc-pipe-panel ssc-pipe-table-wrap">
      <table className="ssc-pipe-table">
        <caption className="ssc-pipe-caption">
          Pourcentage de données rejetées et conservées par sujet et condition
        </caption>
        <thead>
          <tr>
            <th scope="col">Sujet</th>
            <th scope="col">AVEC (% rejeté)</th>
            <th scope="col">SANS (% rejeté)</th>
            <th scope="col">Écart (AVEC − SANS)</th>
            <th scope="col">Données conservées (AVEC / SANS)</th>
            <th scope="col">Diagnostic (seuil {threshold}%)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const diff = row.withCondition - row.withoutCondition;
            const keptWith = (100 - row.withCondition).toFixed(2);
            const keptWithout = (100 - row.withoutCondition).toFixed(2);
            const isFlagged =
              row.withCondition > threshold || row.withoutCondition > threshold;

            return (
              <tr key={row.subject} data-flagged={isFlagged ? "true" : "false"}>
                <td>{row.subject}</td>
                <td>{row.withCondition.toFixed(2)}%</td>
                <td>{row.withoutCondition.toFixed(2)}%</td>
                <td>
                  {diff > 0 ? "+" : ""}
                  {diff.toFixed(2)} pts
                </td>
                <td>
                  {keptWith}% / {keptWithout}%
                </td>
                <td>
                  <span className={`ssc-pipe-status ${isFlagged ? "is-flagged" : "is-ok"}`}>
                    {isFlagged
                      ? `Point d'attention (> ${threshold}% — cas atypique à vérifier)`
                      : `Qualité exploitable (≤ ${threshold}%)`}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

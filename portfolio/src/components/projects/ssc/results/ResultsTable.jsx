import { Fragment } from "react";
import ResultStatusBadge from "./ResultStatusBadge";

const DIMENSION_LABELS = {
  workload: "Charge Mentale",
  sa: "Conscience de la Situation",
  usability: "Utilisabilité",
};

const COLUMNS = {
  summary: [
    { id: "dimension", label: "Dimension", render: (row) => DIMENSION_LABELS[row.dimension] },
    { id: "evolution", label: "Évolution (SSC vs Vocal)", render: (row) => row.evolution },
  ],
  stats: [
    { id: "vocal", label: "Vocal", render: (row) => row.vocal },
    { id: "ssc", label: "SSC", render: (row) => row.ssc },
    { id: "test", label: "Test", render: (row) => row.test },
    { id: "p", label: "p-value", render: (row) => row.pValue },
    { id: "effect", label: "Taille d'effet", render: (row) => row.effect },
  ],
};

export default function ResultsTable({ rows, view, expandedId, onToggleRow }) {
  const columns = COLUMNS[view];
  const columnCount = columns.length + 2;

  if (rows.length === 0) {
    return <p className="ssc-res-empty">Aucune métrique pour ce filtre.</p>;
  }

  return (
    <div className="ssc-res-table-wrap">
      <table className={`ssc-res-table is-${view}`}>
        <caption className="ssc-res-caption">
          Comparaison SSC vs Vocal — clique sur une ligne pour lire l'interprétation
        </caption>
        <thead>
          <tr>
            <th scope="col">Métrique</th>
            {columns.map((column) => (
              <th key={column.id} scope="col">
                {column.label}
              </th>
            ))}
            <th scope="col">Statut</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const isExpanded = expandedId === row.id;
            const panelId = `ssc-res-panel-${row.id}`;

            return (
              <Fragment key={row.id}>
                <tr className={`ssc-res-row ${isExpanded ? "is-expanded" : ""}`}>
                  <th scope="row">
                    <button
                      type="button"
                      className="ssc-res-row-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => onToggleRow(row.id)}
                    >
                      <span className="ssc-res-chevron" aria-hidden="true">
                        ›
                      </span>
                      <span className="ssc-res-metric">
                        <strong>{row.metric}</strong>
                        <span>{row.source}</span>
                      </span>
                    </button>
                  </th>
                  {columns.map((column) => (
                    <td key={column.id}>{column.render(row)}</td>
                  ))}
                  <td>
                    <ResultStatusBadge status={row.status} />
                  </td>
                </tr>

                {isExpanded && (
                  <tr id={panelId} className="ssc-res-drawer">
                    <td colSpan={columnCount}>
                      <div className="ssc-res-drawer-content">
                        <span className="ssc-res-drawer-label">Interprétation ergonomique</span>
                        <p>{row.observation}</p>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

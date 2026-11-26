import { useMemo } from "react";
import AnimatedMetricNumber from "./AnimatedMetricNumber";
import { buildMetricSubline, getMetricValueByMode } from "./sscIntroFormatters";

export default function KpiMetricCard({ kpi, mode }) {
  const targetValue = useMemo(() => getMetricValueByMode(kpi, mode), [kpi, mode]);
  const subline = useMemo(() => buildMetricSubline(kpi, mode), [kpi, mode]);

  return (
    <article className="ssc-kpi-card">
      <div>
        <div className="ssc-kpi-top">
          <span className="ssc-kpi-stat">{kpi.statBadge}</span>
        </div>

        <div className="ssc-kpi-value-row">
          <AnimatedMetricNumber targetValue={targetValue} mode={mode} decimals={2} />
          <span className="ssc-kpi-unit">
            {kpi.unit} {mode === "delta" ? "(SSC − Vocal)" : ""}
          </span>
        </div>

        <p className="ssc-kpi-subline">
          {subline.isDeltaMode ? (
            <>
              {subline.prefix}
              <strong>{subline.vocalVal}</strong>
              {subline.middle}
              <strong>{subline.sscVal}</strong>
            </>
          ) : (
            <>
              {subline.prefix}
              <strong>{subline.deltaVal}</strong>
            </>
          )}
        </p>
      </div>

      <div className="ssc-kpi-notes">
        <p className="ssc-note-desc">
          <strong>Ce que ça décrit :</strong> {kpi.description}
        </p>
        <p className="ssc-note-reliability">
          <strong>Fiabilité :</strong> {kpi.reliability}
        </p>
      </div>
    </article>
  );
}
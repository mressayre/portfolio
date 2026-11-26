export function getMetricValueByMode(kpi, mode) {
  if (mode === "vocal") return kpi.vocal;
  if (mode === "ssc") return kpi.ssc;
  return kpi.delta;
}

export function formatMetricNumber(value, mode, decimals = 2) {
  const safeValue = Number.isFinite(value) ? value : 0;
  const sign = mode === "delta" && safeValue > 0 ? "+" : "";
  return `${sign}${safeValue.toFixed(decimals)}`;
}

export function buildMetricSubline(kpi, mode) {
  if (mode === "delta") {
    return {
      isDeltaMode: true,
      prefix: "Vocal : ",
      vocalVal: `${kpi.vocal.toFixed(2)} ${kpi.unit}`,
      middle: " → SSC : ",
      sscVal: `${kpi.ssc.toFixed(2)} ${kpi.unit}`,
    };
  }

  return {
    isDeltaMode: false,
    prefix: "Écart SSC − Vocal : ",
    deltaVal: kpi.deltaFormatted,
  };
}

export function computeEaseOutCubic(progress) {
  return 1 - Math.pow(1 - progress, 3);
}
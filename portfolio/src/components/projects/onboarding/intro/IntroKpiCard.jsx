export default function IntroKpiCard({ kpi }) {
  return (
    <li className="onb-panel onb-kpi-card">
      <span className="onb-kpi-value">{kpi.value}</span>
      <span className="onb-kpi-label">{kpi.label}</span>
      <span className="onb-kpi-detail">{kpi.detail}</span>
    </li>
  );
}

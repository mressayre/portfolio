export default function IntroKpiCard({ kpi }) {
  return (
    <li className="tri-panel tri-kpi-card">
      <span className="tri-kpi-value">{kpi.value}</span>
      <span className="tri-kpi-label">{kpi.label}</span>
      <span className="tri-kpi-detail">{kpi.detail}</span>
    </li>
  );
}

import {
  FRICTION_ALERTS,
  FRICTION_COUNTS,
  OBSERVATION_COUNT,
} from "../../../../data/museumData/museumResultsData";
import FrictionBarChart from "./FrictionBarChart";
import FrictionAlertCard from "./FrictionAlertCard";

export default function FrictionPanel() {
  return (
    <div className="mus-res-panel-content">
      <div className="mus-res-panel-header">
        <h3 className="mus-subheading">Le paradoxe de l'engagement</h3>
        <p className="mus-res-meta">
          Fréquence des points de friction observés · N = {OBSERVATION_COUNT} sessions de shadowing
        </p>
      </div>

      <FrictionBarChart frictions={FRICTION_COUNTS} />

      <div className="mus-alert-grid">
        {FRICTION_ALERTS.map((alert) => (
          <FrictionAlertCard key={alert.id} alert={alert} />
        ))}
      </div>
    </div>
  );
}

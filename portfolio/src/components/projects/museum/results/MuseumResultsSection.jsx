import { useState } from "react";
import { RESULT_TABS } from "../../../../data/museumData/museumResultsData";
import ResultsTabs from "./ResultsTabs";
import LikertPanel from "./LikertPanel";
import FrictionPanel from "./FrictionPanel";
import AuditPanel from "./AuditPanel";
import "../MuseumShared.css";
import "./MuseumResults.css";

const PANELS = {
  likert: LikertPanel,
  frictions: FrictionPanel,
  audit: AuditPanel,
};

export default function MuseumResultsSection() {
  const [activeTab, setActiveTab] = useState(RESULT_TABS[0].id);
  const ActivePanel = PANELS[activeTab];

  return (
    <section id="mus-resultats" className="mus-section" aria-labelledby="mus-resultats-title">
      <header className="mus-section-header">
        <h2 id="mus-resultats-title" className="mus-heading">
          Résultats & explorateur de données
        </h2>
        <p className="mus-lead">
          Ce que disent les visiteurs, ce que montre l'observation, et où se concentrent les
          frictions. Navigue entre les 3 vues pour explorer les données.
        </p>
      </header>

      <div className="mus-panel mus-res-box">
        <ResultsTabs tabs={RESULT_TABS} activeTab={activeTab} onChange={setActiveTab} />
        <div
          id={`mus-res-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`mus-res-tab-${activeTab}`}
          className="mus-res-panel"
        >
          <ActivePanel />
        </div>
      </div>
    </section>
  );
}

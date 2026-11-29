import { useState } from "react";
import { ARCHITECTURE_TABS } from "../../../../data/onboardingData/onboardingArchitectureData";
import ArchitectureTabs from "./ArchitectureTabs";
import ArchitectureFlow from "./ArchitectureFlow";
import ArchitectureItem from "./ArchitectureItem";
import RichText from "../RichText";
import "../OnboardingShared.css";
import "./OnboardingArchitecture.css";

export default function OnboardingArchitectureSection() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_TABS[0].id);
  const tab = ARCHITECTURE_TABS.find((item) => item.id === activeId);

  return (
    <section id="onb-architecture" className="onb-section" aria-labelledby="onb-architecture-title">
      <header className="onb-section-header">
        <h2 id="onb-architecture-title" className="onb-heading">
          Découplage API, frontend & boîte à outils
        </h2>
        <p className="onb-lead">
          Comment les briques communiquent, et comment la boîte à outils s'intègre au projet.
        </p>
      </header>

      <div className="onb-panel onb-archi-box">
        <ArchitectureTabs tabs={ARCHITECTURE_TABS} activeId={activeId} onChange={setActiveId} />

        <div
          key={tab.id}
          id={`onb-archi-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`onb-archi-tab-${tab.id}`}
          className="onb-archi-panel onb-animate"
        >
          <div className="onb-archi-head">
            <h3 className="onb-subheading">{tab.title}</h3>
            <p className="onb-lead">
              <RichText text={tab.summary} />
            </p>
          </div>

          <ArchitectureFlow nodes={tab.flow} />

          <ul className="onb-archi-items">
            {tab.items.map((item) => (
              <ArchitectureItem key={item.title} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

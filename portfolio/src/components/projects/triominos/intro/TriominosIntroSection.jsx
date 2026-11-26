import { HERO_BADGES, HERO_CONTENT, INTRO_KPIS } from "../../../../data/triominosData/triominosIntroData";
import IntroBadges from "./IntroBadges";
import IntroHero from "./IntroHero";
import IntroKpiCard from "./IntroKpiCard";
import "../TriominosShared.css";
import "./TriominosIntro.css";

export default function TriominosIntroSection() {
  return (
    <section id="tri-intro" className="tri-section tri-intro-section" aria-label="Introduction du projet">
      <div className="tri-panel tri-intro-card">
        <IntroBadges badges={HERO_BADGES} />
        <IntroHero title={HERO_CONTENT.title} subtitle={HERO_CONTENT.subtitle} />
      </div>

      <ul className="tri-kpi-grid" aria-label="Chiffres clés">
        {INTRO_KPIS.map((kpi) => (
          <IntroKpiCard key={kpi.id} kpi={kpi} />
        ))}
      </ul>
    </section>
  );
}

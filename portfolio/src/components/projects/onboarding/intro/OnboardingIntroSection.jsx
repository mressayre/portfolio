import { HERO_BADGES, HERO_CONTENT, INTRO_KPIS, VERSIONS } from "../../../../data/onboardingData/onboardingIntroData";
import IntroBadges from "./IntroBadges";
import IntroHero from "./IntroHero";
import IntroKpiCard from "./IntroKpiCard";
import VersionSwitcher from "./VersionSwitcher";
import "../OnboardingShared.css";
import "./OnboardingIntro.css";

export default function OnboardingIntroSection() {
  return (
    <section id="onb-intro" className="onb-section onb-intro-section" aria-label="Introduction du projet">
      <div className="onb-panel onb-intro-card">
        <IntroBadges badges={HERO_BADGES} />
        <IntroHero title={HERO_CONTENT.title} subtitle={HERO_CONTENT.subtitle} />
      </div>

      <ul className="onb-kpi-grid" aria-label="Chiffres clés">
        {INTRO_KPIS.map((kpi) => (
          <IntroKpiCard key={kpi.id} kpi={kpi} />
        ))}
      </ul>

      <div className="onb-section-header">
        <h2 className="onb-heading">Parcours d'itération</h2>
        <p className="onb-lead">
          Deux versions, deux intentions. Bascule entre la V1 et la V2 pour voir ce qui a changé et
          pourquoi.
        </p>
      </div>
      <VersionSwitcher versions={VERSIONS} />
    </section>
  );
}

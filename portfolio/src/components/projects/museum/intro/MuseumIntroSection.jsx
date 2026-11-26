import { HERO_BADGES, HERO_CONTENT, PROBLEM_STATEMENT } from "../../../../data/museumData/museumIntroData";
import IntroBadges from "./IntroBadges";
import IntroHero from "./IntroHero";
import ProblemCallout from "./ProblemCallout";
import "../MuseumShared.css";
import "./MuseumIntro.css";

export default function MuseumIntroSection() {
  return (
    <section id="mus-intro" className="mus-section mus-intro-section" aria-label="Introduction de l'étude">
      <div className="mus-panel mus-intro-card">
        <IntroBadges badges={HERO_BADGES} />
        <IntroHero title={HERO_CONTENT.title} subtitle={HERO_CONTENT.subtitle} />
      </div>
      <ProblemCallout problem={PROBLEM_STATEMENT} />
    </section>
  );
}

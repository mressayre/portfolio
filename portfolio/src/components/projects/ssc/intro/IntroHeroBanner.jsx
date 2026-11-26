import { HERO_BADGES } from "../../../../data/sscData/introSectionData";
import MethodBadges from "./MethodBadges";

export default function IntroHeroBanner() {
  return (
    <div className="ssc-hero-card">
      <MethodBadges badges={HERO_BADGES} />

      <div className="ssc-hero-header">
        <div className="ssc-hero-copy">
          <h1 className="ssc-hero-title">
            Impact du SSC sur la charge mentale, le regard et le ressenti des pilotes
          </h1>
          <p className="ssc-hero-subtitle">
            Synthèse des résultats comparant la condition <strong>Vocal</strong> et la condition{" "}
            <strong>SSC</strong> : pas d&apos;effet global significatif sur la HRV ni sur le score
            NASA-TLX global, mais une{" "}
            <span className="ssc-highlight-emerald">
              baisse significative de la fréquence de clignements
            </span>{" "}
            sur les 3 pilotes complets et une hausse marquée de la{" "}
            <span className="ssc-highlight-amber">
              pression temporelle et de la frustration
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

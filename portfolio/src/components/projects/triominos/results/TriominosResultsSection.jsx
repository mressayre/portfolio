import {
  ADAPTATION_CATEGORIES,
  ADAPTATIONS,
  FALC_GUIDE,
  WHAT_BLOCKS,
  WHAT_WORKS,
} from "../../../../data/triominosData/triominosResultsData";
import ObservationSynthesis from "./ObservationSynthesis";
import AdaptationComparator from "./AdaptationComparator";
import FalcGuideCard from "./FalcGuideCard";
import "../TriominosShared.css";
import "./TriominosResults.css";

export default function TriominosResultsSection() {
  return (
    <section id="tri-resultats" className="tri-section" aria-labelledby="tri-resultats-title">
      <header className="tri-section-header">
        <h2 id="tri-resultats-title" className="tri-heading">
          Résultats, freins identifiés & propositions
        </h2>
        <p className="tri-lead">
          Le croisement des parties réelles, des simulations et de la grille fait ressortir les
          forces du jeu et ses freins concrets, qui orientent directement les adaptations.
        </p>
      </header>

      <ObservationSynthesis works={WHAT_WORKS} blocks={WHAT_BLOCKS} />

      <div className="tri-section-header">
        <h3 className="tri-subheading">Triominos standard vs version adaptée</h3>
        <p className="tri-lead">
          Filtre par type de limitation et bascule entre la version standard et la version
          adaptée pour voir chaque changement et son bénéfice.
        </p>
      </div>
      <AdaptationComparator categories={ADAPTATION_CATEGORIES} adaptations={ADAPTATIONS} />

      <FalcGuideCard guide={FALC_GUIDE} />
    </section>
  );
}

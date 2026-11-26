import { AXES, GAME_FACTS, SPECIAL_FIGURES } from "../../../../data/triominosData/triominosIssuesData";
import AxisExplorer from "./AxisExplorer";
import GameAnatomyCard from "./GameAnatomyCard";
import "../TriominosShared.css";
import "./TriominosIssues.css";

export default function TriominosIssuesSection() {
  return (
    <section id="tri-enjeux" className="tri-section" aria-labelledby="tri-enjeux-title">
      <header className="tri-section-header">
        <h2 id="tri-enjeux-title" className="tri-heading">
          Enjeux, cible & modalités de jeu
        </h2>
        <p className="tri-lead">
          Le vieillissement s'accompagne de signes cliniques qui touchent directement les capacités
          que le Triominos mobilise. Choisis un axe pour croiser le signe clinique, son impact sur
          le jeu et la fonction sollicitée.
        </p>
      </header>

      <AxisExplorer axes={AXES} />
      <GameAnatomyCard facts={GAME_FACTS} figures={SPECIAL_FIGURES} />
    </section>
  );
}

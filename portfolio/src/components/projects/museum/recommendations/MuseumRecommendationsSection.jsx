import {
  AI_RECOMMENDATIONS,
  RECOMMENDATION_STEPS,
} from "../../../../data/museumData/museumRecommendationsData";
import RecommendationCard from "./RecommendationCard";
import "../MuseumShared.css";
import "./MuseumRecommendations.css";

export default function MuseumRecommendationsSection() {
  return (
    <section id="mus-recommandations" className="mus-section" aria-labelledby="mus-reco-title">
      <header className="mus-section-header">
        <h2 id="mus-reco-title" className="mus-heading">
          Recommandations : l'IA générative au service de l'UX
        </h2>
        <p className="mus-lead">
          L'IA n'est pas proposée comme une attraction de plus, mais comme le moteur invisible d'une
          interface résiliente. Chaque levier part d'un pain point observé. Parcours la chaîne
          Problème → Solution → Bénéfice de chaque carte.
        </p>
      </header>

      <div className="mus-reco-grid">
        {AI_RECOMMENDATIONS.map((recommendation, index) => (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
            steps={RECOMMENDATION_STEPS}
            index={index + 1}
          />
        ))}
      </div>
    </section>
  );
}

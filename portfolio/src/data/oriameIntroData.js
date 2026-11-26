export const ORIAME_INTRO_CONTENT = {
  problemStatement:
    "Comment assurer la pérennisation des savoirs et savoir-faire dans le contexte professionnel quotidien des apprenants ?",
  hookTitle:
    "De la salle de formation au terrain : éviter l'inertie post-formation et l'atrophie cognitive",
  summaryParagraphs: [
    "Une fois la formation ou le coaching terminé, les urgences du terrain reprennent vite le dessus et les outils restent souvent éparpillés. Avec l'IA générative, s'ajoute un risque majeur : déléguer la réflexion à la machine au lieu de construire ses propres repères.",
    "ORIAME a été pensé comme un cockpit sobre et unifié qui accompagne l'humain directement dans son flux de travail, sans se substituer à son jugement ni saturer sa charge mentale."
  ],
  perspectives: [
    {
      id: "human",
      label: "Enjeu Humain & Cognitif",
      heading: "Soutenir l'apprentissage sans atrophier l'esprit critique",
      description:
        "Protéger la procéduralisation et l'autonomie de l'apprenant en cadrant l'IA : garder l'humain au centre de la décision, éviter la surcharge informationnelle et limiter l'usage aux moments utiles."
    },
    {
      id: "business",
      label: "Enjeu Métier & Qualiopi",
      heading: "Relier la théorie au quotidien et tracer l'impact",
      description:
        "Répondre au besoin des entreprises et aux exigences de suivi (comme Qualiopi) en offrant un cadre structuré qui aide à transposer les acquis en actions concrètes sur le terrain."
    }
  ],
  timelineTitle: "Plan du projet",
  timelineSteps: [
    {
      id: "immersion",
      period: "Fév – Mi-Mars",
      title: "Immersion & Benchmark",
      summary:
        "Cadrage avec les tutrices, modèles cognitifs de l'apprentissage, benchmark de 64 solutions LMS/CMS et exploration de la boucle OODA."
    },
    {
      id: "research",
      period: "Mi-Mars – Mi-Avril",
      title: "Terrain & Personas",
      summary:
        "Entretiens qualitatifs (dont retours d'incidents/crises), identification des 3 niveaux de contexte et modélisation des 3 personas."
    },
    {
      id: "architecture",
      period: "Fin Avril",
      title: "Architecture & Ontologie",
      summary:
        "Structuration de l'architecture de l'information autour d'OODA, cadrage du MVP, recherche sémantique (RAG) et bases de l'ontologie."
    },
    {
      id: "build",
      period: "Mai – Août",
      title: "Développement & Itérations",
      summary:
        "Co-développement agile en binôme, sécurisation des environnements Azure, charte UX accessible (WCAG/RGAA), refonte du modèle SQL et maquettes."
    }
  ]
};
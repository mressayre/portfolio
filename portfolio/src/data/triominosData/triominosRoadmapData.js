// Plan du projet Triominos : 5 étapes séquentielles.
// `targetId` = id de la section de la page vers laquelle on peut scroller.

export const ROADMAP_STEPS = [
  {
    id: "framing",
    step: 1,
    phase: "Cadrage",
    icon: "dice",
    title: "Choix du jeu & Cadrage",
    summary:
      "Sélection du Triominos, analyse démographique de la population cible et recensement des modalités sensorielles, cognitives et motrices nécessaires pour jouer.",
    targetId: "tri-enjeux",
  },
  {
    id: "field",
    step: 2,
    phase: "Terrain",
    icon: "users",
    title: "Analyse d'usage terrain",
    summary:
      "Sessions de jeu avec deux personnes âgées (83 et 89 ans) dans un cadre familier, complétées par une simulation de vieillissement et de handicaps avec des étudiants de l'ENSC.",
    targetId: "tri-methode",
  },
  {
    id: "heuristic",
    step: 3,
    phase: "Évaluation",
    icon: "grid",
    title: "Analyse heuristique",
    summary:
      "Évaluation du jeu avec la grille de conception universelle (7 principes, items notés sur une échelle de Likert) pour objectiver ses forces et ses limites ergonomiques.",
    targetId: "tri-grille",
  },
  {
    id: "design",
    step: 4,
    phase: "Conception",
    icon: "tool",
    title: "Propositions d'adaptation",
    summary:
      "Conception de solutions ciblées sur la motricité, la vision et la cognition, accompagnées d'une réécriture des règles en FALC (Facile à Lire et à Comprendre).",
    targetId: "tri-resultats",
  },
  {
    id: "synthesis",
    step: 5,
    phase: "Synthèse",
    icon: "flag",
    title: "Synthèse & Conclusion",
    summary:
      "Mise en perspective de l'impact des adaptations inclusives sur l'autonomie, la fatigabilité et la convivialité intergénérationnelle.",
    targetId: "tri-conclusion",
  },
];

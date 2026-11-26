// Section 3.3 : recommandations stratégiques (Pain point → Solution IA → Bénéfice UX).

export const RECOMMENDATION_STEPS = [
  { id: "problem", label: "Problème" },
  { id: "solution", label: "Solution IA" },
  { id: "impact", label: "Bénéfice UX" },
];

export const AI_RECOMMENDATIONS = [
  {
    id: "cognitive-regulator",
    title: "L'IA « Régulateur de Charge Cognitive »",
    dimension: "Cognitive",
    problem:
      "Désorientation visuelle et zapping (71 %) face aux concepts spatiaux complexes : mécanique orbitale, relativité, distances astronomiques.",
    solution:
      "Remplacer les cartels statiques par une interface générative qui adapte en temps réel le niveau de vulgarisation selon le profil choisi ou le temps d'arrêt du visiteur.",
    impact:
      "Soutient la dimension Cognitive en transformant une information brute en récit assimilable, sans surcharger l'attention.",
  },
  {
    id: "group-moderator",
    title: "L'IA « Modératrice de Groupe & Co-création »",
    dimension: "Sociale",
    problem:
      "Conflits de contrôle (14 cas) et exclusion des proches autour des bornes mono-utilisateurs.",
    solution:
      "Orchestrer des scénarios collaboratifs asymétriques (ex. jeu de rôle commandant / ingénieur sur un simulateur martien) en distribuant des rôles complémentaires sur les smartphones des accompagnateurs.",
    impact:
      "Restaure la dimension Sociale et fait passer le visiteur de consommateur passif à co-créateur de l'expérience.",
  },
  {
    id: "multi-perspective",
    title: "Le « Filtre Multi-Perspectives »",
    dimension: "Rhétorique & Symbolique",
    problem:
      "Risque de biais algorithmiques et d'un récit occidental unilatéral de la « conquête » spatiale.",
    solution:
      "Paramétrer le système (prompt engineering) pour croiser systématiquement les savoirs scientifiques (ex. NASA) avec les savoirs situés et historiques de diverses cultures mondiales.",
    impact:
      "Enrichit les dimensions Rhétorique & Symbolique tout en garantissant la fiabilité et l'éthique du discours.",
  },
];

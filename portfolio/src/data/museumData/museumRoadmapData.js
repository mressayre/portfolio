// Plan de l'étude UX muséale : 6 étapes séquentielles.
// `targetId` = id de la section de la page vers laquelle on peut scroller.

export const ROADMAP_STEPS = [
  {
    id: "theory",
    step: 1,
    phase: "Cadrage",
    icon: "book",
    title: "État de l'art & Cadre théorique",
    summary:
      "Revue de littérature (Jarrier & Bourgeon-Renault, Morse, Jeffery) modélisant l'expérience de visite en 6 dimensions et identifiant le « paradoxe de la médiation ».",
    targetId: "mus-methode",
  },
  {
    id: "method",
    step: 2,
    phase: "Conception",
    icon: "clipboard",
    title: "Ingénierie méthodologique",
    summary:
      "Conception des outils d'enquête arrimés à la théorie : grille d'observation non-participante (shadowing) et questionnaire d'interception (Likert 1-5).",
    targetId: "mus-methode",
  },
  {
    id: "field",
    step: 3,
    phase: "Terrain",
    icon: "museum",
    title: "Immersion terrain (Cité des Sciences)",
    summary:
      "Campagne d'observation in situ (N = 38 sessions) et passation de questionnaires (N = 13 visiteurs) sur une exposition au thème proche (l'Espace), complétée par des entretiens auprès de médiateurs culturels.",
    targetId: "mus-piliers",
  },
  {
    id: "analysis",
    step: 4,
    phase: "Analyse",
    icon: "chart",
    title: "Analyse quantitative & multivariée",
    summary:
      "Traitement statistique des scores déclaratifs, cartographie thermique des frictions par dispositif et Analyse des Correspondances Multiples (ACM).",
    targetId: "mus-resultats",
  },
  {
    id: "diagnosis",
    step: 5,
    phase: "Diagnostic",
    icon: "alert",
    title: "Diagnostic UX (Pain Points)",
    summary:
      "Identification du « paradoxe de l'engagement » : forte résonance symbolique, mais taux d'abandon massif (71 % de zapping) et conflits de contrôle en groupe.",
    targetId: "mus-resultats",
  },
  {
    id: "recommendations",
    step: 6,
    phase: "Préconisations",
    icon: "spark",
    title: "Recommandations stratégiques IA",
    summary:
      "Définition de 3 leviers d'IA générative anthropocentrée (régulateur cognitif, modérateur social de groupe, filtre multi-perspectives) et de leurs garde-fous éthiques.",
    targetId: "mus-recommandations",
  },
];

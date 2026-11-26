// Section 2 : du cadre théorique aux outils terrain.
// `tool` : "questionnaire" (échelle de Likert) ou "observation" (grille de shadowing).

export const TOOL_LABELS = {
  questionnaire: "Questionnaire · Likert 1-5",
  observation: "Grille d'observation",
};

export const DIMENSIONS = [
  {
    id: "cognitive",
    label: "Cognitive",
    concept: "Acquisition de connaissances, mémorisation",
    description:
      "Concerne l'acquisition de connaissances, l'observation et la compréhension. Enjeu UX : faciliter l'apprentissage sans créer de surcharge d'information.",
    measures: [
      {
        tool: "questionnaire",
        content: "« La borne m'a permis d'apprendre de nouvelles choses »",
      },
      {
        tool: "observation",
        content: "Repérage des signes d'incompréhension et du zapping (abandon prématuré).",
      },
    ],
  },
  {
    id: "rhetoric",
    label: "Rhétorique & Symbolique",
    concept: "Construction de sens, écho identitaire",
    description:
      "Capacité du visiteur à formuler ses propres interprétations, à faire des liens métaphoriques et à projeter son identité à travers l'exposition.",
    measures: [
      {
        tool: "questionnaire",
        content: "« J'ai pu faire un lien avec ma propre vie »",
      },
    ],
  },
  {
    id: "affective",
    label: "Ludo-affective",
    concept: "Émotions, plaisir, évasion",
    description:
      "Regroupe l'éveil des sens, le divertissement (gamification), le plaisir esthétique et le sentiment d'évasion mentale procurés par la visite ou l'outil.",
    measures: [
      {
        tool: "questionnaire",
        content: "« Je me suis senti coupé de la réalité »",
      },
    ],
  },
  {
    id: "temporal",
    label: "Temporelle",
    concept: "Rythme de visite, pression temporelle",
    description:
      "Perception du temps, rythme de visite (pacing) et capacité du visiteur à gérer son parcours face à la pression temporelle.",
    measures: [
      {
        tool: "questionnaire",
        content: "« Je n'ai pas eu l'impression de perdre mon temps »",
      },
      {
        tool: "observation",
        content: "Chronométrage du temps passé devant l'écran (risque de distraction algorithmique).",
      },
    ],
  },
  {
    id: "spatial",
    label: "Spatiale",
    concept: "Déambulation, appropriation de l'espace",
    description:
      "Stratégies de déambulation, mobilité et appropriation physique de l'environnement muséal.",
    measures: [
      {
        tool: "observation",
        content: "Relevé des embouteillages physiques autour des dispositifs.",
      },
      {
        tool: "observation",
        content: "Captation du regard : l'écran remplace-t-il l'œuvre ?",
      },
    ],
  },
  {
    id: "social",
    label: "Sociale",
    concept: "Interactions intra/inter-groupes",
    description:
      "Interactions, conversations et échanges de ressentis avec les accompagnateurs, le personnel ou les autres visiteurs.",
    measures: [
      {
        tool: "observation",
        content: "Dynamique collective : « un seul manipule, les autres regardent ».",
      },
      {
        tool: "observation",
        content: "Conflits pour le contrôle de l'interface et exclusion des proches.",
      },
    ],
  },
];

export const FIELD_PILLARS = [
  {
    id: "shadowing",
    title: "Observation non-participante (Shadowing)",
    kpi: { value: "38", label: "sessions documentées" },
    focus:
      "Dispositifs fixes mono-utilisateurs (écrans, bornes interactives), en solo comme en groupe, à la Cité des Sciences.",
    indicators: [
      "Accroche : Fonce, Hésite, Imite",
      "Rage tap & zapping",
      "Frictions sociales & spatiales",
      "Motifs d'abandon",
    ],
  },
  {
    id: "questionnaire",
    title: "Questionnaires d'interception",
    kpi: { value: "N = 13", label: "répondants complets" },
    focus:
      "Passation en sortie de zone numérique. Échelles de Likert à 5 points sur l'expérience vécue et les frictions perçues.",
    indicators: [
      "Cognitif, symbolique, affectif",
      "Surcharge d'information",
      "Isolement social",
      "Pression temporelle",
    ],
  },
  {
    id: "interviews",
    title: "Entretiens médiateurs culturels",
    kpi: { value: "Quali", label: "approche métier" },
    focus:
      "Comprendre la réalité terrain des médiateurs et identifier leurs attentes et leurs « lignes rouges » face à l'IA.",
    indicators: [
      "Hyper-adaptation cognitive",
      "Gestion des flux",
      "Rigueur scientifique",
      "Attentes vis-à-vis de l'IA",
    ],
  },
];

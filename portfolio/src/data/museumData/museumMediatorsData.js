// Section 3.2 : la voix des médiateurs culturels (entretiens).

export const MEDIATOR_COLUMNS = [
  {
    id: "challenges",
    variant: "challenge",
    title: "Les défis opérationnels",
    items: [
      {
        id: "adaptation",
        title: "Hyper-adaptation cognitive",
        text: "Ajuster son discours en temps réel face à des publics hétérogènes (enfants, experts, groupes multilingues), parfois en traduisant simultanément.",
      },
      {
        id: "documentation",
        title: "Préparation documentaire chronophage",
        text: "Agréger des connaissances fragmentées sur de multiples bases (Gallica, BNF…), sans outil de centralisation universel et polyglotte.",
      },
      {
        id: "flows",
        title: "Gestion des flux",
        text: "La saturation des salles oblige à réorganiser l'itinéraire de visite de manière impromptue.",
      },
    ],
  },
  {
    id: "redlines",
    variant: "redline",
    title: "Les lignes rouges éthiques face à l'IA",
    items: [
      {
        id: "hallucinations",
        title: "Zéro hallucination",
        text: "Une IA qui invente des sources compromettrait l'intégrité scientifique indispensable à la médiation.",
      },
      {
        id: "narrative",
        title: "Pas de narration hégémonique",
        text: "Refus d'une IA qui figerait l'histoire dans une version unique et désincarnée, occultant la pluralité des interprétations.",
      },
      {
        id: "human",
        title: "Pas de remplacement de l'humain",
        text: "L'échange direct reste la valeur recherchée par les visiteurs : la technologie doit augmenter le médiateur, pas le remplacer.",
      },
    ],
  },
];

export const MEDIATOR_QUOTE =
  "La technologie ne saurait se substituer à la présence humaine : elle doit augmenter le médiateur, pas le remplacer.";

// Section 2 : signes cliniques liés à l'âge × modalités sollicitées par le Triominos.

export const AXES = [
  {
    id: "sensory",
    label: "Sensoriel",
    signs: [
      {
        title: "Baisse de la vision",
        text: "Presbytie, cataracte, perte de contraste ou de perception des couleurs.",
      },
      {
        title: "Troubles auditifs légers à modérés",
        text: "Peuvent gêner la compréhension ou la communication pendant la partie.",
      },
    ],
    impact:
      "Distinguer les petits chiffres sur des tuiles peu contrastées devient difficile, ce qui ralentit le repérage des coups possibles.",
    modalities: [
      {
        title: "Vision",
        text: "Distinguer les chiffres de 0 à 5, reconnaître les triangles, repérer les emplacements compatibles sur la table.",
      },
      {
        title: "Perception tactile",
        text: "Saisir les pièces et les orienter pour trouver le bon sens.",
      },
    ],
  },
  {
    id: "cognitive",
    label: "Cognitif",
    signs: [
      {
        title: "Ralentissement cognitif",
        text: "Mémoire de travail, attention soutenue et vitesse de traitement de l'information.",
      },
      {
        title: "Fatigabilité accrue",
        text: "Besoin d'activités à durée modérée et non stressantes.",
      },
    ],
    impact:
      "Mémoriser les règles, suivre la partie et calculer les scores mobilisent une charge mentale qui peut rompre la fluidité du jeu.",
    modalities: [
      { title: "Attention", text: "Rester concentré pour suivre la partie et identifier les possibilités de jeu." },
      { title: "Mémoire de travail", text: "Se rappeler des règles et des pièces déjà posées." },
      { title: "Raisonnement & logique", text: "Trouver les correspondances entre chiffres, anticiper un coup." },
      {
        title: "Planification",
        text: "Optimiser ses points et viser les figures spéciales, puis gérer le décompte de fin de partie.",
      },
    ],
  },
  {
    id: "motor",
    label: "Moteur",
    signs: [
      {
        title: "Réduction de la motricité fine",
        text: "Tremblements, arthrose, perte de force musculaire.",
      },
      {
        title: "Fatigabilité posturale",
        text: "La position assise prolongée et les mouvements répétés fatiguent.",
      },
    ],
    impact:
      "Saisir et poser une petite pièce sans bousculer celles déjà en place exige une précision gestuelle qui n'est plus acquise.",
    modalities: [
      { title: "Motricité fine", text: "Saisir, pivoter et poser une pièce sans déplacer les autres." },
      { title: "Coordination œil-main", text: "Aligner exactement les côtés qui correspondent." },
      { title: "Posture & équilibre", text: "Tenir la position assise et atteindre les pièces sur la table." },
    ],
  },
];

// Anatomie du jeu : repères et figures spéciales.
export const GAME_FACTS = [
  { id: "tiles", value: "56", label: "tuiles triangulaires" },
  { id: "size", value: "3,6 cm", label: "de côté" },
  { id: "digits", value: "0 – 5", label: "chiffres par côté" },
  { id: "players", value: "2 – 4", label: "joueurs" },
];

export const SPECIAL_FIGURES = [
  { id: "bridge", label: "Pont", bonus: "+40" },
  { id: "hexagon", label: "Hexagone", bonus: "+50" },
  { id: "double", label: "Double hexagone", bonus: "+60" },
  { id: "triple", label: "Triple hexagone", bonus: "+70" },
];

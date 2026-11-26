// Section 4 : observations croisées, comparateur Avant / Après et livrable FALC.

export const WHAT_WORKS = [
  "Mécanique simple et rassurante une fois comprise",
  "Forte dimension sociale et conviviale",
  "Présentoirs très appréciés pour poser ses pièces",
  "Surdité simulée peu pénalisante : peu d'échanges verbaux complexes requis, même si l'effort d'écoute fatigue",
];

export const WHAT_BLOCKS = [
  {
    id: "aging",
    title: "Simulation vieillissement",
    points: [
      "Lourdeur pour aller chercher les pièces",
      "Douleur dorsale liée à la posture et aux mouvements répétés",
      "Difficulté à tendre le bras vers les pièces éloignées",
      "Fatigue générale",
    ],
  },
  {
    id: "tremor",
    title: "Simulation tremblements",
    points: [
      "Écrire les scores devient difficile",
      "Piocher et poser sans déranger les pièces déjà posées",
      "Fatigue visuelle et physique qui nuit au plaisir de jeu",
    ],
  },
  {
    id: "rules",
    title: "Règles & comptage",
    points: ["Mémorisation initiale jugée fastidieuse", "Avis partagés sur le calcul des scores"],
    quotes: [
      "« Si tu ne comptes pas les points ça n'a pas de charme, mais on peut le simplifier. »",
      "« Pour compter, c'est compliqué. »",
    ],
  },
];

export const ADAPTATION_CATEGORIES = [
  { id: "ALL", label: "Toutes" },
  { id: "motor", label: "Motricité" },
  { id: "sensory", label: "Sensoriel / Vision" },
  { id: "cognitive", label: "Cognitif & Règles" },
];

export const ADAPTATIONS = [
  {
    id: "size",
    category: "motor",
    title: "Taille & épaisseur des pièces",
    before: { value: "3,6 cm", text: "Pièces petites, fines et glissantes." },
    after: { value: "6 cm · 0,6 cm", text: "Pièces de 6 cm de côté et 0,6 cm d'épaisseur." },
    benefit: "Prise en main facilitée, moins de précision gestuelle exigée pour les mains tremblantes ou arthrosiques.",
  },
  {
    id: "grip",
    category: "motor",
    title: "Stabilité sur la table",
    before: { value: "Glisse", text: "Les pièces se déplacent quand on approche la main." },
    after: { value: "Antidérapant", text: "Revêtement antidérapant sous chaque pièce." },
    benefit: "Limite les glissements involontaires lors de la pose et les frustrations associées.",
  },
  {
    id: "draw",
    category: "motor",
    title: "Pioche",
    before: { value: "Au centre", text: "Pièces étalées au milieu de la table, loin des joueurs." },
    after: { value: "Sachet", text: "Sachet dédié, passé de main en main et placé à portée." },
    benefit: "Réduit les étirements de bras, les déplacements fatigants et les douleurs posturales.",
  },
  {
    id: "contrast",
    category: "sensory",
    title: "Lisibilité & contraste",
    before: { value: "Petits chiffres", text: "Chiffres petits, imprimés sans contraste sur fond clair." },
    after: { value: "Chiffres + couleurs", text: "Chiffres agrandis sur fonds colorés contrastés." },
    benefit: "Meilleure perception même avec une baisse d'acuité : la couleur aide quand le chiffre est difficile à distinguer.",
  },
  {
    id: "rules",
    category: "cognitive",
    title: "Allègement de la charge mentale",
    before: {
      value: "−5 pts · 400 pts",
      text: "Pénalité de −5 points par pioche (jusqu'à 3 fois), objectif à 400 points, somme des points des tuiles restantes en fin de partie.",
    },
    after: {
      value: "1 pioche · 300 pts",
      text: "Pas de pénalité, 1 seule pioche avant de passer, objectif à 300 points. Le gagnant ajoute le nombre de tuiles restantes, ou l'on compte les manches gagnées (victoire à 3).",
    },
    benefit: "Moins de confusion, moins de calcul et des parties plus courtes pour limiter la fatigabilité.",
  },
  {
    id: "app",
    category: "cognitive",
    title: "Externalisation du calcul",
    before: { value: "Calcul mental", text: "Scores calculés de tête et notés sur papier." },
    after: {
      value: "Appli de score",
      text: "Application simple (prénoms ou photos des joueurs, saisie type calculatrice), ex. Compteur de points ou Point counter.",
    },
    benefit: "Soulage la mémoire de travail et le calcul mental : les joueurs se concentrent sur le jeu.",
  },
];

export const FALC_GUIDE = {
  title: "Guide des règles en FALC",
  subtitle: "Facile à Lire et à Comprendre",
  pdf: "/lartigue_ressayre-Livrable3-FALC.pdf",
  pdfName: "Triominos-regles-FALC.pdf",
  text: "Nous avons réécrit les règles du Triominos pour qu'elles soient accessibles sans surcharge de lecture, en intégrant nos adaptations (pioche unique, calcul par tuiles, variante par manches).",
  principles: ["Phrases courtes", "Mots simples", "Une idée expliquée pas à pas", "Exemples illustrés"],
  chapters: [
    "But du jeu",
    "Matériel",
    "Préparation",
    "Tour de jeu",
    "Figures spéciales",
    "Fin de partie & variantes de score",
  ],
  example:
    "« Si un joueur est bloqué, il peut tirer une pièce dans la pioche. Il est possible de tirer dans la pioche qu'une seule fois. »",
};

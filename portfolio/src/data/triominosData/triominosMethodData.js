// Section 3 : double approche terrain + grille de conception universelle.

export const FIELD_APPROACHES = [
  {
    id: "seniors",
    tag: "Volet A",
    title: "Observation & entretiens avec des personnes âgées",
    kpi: { value: "83 & 89 ans", label: "2 joueurs réguliers" },
    blocks: [
      {
        title: "Profils",
        text: "Joueurs réguliers de jeux de logique, autonomes au quotidien, sans trouble cognitif diagnostiqué, avec une légère baisse d'acuité visuelle et une fatigabilité accrue.",
      },
      {
        title: "Deux rapports au calcul",
        text: "L'un adore calculer et se souvient vite des règles. L'autre n'aime pas calculer et s'appuie sur la notice.",
      },
      {
        title: "Cadre",
        text: "Environnement familier et détendu, propice aux retours spontanés et à l'observation des stratégies d'adaptation.",
      },
    ],
  },
  {
    id: "simulation",
    tag: "Volet B",
    title: "Mise en situation de simulation à l'ENSC",
    kpi: { value: "4 étudiants", label: "équipés de simulateurs" },
    simulators: [
      { id: "hearing", count: 2, title: "Déficience auditive", gear: "Casques simulant la surdité" },
      {
        id: "tremor",
        count: 1,
        title: "Vision altérée + tremblements",
        gear: "Masque troublant la vision + stimulation musculaire électrique",
      },
      {
        id: "aging",
        count: 1,
        title: "Vieillissement complet",
        gear: "Masque visuel + poids aux poignets et au torse + gants réduisant l'agilité",
      },
    ],
  },
];

// Échelle de Likert de la grille, du plus négatif au plus positif.
export const LIKERT_LEVELS = [
  { id: "sd", label: "Fortement en désaccord" },
  { id: "d", label: "En désaccord" },
  { id: "n", label: "Neutre" },
  { id: "a", label: "En accord" },
  { id: "sa", label: "Fortement en accord" },
];

// Grille de conception universelle : 7 principes, 29 items (relevé de l'annexe).
export const PRINCIPLES = [
  {
    id: 1,
    title: "Usage équitable",
    items: [
      { id: "1a", text: "Utilisable par moi autant que par n'importe qui", rating: "d", comment: "Intergénérationnel, mais les petites pièces et chiffres peu visibles réduisent l'égalité d'usage." },
      { id: "1b", text: "Je ne me suis pas senti stigmatisé", rating: "sa", comment: "Rien n'est « spécial senior » : le jeu valorise la convivialité sans étiquetage." },
      { id: "1c", text: "Impression de sécurité et de confidentialité", rating: "sa", comment: "Aucune donnée personnelle ni risque de blessure." },
      { id: "1d", text: "La conception me plaît", rating: "sa", comment: "Design sobre et familier, associé à de bons souvenirs." },
    ],
  },
  {
    id: 2,
    title: "Flexibilité d'usage",
    items: [
      { id: "2a", text: "Utilisable de plusieurs manières efficaces", rating: "a", comment: "Règles adaptables : en équipe, scores simplifiés, partie raccourcie." },
      { id: "2b", text: "Utilisable main droite ou gauche", rating: "sa", comment: "Aucune latéralité imposée." },
      { id: "2c", text: "Utilisable avec précision et exactitude", rating: "d", comment: "Les mains tremblantes gênent le placement exact." },
      { id: "2d", text: "Utilisable à la vitesse souhaitée", rating: "sa", comment: "Le rythme est libre." },
    ],
  },
  {
    id: 3,
    title: "Usage simple et intuitif",
    items: [
      { id: "3a", text: "Usage simple et immédiat", rating: "a", comment: "Règles intuitives, proches du domino." },
      { id: "3b", text: "Fonctionne comme je m'y attends", rating: "sa", comment: "Associations de chiffres logiques et cohérentes." },
      { id: "3c", text: "Je comprends le langage utilisé", rating: "sa", comment: "Les chiffres sont universels." },
      { id: "3d", text: "Les caractéristiques importantes sont évidentes", rating: "a", comment: "But clair, mais les petits chiffres sont moins lisibles." },
      { id: "3e", text: "Je sais si je l'utilise correctement", rating: "sa", comment: "La correspondance des chiffres donne un retour immédiat." },
    ],
  },
  {
    id: 4,
    title: "Information perceptible",
    items: [
      { id: "4a", text: "Pas besoin de capacités auditives", rating: "sa", comment: "Jeu purement visuel et tactile." },
      { id: "4b", text: "Pas besoin de capacités visuelles", rating: "sd", comment: "Impossible de jouer sans distinguer les chiffres." },
      { id: "4c", text: "Caractéristiques faciles à identifier dans la notice", rating: "n", comment: "Règles simples, mais chiffres imprimés peu contrastés." },
      { id: "4d", text: "Compatible avec mes aides techniques", rating: "n", comment: "Possible avec loupe ou bon éclairage, sans être conçu pour." },
    ],
  },
  {
    id: 5,
    title: "Tolérance à l'erreur",
    items: [
      { id: "5a", text: "Fonctions principales les plus accessibles", rating: "sa", comment: "Piocher, poser, compter : actions simples et visibles." },
      { id: "5b", text: "Me protège des dangers potentiels", rating: "n", comment: "Aucun danger physique ni mécanique." },
      { id: "5c", text: "Une erreur ne cause aucun dommage", rating: "sa", comment: "Une erreur de placement est sans conséquence." },
      { id: "5d", text: "M'oblige à faire attention lors des tâches critiques", rating: "a", comment: "La vigilance visuelle reste nécessaire." },
    ],
  },
  {
    id: 6,
    title: "Effort physique minimal",
    items: [
      { id: "6a", text: "Utilisable sans posture inconfortable", rating: "a", comment: "Jeu assis, sur une table de taille raisonnable." },
      { id: "6b", text: "Utilisable sans apprentissage particulier", rating: "sa", comment: "Les règles s'expliquent en quelques minutes." },
      { id: "6c", text: "Sans mouvement répétitif (ni douleur ni fatigue)", rating: "d", comment: "Les manipulations répétées fatiguent les mains arthrosiques." },
      { id: "6d", text: "Pas besoin de me reposer après usage", rating: "a", comment: "Activité peu fatigante." },
    ],
  },
  {
    id: 7,
    title: "Taille et espace pour l'usage",
    items: [
      { id: "7a", text: "Je vois tous les éléments importants", rating: "d", comment: "Bonne visibilité globale, mais chiffres trop petits pour une vue basse." },
      { id: "7b", text: "J'atteins tous les éléments importants", rating: "d", comment: "Pièces à portée, sauf sur une grande table." },
      { id: "7c", text: "Convient à la taille de ma main", rating: "sd", comment: "Pièces petites et glissantes pour des mains vieillissantes." },
      { id: "7d", text: "Assez de place pour mes aides techniques", rating: "a", comment: "Compatible fauteuil ou tablette de jeu adaptée." },
    ],
  },
];

export const GRID_STRENGTHS = [
  "Jeu convivial et intergénérationnel, sans stigmatisation",
  "Aucune dépendance à l'audition",
  "Aucune latéralité imposée",
  "Rythme de jeu libre",
  "Sécurité physique, aucune donnée personnelle",
  "Retour visuel immédiat sur la correspondance des chiffres",
  "Espace suffisant sur une table standard",
];

export const GRID_FRICTIONS = [
  {
    id: "size",
    items: "1a · 7c",
    title: "Égalité d'usage & taille adaptée à la main",
    text: "Pièces petites (3,6 cm), fines et glissantes, peu adaptées aux mains vieillissantes ou arthrosiques.",
  },
  {
    id: "precision",
    items: "2c · 6c",
    title: "Précision & mouvements répétitifs",
    text: "Les tremblements et les manipulations répétées gênent le placement exact et fatiguent les mains.",
  },
  {
    id: "visibility",
    items: "4b · 7a",
    title: "Visibilité",
    text: "La vision est indispensable pour distinguer les chiffres : leur petite taille et le manque de contraste pénalisent la vue basse.",
  },
];

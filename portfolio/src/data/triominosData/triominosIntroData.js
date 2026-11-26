// Section 1 : en-tête, chapeau et chiffres clés du projet « Jeux pour tous ».

export const HERO_BADGES = [
  { id: "ux", label: "UX Research", variant: "brand" },
  { id: "inclusive", label: "Conception Inclusive", variant: "brand" },
  { id: "a11y", label: "Accessibilité", variant: "brand" },
  { id: "school", label: "ENSC · Augmentation & Autonomie", variant: "sample" },
];

export const HERO_CONTENT = {
  title: "Jeux pour tous : rendre le Triominos accessible aux personnes âgées",
  subtitle:
    "Projet mené en binôme dans le cadre du parcours Augmentation & Autonomie de l'ENSC. La plupart des jeux de société excluent une partie du public : handicaps moteurs, visuels ou cognitifs, avancée en âge, barrière de la langue ou illettrisme. Nous avons choisi le Triominos pour analyser ses limites d'usage chez les seniors et imaginer des adaptations concrètes qui préservent le plaisir du jeu et le lien social.",
};

export const INTRO_KPIS = [
  {
    id: "seniors",
    value: "21,8 %",
    label: "de la population française a 65 ans ou plus",
    detail: "au 1er janvier 2025, contre 16,3 % en 2005 · 10,7 % ont 75 ans et plus (Insee)",
  },
  {
    id: "isolation",
    value: "750 000",
    label: "personnes âgées en situation de « mort sociale »",
    detail: "+150 % en moins de 10 ans, vers plus d'1 million d'ici 2030 (Petits Frères des Pauvres, 2025)",
  },
  {
    id: "game",
    value: "56 tuiles",
    label: "triangulaires de 3,6 cm, chiffrées de 0 à 5",
    detail: "20 à 30 min par partie, de 2 à 4 joueurs",
  },
];

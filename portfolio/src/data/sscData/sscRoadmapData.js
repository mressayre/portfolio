// Plan du projet SSC : 8 étapes séquentielles.
// `targetId` = id de la section de la page vers laquelle on peut scroller.

export const ROADMAP_STEPS = [
  {
    id: "research",
    step: 1,
    phase: "Cadrage",
    icon: "book",
    title: "Recherche & État de l'art",
    summary:
      "Revue de littérature sur la triangulation Charge Mentale, Conscience de la Situation (SA) et Utilisabilité en contexte aéronautique : choix des métriques (HRV, eye-tracking, NASA-TLX, SART, SUS) et de leurs seuils de référence.",
    targetId: null,
  },
  {
    id: "hardware",
    step: 2,
    phase: "Préparation",
    icon: "chip",
    title: "Prise en main matériel",
    summary:
      "Configuration du simulateur Cessna (MSFS), du dispositif Siilent Sky Connect (tablette tactile + veste haptique) et des capteurs physiologiques (Pupil Invisible, Polar H10).",
    targetId: "ssc-protocole",
  },
  {
    id: "protocol",
    step: 3,
    phase: "Préparation",
    icon: "clipboard",
    title: "Définition du protocole expérimental",
    summary:
      "Conception d'un plan intra-sujets contrebalancé (condition Vocale vs condition Silencieuse Multimodale) avec deux scénarios de vol réalistes de complexité comparable.",
    targetId: "ssc-protocole",
  },
  {
    id: "recruitment",
    step: 4,
    phase: "Terrain",
    icon: "users",
    title: "Recherche de volontaires",
    summary:
      "Recrutement de 6 pilotes (N = 6, de 21 à 75 ans, de l'élève-pilote PPL au pilote de ligne) au sein d'aéroclubs locaux.",
    targetId: "ssc-protocole",
  },
  {
    id: "sessions",
    step: 5,
    phase: "Terrain",
    icon: "plane",
    title: "Passation des expériences",
    summary:
      "Vols simulés au départ de Carcassonne (LFMK) avec événements critiques (changement de tour, remise des gaz) et passation des questionnaires à chaud.",
    targetId: "ssc-protocole",
  },
  {
    id: "preprocessing",
    step: 6,
    phase: "Analyse",
    icon: "filter",
    title: "Pré-traitement des données",
    summary:
      "Nettoyage multi-critères sous Python : filtrage physiologique, correction des plateaux HRV, filtrage IMU des mouvements de tête et interpolation des micro-pertes.",
    targetId: "ssc-pretraitement",
  },
  {
    id: "statistics",
    step: 7,
    phase: "Analyse",
    icon: "chart",
    title: "Analyse statistique",
    summary:
      "Tests de normalité (Shapiro-Wilk), comparaisons appariées (T-test / Wilcoxon), calcul des tailles d'effet (d de Cohen) et analyse par fenêtres temporelles de vol.",
    targetId: "ssc-resultats",
  },
  {
    id: "conclusion",
    step: 8,
    phase: "Synthèse",
    icon: "flag",
    title: "Conclusion & Perspectives",
    summary:
      "Interprétation croisée (physiologique + subjectif), identification du coût d'entrée technologique et recommandations ergonomiques pour la suite.",
    targetId: "ssc-resultats",
  },
];

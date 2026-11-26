// Résultats SSC vs Vocal + synthèse éditoriale.
// status : "significant" (p < 0,05) | "trend" (tendance / effet fort non significatif) | "neutral"

export const RESULT_DIMENSIONS = [
  { id: "ALL", label: "Toutes" },
  { id: "workload", label: "Charge Mentale" },
  { id: "sa", label: "Conscience de la Situation" },
  { id: "usability", label: "Utilisabilité" },
];

export const RESULT_VIEWS = [
  { id: "summary", label: "Vue synthétique" },
  { id: "stats", label: "Détails statistiques" },
];

export const RESULT_STATUSES = {
  significant: { label: "Significatif (p < 0,05)" },
  trend: { label: "Tendance / effet fort" },
  neutral: { label: "Neutre / stable" },
};

export const RESULT_ROWS = [
  {
    id: "blink",
    metric: "Fréquence des clignements",
    source: "Eye-tracking",
    dimension: "workload",
    status: "significant",
    evolution: "Baisse significative : 9,66 → 6,09 clignements/min (−3,57/min)",
    vocal: "9,66 /min",
    ssc: "6,09 /min",
    test: "T-test apparié",
    pValue: "p = 0,0258",
    effect: "d = 6,46 (très élevé, n = 3)",
    observation:
      "Selon Veltman & Gaillard (1998), une baisse des clignements traduit une sollicitation visuelle et cognitive accrue : le pilote limite les interruptions de prise d'information pour capter les messages sur la tablette.",
  },
  {
    id: "landing",
    metric: "Activité oculaire à l'atterrissage",
    source: "Eye-tracking · fenêtre temporelle",
    dimension: "sa",
    status: "significant",
    evolution: "Hausse significative des fixations et des saccades, fixations plus brèves (334,0 → 290,8 ms)",
    vocal: "334,0 ms / fixation",
    ssc: "290,8 ms / fixation",
    test: "T-test apparié (n = 4)",
    pValue: "Fixations p = 0,0247 · Saccades p = 0,0296",
    effect: "Durée des fixations : p = 0,0602 (tendance)",
    observation:
      "En phase critique, le pilote adopte une stratégie de « scanning » intensif pour intégrer la tablette sans perdre le contrôle des paramètres de vol. L'amplitude des saccades ne baisse pas : pas d'effet tunnel observé.",
  },
  {
    id: "hrv",
    metric: "Variabilité cardiaque (RMSSD, SDNN, LF/HF)",
    source: "HRV · Polar H10",
    dimension: "workload",
    status: "neutral",
    evolution: "Pas de différence significative sur l'ensemble des métriques",
    vocal: "RMSSD 27,95 ms · SDNN 59,12 ms · LF/HF 6,21",
    ssc: "RMSSD 26,18 ms · SDNN 61,70 ms · LF/HF 3,77",
    test: "T-test apparié (n = 4)",
    pValue: "p = 0,54 · 0,66 · 0,36 (tous > 0,35)",
    effect: "d = −0,27 (RMSSD)",
    observation:
      "Absence de stress physiologique aigu induit par le dispositif, avec une grande variabilité interindividuelle. Le Sujet 2 est exclu de l'analyse HRV (perte de signal > 50 %).",
  },
  {
    id: "tlx",
    metric: "Charge mentale perçue (NASA-TLX)",
    source: "Questionnaire",
    dimension: "workload",
    status: "neutral",
    evolution: "Quasi-identique : 9,44 → 8,11 / 100 (−1,33 pt)",
    vocal: "9,44 / 100",
    ssc: "8,11 / 100",
    test: "T-test apparié",
    pValue: "p = 0,4541",
    effect: "d = −0,40 (faible)",
    observation:
      "Le dispositif n'alourdit pas la charge mentale ressentie par les pilotes : l'écart observé relève surtout de la variabilité interindividuelle.",
  },
  {
    id: "sart",
    metric: "Conscience de la situation perçue (SART)",
    source: "Questionnaire",
    dimension: "sa",
    status: "trend",
    evolution: "Légère baisse non significative : 25,33 → 21,17",
    vocal: "25,33",
    ssc: "21,17",
    test: "Wilcoxon",
    pValue: "p = 0,1250",
    effect: "d = 0,91 (fort)",
    observation:
      "L'effet n'est pas uniforme : certains pilotes ressentent une baisse de SA liée au « coût d'entrée technologique », c'est-à-dire l'effort d'adaptation à une interface nouvelle.",
  },
  {
    id: "sus",
    metric: "Utilisabilité du dispositif (SUS)",
    source: "Questionnaire",
    dimension: "usability",
    status: "neutral",
    evolution: "66,7 / 100 (médiane 67,5) : catégorie « Moyen » (Bangor), grade C (Sauro & Lewis)",
    vocal: "—",
    ssc: "66,7 / 100 (ET = 10,8)",
    test: "T-test unilatéral vs seuil de 68",
    pValue: "p = 0,6127",
    effect: "Écart au seuil non significatif",
    observation:
      "Acceptabilité modérée mais prometteuse, tirée vers le bas par des bugs logiciels ponctuels (latences) et un temps de familiarisation court.",
  },
];

export const CONCLUSION_CARDS = [
  {
    id: "viability",
    title: "Viabilité du concept",
    text: "Le dispositif multimodal silencieux est une alternative crédible et sûre à la radio vocale : il ne génère pas de surcharge mentale critique et ne dégrade pas les performances de vol.",
  },
  {
    id: "adaptation",
    title: "Adaptation cognitive du pilote",
    text: "Plutôt qu'un « effet tunnel », on observe une reconfiguration de la stratégie visuelle : lors des phases critiques, les pilotes compensent la nouveauté de l'interface par un balayage oculaire plus rapide et plus fréquent (scanning actif).",
  },
  {
    id: "limits",
    title: "Limites & coût d'entrée technologique",
    text: "La courbe d'apprentissage de la tablette, une phraséologie pictographique éloignée de la radio, quelques latences logicielles et la petite taille de l'échantillon (N = 6) expliquent le score SUS juste sous 68 et la variabilité des scores SART.",
  },
  {
    id: "perspectives",
    title: "Apport méthodologique & perspectives",
    text: "Validation d'un protocole expérimental rigoureux et d'un pipeline d'analyse physiologique automatisé (HRV + eye-tracking synchronisé aux phases de vol), ouvrant la voie à une campagne plus large après optimisation ergonomique de l'interface.",
  },
];

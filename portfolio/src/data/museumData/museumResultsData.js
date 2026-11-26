// Section 3.1 : tableau de bord des résultats (3 onglets).

export const RESULT_TABS = [
  { id: "likert", label: "Le socle positif" },
  { id: "frictions", label: "Les frictions terrain" },
  { id: "audit", label: "Audit matériel & ACM" },
];

// --- Onglet 1 : scores Likert moyens /5 (N = 13) ---
// `tone` : "experience" (expérience vécue) ou "friction" (friction perçue, plus bas = mieux).
export const LIKERT_TONES = {
  experience: "Expérience vécue",
  friction: "Friction perçue (plus bas = mieux)",
};

export const LIKERT_SCORES = [
  { id: "symbolic", tag: "Symbolique", label: "Écho personnalité", score: 4.23, tone: "experience" },
  { id: "cognitive", tag: "Cognitif", label: "Enrichissement connaissances", score: 4.15, tone: "experience" },
  { id: "rhetoric", tag: "Rhétorique", label: "Projection et sens", score: 4.15, tone: "experience" },
  { id: "affective", tag: "Affectif", label: "Évasion et émotions", score: 4.0, tone: "experience" },
  { id: "functional", tag: "UX Fonctionnelle", label: "Facilitation parcours", score: 3.85, tone: "experience" },
  { id: "overload", tag: "Surcharge", label: "Trop d'infos perçu", score: 2.54, tone: "friction" },
  { id: "social", tag: "UX Sociale", label: "Coupure contact", score: 2.54, tone: "friction" },
  { id: "time", tag: "Temps", label: "Pression temporelle", score: 1.85, tone: "friction" },
];

export const LIKERT_INSIGHT =
  "Le climat de visite est apaisé (pression temporelle très faible) et porteur de sens. Toute future brique technologique doit agir comme un facilitateur invisible, sans briser cette sérénité.";

// --- Onglet 2 : fréquence des points de friction observés (N = 38 sessions) ---
export const OBSERVATION_COUNT = 38;

export const FRICTION_COUNTS = [
  { id: "zapping", label: "Zapping (abandon prématuré)", count: 28 },
  { id: "disorientation", label: "Désorientation visuelle", count: 16 },
  { id: "control", label: "Conflit de contrôle", count: 14 },
  { id: "exclusion", label: "Exclusion / Ennui des proches", count: 9 },
  { id: "ragetap", label: "Rage Tap (clics de frustration)", count: 6 },
  { id: "isolation", label: "Isolement total", count: 4 },
  { id: "jam", label: "Embouteillage spatial", count: 3 },
  { id: "help", label: "Appel à l'aide", count: 0 },
];

export const FRICTION_ALERTS = [
  {
    id: "zapping",
    value: "71 %",
    title: "Le fléau du zapping",
    text: "Malgré une forte attractivité initiale, la majorité des interactions s'arrêtent prématurément, souvent par incompréhension.",
  },
  {
    id: "control",
    value: "14",
    title: "Conflits de contrôle",
    text: "Les groupes s'agglutinent autour de dispositifs pensés pour un seul usager : exclusion des proches et lutte pour l'interface.",
  },
  {
    id: "help",
    value: "0",
    title: "Appel à l'aide",
    text: "Aucun visiteur n'a sollicité d'aide : face à la difficulté, ils préfèrent abandonner. Le déclaratif positif masque cette réalité.",
  },
];

// --- Onglet 3 : heatmap des frictions par outil (relevé terrain) ---
export const HEATMAP_TYPES = [
  { id: "ragetap", label: "Rage Tap" },
  { id: "disorientation", label: "Désorientation" },
  { id: "zapping", label: "Zapping" },
  { id: "help", label: "Appel à l'aide" },
  { id: "control", label: "Conflit" },
  { id: "exclusion", label: "Exclusion" },
  { id: "jam", label: "Embouteillage" },
];

// Valeurs dans l'ordre de HEATMAP_TYPES. TOOL-013 n'a pas été observé.
export const HEATMAP_TOOLS = [
  { id: "TOOL-001", values: [0, 0, 5, 0, 0, 0, 0] },
  { id: "TOOL-002", values: [0, 0, 2, 0, 0, 0, 0] },
  { id: "TOOL-003", values: [0, 0, 2, 0, 0, 0, 0] },
  { id: "TOOL-004", values: [0, 1, 1, 0, 0, 0, 0] },
  { id: "TOOL-005", values: [0, 1, 0, 0, 0, 0, 0] },
  { id: "TOOL-006", values: [0, 0, 1, 0, 0, 0, 0] },
  { id: "TOOL-007", values: [0, 1, 2, 0, 0, 0, 0] },
  { id: "TOOL-008", values: [1, 3, 3, 0, 2, 3, 0], hotspot: true },
  { id: "TOOL-009", values: [3, 3, 7, 0, 7, 3, 2], hotspot: true },
  { id: "TOOL-010", values: [0, 2, 0, 0, 0, 0, 0] },
  { id: "TOOL-011", values: [0, 2, 3, 0, 2, 2, 0] },
  { id: "TOOL-012", values: [1, 1, 1, 0, 2, 0, 0] },
  { id: "TOOL-014", values: [0, 1, 0, 0, 0, 0, 0] },
  { id: "TOOL-015", values: [1, 1, 1, 0, 1, 1, 1] },
];

export const HEATMAP_NOTE =
  "TOOL-008 et TOOL-009 (écrans de simulation robotique) concentrent les frictions : prévus pour un usage individuel, ils cristallisent l'attention des groupes et créent des embouteillages physiques.";

export const ACM_PROFILES = [
  {
    id: "group",
    title: "Profil « Groupe / Famille »",
    approach: "Fonce",
    figure: { value: "21", label: "abandons rapides en contexte de groupe" },
    text: "Forte attraction initiale, mais cristallisation autour d'écrans mono-utilisateurs (TOOL-008 et TOOL-009, simulateurs robotiques). Les conflits de contrôle et l'exclusion des proches mènent à l'abandon.",
    associated: ["Zapping", "Conflit de contrôle", "Format groupe"],
  },
  {
    id: "solo",
    title: "Profil « Visiteur Solo »",
    approach: "Hésite",
    figure: { value: "↓", label: "conflit social, ↑ désorientation" },
    text: "Approche plus hésitante et moindre conflit social, mais forte exposition à la désorientation visuelle face à la complexité des interfaces, qui met fin prématurément à l'interaction.",
    associated: ["Désorientation", "Format solo", "Pas de zapping"],
  },
];

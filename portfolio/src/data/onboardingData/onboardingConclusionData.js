// Section 4 : conclusion & perspectives.

export const CONCLUSION = {
  message:
    "Partir d'un MVP déployable de bout en bout, puis investir là où se joue la qualité : le contexte injecté au LLM.",
  text: "En novembre 2026, l'extraction fidèle à la structure documentaire et le chunking hiérarchique contextualisé ont renforcé la pertinence des réponses, tandis que l'API et la boîte à outils ont ouvert l'architecture à des usages réutilisables pour Oriame et Ezytail.",
};

export const NEXT_STEPS = [
  {
    id: "vector-db",
    title: "Base vectorielle dédiée",
    text: "Passer de l'index JSON local à une base vectorielle pour tenir la montée en volume.",
  },
  {
    id: "security",
    title: "Sécurisation en production",
    text: "Contrôle fin des accès et restriction de CORS aux clients autorisés.",
  },
  {
    id: "tools",
    title: "Enrichir le hub d'outils",
    text: "Ajouter de nouveaux outils accessibles depuis `/tools` autour de l'agent.",
  },
];

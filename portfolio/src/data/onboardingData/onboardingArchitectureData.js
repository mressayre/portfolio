// Section 3 : découplage API / Frontend / Déploiement.
// `flow` = petit schéma de communication affiché sous forme de chaîne de nœuds.

export const ARCHITECTURE_TABS = [
  {
    id: "api",
    label: "API FastAPI",
    title: "Onboarding Reflex API",
    summary:
      "La logique IA est centralisée dans des services REST modulaires, consommables par n'importe quel client web.",
    flow: ["Client web", "CORSMiddleware", "Routeurs", "Pipeline RAG & agents"],
    items: [
      { title: "3 routeurs", text: "`chat_router` pour l'agent, `doc_router` pour les documents, `tool_router` pour la boîte à outils." },
      { title: "Captures extraites", text: "Images issues de l'extraction servies via `/images_extraites` (`StaticFiles`)." },
      { title: "Ouverture", text: "`CORSMiddleware` active la consommation par des clients web externes." },
    ],
  },
  {
    id: "front",
    label: "Frontend React & Boîte à outils",
    title: "Une interface, deux usages",
    summary:
      "Une application `react-router-dom` avec un `Layout` commun, où la boîte à outils et l'agent cohabitent.",
    flow: ["Layout", "/tools · ToolsList", "/agent/rfx · AgentChat", "API"],
    items: [
      {
        title: "/tools · ToolsList",
        text: "Hub d'outils dynamiques branché sur `getTools(searchQuery)`, recherche par paramètre d'URL (`?q=`), états de chargement et de résultats vides, redirection vers chaque outil.",
      },
      {
        title: "/agent/rfx · AgentChat",
        text: "Interface conversationnelle avec barre latérale (`createConversation`, `getConversations`, `getMessages`), réponses rendues en Markdown (`ReactMarkdown`) et envoi asynchrone (`sendMessage`).",
      },
    ],
  },
  {
    id: "deploy",
    label: "Déploiement & Fiabilité",
    title: "Déployable et robuste à l'ingestion",
    summary:
      "Le MVP était déployable dès la V1, et l'ingestion est conçue pour qu'un document problématique ne bloque pas tout le lot.",
    flow: ["Dockerfile", "python:3.11-slim", "Port 8501", "streamlit"],
    items: [
      { title: "Conteneurisation V1", text: "Dockerfile complet : `python:3.11-slim`, installation des dépendances, exposition du port `8501`, lancement de `streamlit`." },
      { title: "Journalisation", text: "Ingestion journalisée étape par étape pour suivre le traitement de chaque lot." },
      { title: "Isolation des erreurs", text: "Erreurs capturées fichier par fichier (`erreurs`, `traceback`) : un fichier en échec est signalé, les autres continuent." },
    ],
  },
];

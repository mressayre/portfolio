// Section 1 : en-tête, chiffres clés et parcours d'itération V1 → V2.
// Les segments entre `backticks` sont affichés comme des pastilles de code.

export const HERO_BADGES = [
  { id: "ai", label: "Ingénierie IA", variant: "brand" },
  { id: "rag", label: "RAG & Agents", variant: "brand" },
  { id: "archi", label: "Architecture Logicielle", variant: "brand" },
  { id: "context", label: "Oriame × Ezytail", variant: "sample" },
];

export const HERO_CONTENT = {
  title: "Onboarding App : d'un MVP RAG conteneurisé à une architecture modulaire",
  subtitle:
    "Un assistant RAG et un tuteur d'onboarding interactif pour aider des professionnels à monter en compétences sur des logiciels métiers complexes. Conçu en juillet 2026 comme un MVP entièrement conteneurisé, le projet a évolué en novembre 2026 avec Oriame, pour Ezytail : extraction fidèle à la structure des documents, chunking hiérarchique contextualisé, API FastAPI et interface React.",
};

export const INTRO_KPIS = [
  {
    id: "cycles",
    value: "2 cycles",
    label: "d'itération",
    detail: "V1 en juillet 2026, V2 en novembre 2026 avec Oriame & Ezytail",
  },
  {
    id: "modes",
    value: "2 modes",
    label: "d'usage",
    detail: "Q&R documentaire ancré dans le contexte, et coaching d'onboarding (MODOPIA BIV13 : 6 modes, garde-fous pédagogiques)",
  },
  {
    id: "layers",
    value: "4 briques",
    label: "découplées",
    detail: "Pipeline d'ingestion, API REST FastAPI, front React, Dockerfile prêt au déploiement",
  },
];

export const VERSIONS = [
  {
    id: "v1",
    tab: "V1 · Juillet 2026",
    title: "MVP autonome & conteneurisé",
    intent:
      "Livrer de bout en bout un assistant utilisable : ingestion des documents, recherche sémantique, deux agents et déploiement Docker.",
    choices: [
      "Pipeline d'ingestion complet (`main_ingest.py`) vers `vector_store.json` : nettoyage Unicode/HTML/espaces, découpage récursif (`chunk_recursif`), vectorisation batch avec `text-embedding-3-small`.",
      "Application Streamlit (`app.py`) à accès protégé : navigation Accueil / Onboarding / Q&R, recherche par similarité cosinus (`top_k=3`).",
      "Deux agents : `ask_qa_agent` pour le Q&R et `ask_onboarding_agent` orchestré par un graphe LangGraph.",
      "Déploiement via un Dockerfile (`python:3.11-slim`, port `8501`).",
    ],
    limits:
      "Découpage aveugle à la structure des documents, logique couplée à l'interface Streamlit, index JSON local.",
  },
  {
    id: "v2",
    tab: "V2 · Novembre 2026",
    title: "Oriame & Ezytail : agent + boîte à outils",
    intent:
      "Répondre à un nouveau besoin d'agent et pré-maquetter en parallèle une application boîte à outils (`ToolsList`, `/tools`).",
    choices: [
      "Extraction refondue : détection typographique et couleur des titres sur PDF (`PyMuPDF`/`fitz`), tableaux et styles `.docx` structurés, export des images extraites.",
      "Chunking sémantique parent-enfant (`MarkdownHeaderTextSplitter` + `RecursiveCharacterTextSplitter`) avec rappel des titres en tête de chunk.",
      "Logique exposée par une API FastAPI (`chat_router`, `doc_router`, `tool_router`, `/images_extraites`, CORS).",
      "Interface React (`BrowserRouter`, `AgentChat`, `ToolsList`) consommant l'API.",
    ],
    limits:
      "Adresse la perte de contexte au retrieval et le couplage front/back : la logique IA devient réutilisable par plusieurs clients.",
  },
];

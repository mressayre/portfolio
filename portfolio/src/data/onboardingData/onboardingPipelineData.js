// Section 2 : pipeline RAG en 4 étapes, comparaison V1 / V2.
// Les segments entre `backticks` sont affichés comme des pastilles de code.

export const PIPELINE_STEPS = [
  {
    id: "extraction",
    step: 1,
    label: "Extraction",
    title: "Extraction multi-modalités & mise en page",
    v1: {
      summary: "Un extracteur par format, et la vision pour les schémas.",
      points: [
        "Extracteurs dédiés : `txt`, `md`, `docx`, `pdf` via `PdfReader`, `pptx`, `xlsx`/`csv`, `html` via `trafilatura`, transcriptions `.srt`, métadonnées vidéo.",
        "Description des images et schémas de procédure par `gpt-4o-mini` (`extraire_image_description`).",
      ],
    },
    v2: {
      summary: "Une extraction qui reconstruit la structure du document.",
      points: [
        "PDF via `fitz` : tri topographique des blocs (haut → bas, gauche → droite) et filtrage des marges (`0.08` à `0.92` de la hauteur).",
        "Taille de corps dominante estimée (`Counter`), titres `##` détectés par couleur bleue (`est_bleu`), taille, gras ou numérotation, et extraction des images.",
        "DOCX parcouru dans l'ordre : paragraphes, tableaux (1 colonne, étapes numérotées, paires `en-tête : valeur`) et images (`DrawingML` / `VML`), styles de titres mappés en `#`, `##`, `###`.",
      ],
    },
    keys: ["fitz", "est_bleu", "0.08 – 0.92", "DrawingML / VML"],
  },
  {
    id: "chunking",
    step: 2,
    label: "Nettoyage & Chunking",
    title: "Nettoyage & chunking hiérarchique",
    shared:
      "Nettoyage commun (`cleaning.py`) : normalisation Unicode `NFC`, suppression des balises HTML et caractères invisibles, normalisation des espaces et lignes vides.",
    v1: {
      summary: "Un découpage récursif, indépendant de la structure.",
      points: [
        "`chunk_recursif` avec séparateurs `\\n\\n`, `\\n`, espace puis caractère, et recouvrement.",
        "Génération d'identifiants `chunk_id`.",
      ],
    },
    v2: {
      summary: "Des chunks parents-enfants qui gardent leur contexte.",
      points: [
        "`process_chunking` : découpage sémantique par titres Markdown (`#`, `##`, `###`) pour créer les parents.",
        "Découpage enfant avec `chunk_size=1200` et `chunk_overlap=200`.",
        "Injection du préfixe hiérarchique `Document | Section | Sous-section` et des métadonnées globales dans chaque chunk, pour ne pas perdre le contexte au retrieval.",
      ],
    },
    keys: ["NFC", "chunk_size=1200", "chunk_overlap=200", "Document | Section | Sous-section"],
  },
  {
    id: "retrieval",
    step: 3,
    label: "Embeddings & Retrieval",
    title: "Vectorisation & recherche vectorielle",
    shared:
      "Brique stable entre les deux versions : ce sont les chunks qui changent, et donc la qualité du contexte retrouvé.",
    v1: {
      summary: "Vectorisation et recherche simples, sans dépendance externe.",
      points: [
        "Vectorisation par lot (`encode_batch`) avec `text-embedding-3-small`.",
        "Stockage JSON dans `vector_store.json`.",
        "Recherche par similarité cosinus (`similarite_cosinus`, `chercher_contexte`) sur les `top_k` chunks les plus proches.",
      ],
    },
    v2: {
      summary: "Même mécanique, mais des chunks enrichis de leur hiérarchie.",
      points: [
        "Chaque chunk embarque son préfixe `Document | Section | Sous-section` : la similarité porte aussi sur le contexte du passage.",
        "Index toujours local (`vector_store.json`), identifié comme prochaine étape d'évolution.",
      ],
    },
    keys: ["text-embedding-3-small", "encode_batch", "top_k=3", "similarite_cosinus"],
  },
  {
    id: "agents",
    step: 4,
    label: "Orchestration & Garde-fous",
    title: "Agents, graphe & garde-fous métier",
    shared:
      "Réponses ancrées strictement sur le contexte documentaire (`gpt-4o-mini`, `temperature=0.3` dans le graphe) : l'agent signale ce qui est absent ou à faire valider par un responsable.",
    graph: ["retrieve", "coach", "END"],
    modesTitle: "MODOPIA BIV13 · 6 modes d'accompagnement",
    modes: [
      "Découverte complète",
      "Explication d'une étape",
      "Révision rapide",
      "Quiz",
      "Mise en situation",
      "Préparation à la première série",
    ],
    guardrails: [
      "Toujours conclure par une question",
      "Posture non culpabilisante",
      "Aucune certification d'autonomie",
    ],
    keys: ["StateGraph", "gpt-4o-mini", "temperature=0.3"],
  },
];

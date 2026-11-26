export const ORIAME_RESEARCH_DATA = {
  sectionTitle: "Ce que le terrain et la recherche ont révélé",
  sectionSubtitle:
    "Croiser l'analyse du marché, les entretiens terrain et les profils d'utilisateurs pour éviter la surcharge cognitive.",
  keyFindings: [
    {
      id: "benchmark",
      metric: "64 solutions",
      label: "Benchmark LMS & CMS",
      icon: "layers",
      explanation:
        "Une cartographie de plateformes de formation et de coaching montrant des outils cloisonnés et l'absence de boucle OODA terrain."
    },
    {
      id: "context-levels",
      metric: "3 niveaux",
      label: "Contextes d'orientation",
      icon: "compass",
      explanation:
        "Contexte fonctionnel, infrastructure et quotidien identifiés lors d'entretiens d'incidents pour orienter sans noyer sous l'infobésité."
    }
  ],
  personas: [
    {
      id: "jean-christophe",
      name: "Jean-Christophe",
      role: "Pilote Stratégique",
      // Image d'illustration / portrait à remplacer par ta propre image
      avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80",
      avatarAlt: "Portrait illustrant Jean-Christophe, Pilote Stratégique",
      goal: "Piloter la trajectoire de transformation en temps réel sans tomber dans la micro-gestion.",
      friction: "Infobésité, incertitudes et besoin de comprendre le « pourquoi » avant de valider une reco IA.",
      interfaceNeed: "Vue épurée avec graphiques clairs (courbes, zones de chaleur) et explication des recommandations."
    },
    {
      id: "sarah",
      name: "Sarah",
      role: "Orchestratrice",
      // Image d'illustration / portrait à remplacer par ta propre image
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
      avatarAlt: "Portrait illustrant Sarah, Orchestratrice de transformation",
      goal: "Suivre l'avancement des tâches et l'acculturation des équipes dans un cadre hybride.",
      friction: "Dispersion des informations et nécessité de garantir la traçabilité et l'éthique.",
      interfaceNeed: "Vues centralisées type Kanban, suivi d'avancement et repères de conformité/charte."
    },
    {
      id: "lucas",
      name: "Lucas",
      role: "Opérationnel",
      // Image d'illustration / portrait à remplacer par ta propre image
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
      avatarAlt: "Portrait illustrant Lucas, Opérationnel sur le terrain",
      goal: "Agir vite et résoudre des problèmes concrets sous forte contrainte de temps sur le terrain.",
      friction: "Saturation sensorielle, alarmes et difficulté à transposer la théorie dans l'urgence.",
      interfaceNeed: "Filtrage du bruit, guides courts, checklists d'action et aide contextuelle mobile/vocale."
    }
  ]
};
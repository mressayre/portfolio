export const ORIAME_OODA_DATA = {
  sectionTitle: "Le cœur du design : la boucle OODA augmentée",
  sectionLead:
    "Inspirée de John Boyd, l'interface ne force pas un tunnel linéaire : elle encadre chaque étape cognitive (Observer, Orienter, Décider, Agir) tout en autorisant les retours d'affinage perceptif et en préservant la mémoire de travail.",
  steps: [
    {
      id: "observe",
      code: "O",
      number: "01",
      label: "Observer",
      subtitle: "Le Miroir de l'Activité",
      uxNote: "Capturer les signaux terrain sans bruit et épingler les faits clés dans la mémoire de travail.",
      signals: [
        {
          id: "sig-1",
          tag: "Terrain · Excel",
          text: "45 min passées sur la consolidation manuelle hebdomadaire",
          detail: "Temps réel : 45 min vs cible post-formation : 12 min (3 copier-coller répétitifs détectés)."
        },
        {
          id: "sig-2",
          tag: "Formation · Module 2",
          text: "Score quiz prompting : 85 %, mais 0 prompt sauvegardé en situation réelle",
          detail: "Écart entre compréhension théorique validée et mise en pratique inter-session."
        },
        {
          id: "sig-3",
          tag: "Alerte Cognitive",
          text: "2 requêtes IA générées sans relecture humaine sur le dernier livrable",
          detail: "Signal faible de substitution cognitive : risque d'atrophie de la procéduralisation."
        }
      ]
    },
    {
      id: "orient",
      code: "O",
      number: "02",
      label: "Orienter",
      subtitle: "Le Processeur Cognitif",
      uxNote: "Croiser les signaux avec les modèles d'apprentissage (charge cognitive, ZPD) et affiner si besoin.",
      weather: "Vigilance modérée — Risque de délégation passive",
      diagnosis:
        "Le concept théorique est acquis, mais la pression temporelle pousse à utiliser l'IA en substitution plutôt qu'en étayage.",
      cognitiveInsight:
        "Modèle Tricot / Vygotski : décomposer la tâche en 3 micro-étapes pour rester dans la Zone Proximale de Développement."
    },
    {
      id: "decide",
      code: "D",
      number: "03",
      label: "Décider",
      subtitle: "Le Laboratoire de Stratégie",
      uxNote: "Comparer des scénarios projetés avant d'engager des ressources sur le terrain.",
      scenarios: [
        {
          id: "augmented",
          badge: "Recommandé · Symbiotique",
          title: "Assistant Structuré + Validation Humaine",
          reliability: 94,
          cognitiveLoad: "Faible",
          steps: [
            "Cadrer les règles métier avant toute requête IA",
            "Générer un brouillon structuré via l'Agent ORIAME",
            "Contrôler les anomalies sur 3 points clés",
            "Exporter vers le tableau de bord d'équipe"
          ]
        },
        {
          id: "classic",
          badge: "Classique · Manuel",
          title: "Traitement Manuel Sans Étayage IA",
          reliability: 78,
          cognitiveLoad: "Élevée",
          steps: [
            "Collecter manuellement les fichiers sources",
            "Vérifier ligne par ligne sans modèle",
            "Rédiger la synthèse à partir de zéro",
            "Envoyer par mail sans traçabilité"
          ]
        }
      ]
    },
    {
      id: "act",
      code: "A",
      number: "04",
      label: "Agir",
      subtitle: "Le Terrain de Réalisation",
      uxNote: "Réduire la friction entre la décision et l'acte grâce au découpage (chunking) et aux ponts outils.",
      checklist: [
        { id: "task-1", label: "Ouvrir le template de cadrage ORIAME (2 min)" },
        { id: "task-2", label: "Exécuter le prompt validé sur l'échantillon Excel" },
        { id: "task-3", label: "Valider les 3 points de contrôle avant partage" }
      ],
      launchpad: ["Cours Moodle · Module 2", "Agent Prompting ORIAME", "Canal Teams Équipe"]
    }
  ]
};
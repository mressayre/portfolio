export const ORIAME_ARCHITECTURE_DATA = {
  sectionTitle: "Coulisses techniques, sécurité & accessibilité",
  transitionText:
    "Derrière l'interface OODA, l'enjeu a été de bâtir une architecture cloud fiable sur Microsoft Azure sans alourdir le MVP ni exposer les données sensibles.",
  accessibilityNote:
    "Conçue selon les principes POUR (WCAG / RGAA) : contrastes contrôlés, navigation clavier, attributs ARIA sur les contenus dynamiques et absence de texte justifié pour faciliter la lecture.",
  nodes: [
    {
      id: "frontend-azure",
      label: "Front-end (Azure)",
      layer: "Interface & Accès",
      summary:
        "Interface web (React / Next.js et vues Apprenant / Admin) déployée sur Azure avec accès public contrôlé.",
      exchanges:
        "Envoie les requêtes authentifiées vers l'API et restitue les vues adaptées au rôle (Apprenant / Admin) et aux phases OODA.",
      fieldNote:
        "Séparation claire entre l'affichage des phases et les données dynamiques afin de garder une interface sobre et lisible."
    },
    {
      id: "api-azure",
      label: "API / App Service",
      layer: "Logique Métier",
      summary:
        "Serveur applicatif (Node.js / FastAPI / Flask selon les briques) hébergé sur Azure App Service (plan B1 en West Europe).",
      exchanges:
        "Reçoit les appels du front, orchestre la logique métier et les requêtes vers Azure SQL tout en lisant les secrets de configuration.",
      fieldNote:
        "Résolution d'un bug SQL (42S22) lors de l'authentification en corrigeant la jointure entre Utilisateurs et Roles (libelle_role)."
    },
    {
      id: "azure-function-cicd",
      label: "Fonction Azure & CI/CD",
      layer: "Automatisation & Intégration",
      summary:
        "Intégration continue et traitements automatisés articulés autour de GitHub / Azure et d'une Fonction Azure.",
      exchanges:
        "Déclenche les mises à jour et tâches asynchrones sans immobiliser un serveur en continu, avec déploiement maîtrisé.",
      fieldNote:
        "Démarrage en déploiement manuel pour stabiliser les routes et l'arborescence avant d'automatiser le flux continu."
    },
    {
      id: "azure-keyvault",
      label: "Azure Key Vault",
      layer: "Secrets & Clés API",
      summary:
        "Coffre-fort dédié au stockage sécurisé des clés API, chaînes de connexion et secrets d'environnement.",
      exchanges:
        "Fournit les secrets aux services autorisés sans jamais exposer de mots de passe ou clés en clair dans le code source.",
      fieldNote:
        "Association avec des variables d'environnement et balises Azure (Projet / Environnement) pour la sécurité et le suivi des coûts."
    },
    {
      id: "azure-sql",
      label: "Base Azure SQL",
      layer: "Données & Traçabilité",
      summary:
        "Base relationnelle managée sur Azure centralisant utilisateurs, rôles, formations, sessions et traces de parcours.",
      exchanges:
        "Échange des données structurées avec l'API via des requêtes filtrées et un modèle conceptuel revu (NVARCHAR(MAX), retrait des colonnes AppSheet).",
      fieldNote:
        "Protégée par pare-feu (blocage par défaut hors IP/ressources autorisées) et chiffrement des données au repos (TDE)."
    }
  ],
  mindmapBranches: [
    {
      id: "cloud-deploy",
      title: "Cloud & Déploiement Azure",
      points: [
        "Front-end et API hébergés sur Azure (région West Europe)",
        "Fonction Azure et intégration continue pour l'automatisation",
        "Balises de ressources pour indexer le projet et les coûts"
      ]
    },
    {
      id: "security-secrets",
      title: "Secrets, Réseau & Rigueur",
      points: [
        "Clés API et secrets centralisés dans Azure Key Vault",
        "Pare-feu SQL restrictif et chiffrement des données au repos (TDE)",
        "Isolement des environnements et validation des jointures SQL"
      ]
    },
    {
      id: "data-sobriety",
      title: "Données & Sobriété IA",
      points: [
        "Refonte du modèle de données aligné sur les besoins terrain",
        "Requêtes ciblées et formats légers (JSON / RAG) pour limiter les tokens",
        "Approche modérée évitant les architectures lourdes dès le MVP"
      ]
    },
    {
      id: "a11y-pour",
      title: "Accessibilité (WCAG / RGAA)",
      points: [
        "Respect des principes POUR : contrastes et navigation clavier",
        "Attributs ARIA sur les zones dynamiques et absence de texte justifié",
        "Confort de lecture pensé pour les profils dyslexiques et à forte charge"
      ]
    }
  ]
};
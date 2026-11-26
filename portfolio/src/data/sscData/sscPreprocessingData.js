export const PIPELINE_STAGES = [
  {
    id: "hrv-cleaning",
    step: "01",
    modality: "HRV",
    title: "Prétraitement du signal HRV",
    summary:
      "Nettoyage des intervalles inter-battements / signaux cardiaques, détection d'artefacts et préparation des fenêtres d'analyse.",
    files: [
      { name: "hrv_preprocessing.py", kind: "Script", note: "Filtrage des artefacts et extraction des métriques HRV" },
      { name: "hrv_cleaned_sessions.csv", kind: "Dataset", note: "Métriques HRV validées par sujet et condition" },
    ],
    keyTakeaway: "Garantit la fiabilité des indicateurs autonomes avant corrélation avec le comportement oculaire.",
  },
  {
    id: "gaze-worn",
    step: "02",
    modality: "Eye-Tracker",
    title: "Vérification du port et validité du regard",
    summary:
      "Contrôle du port effectif de l'équipement et de la validité des mesures oculaires dès l'entrée du pipeline.",
    files: [
      { name: "clean_gaze_worn", kind: "Règle / Filtre", note: "Exclusion des segments où le regard n'est pas porté ou invalide" },
      { name: "eyetracker_raw_log.csv", kind: "Dataset", note: "Enregistrements bruts du capteur oculaire" },
    ],
    keyTakeaway: "Évite d'analyser des instants où le capteur perd le suivi oculaire.",
  },
  {
    id: "invalid-events",
    step: "03",
    modality: "Eye-Tracker",
    title: "Filtrage des fixations, saccades et clignements invalides",
    summary:
      "Suppression des événements oculomoteurs non conformes détectés lors du suivi.",
    files: [
      { name: "clean_fixations_invalid", kind: "Filtre", note: "Nettoyage des fixations invalides" },
      { name: "clean_saccades_invalid", kind: "Filtre", note: "Nettoyage des saccades invalides" },
      { name: "clean_blinks_invalid", kind: "Filtre", note: "Nettoyage des clignements invalides" },
    ],
    keyTakeaway: "Isole les comportements visuels exploitables pour l'étude SSC.",
  },
  {
    id: "outliers",
    step: "04",
    modality: "Eye-Tracker",
    title: "Suppression des valeurs aberrantes (individuelles & globales)",
    summary:
      "Détection et retrait des valeurs extrêmes locales (par sujet/session) et globales sur fixations, saccades et clignements.",
    files: [
      { name: "outliers_gaze_events.py", kind: "Script", note: "Filtrage des outliers individuels et globaux" },
      { name: "rejection_rates_summary.csv", kind: "Dataset", note: "Pourcentages rejetés par sujet (AVEC vs SANS)" },
    ],
    keyTakeaway: "Empêche quelques valeurs extrêmes de fausser les moyennes et comparaisons.",
  },
  {
    id: "imu-signals",
    step: "05",
    modality: "IMU / Capteurs",
    title: "Traitement des signaux inertiels (accélération & roulis)",
    summary:
      "Conditionnement des signaux de mouvement pour contextualiser les variations oculaires et physiologiques.",
    files: [
      { name: "clean_imu_acceleration", kind: "Signal", note: "Accélération inertielle nettoyée" },
      { name: "clean_imu_roll", kind: "Signal", note: "Angle de roulis (roll) nettoyé" },
    ],
    keyTakeaway: "Permet de distinguer l'activité motrice des signaux d'intérêt.",
  },
];

export const REJECTION_BY_SUBJECT = [
  { subject: "Sujet 1", withCondition: 0.99, withoutCondition: 4.41 },
  { subject: "Sujet 2", withCondition: 73.24, withoutCondition: 13.04 },
  { subject: "Sujet 3", withCondition: 2.68, withoutCondition: 0.93 },
  { subject: "Sujet 4", withCondition: 5.44, withoutCondition: 0.05 },
  { subject: "Sujet 5", withCondition: 5.85, withoutCondition: 0.95 },
];

export const QUALITY_CHARTS = [
  {
    id: "chart-1",
    file: "image_2734da.jpg",
    src: "image_2734da.jpg",
    title: "Visualisation qualité #1",
    modality: "HRV",
    caption: "Contrôle de la qualité du signal / prétraitement HRV.",
  },
  {
    id: "chart-2",
    file: "image_2734df.jpg",
    src: "image_2734df.jpg",
    title: "Visualisation qualité #2",
    modality: "HRV",
    caption: "Suivi du nettoyage et de la stabilité des mesures HRV.",
  },
  {
    id: "chart-3",
    file: "image_2734fc.jpg",
    src: "image_2734fc.jpg",
    title: "Visualisation qualité #3",
    modality: "HRV",
    caption: "Vérification de la distribution des métriques HRV retenues.",
  },
  {
    id: "chart-4",
    file: "image_2786b7.png",
    src: "image_2786b7.png",
    title: "Visualisation qualité #4",
    modality: "Eye-Tracker",
    caption: "Évaluation de la qualité / rejet des données Eye-Tracker.",
  },
  {
    id: "chart-5",
    file: "image_2786d8.png",
    src: "image_2786d8.png",
    title: "Visualisation qualité #5",
    modality: "Eye-Tracker",
    caption: "Analyse des événements oculaires après filtrage.",
  },
  {
    id: "chart-6",
    file: "image_278734.png",
    src: "image_278734.png",
    title: "Visualisation qualité #6",
    modality: "Eye-Tracker",
    caption: "Contrôle de la couverture et de la validité des données oculaires.",
  },
  {
    id: "chart-7",
    file: "image_278757.png",
    src: "image_278757.png",
    title: "Visualisation qualité #7",
    modality: "Eye-Tracker",
    caption: "Comparaison de la qualité des données selon les conditions.",
  },
  {
    id: "chart-8",
    file: "image_278794.png",
    src: "image_278794.png",
    title: "Visualisation qualité #8",
    modality: "Eye-Tracker",
    caption: "Synthèse visuelle de la qualité des données Eye-Tracker.",
  },
];
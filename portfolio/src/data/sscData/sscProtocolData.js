// Mindmap du protocole expérimental SSC.
// `position` = coordonnées (en %) du nœud de branche dans le canevas desktop.

export const PROTOCOL_CENTER = {
  title: "Protocole intra-sujets",
  subtitle: "N = 6 pilotes",
};

export const COUNTERBALANCING = {
  label: "Contrebalancement",
  description:
    "L'ordre des conditions est inversé d'un pilote à l'autre pour neutraliser l'effet d'apprentissage et d'habituation.",
  groups: [
    { id: "a", share: "50 %", order: ["Vocal", "SSC"] },
    { id: "b", share: "50 %", order: ["SSC", "Vocal"] },
  ],
};

export const PROTOCOL_BRANCHES = [
  {
    id: "env",
    title: "Environnement & Matériel",
    position: { x: 16, y: 20 },
    nodes: [
      {
        id: "simulator",
        label: "Simulateur",
        details: ["Cockpit Cessna installé à l'ENSC", "Logiciel Microsoft Flight Simulator", "Départ et arrivée à Carcassonne (LFMK)"],
      },
      {
        id: "ssc-device",
        label: "Dispositif SSC (test)",
        details: [
          "Tablette tactile Siilent Sky Connect : messages ATC écrits et pictographiques",
          "Veste haptique : vibrations différenciées selon la criticité du message",
          "Serveur web ATC simulant les envois de la tour de contrôle",
        ],
      },
      {
        id: "sensors",
        label: "Capteurs physio",
        details: [
          "Lunettes eye-tracker Pupil Invisible : regard, fixations, saccades, clignements",
          "Ceinture cardiaque Polar H10 : intervalles R-R pour la HRV",
          "Enregistrement vidéo de chaque session pour l'analyse a posteriori",
        ],
      },
    ],
  },
  {
    id: "conditions",
    title: "2 conditions (~25 min / vol)",
    position: { x: 84, y: 20 },
    nodes: [
      {
        id: "vocal",
        label: "Contrôle (Vocal)",
        details: [
          "Échanges radio classiques à voix haute avec l'expérimentateur jouant la tour",
          "Expérimentateur hors du champ de vision du pilote",
          "Boucle Carcassonne ↔ Toulouse",
        ],
      },
      {
        id: "ssc",
        label: "Expérimentale (SSC)",
        details: [
          "Communication 100 % silencieuse : tablette + vibrations, aucun échange oral",
          "Messages envoyés depuis un poste ATC invisible pour le pilote",
          "Boucle Carcassonne ↔ Perpignan",
        ],
      },
      {
        id: "events",
        label: "Événements critiques",
        details: [
          "Changement de fréquence / de tour de contrôle en vol",
          "Remise des gaz à l'atterrissage",
          "Reprise de l'approche finale",
        ],
      },
    ],
  },
  {
    id: "session",
    title: "Déroulement d'une session",
    position: { x: 16, y: 80 },
    nodes: [
      {
        id: "briefing",
        label: "1. Accueil & Briefing",
        details: [
          "Consentement éclairé et questionnaire démographique",
          "Vol de familiarisation sur le simulateur",
          "Prise en main de la tablette et de la veste haptique",
        ],
      },
      {
        id: "flight-a",
        label: "2. Vol A",
        details: ["Équipement des capteurs", "Scénario 1", "Questionnaires à chaud : NASA-TLX & SART"],
      },
      {
        id: "flight-b",
        label: "3. Vol B",
        details: ["Équipement des capteurs", "Scénario 2", "Questionnaires à chaud : NASA-TLX & SART"],
      },
      {
        id: "debrief",
        label: "4. Débriefing",
        details: ["Questionnaire d'utilisabilité SUS", "Entretien semi-directif de 10 à 15 min"],
      },
    ],
  },
  {
    id: "metrics",
    title: "Métriques collectées",
    position: { x: 84, y: 80 },
    nodes: [
      {
        id: "workload",
        label: "Charge mentale",
        details: ["HRV : RMSSD, SDNN, ratio LF/HF", "Fréquence des clignements", "Score NASA-TLX"],
      },
      {
        id: "sa",
        label: "Conscience de la situation",
        details: ["Dynamique oculaire par phase de vol (fixations, saccades)", "Score SART : SA = U − (D − S)"],
      },
      {
        id: "usability",
        label: "Utilisabilité",
        details: ["Score SUS sur 100", "Comparé au seuil d'acceptabilité de 68 / 100"],
      },
    ],
  },
];

export const HERO_BADGES = [
  { id: "brand", label: "SSC × SII Nouvelle-Aquitaine", variant: "brand" },
  { id: "sample", label: "6 sujets chargés (S01–S06) · HRV n = 4 · Blink n = 3", variant: "sample" },
  { id: "protocol", label: "Vocal (Contrôle) vs SSC (Expérimental)", variant: "protocol" },
  { id: "stats", label: "Shapiro-Wilk · T-test / Wilcoxon · d de Cohen", variant: "stats" },
];

export const KPI_MODES = [
  { id: "vocal", label: "Vocal" },
  { id: "ssc", label: "SSC" },
  { id: "delta", label: "Écart (SSC − Vocal)" },
];

export const INTRO_KPIS = [
  {
    id: "rmssd",
    label: "RMSSD",
    unit: "ms",
    vocal: 27.946709,
    ssc: 26.184925,
    delta: -1.76,
    deltaFormatted: "-1.76 ms",
    statBadge: "n = 4 · p = 0.5375 (NS) · d = -0.27",
    description:
      "Variabilité cardiaque à court terme (tonus parasympathique) ; l'écart moyen (-1.76 ms) reste léger et variable selon les pilotes.",
    reliability:
      "Normalité validée (Shapiro p > 0.79), mais échantillon réduit (n = 4) et S02 hors plage (71.97 / 158.24 ms) isolé.",
  },
  {
    id: "sdnn",
    label: "SDNN",
    unit: "ms",
    vocal: 59.119688,
    ssc: 61.695337,
    delta: 2.58,
    deltaFormatted: "+2.58 ms",
    statBadge: "n = 4 · p = 0.6644 (NS) · d = +0.16",
    description:
      "Dispersion globale des intervalles RR ; légère hausse moyenne (+2.58 ms) avec dispersion accrue en SSC (std 19.96 vs 10.92 ms).",
    reliability:
      "Normalité OK (Shapiro p > 0.84), effet faible/non significatif sur ces 4 pilotes.",
  },
  {
    id: "blink",
    label: "Fréquence clignements",
    unit: "/min",
    vocal: 9.661104,
    ssc: 6.086837,
    delta: -3.57,
    deltaFormatted: "-3.57 /min",
    statBadge: "n = 3 · p = 0.0258 (*) · d = 6.46",
    description:
      "Rythme des clignements oculaires : baisse nette (-3.57 /min) en SSC chez S01, S03 et S04, cohérente avec une attention visuelle soutenue.",
    reliability:
      "Significatif (p < 0.05), mais calculé sur n = 3 pilotes complets (S02 et S05 en NaN) : taille d'effet élevée à interpréter avec prudence.",
  },
  {
    id: "tlx",
    label: "NASA-TLX Global",
    unit: "pts",
    vocal: 9.444,
    ssc: 8.111,
    delta: -1.33,
    deltaFormatted: "-1.33 pts",
    statBadge: "p = 0.4541 (NS) · d = -0.40 (Faible)",
    description:
      "Charge subjective globale légèrement plus faible en SSC (-1.33 pt), malgré une hausse marquée de la pression temporelle (12.0 vs 6.83) et de la frustration (8.17 vs 5.17).",
    reliability:
      "Score global non significatif (normalité OK), mais les sous-dimensions révèlent des contrastes utiles.",
  },
];
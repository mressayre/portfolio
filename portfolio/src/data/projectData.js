
import OriameProject from '../pages/projets/OriameProject.jsx'
import SscProject from '../pages/projets/SscProject.jsx'
import MuseumProject from '../pages/projets/MuseumProject.jsx'
import TriominosProject from '../pages/projets/TriominosProject.jsx'
import OnboardingProject from '../pages/projets/OnboardingProject.jsx'


export const project_data_list = [
  {
    id: 1,
    Component: OriameProject,
    slug: 'oriame',
    title: "ORIAME : Plateforme de Pilotage Augmenté par l'IA",
    category: "Stage de fin d'études | Orionis Consulting (B2B)",
    description: "Modélisation cognitive & UX, interface symbiotique calquée sur la boucle décisionnelle OODA, et intégration d'agents IA augmentés (RAG) avec architecture cloud sécurisée (Azure, Docker).",
    img_src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    Component: MuseumProject,
    slug: 'ux-musee-ia',
    title: "IA & Culture : Analyse de l'Expérience Muséale",
    category: "Étude d'opportunités & Recherche UX",
    description: "Observation in-situ et questionnaires pour évaluer l'intégration de l'IA. Identification des points de friction (zapping, désorientation) et définition des limites strictes (zéro hallucination, maintien de l'humain).",
    img_src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    Component: SscProject,
    slug: 'analyse-ssc',
    title: "Silent Sky Connect : Aéronautique & Ergonomie",
    category: "Évaluation Système Multimodal",
    description: "Évaluation d'un système de communication silencieuse en cockpit (tablette et veste haptique). Protocole sur simulateur Cessna avec eye-tracking, HRV et analyse psychométrique via NASA-TLX.",
    img_src: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    Component: TriominosProject,
    slug: 'triominos-inclusif',
    title: "Jeux pour tous : Re-conception Inclusive du Triominos",
    category: "Accessibilité & Facteurs Humains",
    description: "Combat contre l'isolement social des aînés. Tests in-situ avec simulateurs de vieillissement (vision, motricité, cognitif) et refonte ergonomique des pièces, contrastes et règles du jeu.",
    img_src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    title: "Octotune : User-Centered Design & Team Synergy",
    category: "Management & Direction de Projet",
    description: "Direction et conception d'une application de gestion pour un club de musique. Animation de focus groups, prototypage sur Figma et management agile en inter-promotions.",
    img_src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 6,
    title: "Donator's App : UX Design & Redistribution Solidaire",
    category: "Design Thinking & Mobile App",
    description: "Conception d'une application mobile connectant donateurs et banques alimentaires en Afrique du Sud. Prototypage haute-fidélité et charte graphique respectant les normes WCAG.",
    img_src: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 7,
    Component: OnboardingProject,
    slug: 'onboarding-rag',
    title: "Conversational Agent & Multi-Agent Onboarding",
    category: "IA Générative & Low-Code",
    description: "Automatisation et formation immersive via Microsoft Copilot Studio. Configuration multi-personas, ingénierie de prompts et traçabilité des arguments dans une base de données interne.",
    img_src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80'
  }
];
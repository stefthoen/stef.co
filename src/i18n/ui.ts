// Languages of the site and the short texts every page shares (header,
// menus). English is the default; Dutch and French have their own path.
export const LANGS = ["en", "nl", "fr"] as const

export type Lang = (typeof LANGS)[number]

const en = {
  langName: "English",
  nav: ["Services", "How I work", "Work", "Blog"],
  mainNav: "Main menu",
  cta: "Book a call",
  menu: "Menu",
  close: "Close",
  language: "Language",
  theme: "Theme",
  modes: {
    system: "System",
    light: "Day",
    dark: "Night",
  },
  place: "Morvan, France",
  description:
    "AI-first developer with more than 20 years of web apps. In your team, or I set up the same way of working for yours. Remote, from the Morvan in France.",
  aiTitle: "How I work with agents",
  case: {
    back: "← All work",
    role: "Role",
    team: "Team",
    period: "Period",
    tech: "Tech",
    short: "In short",
    more: "More work",
    previous: "Previous",
    next: "Next",
  },
}

// Typed after the English texts, so a text that is missing fails the check.
const nl: typeof en = {
  langName: "Nederlands",
  nav: ["Diensten", "Werkwijze", "Werk", "Blog"],
  mainNav: "Hoofdmenu",
  cta: "Plan een gesprek",
  menu: "Menu",
  close: "Sluiten",
  language: "Taal",
  theme: "Thema",
  modes: {
    system: "Systeem",
    light: "Dag",
    dark: "Nacht",
  },
  place: "Morvan, Frankrijk",
  description:
    "AI-first developer met meer dan 20 jaar webapps. In je team, of ik richt dezelfde werkwijze bij jullie in. Remote, vanuit de Morvan in Frankrijk.",
  aiTitle: "Hoe ik met agents werk",
  case: {
    back: "← Al het werk",
    role: "Rol",
    team: "Team",
    period: "Periode",
    tech: "Techniek",
    short: "In het kort",
    more: "Meer werk",
    previous: "Vorige",
    next: "Volgende",
  },
}

const fr: typeof en = {
  langName: "Français",
  nav: ["Services", "Méthode", "Projets", "Blog"],
  mainNav: "Menu principal",
  cta: "Prendre rendez-vous",
  menu: "Menu",
  close: "Fermer",
  language: "Langue",
  theme: "Thème",
  modes: {
    system: "Système",
    light: "Jour",
    dark: "Nuit",
  },
  place: "Morvan, France",
  description:
    "Développeur AI-first avec plus de 20 ans d’applications web. Dans votre équipe, ou je mets en place la même méthode chez vous. À distance, depuis le Morvan.",
  aiTitle: "Comment je travaille avec des agents",
  case: {
    back: "← Tous les projets",
    role: "Rôle",
    team: "Équipe",
    period: "Période",
    tech: "Technique",
    short: "En bref",
    more: "Plus de projets",
    previous: "Précédent",
    next: "Suivant",
  },
}

export const UI = { en, nl, fr }

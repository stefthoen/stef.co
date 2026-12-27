// The work on the homepage and the case pages, in three languages.
import type { Lang } from "../i18n/ui"

/**
 * One client is shown by its sector only, because it hasn't agreed to be
 * named. ADVISERS_NAME in a local .env (not in git) names it, for a build
 * to ask that client for permission. The path of the page never changes.
 */
const ADVISERS_NAME: string | undefined = import.meta.env.ADVISERS_NAME

export type CaseKey =
  "chessout" | "saas-for-financial-advisers" | "nerds" | "voys" | "quai" | "sdu"

export const CASE_ORDER: CaseKey[] = [
  "chessout",
  "saas-for-financial-advisers",
  "nerds",
  "voys",
  "quai",
  "sdu",
]

/** Vector logos; a client without one shows only its name. */
export const LOGOS: Record<CaseKey, string | null> = {
  chessout: "/logos/chessout.svg",
  "saas-for-financial-advisers": null,
  nerds: "/logos/nerds.svg",
  voys: "/logos/voys.svg",
  quai: "/logos/quai.svg",
  sdu: null,
}

export interface WorkRow {
  key: CaseKey
  year: string
  client: string
  summary: string
  before: string
  did: string
  result: string
}

const ROWS: Record<Lang, WorkRow[]> = {
  en: [
    {
      key: "chessout",
      year: "2026–now",
      client: "ChessOut",
      summary:
        "Lead. From nothing to an MVP in three months, in React and TypeScript.",
      before: "A startup with an idea and not a line of code yet.",
      did: "Since September 2026 I lead the build of the web app in React and TypeScript, test-first and with agents.",
      result:
        "From nothing to an MVP in three months. It goes live in January.",
    },
    {
      key: "saas-for-financial-advisers",
      year: "2026",
      client: "SaaS for financial advisers",
      summary: "AI features and a lot of business rules, built with agents.",
      before:
        "An existing multi-tenant Laravel platform that needed new features.",
      did: "From June to October 2026 I built features with a lot of business rules, and AI features, with Livewire and Filament. Several features at once, with agents, and tests and static analysis as the safety net.",
      result:
        "Version 1 launched. With agents I built several features at once.",
    },
    {
      key: "nerds",
      year: "2024–2025",
      client: "Nerds",
      summary:
        "Rebuilt the old helpdesk platform in Next.js, up to a pilot for investors.",
      before:
        "An old PHP platform for a helpdesk that also runs white-label for other companies.",
      did: "Led the rebuild in Next.js, React and Tailwind: an interface you drive with the keyboard, on top of one API for several ticketing systems. Introduced Scrum and coached a junior.",
      result: "A working pilot that Nerds took to investors.",
    },
    {
      key: "voys",
      year: "2022–2024",
      client: "Voys",
      summary:
        "Lead. Cleaned up a messy WordPress site, and a team of three that deploys without worry.",
      before:
        "A WordPress site that had grown messy over the years. Not everyone could deploy, and deploying was a chore.",
      did: "Moved everything to Roots, and lots of functionality out of the theme into separate plugins. A pipeline with GitLab CI, code reviews, feature flags and a design system in Storybook. Coached three developers.",
      result:
        "A codebase you can maintain again. A merge to main goes live without downtime, and everyone on the team can deploy safely.",
    },
    {
      key: "quai",
      year: "2018–2019",
      client: "Quai des Notaires",
      summary:
        "Project lead with teams in France and Romania: a slow Symfony app made faster, and a front-end in React.",
      before: "A Symfony app that was too slow.",
      did: "Analysed the performance and wrote down the improvements. Then made the front-end faster with the French and Romanian teams, with a React app on a Symfony API.",
      result: "The improvements on paper and a faster front-end.",
    },
    {
      key: "sdu",
      year: "2021",
      client: "Lefebvre Sdu",
      summary: "Rebuilt an Angular app in React and TypeScript on Next.js.",
      before: "A front-end in Angular and JavaScript.",
      did: "Led a Scrum team that rebuilt the app in React and TypeScript on Next.js, on top of the existing design system in Storybook.",
      result:
        "A React app in TypeScript, built on the design system that was already there.",
    },
  ],
  nl: [
    {
      key: "chessout",
      year: "2026–nu",
      client: "ChessOut",
      summary:
        "Lead. In drie maanden van niets naar een MVP, in React en TypeScript.",
      before: "Een startup met een idee en nog geen regel code.",
      did: "Sinds september 2026 leid ik de bouw van de webapp in React en TypeScript, test-first en met agents.",
      result:
        "In drie maanden van niets naar een MVP. Die gaat in januari live.",
    },
    {
      key: "saas-for-financial-advisers",
      year: "2026",
      client: "SaaS voor financieel adviseurs",
      summary: "AI-functies en veel bedrijfsregels, gebouwd met agents.",
      before:
        "Een bestaand multi-tenant Laravel-platform dat er nieuwe functies bij moest krijgen.",
      did: "Van juni tot oktober 2026 functies met veel bedrijfsregels en AI-functies gebouwd, met Livewire en Filament. Meerdere features tegelijk, met agents, en tests en statische analyse als vangnet.",
      result:
        "Versie 1 is gelanceerd. Met agents bouwde ik meerdere features tegelijk.",
    },
    {
      key: "nerds",
      year: "2024–2025",
      client: "Nerds",
      summary:
        "Het oude helpdeskplatform herbouwd in Next.js, met een pilot voor investeerders.",
      before:
        "Een oud PHP-platform voor een helpdesk die ook white-label werkt voor andere bedrijven.",
      did: "De herbouw geleid in Next.js, React en Tailwind: een interface die je met het toetsenbord bedient, bovenop één API voor meerdere ticketsystemen. Scrum ingevoerd en een junior begeleid.",
      result: "Een werkende pilot waarmee Nerds bij investeerders langs ging.",
    },
    {
      key: "voys",
      year: "2022–2024",
      client: "Voys",
      summary:
        "Lead. Een rommelige WordPress-site strak getrokken, en een team van drie dat durft te deployen.",
      before:
        "Een WordPress-site die in de loop der jaren rommelig was geworden. Niet iedereen kon deployen, en deployen was omslachtig.",
      did: "Alles overgezet naar Roots, veel functionaliteit uit het thema naar losse plugins, zo modulair mogelijk. Een pipeline met GitLab CI, code reviews, feature flags en een design system in Storybook. Drie developers begeleid.",
      result:
        "Een codebase die je weer kunt onderhouden. Een merge naar main gaat live zonder downtime, en iedereen in het team kan veilig live zetten.",
    },
    {
      key: "quai",
      year: "2018–2019",
      client: "Quai des Notaires",
      summary:
        "Projectleider met teams in Frankrijk en Roemenië: een trage Symfony-app sneller en een front-end in React.",
      before: "Een Symfony-app die te traag was.",
      did: "De performance geanalyseerd en de verbeterpunten vastgelegd. Daarna met de Franse en Roemeense teams de front-end sneller gemaakt, met een React-app tegen een Symfony-API.",
      result: "Verbeterpunten op papier en een snellere front-end.",
    },
    {
      key: "sdu",
      year: "2021",
      client: "Lefebvre Sdu",
      summary: "Een Angular-app omgebouwd naar React en TypeScript op Next.js.",
      before: "Een front-end in Angular en JavaScript.",
      did: "Een Scrum-team geleid dat de app ombouwde naar React en TypeScript op Next.js, bovenop het bestaande design system in Storybook.",
      result:
        "Een React-app in TypeScript, gebouwd op het design system dat er al lag.",
    },
  ],
  fr: [
    {
      key: "chessout",
      year: "2026–auj.",
      client: "ChessOut",
      summary:
        "Lead. D’une idée à un MVP en trois mois, en React et TypeScript.",
      before: "Une startup avec une idée et pas encore une ligne de code.",
      did: "Depuis septembre 2026, je dirige le développement de l’application web en React et TypeScript, avec les tests d’abord et avec des agents.",
      result: "De rien à un MVP en trois mois. Mise en ligne en janvier.",
    },
    {
      key: "saas-for-financial-advisers",
      year: "2026",
      client: "SaaS pour conseillers financiers",
      summary:
        "Fonctions IA et beaucoup de règles métier, construites avec des agents.",
      before:
        "Une plateforme Laravel multi-tenant existante qui avait besoin de nouvelles fonctions.",
      did: "De juin à octobre 2026, j’ai développé des fonctions avec beaucoup de règles métier et des fonctions IA, avec Livewire et Filament. Plusieurs à la fois, avec des agents, et des tests et l’analyse statique comme filet de sécurité.",
      result:
        "La version 1 est lancée. Avec des agents, j’ai développé plusieurs fonctions à la fois.",
    },
    {
      key: "nerds",
      year: "2024–2025",
      client: "Nerds",
      summary:
        "Refonte de l’ancienne plateforme de helpdesk en Next.js, jusqu’à un pilote pour les investisseurs.",
      before:
        "Une vieille plateforme PHP pour un helpdesk qui travaille aussi en marque blanche.",
      did: "Dirigé la refonte en Next.js, React et Tailwind : une interface qui se pilote au clavier, au-dessus d’une seule API pour plusieurs systèmes de tickets. Introduit Scrum et accompagné un junior.",
      result: "Un pilote qui marche, que Nerds a montré aux investisseurs.",
    },
    {
      key: "voys",
      year: "2022–2024",
      client: "Voys",
      summary:
        "Lead. Un site WordPress désordonné remis au propre, et une équipe de trois qui déploie sans stress.",
      before:
        "Un site WordPress devenu désordonné au fil des ans. Tout le monde ne pouvait pas déployer, et déployer était laborieux.",
      did: "Tout migré vers Roots, beaucoup de fonctionnalités sorties du thème vers des plugins séparés. Un pipeline avec GitLab CI, des revues de code, des feature flags et un design system dans Storybook. Trois développeurs accompagnés.",
      result:
        "Une base de code qu’on peut de nouveau maintenir. Un merge sur main part en production sans interruption, et toute l’équipe peut déployer en sécurité.",
    },
    {
      key: "quai",
      year: "2018–2019",
      client: "Quai des Notaires",
      summary:
        "Chef de projet avec des équipes en France et en Roumanie : une app Symfony lente accélérée, et un front-end en React.",
      before: "Une application Symfony trop lente.",
      did: "Analysé les performances et noté les améliorations. Ensuite, accéléré le front-end avec les équipes française et roumaine, avec une app React sur une API Symfony.",
      result: "Les améliorations sur papier et un front-end plus rapide.",
    },
    {
      key: "sdu",
      year: "2021",
      client: "Lefebvre Sdu",
      summary: "Une app Angular refaite en React et TypeScript sur Next.js.",
      before: "Un front-end en Angular et JavaScript.",
      did: "Dirigé une équipe Scrum qui a refait l’app en React et TypeScript sur Next.js, avec le design system existant dans Storybook.",
      result:
        "Une app React en TypeScript, construite sur le design system déjà en place.",
    },
  ],
}

export interface WorkItem extends WorkRow {
  logo: string | null
}

/** The rows of "Work", newest first. */
export function workRows(lang: Lang): WorkItem[] {
  return ROWS[lang].map((row) => ({
    ...row,
    client: clientName(row.key, row.client),
    logo: LOGOS[row.key],
  }))
}

/** The name to show: the sector, unless a local build names the client. */
function clientName(key: CaseKey, name: string): string {
  return key === "saas-for-financial-advisers" ? ADVISERS_NAME || name : name
}

/** The client's name in the current language, for the pager and the title. */
export function caseClient(key: CaseKey, lang: Lang): string {
  const row = ROWS[lang].find((r) => r.key === key)!
  return clientName(key, row.client)
}

/** The cases before and after this one in CASE_ORDER, for the pager. */
export function caseNeighbours(key: CaseKey): {
  prev?: CaseKey
  next?: CaseKey
} {
  const at = CASE_ORDER.indexOf(key)
  return { prev: CASE_ORDER[at - 1], next: CASE_ORDER[at + 1] }
}

// The text of the case pages, in three languages. Keep the facts equal to
// the cv; the short version of each case is in work.ts.
import type { Lang } from "../i18n/ui"
import type { CaseKey } from "./work"

export interface Case {
  sector: string
  years: string
  period: string
  role: string
  team: string
  tech: string
  lede: string
  before: string[]
  did: string[]
  result: string[]
  highlights: string[]
}

const en: Record<CaseKey, Case> = {
  chessout: {
    sector: "Startup",
    years: "2026–now",
    period: "Sep 2026 – now",
    role: "Lead engineer",
    team: "Remote",
    tech: "React, TypeScript",
    lede: "From nothing to an MVP in three months.",
    before: [
      "ChessOut is a startup with an app that finds chess players near you to play a game with. When I started there was an idea and not a line of code yet.",
    ],
    did: [
      "Since September 2026 I lead the build of the web app, in React and TypeScript.",
      "I work test-first and with agents. Tests are the safety net: an agent can only call a feature done when the tests that were written for it beforehand pass.",
    ],
    result: [
      "From nothing to an MVP in three months. It goes live in January.",
    ],
    highlights: [
      "MVP in three months",
      "Test-first from day one",
      "Built with agents, tests as the safety net",
    ],
  },
  "saas-for-financial-advisers": {
    sector: "Client not named",
    years: "2026",
    period: "Jun – Oct 2026",
    role: "Senior software engineer",
    team: "Remote",
    tech: "Laravel, Livewire, Filament, Pest",
    lede: "Version 1 launched, with several features built at once by agents.",
    before: [
      "An existing multi-tenant Laravel platform that needed new features.",
    ],
    did: [
      "I built features with a lot of business rules, and AI features, fixed bugs and made small schema changes. Livewire and Filament for the screens, test-driven with Pest.",
      "I had several agents work on different features at the same time, with tests and static analysis as the safety net.",
    ],
    result: ["Version 1 launched, and the AI features are live with users."],
    highlights: [
      "AI features live with users",
      "Several features in parallel",
      "Test-driven with Pest",
    ],
  },
  nerds: {
    sector: "White-label helpdesk",
    years: "2024–2025",
    period: "Nov 2024 – Jun 2025",
    role: "Lead full-stack engineer",
    team: "Remote, Scrum, with an external API team",
    tech: "Next.js, React, Tailwind",
    lede: "An old helpdesk platform rebuilt, up to a pilot that Nerds took to investors.",
    before: [
      "Nerds lets companies outsource their customer support, also white-label. That ran on an old PHP platform.",
    ],
    did: [
      "I led the rebuild in Next.js, React and Tailwind. You drive the interface with the keyboard: fast, with shortcuts. Underneath sits one API for several ticketing systems, built by a partner team I worked with closely. The login I built myself.",
      "I introduced Scrum, coached a junior developer and kept the line between the CEO, the API partner and the team.",
    ],
    result: [
      "A working pilot that showed the platform could run multi-tenant and white-label. Nerds took it to investors.",
    ],
    highlights: [
      "Keyboard-first interface",
      "One API for several ticketing systems",
      "Introduced Scrum",
      "Coached a junior",
      "Pilot for investors",
    ],
  },
  voys: {
    sector: "Business telephony",
    years: "2022–2024",
    period: "Feb 2022 – Jun 2024",
    role: "Lead full-stack engineer",
    team: "Remote, Scrum and later Shape Up",
    tech: "WordPress (Sage, Bedrock), Svelte, TypeScript, GitLab CI, Terraform, Storybook",
    lede: "A messy WordPress site cleaned up, and a team of three that deploys without worry.",
    before: [
      "Voys had a WordPress site that had grown messy over the years, with a lot of functionality in the theme and a sales funnel in jQuery. There was no deploy pipeline: not everyone could deploy, and whoever could found it a chore.",
    ],
    did: [
      "First the basics: code reviews, unit tests for the main flows and clear agreements on branches. Then the pipeline. With GitLab CI and Deployer a merge to main goes live, without downtime and with a release in Sentry.",
      "With the team I built a feature-flag plugin, so we could test new features safely in production. Everything moved to Roots (Sage and Bedrock). I took a lot of functionality out of the theme and into separate plugins, as modular as possible. The sales funnel was rewritten in Svelte and TypeScript, and we got a design system in Storybook.",
    ],
    result: [
      "A codebase you can maintain again. I coached three developers, and everyone on the team can deploy safely. Shared plugins ship as their own packages with their own pipeline.",
    ],
    highlights: [
      "Merge to main goes live, without downtime",
      "Feature flags to test in production",
      "From a messy theme to separate plugins",
      "Coached three developers",
      "Introduced code reviews and tests",
    ],
  },
  quai: {
    sector: "",
    years: "2018–2019",
    period: "Oct 2018 – Jun 2019",
    role: "Project lead",
    team: "Teams in France and Romania, Scrum",
    tech: "Symfony, React",
    lede: "A slow Symfony app measured, and a new front-end in React.",
    before: [
      "A web application in PHP and Symfony that was too slow, for visitors and for conversion.",
    ],
    did: [
      "I analysed the performance and wrote down the improvements in detail. Then I made the front-end faster with the French and Romanian teams.",
      "After that I led the project to replace the Symfony front-end with a React app on a Symfony API.",
    ],
    result: ["The improvements on paper and a faster front-end."],
    highlights: [
      "Performance analysis on paper",
      "Teams in two countries",
      "React app on a Symfony API",
    ],
  },
  sdu: {
    sector: "",
    years: "2021",
    period: "Feb – Jul 2021",
    role: "Lead front-end engineer",
    team: "Remote Scrum team",
    tech: "React, TypeScript, Next.js, Storybook",
    lede: "An Angular app rebuilt in React and TypeScript.",
    before: ["A front-end in Angular and JavaScript."],
    did: [
      "I led a Scrum team that rebuilt the app in React and TypeScript on Next.js. We reused the components from the design system that was already there, in Storybook.",
    ],
    result: [
      "A React app in TypeScript, built on the design system that was already there.",
    ],
    highlights: [
      "From Angular to React and TypeScript",
      "Reused the existing design system",
      "Led a Scrum team",
    ],
  },
}

const nl: Record<CaseKey, Case> = {
  chessout: {
    sector: "Startup",
    years: "2026–nu",
    period: "sep 2026 – nu",
    role: "Lead engineer",
    team: "Remote",
    tech: "React, TypeScript",
    lede: "In drie maanden van niets naar een MVP.",
    before: [
      "ChessOut is een startup met een app die schakers bij jou in de buurt vindt om een partij mee te spelen. Toen ik begon was er een idee en nog geen regel code.",
    ],
    did: [
      "Sinds september 2026 leid ik de bouw van de webapp, in React en TypeScript.",
      "Ik werk test-first en met agents. De tests zijn het vangnet: een agent mag een functie pas af noemen als de tests slagen die er vooraf voor geschreven zijn.",
    ],
    result: [
      "In drie maanden van niets naar een MVP. Die gaat in januari live.",
    ],
    highlights: [
      "MVP in drie maanden",
      "Test-first vanaf dag één",
      "Gebouwd met agents, tests als vangnet",
    ],
  },
  "saas-for-financial-advisers": {
    sector: "Klant niet bij naam",
    years: "2026",
    period: "jun – okt 2026",
    role: "Senior software engineer",
    team: "Remote",
    tech: "Laravel, Livewire, Filament, Pest",
    lede: "Versie 1 is gelanceerd, met agents die meerdere functies tegelijk bouwden.",
    before: [
      "Een bestaand multi-tenant Laravel-platform dat er nieuwe functies bij moest krijgen.",
    ],
    did: [
      "Ik bouwde functies met veel bedrijfsregels en AI-functies, loste bugs op en deed kleine schemawijzigingen. Livewire en Filament voor de schermen, test-driven met Pest.",
      "Ik liet meerdere agents tegelijk aan verschillende functies werken, met tests en statische analyse als vangnet.",
    ],
    result: [
      "Versie 1 is gelanceerd en de AI-functies zijn live bij gebruikers.",
    ],
    highlights: [
      "AI-functies live bij gebruikers",
      "Meerdere functies tegelijk",
      "Test-driven met Pest",
    ],
  },
  nerds: {
    sector: "White-label helpdesk",
    years: "2024–2025",
    period: "nov 2024 – jun 2025",
    role: "Lead full-stack engineer",
    team: "Remote, Scrum, met een extern API-team",
    tech: "Next.js, React, Tailwind",
    lede: "Een oud helpdeskplatform herbouwd, met een pilot waarmee Nerds naar investeerders ging.",
    before: [
      "Bij Nerds kunnen bedrijven hun klantenservice uitbesteden, ook white-label. Dat draaide op een oud PHP-platform.",
    ],
    did: [
      "Ik leidde de herbouw in Next.js, React en Tailwind. De interface bedien je met het toetsenbord: snel, met sneltoetsen. Daaronder zit één API voor meerdere ticketsystemen, gebouwd door een partnerteam waar ik nauw mee samenwerkte. Het inloggen bouwde ik zelf.",
      "Ik voerde Scrum in, begeleidde een junior developer en hield de lijn tussen de CEO, de API-partner en het team.",
    ],
    result: [
      "Een werkende pilot die liet zien dat het platform multi-tenant en white-label kan draaien. Nerds ging er mee langs investeerders.",
    ],
    highlights: [
      "Een interface voor het toetsenbord",
      "Eén API voor meerdere ticketsystemen",
      "Scrum ingevoerd",
      "Een junior begeleid",
      "Pilot voor investeerders",
    ],
  },
  voys: {
    sector: "Zakelijke telefonie",
    years: "2022–2024",
    period: "feb 2022 – jun 2024",
    role: "Lead full-stack engineer",
    team: "Remote, Scrum en later Shape Up",
    tech: "WordPress (Sage, Bedrock), Svelte, TypeScript, GitLab CI, Terraform, Storybook",
    lede: "Een rommelige WordPress-site strak getrokken, en een team van drie dat durft te deployen.",
    before: [
      "Voys had een WordPress-site die in de loop der jaren rommelig was geworden, met veel functionaliteit in het thema en een salesfunnel in jQuery. Er was geen deploy-pipeline: niet iedereen kon deployen, en wie het kon vond het omslachtig.",
    ],
    did: [
      "Eerst de basis: code reviews, unit tests voor de belangrijkste flows en duidelijke afspraken over branches. Daarna de pipeline. Met GitLab CI en Deployer gaat een merge naar main live, zonder downtime en met een release in Sentry.",
      "Met het team bouwde ik een feature-flag-plugin, zodat we nieuwe functies veilig op productie konden testen. Alles ging over naar Roots (Sage en Bedrock). Veel functionaliteit haalde ik uit het thema en zette ik in losse plugins, zo modulair mogelijk. De salesfunnel is herschreven in Svelte en TypeScript, en er kwam een design system in Storybook.",
    ],
    result: [
      "Een codebase die je weer kunt onderhouden. Ik begeleidde drie developers, en iedereen in het team kan veilig live zetten. Gedeelde plugins komen uit als eigen packages met een eigen pipeline.",
    ],
    highlights: [
      "Een merge naar main gaat live, zonder downtime",
      "Feature flags om op productie te testen",
      "Van een rommelig thema naar losse plugins",
      "Drie developers begeleid",
      "Code reviews en tests ingevoerd",
    ],
  },
  quai: {
    sector: "",
    years: "2018–2019",
    period: "okt 2018 – jun 2019",
    role: "Projectleider",
    team: "Teams in Frankrijk en Roemenië, Scrum",
    tech: "Symfony, React",
    lede: "Een trage Symfony-app doorgemeten, en een nieuwe front-end in React.",
    before: [
      "Een webapplicatie in PHP en Symfony die te traag was, voor bezoekers en voor de conversie.",
    ],
    did: [
      "Ik analyseerde de performance en legde de verbeterpunten precies vast. Daarna maakte ik met de Franse en Roemeense teams de front-end sneller.",
      "Vervolgens leidde ik het project om de Symfony-front-end te vervangen door een React-app op een Symfony-API.",
    ],
    result: ["Verbeterpunten op papier en een snellere front-end."],
    highlights: [
      "Performance-analyse op papier",
      "Teams in twee landen",
      "React-app op een Symfony-API",
    ],
  },
  sdu: {
    sector: "",
    years: "2021",
    period: "feb – jul 2021",
    role: "Lead front-end engineer",
    team: "Remote Scrum-team",
    tech: "React, TypeScript, Next.js, Storybook",
    lede: "Een Angular-app omgebouwd naar React en TypeScript.",
    before: ["Een front-end in Angular en JavaScript."],
    did: [
      "Ik leidde een Scrum-team dat de app ombouwde naar React en TypeScript op Next.js. We hergebruikten de componenten uit het design system dat er al lag, in Storybook.",
    ],
    result: [
      "Een React-app in TypeScript, gebouwd op het design system dat er al lag.",
    ],
    highlights: [
      "Van Angular naar React en TypeScript",
      "Het bestaande design system hergebruikt",
      "Een Scrum-team geleid",
    ],
  },
}

const fr: Record<CaseKey, Case> = {
  chessout: {
    sector: "Startup",
    years: "2026–auj.",
    period: "sept. 2026 – aujourd’hui",
    role: "Lead engineer",
    team: "À distance",
    tech: "React, TypeScript",
    lede: "De rien à un MVP en trois mois.",
    before: [
      "ChessOut est une startup avec une app qui trouve des joueurs d’échecs près de chez vous pour faire une partie. À mon arrivée, il y avait une idée et pas encore une ligne de code.",
    ],
    did: [
      "Depuis septembre 2026, je dirige le développement de l’application web, en React et TypeScript.",
      "Je travaille avec les tests d’abord et avec des agents. Les tests sont le filet de sécurité : un agent ne peut dire qu’une fonction est finie que si les tests écrits avant passent.",
    ],
    result: ["De rien à un MVP en trois mois. Mise en ligne en janvier."],
    highlights: [
      "Un MVP en trois mois",
      "Les tests d’abord, dès le premier jour",
      "Développé avec des agents, les tests comme filet",
    ],
  },
  "saas-for-financial-advisers": {
    sector: "Client non nommé",
    years: "2026",
    period: "juin – oct. 2026",
    role: "Développeur senior",
    team: "À distance",
    tech: "Laravel, Livewire, Filament, Pest",
    lede: "La version 1 est lancée, avec des agents qui développaient plusieurs fonctions à la fois.",
    before: [
      "Une plateforme Laravel multi-tenant existante qui avait besoin de nouvelles fonctions.",
    ],
    did: [
      "J’ai développé des fonctions avec beaucoup de règles métier et des fonctions IA, corrigé des bugs et fait de petits changements de schéma. Livewire et Filament pour les écrans, avec des tests en Pest.",
      "J’ai fait travailler plusieurs agents en même temps sur des fonctions différentes, avec des tests et l’analyse statique comme filet de sécurité.",
    ],
    result: [
      "La version 1 est lancée et les fonctions IA sont utilisées en production.",
    ],
    highlights: [
      "Des fonctions IA en production",
      "Plusieurs fonctions en parallèle",
      "Piloté par les tests avec Pest",
    ],
  },
  nerds: {
    sector: "Helpdesk en marque blanche",
    years: "2024–2025",
    period: "nov. 2024 – juin 2025",
    role: "Lead full-stack",
    team: "À distance, Scrum, avec une équipe API externe",
    tech: "Next.js, React, Tailwind",
    lede: "Une vieille plateforme de helpdesk refaite, jusqu’à un pilote que Nerds a montré aux investisseurs.",
    before: [
      "Avec Nerds, les entreprises externalisent leur support client, aussi en marque blanche. Tout tournait sur une vieille plateforme PHP.",
    ],
    did: [
      "J’ai dirigé la refonte en Next.js, React et Tailwind. L’interface se pilote au clavier : rapide, avec des raccourcis. En dessous, une seule API pour plusieurs systèmes de tickets, construite par une équipe partenaire avec qui je travaillais de près. J’ai développé la connexion moi-même.",
      "J’ai introduit Scrum, accompagné un développeur junior et fait le lien entre le CEO, le partenaire API et l’équipe.",
    ],
    result: [
      "Un pilote qui marche et qui montre que la plateforme peut tourner en multi-tenant et en marque blanche. Nerds l’a montré aux investisseurs.",
    ],
    highlights: [
      "Une interface pensée pour le clavier",
      "Une seule API pour plusieurs systèmes de tickets",
      "Scrum introduit",
      "Un junior accompagné",
      "Un pilote pour les investisseurs",
    ],
  },
  voys: {
    sector: "Téléphonie d’entreprise",
    years: "2022–2024",
    period: "févr. 2022 – juin 2024",
    role: "Lead full-stack",
    team: "À distance, Scrum puis Shape Up",
    tech: "WordPress (Sage, Bedrock), Svelte, TypeScript, GitLab CI, Terraform, Storybook",
    lede: "Un site WordPress désordonné remis au propre, et une équipe de trois qui déploie sans stress.",
    before: [
      "Voys avait un site WordPress devenu désordonné au fil des ans, avec beaucoup de fonctionnalités dans le thème et un tunnel de vente en jQuery. Il n’y avait pas de pipeline : tout le monde ne pouvait pas déployer, et c’était laborieux pour ceux qui pouvaient.",
    ],
    did: [
      "D’abord la base : des revues de code, des tests unitaires pour les parcours principaux et des règles claires pour les branches. Ensuite le pipeline. Avec GitLab CI et Deployer, un merge sur main part en production, sans interruption et avec une release dans Sentry.",
      "Avec l’équipe, j’ai développé un plugin de feature flags, pour tester les nouvelles fonctions en production sans risque. Tout est passé à Roots (Sage et Bedrock). J’ai sorti beaucoup de fonctionnalités du thème vers des plugins séparés, aussi modulaires que possible. Le tunnel de vente a été réécrit en Svelte et TypeScript, et un design system est né dans Storybook.",
    ],
    result: [
      "Une base de code qu’on peut de nouveau maintenir. J’ai accompagné trois développeurs, et toute l’équipe peut déployer en sécurité. Les plugins partagés sortent comme des packages, avec leur propre pipeline.",
    ],
    highlights: [
      "Un merge sur main part en production, sans interruption",
      "Des feature flags pour tester en production",
      "D’un thème désordonné à des plugins séparés",
      "Trois développeurs accompagnés",
      "Revues de code et tests introduits",
    ],
  },
  quai: {
    sector: "",
    years: "2018–2019",
    period: "oct. 2018 – juin 2019",
    role: "Chef de projet",
    team: "Équipes en France et en Roumanie, Scrum",
    tech: "Symfony, React",
    lede: "Une app Symfony lente analysée, et un nouveau front-end en React.",
    before: [
      "Une application web en PHP et Symfony trop lente, pour les visiteurs et pour la conversion.",
    ],
    did: [
      "J’ai analysé les performances et noté les améliorations en détail. Ensuite, j’ai accéléré le front-end avec les équipes française et roumaine.",
      "Puis j’ai dirigé le projet pour remplacer le front-end Symfony par une app React sur une API Symfony.",
    ],
    result: ["Les améliorations sur papier et un front-end plus rapide."],
    highlights: [
      "Analyse des performances sur papier",
      "Des équipes dans deux pays",
      "App React sur une API Symfony",
    ],
  },
  sdu: {
    sector: "",
    years: "2021",
    period: "févr. – juil. 2021",
    role: "Lead front-end",
    team: "Équipe Scrum à distance",
    tech: "React, TypeScript, Next.js, Storybook",
    lede: "Une app Angular refaite en React et TypeScript.",
    before: ["Un front-end en Angular et JavaScript."],
    did: [
      "J’ai dirigé une équipe Scrum qui a refait l’app en React et TypeScript sur Next.js. Nous avons réutilisé les composants du design system déjà en place, dans Storybook.",
    ],
    result: [
      "Une app React en TypeScript, construite sur le design system déjà en place.",
    ],
    highlights: [
      "D’Angular à React et TypeScript",
      "Le design system existant réutilisé",
      "Une équipe Scrum dirigée",
    ],
  },
}

export const CASES: Record<Lang, Record<CaseKey, Case>> = { en, nl, fr }

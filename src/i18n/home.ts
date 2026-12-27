// Text of the homepage per language, from round 7 of the design.
// Terminal commands stay English in every language: see STEP_COMMANDS.
import type { Lang } from "./ui"

/** The commands in the terminal; the same in every language. */
export const STEP_COMMANDS = [
  "plan-in-the-ticket",
  "the-grill",
  "tests-first",
  "local-review",
  "the-pr",
]

const en = {
  hero: {
    years: "years of web apps. Lead at ChessOut, Voys and Quai des Notaires.",
    titleLead: "AI-first developer, ",
    titleEm: "from a farmhouse in the Morvan.",
    text: "I build software with agents, with tests and review as the safety net. In your team, or I set up the same way of working for yours.",
    cta: "Book a free 30-minute call",
    portrait: "Stef Thoen",
  },
  contours: {
    caption:
      "Contour lines of the Morvan, every 25 metres, from real elevation data",
    alt: "Contour lines of the hills of the Morvan",
    peak: "highest point in view, about 850 m",
    range: "125–900 m",
  },
  services: {
    title: "What I offer",
    more: "More →",
    ask: "Ask me about it →",
    intro: "Introductory price",
    introNote: "for the first three clients",
    items: [
      {
        label: "Hire me",
        title: "Developer or lead in your team",
        text: "I build with you in Laravel or TypeScript and React, with the same agent workflow. Remote, also for a few days a month.",
        price: "Let's talk",
        introPrice: false,
      },
      {
        label: "Audit",
        title: "Where does your AI workflow leak?",
        text: "I read your agent rules, your skills and your last PRs. You get the five biggest wins on paper.",
        price: "€750",
        introPrice: true,
      },
      {
        label: "Setup",
        title: "The workflow in your own repo",
        text: "Half a day live with your team. The first ticket goes from plan to PR the same afternoon. Everything stays yours: the rules, the skills and the checks live in your repo and keep working without me.",
        price: "€1,500",
        introPrice: true,
      },
      {
        label: "Code review for founders",
        title: "A senior who checks your work",
        text: "You build alone with agents. I review your PRs and set up your repo so the obvious mistakes get caught up front.",
        price: "from €750 a month",
        introPrice: true,
        worries: [
          {
            q: "What if the agent breaks something?",
            a: "Tests it can't touch catch it first.",
          },
          { q: "Who checks before it goes live?", a: "I do, on every PR." },
        ],
      },
    ],
  },
  steps: {
    intro:
      "Every ticket takes the same road. The agents do the work, I decide at fixed points. What I set up for you runs here every day.",
    decide: "I decide",
    tabs: "The steps of a ticket",
    steps: [
      "A plan first, not a line of code.",
      "An agent questions the plan, one question at a time, until nothing is left open.",
      "A test agent writes the tests and locks them. The build agent can't touch them.",
      "The review runs before a colleague looks. Every round is its own commit.",
      "Short: what changed and why. Ready for a human.",
    ],
  },
  work: {
    title: "Work",
    before: "How it was",
    did: "What I did",
    result: "What it delivered",
    story: "More about this project →",
  },
  skills: {
    title: "What do I do?",
    blocks: [
      {
        name: "Build",
        text: "Full-stack in PHP and Laravel (also Symfony and WordPress) and in TypeScript and React (also Next.js, Svelte and Node.js). Preferably in a codebase that grew too fast: tests and clear conventions first, then new features.",
      },
      {
        name: "Ship",
        text: "Docker, CI/CD with GitLab CI and GitHub Actions, Terraform, and Linux servers on AWS, DigitalOcean and Hetzner. At home everything runs on NixOS.",
      },
      {
        name: "Lead",
        text: "I was project lead at Quai des Notaires, led remote Scrum teams at Voys and Sdu and introduced Scrum at Nerds. I plan the work, keep the overview and build along. I'd gladly do that as a product owner too.",
      },
    ],
  },
  contact: {
    title: "What can I help you with?",
    em: "help you with?",
    text: "I have room for new work. Email me and we'll pick a time for a call.",
    cta: "Book a free 30-minute call",
  },
  footer: {
    about: "About me",
    text: "I live in the Morvan in France, in an old farmhouse that I'm renovating. I work remote from there, with a view over the valley.",
    valleyCaption: "The valley below the house",
    houseCaption: "The farmhouse, from above",
    valleyAlt:
      "Green fields and woods in a valley in the Morvan, hills on the horizon",
    houseAlt: "The stone farmhouse among the trees, seen from above",
    source: "Source on GitHub",
    place: "Morvan, France",
    colophon: "set in Fraunces, Inter and JetBrains Mono, built in Astro",
  },
  calm: {
    text: "Twenty years of web apps, now with tests and review as the safety net. In your team, or I set it up for yours.",
    introNote: "Introductory prices for the first three clients.",
    skills: [
      "Laravel and TypeScript, in codebases that grew too fast.",
      "From the pipeline to the servers it runs on.",
      "Lead at ChessOut, Voys and Quai des Notaires.",
    ],
  },
}

const nl: typeof en = {
  hero: {
    years: "jaar webapps. Lead bij ChessOut, Voys en Quai des Notaires.",
    titleLead: "AI-first developer, ",
    titleEm: "vanuit een boerderij in de Morvan.",
    text: "Ik bouw software met agents, met tests en review als vangnet. In je team, of ik richt dezelfde werkwijze bij jullie in.",
    cta: "Plan een gratis gesprek van 30 minuten",
    portrait: "Stef Thoen",
  },
  contours: {
    caption: "Hoogtelijnen van de Morvan, om de 25 meter, uit echte hoogtedata",
    alt: "Hoogtelijnen van de heuvels van de Morvan",
    peak: "hoogste punt in beeld, zo’n 850 m",
    range: "125–900 m",
  },
  services: {
    title: "Wat ik aanbied",
    more: "Meer →",
    ask: "Vraag ernaar →",
    intro: "Introductieprijs",
    introNote: "voor de eerste drie klanten",
    items: [
      {
        label: "Inhuren",
        title: "Developer of lead in je team",
        text: "Ik bouw mee in Laravel of TypeScript en React, met dezelfde agent-werkwijze. Remote, ook voor een paar dagen per maand.",
        price: "In overleg",
        introPrice: false,
      },
      {
        label: "Audit",
        title: "Waar lekt je AI-werkwijze?",
        text: "Ik lees je agent-regels, je skills en je laatste PR's. Je krijgt de vijf grootste winsten op papier.",
        price: "€ 750",
        introPrice: true,
      },
      {
        label: "Inrichten",
        title: "De werkwijze in je eigen repo",
        text: "Een halve dag live met je team. Het eerste ticket gaat dezelfde middag van plan naar PR. Alles blijft van jou: de regels, de skills en de checks staan in je repo en werken ook zonder mij.",
        price: "€ 1.500",
        introPrice: true,
      },
      {
        label: "Code review voor founders",
        title: "Een senior die meekijkt",
        text: "Je bouwt alleen met agents. Ik review je PR's en zet je repo zo neer dat de voor de hand liggende fouten vooraf gevangen worden.",
        price: "vanaf € 750 per maand",
        introPrice: true,
        worries: [
          {
            q: "Wat als de agent iets stukmaakt?",
            a: "Tests waar hij niet aan kan, vangen het eerst.",
          },
          { q: "Wie kijkt mee voor het live gaat?", a: "Ik, bij elke PR." },
        ],
      },
    ],
  },
  steps: {
    intro:
      "Elk ticket gaat dezelfde weg. De agents doen het werk, ik beslis op vaste momenten. Wat ik bij jou neerzet draait bij mij elke dag.",
    decide: "ik beslis",
    tabs: "De stappen van een ticket",
    steps: [
      "Eerst een plan, nog geen regel code.",
      "Een agent ondervraagt het plan, één vraag per keer, tot er niets meer open staat.",
      "Een test-agent schrijft de tests en zet ze vast. De bouw-agent kan er niet aan komen.",
      "De review draait vóór een collega kijkt. Elke ronde een eigen commit.",
      "Kort: wat er veranderde en waarom. Klaar voor een mens.",
    ],
  },
  work: {
    title: "Werk",
    before: "Hoe het was",
    did: "Wat ik deed",
    result: "Wat het opleverde",
    story: "Meer over dit project →",
  },
  skills: {
    title: "Wat doe ik?",
    blocks: [
      {
        name: "Bouwen",
        text: "Full-stack in PHP en Laravel (ook Symfony en WordPress) en in TypeScript en React (ook Next.js, Svelte en Node.js). Het liefst in een codebase die te snel gegroeid is: eerst tests en vaste afspraken, dan nieuwe functies.",
      },
      {
        name: "Uitrollen",
        text: "Docker, CI/CD met GitLab CI en GitHub Actions, Terraform, en Linux-servers op AWS, DigitalOcean en Hetzner. Thuis draait alles op NixOS.",
      },
      {
        name: "Leiden",
        text: "Ik was projectleider bij Quai des Notaires, leidde remote Scrum-teams bij Voys en Sdu en heb bij Nerds Scrum ingevoerd. Ik plan het werk, houd het overzicht en bouw zelf mee. Dat doe ik ook graag als product owner.",
      },
    ],
  },
  contact: {
    title: "Waar kan ik je mee helpen?",
    em: "helpen?",
    text: "Ik heb ruimte voor nieuw werk. Mail me, dan prikken we een moment om te bellen.",
    cta: "Plan een gratis gesprek van 30 minuten",
  },
  footer: {
    about: "Over mij",
    text: "Ik woon in de Morvan in Frankrijk, in een oude boerderij die ik opknap. Daar werk ik remote, met uitzicht over het dal.",
    valleyCaption: "Het dal onder het huis",
    houseCaption: "De boerderij, van bovenaf",
    valleyAlt:
      "Groene velden en bossen in een dal in de Morvan, heuvels aan de horizon",
    houseAlt: "De stenen boerderij tussen de bomen, van bovenaf gezien",
    source: "Broncode op GitHub",
    place: "Morvan, Frankrijk",
    colophon: "gezet in Fraunces, Inter en JetBrains Mono, gebouwd in Astro",
  },
  calm: {
    text: "Twintig jaar webapps, nu met tests en review als vangnet. In je team, of ik richt het bij jullie in.",
    introNote: "Introductieprijzen voor de eerste drie klanten.",
    skills: [
      "Laravel en TypeScript, in codebases die te snel groeiden.",
      "Van de pipeline tot de servers waar het op draait.",
      "Lead bij ChessOut, Voys en Quai des Notaires.",
    ],
  },
}

const fr: typeof en = {
  hero: {
    years:
      "ans d’applications web. Lead chez ChessOut, Voys et Quai des Notaires.",
    titleLead: "Développeur AI-first, ",
    titleEm: "depuis une ferme du Morvan.",
    text: "Je construis des logiciels avec des agents, avec les tests et la revue de code comme filet de sécurité. Dans votre équipe, ou je mets en place la même méthode chez vous.",
    cta: "Réserver un appel gratuit de 30 minutes",
    portrait: "Stef Thoen",
  },
  contours: {
    caption:
      "Courbes de niveau du Morvan, tous les 25 mètres, d’après de vraies données d’altitude",
    alt: "Courbes de niveau des collines du Morvan",
    peak: "point le plus haut, environ 850 m",
    range: "125–900 m",
  },
  services: {
    title: "Ce que je propose",
    more: "En savoir plus →",
    ask: "Écrivez-moi →",
    intro: "Prix de lancement",
    introNote: "pour les trois premiers clients",
    items: [
      {
        label: "Me recruter",
        title: "Développeur ou lead dans votre équipe",
        text: "Je développe avec vous en Laravel ou en TypeScript et React, avec la même méthode à base d’agents. À distance, aussi quelques jours par mois.",
        price: "À discuter",
        introPrice: false,
      },
      {
        label: "Audit",
        title: "Où votre méthode IA perd-elle du temps ?",
        text: "Je lis vos règles d’agent, vos skills et vos dernières PR. Vous recevez les cinq plus gros gains par écrit.",
        price: "750 €",
        introPrice: true,
      },
      {
        label: "Mise en place",
        title: "La méthode dans votre propre dépôt",
        text: "Une demi-journée en direct avec votre équipe. Le premier ticket passe du plan à la PR le même après-midi. Tout reste à vous : les règles, les skills et les contrôles vivent dans votre repo et tournent sans moi.",
        price: "1 500 €",
        introPrice: true,
      },
      {
        label: "Revue de code pour fondateurs",
        title: "Un senior qui relit votre travail",
        text: "Vous développez seul avec des agents. Je relis vos PR et je prépare votre dépôt pour que les erreurs évidentes soient attrapées en amont.",
        price: "à partir de 750 € par mois",
        introPrice: true,
        worries: [
          {
            q: "Et si l’agent casse quelque chose ?",
            a: "Des tests qu’il ne peut pas toucher le repèrent d’abord.",
          },
          {
            q: "Qui vérifie avant la mise en ligne ?",
            a: "Moi, sur chaque PR.",
          },
        ],
      },
    ],
  },
  steps: {
    intro:
      "Chaque ticket suit le même chemin. Les agents font le travail, je décide à des moments fixes. Ce que je mets en place chez vous tourne chez moi tous les jours.",
    decide: "je décide",
    tabs: "Les étapes d’un ticket",
    steps: [
      "D’abord un plan, pas une ligne de code.",
      "Un agent questionne le plan, une question à la fois, jusqu’à ce qu’il ne reste rien d’ouvert.",
      "Un agent de test écrit les tests et les verrouille. L’agent qui code ne peut pas y toucher.",
      "La revue tourne avant qu’un collègue regarde. Chaque passe a son propre commit.",
      "Courte : ce qui a changé et pourquoi. Prête pour un humain.",
    ],
  },
  work: {
    title: "Projets",
    before: "Avant",
    did: "Ce que j’ai fait",
    result: "Le résultat",
    story: "Plus sur ce projet →",
  },
  skills: {
    title: "Ce que je fais",
    blocks: [
      {
        name: "Construire",
        text: "Full-stack en PHP et Laravel (aussi Symfony et WordPress) et en TypeScript et React (aussi Next.js, Svelte et Node.js). De préférence dans une base de code qui a grandi trop vite : d’abord des tests et des conventions claires, ensuite de nouvelles fonctionnalités.",
      },
      {
        name: "Déployer",
        text: "Docker, CI/CD avec GitLab CI et GitHub Actions, Terraform, et des serveurs Linux chez AWS, DigitalOcean et Hetzner. Chez moi, tout tourne sous NixOS.",
      },
      {
        name: "Diriger",
        text: "J’ai été chef de projet chez Quai des Notaires, j’ai dirigé des équipes Scrum à distance chez Voys et Sdu et introduit Scrum chez Nerds. Je planifie le travail, je garde la vue d’ensemble et je développe moi-même. Je le ferais volontiers aussi comme product owner.",
      },
    ],
  },
  contact: {
    title: "Comment puis-je vous aider ?",
    em: "vous aider ?",
    text: "J’ai de la place pour de nouveaux projets. Écrivez-moi et nous choisirons un moment pour un appel.",
    cta: "Réserver un appel gratuit de 30 minutes",
  },
  footer: {
    about: "À propos",
    text: "J’habite dans le Morvan, en France, dans une vieille ferme que je rénove. J’y travaille à distance, avec vue sur la vallée.",
    valleyCaption: "La vallée sous la maison",
    houseCaption: "La ferme, vue d’en haut",
    valleyAlt:
      "Des champs verts et des bois dans une vallée du Morvan, des collines à l’horizon",
    houseAlt: "La ferme en pierre entre les arbres, vue d’en haut",
    source: "Code source sur GitHub",
    place: "Morvan, France",
    colophon:
      "composé en Fraunces, Inter et JetBrains Mono, construit avec Astro",
  },
  calm: {
    text: "Vingt ans d’applications web, avec des tests et une relecture comme filet de sécurité. Dans votre équipe, ou je le mets en place chez vous.",
    introNote: "Prix de lancement pour les trois premiers clients.",
    skills: [
      "Laravel et TypeScript, dans des codebases qui ont grandi trop vite.",
      "Du pipeline jusqu’aux serveurs.",
      "Lead chez ChessOut, Voys et Quai des Notaires.",
    ],
  },
}

export const HOME: Record<Lang, typeof en> = { en, nl, fr }

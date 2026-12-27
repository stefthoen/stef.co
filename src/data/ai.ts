// Text of /ai in three languages. The commands of the tools stay English,
// like the terminal on the homepage. The components take the texts as
// props, so a story can try a longer one.
import type { Lang } from "../i18n/ui"

const en = {
  hero: {
    prompt: "agent-based development",
    titleLead: "Build faster with agents, ",
    titleEm: "without the quality slipping.",
    text: "Agents write most of my code. Tests they can't change, a fixed review step and fixed points where a human decides keep them honest. I set up the same for you.",
  },
  audiences: {
    teams: {
      label: "For teams",
      title: "You use agents, but it doesn't pay off yet.",
      text: "Loose sessions, messy PRs, tests the agent changes until they pass. Together we set up the workflow in your own repo: rules for the agent, skills from ticket to PR, locked tests and a review before the review.",
      points: [
        "Rules for the agent in the repo",
        "Skills from ticket to PR",
        "Tests the agent cannot change",
        "A local review before every PR",
      ],
      note: "The first ticket goes from plan to PR the same afternoon.",
    },
    founders: {
      label: "For founders who build alone",
      title: "You build with agents and want a senior to check it.",
      text: "In the first two weeks I set up your repo so the obvious mistakes get caught before review: rules for the agent, locked tests, tests on who can see which data, a review step before every merge, and no production keys for the agent.",
      points: [] as string[],
      note: "After that my review hours go to the design and the data.",
    },
    hire: {
      label: "If you hire me",
      title: "Then this is how I work for you.",
      text: "Several agents at once, every ticket in its own worktree, and I decide at fixed points. I have shipped AI features to users.",
      points: [] as string[],
      note: "",
    },
    general: {
      label: "Beyond development",
      title: "Agents that do work in your organisation.",
      text: "Connecting services, your own tooling and dashboards, MCP servers. Starting small is fine.",
      points: [] as string[],
      note: "",
      link: "Tell me what you need →",
    },
  },
  steps: {
    title: "How I work",
    intro:
      "This runs here every day. At an earlier client it was even more elaborate. For you I bring what fits.",
    steps: [
      {
        name: "Plan and grill",
        text: "Every ticket gets a plan in the ticket first. An agent questions the plan, one question at a time, until nothing is left open. Only then comes code.",
      },
      {
        name: "Tests first",
        text: "A test agent writes the tests and locks them. The build agent works until they pass and can't change the tests or the test config. A green test then means something.",
      },
      {
        name: "Review before the review",
        text: "The repo's review prompt runs locally, before a colleague or the review bot looks. Every round becomes its own commit. No local review, no merge.",
      },
      {
        name: "One worktree per ticket",
        text: "Every ticket in its own folder, with its own stack and port. Nothing gets mixed up, and cleaning up is one command.",
      },
      {
        name: "Parallel work",
        text: "Several sessions at once. One coordinating session keeps track and puts the questions to me one at a time. When a session waits, I get a notification.",
      },
      {
        name: "Rules for the agent",
        text: "Small commits, short PR texts, a regression test proven by briefly putting the bug back. Anything that goes out stops once for a check.",
      },
      {
        name: "Overnight work",
        text: "Tasks with a label get done by agents overnight. In the morning I read what is there.",
      },
    ],
  },
  tools: {
    title: "The tools I built for myself",
    readPost: "read the post →",
    coming: "post coming",
    items: [
      {
        command: "./my-own-tui-for-parallel-sessions",
        text: "Many agent sessions side by side, with one coordinating session that keeps track and puts the questions to me one at a time.",
      },
      {
        command: "./fewer-tokens-per-task",
        text: "I optimise what a session reads and sends, so that running many sessions at once stays affordable.",
      },
      {
        command: "./local-ai",
        text: "Models on my own machine next to the big ones, for the work where that is enough.",
      },
      {
        command: "./dictating-with-whisper",
        text: "A command I built: I speak, Whisper writes it out on my own machine, at no cost.",
      },
      {
        command: "./nixos",
        text: "My operating system and tools are one declarative configuration, in git. My daily system since 2020.",
      },
    ] as Tool[],
  },
}

const nl: typeof en = {
  hero: {
    prompt: "agent-based development",
    titleLead: "Sneller bouwen met agents, ",
    titleEm: "zonder dat de kwaliteit zakt.",
    text: "Agents schrijven het grootste deel van mijn code. Tests waar ze niet aan kunnen, een vaste review en vaste momenten waarop een mens beslist houden ze eerlijk. Dat richt ik ook bij jou in.",
  },
  audiences: {
    teams: {
      label: "Voor teams",
      title: "Jullie gebruiken agents, maar het levert nog te weinig op.",
      text: "Losse sessies, rommelige PR's, tests die de agent aanpast tot ze slagen. Samen zetten we de werkwijze neer in jullie eigen repo: regels voor de agent, skills van ticket tot PR, tests die vaststaan en een review vóór de review.",
      points: [
        "Regels voor de agent in de repo",
        "Skills van ticket tot PR",
        "Tests waar de agent niet aan kan",
        "Een lokale review vóór elke PR",
      ],
      note: "Het eerste ticket gaat dezelfde middag van plan naar PR.",
    },
    founders: {
      label: "Voor founders die alleen bouwen",
      title: "Je bouwt met agents en wilt dat een senior meekijkt.",
      text: "In de eerste twee weken zet ik je repo zo neer dat de voor de hand liggende fouten vóór de review gevangen worden: regels voor de agent, tests die vaststaan, tests op wie welke data mag zien, een review vóór elke merge, en geen productiesleutels voor de agent.",
      points: [],
      note: "Daarna gaan mijn review-uren naar het ontwerp en de data.",
    },
    hire: {
      label: "Als je me inhuurt",
      title: "Dan werk ik zo voor jou.",
      text: "Meerdere agents tegelijk, elk ticket in een eigen worktree, en ik beslis op vaste momenten. Ik heb AI-functies live gezet voor gebruikers.",
      points: [],
      note: "",
    },
    general: {
      label: "Buiten development",
      title: "Agents die werk doen in je organisatie.",
      text: "Diensten koppelen, eigen tools en dashboards, MCP-servers. Klein beginnen mag.",
      points: [],
      note: "",
      link: "Vertel me wat je nodig hebt →",
    },
  },
  steps: {
    title: "Hoe ik werk",
    intro:
      "Dit draait hier elke dag. Bij een eerdere klant ging het nog een stuk verder. Bij jou zet ik neer wat past.",
    steps: [
      {
        name: "Plan en grill",
        text: "Elk ticket krijgt eerst een plan, in het ticket zelf. Een agent ondervraagt het plan, één vraag per keer, tot er niets meer open staat. Dan pas komt er code.",
      },
      {
        name: "Eerst de tests",
        text: "Een test-agent schrijft de tests en zet ze vast. De bouw-agent werkt tot ze slagen en kan niet aan de tests of de testconfig komen. Dan zegt een groene test ook iets.",
      },
      {
        name: "Review vóór de review",
        text: "De reviewprompt van de repo draait lokaal, voordat een collega of de reviewbot kijkt. Elke ronde wordt een eigen commit. Geen lokale review, geen merge.",
      },
      {
        name: "Eén worktree per ticket",
        text: "Elk ticket in een eigen map, met een eigen stack en poort. Er loopt niets door elkaar, en opruimen is één commando.",
      },
      {
        name: "Parallel werken",
        text: "Meerdere sessies tegelijk. Eén regiesessie houdt het overzicht en legt me de vragen één voor één voor. Wacht er een sessie op mij, dan krijg ik een melding.",
      },
      {
        name: "Regels voor de agent",
        text: "Kleine commits, korte PR-teksten, een regressietest die je bewijst door de bug even terug te zetten. Alles wat naar buiten gaat stopt één keer voor controle.",
      },
      {
        name: "Nachtwerk",
        text: "Taken met een label doen agents 's nachts. 's Ochtends lees ik wat er ligt.",
      },
    ],
  },
  tools: {
    title: "De tools die ik voor mezelf bouwde",
    readPost: "lees de post →",
    coming: "post volgt",
    items: [
      {
        command: "./my-own-tui-for-parallel-sessions",
        text: "Veel agent-sessies naast elkaar, met één regiesessie die het overzicht houdt en me de vragen één voor één voorlegt.",
      },
      {
        command: "./fewer-tokens-per-task",
        text: "Ik let op wat een sessie leest en verstuurt, zodat veel sessies tegelijk betaalbaar blijven.",
      },
      {
        command: "./local-ai",
        text: "Modellen op mijn eigen machine naast de grote, voor het werk waar dat genoeg is.",
      },
      {
        command: "./dictating-with-whisper",
        text: "Een commando dat ik zelf bouwde: ik praat, Whisper schrijft het uit op mijn eigen machine. Kost niets.",
      },
      {
        command: "./nixos",
        text: "Mijn besturingssysteem en tools zijn één declaratieve configuratie, in git. Sinds 2020 mijn dagelijkse systeem.",
      },
    ],
  },
}

const fr: typeof en = {
  hero: {
    prompt: "agent-based development",
    titleLead: "Développer plus vite avec des agents, ",
    titleEm: "sans perdre en qualité.",
    text: "Des agents écrivent la plus grande partie de mon code. Des tests qu’ils ne peuvent pas modifier, une revue systématique et des moments fixes où un humain décide les gardent honnêtes. Je mets en place la même chose chez vous.",
  },
  audiences: {
    teams: {
      label: "Pour les équipes",
      title: "Vous utilisez des agents, mais le gain n’est pas encore là.",
      text: "Des sessions isolées, des PR brouillonnes, des tests que l’agent modifie jusqu’à ce qu’ils passent. Ensemble, nous mettons la méthode en place dans votre propre dépôt : des règles pour l’agent, des skills du ticket à la PR, des tests verrouillés et une revue avant la revue.",
      points: [
        "Des règles pour l’agent dans le dépôt",
        "Des skills du ticket à la PR",
        "Des tests que l’agent ne peut pas modifier",
        "Une revue locale avant chaque PR",
      ],
      note: "Le premier ticket passe du plan à la PR le même après-midi.",
    },
    founders: {
      label: "Pour les fondateurs qui développent seuls",
      title: "Vous développez avec des agents et voulez l’œil d’un senior.",
      text: "Les deux premières semaines, je prépare votre dépôt pour que les erreurs évidentes soient attrapées avant la revue : des règles pour l’agent, des tests verrouillés, des tests sur qui peut voir quelles données, une revue avant chaque merge, et pas de clés de production pour l’agent.",
      points: [],
      note: "Ensuite, mes heures de revue vont à la conception et aux données.",
    },
    hire: {
      label: "Si vous me recrutez",
      title: "Voilà comment je travaille pour vous.",
      text: "Plusieurs agents à la fois, chaque ticket dans son propre worktree, et je décide à des moments fixes. J’ai mis des fonctions IA en production pour de vrais utilisateurs.",
      points: [],
      note: "",
    },
    general: {
      label: "Au-delà du développement",
      title: "Des agents qui travaillent dans votre organisation.",
      text: "Relier des services, créer vos propres outils et tableaux de bord, des serveurs MCP. On peut commencer petit.",
      points: [],
      note: "",
      link: "Dites-moi ce qu’il vous faut →",
    },
  },
  steps: {
    title: "Ma méthode",
    intro:
      "Elle tourne ici tous les jours. Chez un client précédent, elle allait encore plus loin. Chez vous, je mets en place ce qui convient.",
    steps: [
      {
        name: "Plan et questions",
        text: "Chaque ticket commence par un plan, dans le ticket. Un agent questionne le plan, une question à la fois, jusqu’à ce qu’il ne reste rien d’ouvert. Le code vient seulement après.",
      },
      {
        name: "Les tests d’abord",
        text: "Un agent de test écrit les tests et les verrouille. L’agent qui code travaille jusqu’à ce qu’ils passent et ne peut modifier ni les tests ni leur configuration. Un test vert veut alors dire quelque chose.",
      },
      {
        name: "La revue avant la revue",
        text: "Le prompt de revue du dépôt tourne en local, avant qu’un collègue ou le bot regarde. Chaque passe a son propre commit. Pas de revue locale, pas de merge.",
      },
      {
        name: "Un worktree par ticket",
        text: "Chaque ticket dans son propre dossier, avec sa stack et son port. Rien ne se mélange, et le nettoyage tient en une commande.",
      },
      {
        name: "Travail en parallèle",
        text: "Plusieurs sessions à la fois. Une session de coordination garde la vue d’ensemble et me pose les questions une par une. Quand une session m’attend, je reçois une notification.",
      },
      {
        name: "Des règles pour l’agent",
        text: "De petits commits, des textes de PR courts, un test de régression prouvé en remettant brièvement le bug. Tout ce qui sort s’arrête une fois pour un contrôle.",
      },
      {
        name: "Travail de nuit",
        text: "La nuit, des agents traitent les tâches qui portent un label. Le matin, je lis ce qu’il y a.",
      },
    ],
  },
  tools: {
    title: "Les outils que je me suis faits",
    readPost: "lire l’article →",
    coming: "article à venir",
    items: [
      {
        command: "./my-own-tui-for-parallel-sessions",
        text: "Beaucoup de sessions d’agents côte à côte, avec une session de coordination qui garde la vue d’ensemble et me pose les questions une par une.",
      },
      {
        command: "./fewer-tokens-per-task",
        text: "J’optimise ce qu’une session lit et envoie, pour que beaucoup de sessions à la fois restent abordables.",
      },
      {
        command: "./local-ai",
        text: "Des modèles sur ma propre machine à côté des grands, pour le travail où cela suffit.",
      },
      {
        command: "./dictating-with-whisper",
        text: "Une commande que j’ai écrite : je parle, Whisper transcrit sur ma propre machine, sans frais.",
      },
      {
        command: "./nixos",
        text: "Mon système et mes outils sont une seule configuration déclarative, dans git. Mon système de tous les jours depuis 2020.",
      },
    ],
  },
}

export const AI: Record<Lang, typeof en> = { en, nl, fr }

export type AiText = typeof en
export type Audience = AiText["audiences"]["teams"]
export type Tool = {
  command: string
  text: string
  /** Path of the post about it, once there is one. */
  post?: string
}

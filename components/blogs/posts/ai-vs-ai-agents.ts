import type { BlogPost } from "../types";

const MEDIA = "/media/ai-vs-ai-agents";

/** Explainer post built around the "AI vs AI Agents" film (Octopora). */
export const aiVsAiAgentsPost: BlogPost = {
  id: "ai-vs-ai-agents",
  author: "Achref Gallaoui",
  publishedAt: "2026-12-09",
  video: {
    src: `${MEDIA}/ai-vs-ai-agents-explained-with-rockets.mp4`,
    poster: `${MEDIA}/poster.jpg`,
    width: 1920,
    height: 1080,
    durationSeconds: 179,
    uploadDate: "2026-12-09T09:00:00+01:00",
    language: "en",
    captions: {
      en: `${MEDIA}/captions.en.vtt`,
      fr: `${MEDIA}/captions.fr.vtt`,
    },
  },
  en: {
    slug: "ai-vs-ai-agents",
    title: "AI vs AI Agents: The Engine, the Rocket and the Harness",
    part: "Explainer",
    subtitle:
      "AI answers. An agent acts. Here is the difference, told with rockets, and why the harness around an agent matters most.",
    description:
      "AI vs AI agents, explained with rockets: AI answers, an agent plans, uses tools and acts. A 3 minute film, plus what an agent harness is and why it matters.",
    readingTime: "7 min read",
    videoTitle: "AI vs AI Agents, Explained With Rockets",
    videoDescription:
      "A three-minute history of AI and AI agents, told with rockets, from the 1969 Moon landing to the agent harness: tools, permissions, limits and checks.",
    keywords: [
      "ai vs ai agents",
      "difference between ai and ai agents",
      "what is an agent harness",
      "agent harness",
      "ai agents vs llm",
      "ai agents vs chatbot",
      "ai agents vs agentic ai",
      "agentic ai vs ai agents",
      "what is an ai agent",
      "ai agent for business",
      "ai coding agent",
      "ai agent harness",
    ],
    content: `AI on its own is an engine: you ask, and it answers. An AI agent is the whole rocket: you give it a goal, and it plans, uses tools, checks the result and tries again. Everything around the engine has a name, the **harness**: the tools, permissions, limits and checks that let an agent do real work without doing real damage.

I made a three-minute film about it, because the history of spaceflight explains AI agents better than any diagram. Watch it above, or read the short version below.

## AI vs AI agents: the short answer

| In practice | AI on its own (the engine) | AI agent (the rocket) |
|---|---|---|
| You give it | A question | A goal |
| You get back | An answer | A result: a booking, a fix, a document |
| How it works | One reply at a time | A loop: plan, act with tools, check, try again |
| What it can touch | Nothing outside the chat | Whatever tools and permissions you grant |
| Main risk | A wrong answer | A wrong action in a real system |

## The 1202 alarm: why rockets explain agents

July 1969. Minutes before the Moon landing, the lander's computer raised an alarm: 1202. It had too much to do, so it put some jobs off, and Mission Control said it was safe to go on.

The computer was not perfect. The mission was ready for that. Keep that scene in mind: a capable machine, a plan, and people with the authority to step in. That is an AI agent with a good harness.

## A short history of AI and AI agents

AI and spaceflight grew up side by side. In 1947, Alan Turing put the problem in one sentence: "If a machine is expected to be infallible, it cannot also be intelligent."

- **1956:** the Dartmouth workshop helps launch artificial intelligence as a field. A year later, Sputnik 1 reaches orbit.
- **1972:** by now, Shakey the robot can break a task into steps and act on them, an early glimpse of an agent.
- **1972 to 1973:** the last crew leaves the Moon, and Britain enters an AI winter.
- **1997:** Deep Blue beats the world chess champion, and a rover lands on Mars.
- **1999:** the two paths meet, when NASA lets AI software called Remote Agent control a spacecraft.
- **2012 to 2022:** AlexNet, the transformer and ChatGPT make the engine far stronger.
- **2023 to 2024:** AutoGPT and the Model Context Protocol give it goals, tools and connections.
- **2026:** agent harness becomes a common term.

### 1999: the first agent in space

Remote Agent ran on Deep Space 1 and made its own plans. Within a day, a hidden bug froze it. People on the ground stopped it, found the cause and ran it again. In the end, the test met all its goals.

Plan, act, check, and a team ready to step in: the recipe has not changed since.

## AI on its own: the engine

A large language model (LLM), the kind of model behind ChatGPT, is the engine. You ask a question, and it writes an answer. It does not book, send, delete or deploy anything. If it is wrong, you get a wrong answer, and you can still ignore it.

That is why a chat assistant is a good first step: the risk stays on the screen.

## What is an AI agent? The whole rocket

An AI agent puts that engine inside a loop. Give it a goal, and it:

1. Plans the steps.
2. Uses tools: search, a calendar, a code editor, your CRM.
3. Checks the result.
4. Tries again, or stops and asks.

Agents don't just answer. They act. A wrong answer is a bad sentence; a wrong action is a sent email, a deleted file or a broken release. The same model can be harmless in a chat window and risky with your admin keys.

## What is an agent harness?

The agent harness is everything around the model that turns it into an agent: the tools it may use, the permissions it holds, the limits on time, steps and spending, and the checks on its work, people included. The short formula is **agent = model + harness**.

In the film, AI is the engine, and the harness is the rest of the rocket plus mission control. Two agents built on the same model can behave very differently, because the harness decides what each one can touch, when it must stop, and who signs off.

> A good harness: grants the fewest permissions that still do the job, sets hard limits, logs every action, and puts a person before anything you cannot undo.

## AI agents vs LLMs, chatbots and agentic AI

### AI agents vs LLMs

The LLM is the model. An agent uses a model to decide what to do next, then calls tools to do it. Every agent has a model inside, but most uses of a model are not agents.

### AI agents vs chatbots

A chatbot talks. A scripted one follows buttons and keywords, and an AI chatbot answers in its own words, ideally from your own content. An agent can act: look up an order, book a slot, open a pull request. Many useful products sit in between, an assistant that answers and can take one or two safe actions.

### Agentic AI vs AI agents

The terms are used loosely. Agentic AI usually names the approach: AI systems that pursue goals with some autonomy, often several agents working together. An AI agent is one such system, built for a job.

## Harm, fairness and uncertainty: what to plan for

- **Harm.** In 1996, software errors sent the first Ariane 5 off course, and it was lost in under a minute. An agent with too many permissions can fail just as fast, so limit what it can touch.
- **Fairness.** In 2018, the Gender Shades study found face-analysis tools made far more errors on darker-skinned women (up to 34.7%) than on lighter-skinned men (0.8% at most). Models learn from data, and data has gaps, so the work still needs a person's review.
- **Uncertainty.** In 1962, an astronaut would not fly until a mathematician checked the computer's numbers. An agent should say when it is unsure, and ask.

> The rule: if AI were right 100% of the time, we wouldn't call it AI. Plan for when it's wrong.

## How Octopora's AI coding agents use a harness

[Octopora](/projects?project=ticket-management) is the workspace for software teams that I founded. Its AI is called Helpi, and Helpi Agents can pick up a ticket and write the code. The film ends with the harness around them:

- **Harm:** each agent run gets its own sandbox, with limits on time, steps and usage. By default, you approve the agent's plan for a ticket before it codes. It opens a pull request. You review it, and you merge.
- **Fairness:** each project member gets one vote per issue, and project roles decide who can start agents and approve plans. This does not remove bias from AI, so the work still needs a person's review.
- **Uncertainty:** Helpi can ask when a request is unclear and flags drafts it is less sure about. An agent that uses up its budget while coding pauses and asks.

Helpi Agents are on the Business plan and above, at [octopora.com](https://octopora.com).

## AI agents for business: where to start

Start with one workflow where a mistake is cheap to fix, and a strict harness around it. My [AI agent development cost guide](/blogs/ai-agent-development-cost) explains what a chatbot, an assistant and an agent cost to build and run, and the [cost calculator](/estimator) gives you a price range in two minutes.

## Sources

- The 1202 alarm: [Apollo 11](https://en.wikipedia.org/wiki/Apollo_11)
- Alan Turing, lecture to the London Mathematical Society, 20 February 1947
- [Dartmouth workshop](https://en.wikipedia.org/wiki/Dartmouth_workshop), [Sputnik 1](https://en.wikipedia.org/wiki/Sputnik_1), [Shakey the robot](https://en.wikipedia.org/wiki/Shakey_the_robot), [Apollo 17](https://en.wikipedia.org/wiki/Apollo_17), [the Lighthill report](https://en.wikipedia.org/wiki/Lighthill_report)
- [Deep Blue versus Garry Kasparov](https://en.wikipedia.org/wiki/Deep_Blue_versus_Garry_Kasparov), [Sojourner](https://en.wikipedia.org/wiki/Sojourner_%28rover%29)
- Remote Agent: [Deep Space 1](https://en.wikipedia.org/wiki/Deep_Space_1); JPL, Remote Agent Experiment Meets All Objectives (June 7, 1999); Havelund et al., Formal Analysis of the Remote Agent Before and After Flight (2000)
- [AlexNet](https://en.wikipedia.org/wiki/AlexNet), [Attention Is All You Need](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need), [ChatGPT](https://en.wikipedia.org/wiki/ChatGPT), [AutoGPT](https://en.wikipedia.org/wiki/AutoGPT), [Model Context Protocol](https://en.wikipedia.org/wiki/Model_Context_Protocol), [agent harness](https://en.wikipedia.org/wiki/Agent_harness)
- Harm: [Ariane flight V88](https://en.wikipedia.org/wiki/Ariane_flight_V88), 1996
- Fairness: Gender Shades, by Joy Buolamwini and Timnit Gebru, 2018 ([Joy Buolamwini](https://en.wikipedia.org/wiki/Joy_Buolamwini))
- Uncertainty: the numbers checked by hand in 1962, by [Katherine Johnson](https://en.wikipedia.org/wiki/Katherine_Johnson)

Names and logos belong to their owners. No affiliation or endorsement is implied, including by NASA. The film uses illustrations, not photographs.`,
    faq: [
      {
        question: "What is the difference between AI and AI agents?",
        answer:
          "AI on its own answers: you ask a question and get a reply. An AI agent pursues a goal: it plans, uses tools, checks the result and tries again, inside a harness of permissions, limits and checks.",
      },
      {
        question: "What is an agent harness?",
        answer:
          "Everything around the model that makes it an agent: the tools it may use, its permissions, limits on time, steps and spending, and the checks on its work, people included. Agent = model + harness.",
      },
      {
        question: "Is ChatGPT an AI agent?",
        answer:
          "A chat assistant on its own is closer to the engine: you ask, it answers. When a product gives the model a goal and tools, such as browsing, running code or acting in other apps, it starts to work as an agent.",
      },
      {
        question: "Are AI agents safe to use in a business?",
        answer:
          "They can be, with a strict harness: the fewest permissions that do the job, hard limits, logs, and a person before anything you cannot undo. Start with one workflow where a mistake is cheap to fix.",
      },
      {
        question: "What is the difference between agentic AI and AI agents?",
        answer:
          "Agentic AI usually names the approach, AI systems that pursue goals with some autonomy. An AI agent is one such system, built for a specific job.",
      },
    ],
  },
  fr: {
    slug: "difference-ia-agent-ia",
    title: "Différence entre IA et agent IA : le moteur et la fusée",
    part: "Décryptage",
    subtitle:
      "L'IA répond. Un agent agit. La différence racontée avec des fusées, et pourquoi le harness autour d'un agent compte le plus.",
    description:
      "Différence entre IA et agent IA : l'IA répond, l'agent planifie, utilise des outils et agit. Un film de 3 minutes, et ce qu'est le harness d'un agent IA.",
    readingTime: "7 min de lecture",
    videoTitle: "IA vs agents IA, expliqué avec des fusées",
    videoDescription:
      "Une histoire de l'IA et des agents IA en trois minutes, racontée avec des fusées, de l'alunissage de 1969 au harness : outils, permissions, limites et contrôles.",
    keywords: [
      "différence entre ia et agent ia",
      "c'est quoi un agent ia",
      "agent ia",
      "ia vs agent ia",
      "harness agent ia",
      "agent ia vs chatbot",
      "agent ia vs llm",
      "ia agentique",
    ],
    content: `L'IA seule est un moteur : vous demandez, elle répond. Un agent IA, c'est la fusée entière : vous lui donnez un objectif, et il planifie, utilise des outils, vérifie le résultat et recommence. Tout ce qui entoure le moteur a un nom, le **harness** (le harnais) : les outils, les permissions, les limites et les contrôles qui permettent à un agent de faire du vrai travail sans faire de vrais dégâts.

J'ai fait un film de trois minutes sur le sujet, parce que l'histoire de la conquête spatiale explique les agents IA mieux que n'importe quel schéma. Il est en anglais, avec des sous-titres en français. Regardez-le ci-dessus, ou lisez la version courte ci-dessous.

## La différence entre IA et agent IA, en bref

| En pratique | L'IA seule (le moteur) | L'agent IA (la fusée) |
|---|---|---|
| Vous lui donnez | Une question | Un objectif |
| Vous obtenez | Une réponse | Un résultat : une réservation, un correctif, un document |
| Son fonctionnement | Une réponse à la fois | Une boucle : planifier, agir avec des outils, vérifier, recommencer |
| Ce qu'elle peut toucher | Rien en dehors du chat | Les outils et permissions que vous accordez |
| Risque principal | Une mauvaise réponse | Une mauvaise action dans un vrai système |

## L'alarme 1202 : pourquoi les fusées expliquent les agents

Juillet 1969. Quelques minutes avant l'alunissage, l'ordinateur du module lunaire déclenche une alarme : 1202. Il a trop de tâches, alors il en reporte certaines, et le contrôle de mission dit qu'on peut continuer.

L'ordinateur n'était pas parfait. La mission était prête pour ça. Gardez cette scène en tête : une machine capable, un plan, et des personnes qui ont le pouvoir d'intervenir. C'est un agent IA avec un bon harness.

## Une courte histoire de l'IA et des agents IA

L'IA et la conquête spatiale ont grandi côte à côte. En 1947, Alan Turing résumait déjà le problème : une machine censée être infaillible ne peut pas aussi être intelligente.

- **1956 :** l'atelier de Dartmouth aide à lancer l'intelligence artificielle comme discipline. Un an plus tard, Spoutnik 1 atteint l'orbite.
- **1972 :** le robot Shakey sait désormais découper une tâche en étapes et les exécuter, un premier aperçu d'un agent.
- **1972 à 1973 :** le dernier équipage quitte la Lune, et la Grande-Bretagne entre dans un hiver de l'IA.
- **1997 :** Deep Blue bat le champion du monde d'échecs, et un rover se pose sur Mars.
- **1999 :** les deux chemins se croisent, quand la NASA laisse un logiciel d'IA, Remote Agent, piloter une sonde spatiale.
- **2012 à 2022 :** AlexNet, le transformer et ChatGPT rendent le moteur bien plus puissant.
- **2023 à 2024 :** AutoGPT et le Model Context Protocol lui donnent des objectifs, des outils et des connexions.
- **2026 :** le terme harness d'agent devient courant.

### 1999 : le premier agent dans l'espace

Remote Agent tournait sur la sonde Deep Space 1 et faisait ses propres plans. En moins d'un jour, un bug caché l'a figé. Au sol, l'équipe l'a arrêté, a trouvé la cause et l'a relancé. Au final, le test a atteint tous ses objectifs.

Planifier, agir, vérifier, avec une équipe prête à intervenir : la recette n'a pas changé depuis.

## L'IA seule : le moteur

Un grand modèle de langage (LLM), le type de modèle derrière ChatGPT, est le moteur. Vous posez une question, il rédige une réponse. Il ne réserve, n'envoie, ne supprime et ne déploie rien. S'il se trompe, vous obtenez une mauvaise réponse, et vous pouvez encore l'ignorer.

C'est pour ça qu'un assistant conversationnel est une bonne première étape : le risque reste à l'écran.

## C'est quoi un agent IA ? La fusée entière

Un agent IA place ce moteur dans une boucle. Donnez-lui un objectif, et il :

1. Planifie les étapes.
2. Utilise des outils : recherche, agenda, éditeur de code, votre CRM.
3. Vérifie le résultat.
4. Recommence, ou s'arrête et pose une question.

Les agents ne font pas que répondre. Ils agissent. Une mauvaise réponse, c'est une phrase ratée ; une mauvaise action, c'est un e-mail envoyé, un fichier supprimé ou une mise en production cassée. Le même modèle peut être inoffensif dans une fenêtre de chat et risqué avec vos accès administrateur.

## C'est quoi le harness d'un agent IA ?

Le harness est tout ce qui entoure le modèle et en fait un agent : les outils qu'il peut utiliser, les permissions qu'il détient, les limites de temps, d'étapes et de dépenses, et les contrôles sur son travail, humains compris. La formule courte : **agent = modèle + harness**.

Dans le film, l'IA est le moteur, et le harness est le reste de la fusée plus le contrôle de mission. Deux agents construits sur le même modèle peuvent se comporter très différemment, parce que le harness décide de ce que chacun peut toucher, du moment où il doit s'arrêter et de qui valide.

> Un bon harness : accorde le moins de permissions possible pour faire le travail, fixe des limites strictes, journalise chaque action et place une personne avant tout ce qui ne peut pas être annulé.

## Agent IA vs LLM, chatbot et IA agentique

### Agent IA vs LLM

Le LLM est le modèle. Un agent utilise un modèle pour décider de la suite, puis appelle des outils pour agir. Tout agent contient un modèle, mais la plupart des usages d'un modèle ne sont pas des agents.

### Agent IA vs chatbot

Un chatbot parle. Un chatbot scripté suit des boutons et des mots-clés, un chatbot IA répond avec ses propres mots, idéalement à partir de vos contenus. Un agent peut agir : retrouver une commande, réserver un créneau, ouvrir une pull request. Beaucoup de produits utiles sont entre les deux : un assistant qui répond et peut faire une ou deux actions sans risque.

### IA agentique vs agent IA

Les termes sont utilisés librement. L'IA agentique désigne en général l'approche : des systèmes d'IA qui poursuivent des objectifs avec une certaine autonomie, souvent plusieurs agents qui travaillent ensemble. Un agent IA est un de ces systèmes, conçu pour une tâche.

## Dommages, équité, incertitude : ce qu'il faut prévoir

- **Dommages.** En 1996, des erreurs logicielles ont fait dévier la première Ariane 5, perdue en moins d'une minute. Un agent avec trop de permissions peut échouer aussi vite : limitez ce qu'il peut toucher.
- **Équité.** En 2018, l'étude Gender Shades a montré que des outils d'analyse faciale se trompaient bien plus sur les femmes à peau foncée (jusqu'à 34,7 %) que sur les hommes à peau claire (0,8 % au plus). Les modèles apprennent des données, et les données ont des trous : le travail doit toujours être relu par une personne.
- **Incertitude.** En 1962, un astronaute a refusé de partir tant qu'une mathématicienne n'avait pas vérifié les calculs de l'ordinateur. Un agent doit dire quand il n'est pas sûr, et demander.

> La règle : si l'IA avait raison à 100 %, on ne l'appellerait pas IA. Prévoyez le moment où elle se trompe.

## Comment les agents de code IA d'Octopora utilisent un harness

[Octopora](/projects?project=ticket-management) est l'espace de travail pour équipes logicielles que j'ai fondé. Son IA s'appelle Helpi, et les Helpi Agents peuvent prendre un ticket et écrire le code. Le film se termine sur le harness qui les entoure :

- **Dommages :** chaque exécution d'agent a sa propre sandbox, avec des limites de temps, d'étapes et d'usage. Par défaut, vous validez le plan de l'agent pour un ticket avant qu'il code. Il ouvre une pull request. Vous la relisez, et vous fusionnez.
- **Équité :** chaque membre du projet a une voix par issue, et les rôles du projet décident qui peut lancer des agents et valider des plans. Cela ne retire pas les biais de l'IA : le travail doit toujours être relu par une personne.
- **Incertitude :** Helpi peut poser une question quand une demande n'est pas claire, et signale les brouillons dont il est moins sûr. Un agent qui épuise son budget en codant se met en pause et demande.

Les Helpi Agents sont inclus à partir du plan Business, sur [octopora.com](https://octopora.com).

## Un agent IA pour votre entreprise : par où commencer

Commencez par un seul processus, où une erreur coûte peu à corriger, avec un harness strict autour. Mon [guide des prix d'un agent IA](/blogs/agent-ia-entreprise-prix) détaille ce que coûtent un chatbot, un assistant et un agent, à construire et à faire tourner, et le [simulateur de devis](/estimator) vous donne une fourchette de prix en deux minutes.

## Sources

- L'alarme 1202 : [Apollo 11](https://en.wikipedia.org/wiki/Apollo_11)
- Alan Turing, conférence à la London Mathematical Society, 20 février 1947
- [Atelier de Dartmouth](https://en.wikipedia.org/wiki/Dartmouth_workshop), [Spoutnik 1](https://en.wikipedia.org/wiki/Sputnik_1), [Shakey](https://en.wikipedia.org/wiki/Shakey_the_robot), [Apollo 17](https://en.wikipedia.org/wiki/Apollo_17), [le rapport Lighthill](https://en.wikipedia.org/wiki/Lighthill_report)
- [Deep Blue contre Garry Kasparov](https://en.wikipedia.org/wiki/Deep_Blue_versus_Garry_Kasparov), [Sojourner](https://en.wikipedia.org/wiki/Sojourner_%28rover%29)
- Remote Agent : [Deep Space 1](https://en.wikipedia.org/wiki/Deep_Space_1) ; JPL, Remote Agent Experiment Meets All Objectives (7 juin 1999) ; Havelund et al., Formal Analysis of the Remote Agent Before and After Flight (2000)
- [AlexNet](https://en.wikipedia.org/wiki/AlexNet), [Attention Is All You Need](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need), [ChatGPT](https://en.wikipedia.org/wiki/ChatGPT), [AutoGPT](https://en.wikipedia.org/wiki/AutoGPT), [Model Context Protocol](https://en.wikipedia.org/wiki/Model_Context_Protocol), [agent harness](https://en.wikipedia.org/wiki/Agent_harness)
- Dommages : [vol 501 d'Ariane 5](https://en.wikipedia.org/wiki/Ariane_flight_V88), 1996
- Équité : Gender Shades, par Joy Buolamwini et Timnit Gebru, 2018 ([Joy Buolamwini](https://en.wikipedia.org/wiki/Joy_Buolamwini))
- Incertitude : les calculs vérifiés à la main en 1962 par [Katherine Johnson](https://en.wikipedia.org/wiki/Katherine_Johnson)

Les noms et logos appartiennent à leurs propriétaires. Aucune affiliation ni approbation n'est sous-entendue, y compris de la part de la NASA. Le film utilise des illustrations, pas des photographies.`,
    faq: [
      {
        question: "Quelle est la différence entre l'IA et un agent IA ?",
        answer:
          "L'IA seule répond : vous posez une question, elle donne une réponse. Un agent IA poursuit un objectif : il planifie, utilise des outils, vérifie le résultat et recommence, dans un harness de permissions, de limites et de contrôles.",
      },
      {
        question: "C'est quoi un agent IA ?",
        answer:
          "Un logiciel qui utilise un modèle d'IA pour atteindre un objectif, pas seulement pour répondre. Il découpe le travail en étapes, agit avec des outils (recherche, agenda, code, CRM), vérifie le résultat et s'arrête pour demander quand il n'est pas sûr.",
      },
      {
        question: "C'est quoi le harness d'un agent IA ?",
        answer:
          "Tout ce qui entoure le modèle et en fait un agent : les outils qu'il peut utiliser, ses permissions, les limites de temps, d'étapes et de dépenses, et les contrôles sur son travail, humains compris. Agent = modèle + harness.",
      },
      {
        question: "Un agent IA est-il sûr pour une entreprise ?",
        answer:
          "Il peut l'être, avec un harness strict : le moins de permissions possible, des limites, des journaux, et une personne avant tout ce qui ne peut pas être annulé. Commencez par un seul processus où une erreur coûte peu.",
      },
      {
        question: "Quelle est la différence entre IA agentique et agent IA ?",
        answer:
          "L'IA agentique désigne en général l'approche : des systèmes d'IA qui poursuivent des objectifs avec une certaine autonomie. Un agent IA est un de ces systèmes, conçu pour une tâche précise.",
      },
    ],
  },
};

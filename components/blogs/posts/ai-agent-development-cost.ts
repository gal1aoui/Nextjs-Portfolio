import type { BlogPost } from "../types";

export const aiAgentDevelopmentCostPost: BlogPost = {
  id: "ai-agent-development-cost",
  author: "Achref Gallaoui",
  publishedAt: "2026-12-08",
  en: {
    slug: "ai-agent-development-cost",
    title:
      "AI Agent Development Cost in 2027: A Practical Guide for Small Businesses",
    part: "Pricing guide",
    subtitle:
      "What a chatbot, a document assistant and a real AI agent cost to build and run, and how to keep each one safe.",
    description:
      "AI agent development cost explained: what a chatbot, a document assistant and an agent cost to build and run, plus the risks. Projects start at EUR 3,000.",
    readingTime: "8 min read",
    keywords: [
      "ai agent development",
      "ai agent development cost",
      "ai chatbot development",
      "llm integration services",
      "ai agent development services",
      "ai chatbot for website",
      "custom ai agent",
    ],
    content: `## What AI agent development costs, in short

AI agent development cost depends on scope far more than on the AI itself. My AI chatbot development and AI agent projects start at EUR 3,000 (about $3,300) for one focused workflow, and agents that work across several workflows start at EUR 30,000 (about $33,000). Most small businesses should start with the first kind.

For context, agency quotes for a single-workflow agent commonly run from $15,000 to $40,000, and multi-system builds from $40,000 to $150,000 or more. Hosted no-code agent platforms often cost $20 to $250 or more per month. Those are third-party market ranges, not my prices, and the gap comes mostly from scope, integrations and overhead.

This guide explains what you are actually buying, what it costs to build and to run, which risks matter, and how I keep them under control.

## Chatbot, assistant or agent: what you are actually buying

The words "AI chatbot" cover three different products, and the price and the risk change a lot between them.

| Type | What it does | Main risk |
|---|---|---|
| Scripted chatbot | Follows fixed rules, buttons and keywords | Frustrates visitors who phrase things differently |
| Assistant with sources | Answers from your own documents and shows where the answer came from | A wrong or outdated answer |
| Agent with tools | Reads and also acts: books, updates, drafts, sends | A wrong action in a real system |

### The assistant that answers from your content

This is what most small businesses need. The assistant searches your pages, PDFs and price lists, finds the relevant passages and writes the answer from them, with a link to the source. If nothing relevant is found, it says so instead of guessing.

That is the core of LLM integration services: connecting a language model to your own content so it answers from facts you control.

### The agent that takes actions

An agent goes one step further and uses tools. It can look up an order, create a lead in your CRM, propose a meeting slot or fill a document template. Every tool is a permission you grant, which makes it also a cost, a risk and a test case.

A custom AI agent is only worth building when the action saves real time and you can describe exactly when it should and should not happen.

## Small-business use cases that pay off

These are the workflows that pay off first for a small business:

- **Answering customers from your own pages.** Opening hours, delivery zones, prices, policies. An AI chatbot for a website handles these at 2 a.m. and points to the page it used.
- **Capturing leads from missed questions.** When the assistant cannot answer, it asks for an email address and forwards the question to you. A visitor who would have left becomes a lead.
- **Drafting documents from templates.** Quotes, letters or reports filled from your template and the case details, then reviewed by a person.
- **Sorting requests.** Incoming emails or tickets are labelled, prioritized and routed to the right person.
- **Internal search.** Staff ask a question and get the answer from the handbook or past projects, with the source page.

Notice what is missing: nothing here lets the AI spend money, delete data or write to customers on its own. That is deliberate.

I have built this kind of system. [Helpdot](/projects?project=helpdot), which I co-built with Ala Baganne, is an AI chat bubble for small business websites: it answers from the owner's pages and files in five languages and turns missed questions into leads. [Acta](/projects?project=acta), also co-built with Ala Baganne, answers from a notary or law firm's own files with the source page, and drafts, translates and anonymizes documents.

## What AI agent development costs to build

The starting point for an AI agent or chatbot with me is EUR 3,000. Five things move the price from there:

1. **Sources.** Ten clean pages are easy. Years of scattered PDFs, spreadsheets and emails need cleaning before the assistant can use them.
2. **Tools.** A read-only assistant is simpler than one that books, updates a CRM or sends a message.
3. **Channels and languages.** A website bubble is the baseline. WhatsApp, voice or five languages add work.
4. **Evaluation.** The more a wrong answer costs you, the more testing the use case deserves.
5. **Admin side.** Seeing conversations, fixing gaps and editing content needs a small back office.

If the assistant is one feature inside a bigger product, it belongs in a Product build, which starts at EUR 15,000 (about $16,500). You can see the tiers on the [pricing page](/pricing#packages).

You can also spend less. If you have a dozen fixed questions, a well-written FAQ page or a no-code chat widget is cheaper and may be enough. A custom build makes sense when answers must come from your own documents, when you need several languages, when you want to own your data, or when the assistant has to connect to your tools.

## What an AI agent costs to run

The build is a one-off cost. Running it is a small, continuous one, and it has four parts:

| Running cost | What it covers | How it behaves |
|---|---|---|
| Model usage | Paid per amount of text processed in each conversation | Grows with traffic and conversation length |
| Hosting | The app, the document index and the logs | Small and steady |
| Monitoring and updates | Alerts, security updates, re-indexing when your content changes | Steady |
| Human review | A person reads flagged conversations and fixes gaps | Your time, a short weekly review at first |

A short customer question answered from your pages usually costs cents, not euros, in model usage. Long conversations, large attached documents and heavy traffic raise it, so I set limits on message length and on requests per visitor. I prefer to set up the model account in your name, so the bill and the control are yours.

For hosting, monitoring and updates, my Care plan starts at EUR 150 a month (about $165) and covers hosting, updates, backups, monitoring and 2 hours of changes. The [maintenance cost guide](/blogs/website-maintenance-services-cost) explains what to expect from any maintenance contract.

## The risks, and how to contain them

An assistant that talks to your customers is a public-facing system, so treat it like one. These are the risks I plan for:

1. **Wrong answers.** The assistant answers only from retrieved content, shows the source, and says it does not know when nothing matches, then offers a human contact.
2. **Privacy and GDPR.** Decide what personal data may enter a conversation, tell visitors what happens to it, keep logs only as long as you need them, and sign a data processing agreement with each provider. For legal, medical or financial data, get proper legal advice first. I am a developer, not a lawyer.
3. **Actions without limits.** Start read-only. Give each tool a narrow job, put an approval step in front of anything that spends money, changes a record or writes to a customer, and cap requests per visitor.
4. **No visibility.** Log every conversation, the sources used and every tool call, so a bad answer can be traced and fixed.
5. **Stale content.** When prices or policies change, the assistant must be re-indexed, or it keeps repeating the old ones.

> Rule I follow on every project: the first version reads and suggests, and a person approves anything that cannot be undone.

I run assistants myself, so I see how they behave beyond a demo. The AI assistant on this portfolio answers visitors' questions from the site's own content, with ready-made question buttons that still work if the model is unavailable, and request limits against abuse. Helpi, the assistant inside Octopora, the team workspace I built and run myself, lives inside a product with project data, which is a harder setting than a FAQ bubble.

## How I approach AI agent development

My [AI agent development services](/services#ai) follow the same path on every project:

1. **One workflow first.** We pick the question or task that costs you the most time and build only that.
2. **Retrieval over your own content.** The assistant reads your pages and files instead of relying on what the model remembers, so answers stay close to your facts.
3. **Cited answers.** Every answer links to its source, so you and your customers can check it in one click.
4. **Evaluation on real questions before launch.** I collect real questions from your inbox, calls and chat history, including awkward ones, write the expected answer for each, and rerun the list after every change.
5. **Launch small, then widen.** I watch the logs for a few weeks, fix the gaps, and only then add a second workflow or a tool.

If a better FAQ page solves the problem, I will tell you that instead of selling you an agent.

## Next step

The fastest way to get a number is the [price estimator](/pricing#estimator): pick the project type, size, features and options, and you get a price range and a timeline in EUR, USD, GBP, CHF or CAD.

If you already know your first workflow, send me three real questions your customers ask. I will tell you honestly whether you need an assistant, an agent or just a better FAQ page, and what it would cost.`,
    faq: [
      {
        question: "How much does it cost to build an AI agent?",
        answer:
          "It depends on scope. My AI agent or chatbot projects start at EUR 3,000 (about $3,300) for one focused workflow, and agents across several workflows start at EUR 30,000. Agency quotes for single-workflow agents commonly run from $15,000 to $40,000.",
      },
      {
        question: "How much do AI agents cost per month?",
        answer:
          "The monthly cost is usually hosting, monitoring, updates and model usage, which is paid per amount of text processed. A simple assistant that answers short questions costs little in model usage, and the total grows with traffic. Hosted no-code agent platforms often charge from $20 to $250 or more per month.",
      },
      {
        question: "Can I make an AI agent for free?",
        answer:
          "You can build a basic one with free tiers of hosted tools, and it is fine for testing an idea. It rarely holds up for customers, because you still need reliable hosting, privacy settings, logging and testing on real questions. The real cost is the time spent making it dependable.",
      },
      {
        question:
          "What is the difference between an AI chatbot and an AI agent?",
        answer:
          "A chatbot answers questions, either from fixed rules or from your documents. An agent also takes actions through tools, such as creating a lead, booking a slot or drafting a document. Because an agent can change things in your systems, it needs approval steps and limits.",
      },
      {
        question: "Is an AI assistant safe for my customers' data?",
        answer:
          "It can be, if you decide upfront what personal data may enter a conversation, keep logs only as long as needed, and sign a data processing agreement with each provider. For legal, medical or financial data, get legal advice before launch.",
      },
    ],
  },
  fr: {
    slug: "agent-ia-entreprise-prix",
    title: "Agent IA pour entreprise : prix, cas d'usage et mise en place",
    part: "Guide des prix",
    subtitle:
      "Chatbot, assistant sur vos documents ou agent qui agit : ce que chacun coûte à construire et à exploiter, et comment limiter les risques.",
    description:
      "Agent IA entreprise : prix à partir de 3 000 EUR, différence entre chatbot, assistant et agent, coûts d'exploitation, RGPD et risques à maîtriser.",
    readingTime: "8 min de lecture",
    keywords: [
      "agent ia entreprise",
      "prix agent ia",
      "intégration ia",
      "chatbot ia site web",
      "développement agent ia",
      "intelligence artificielle pme",
      "agent ia pour entreprise",
    ],
    content: `## Combien coûte un agent IA pour une entreprise ?

Un agent IA entreprise coûte à partir de 3 000 EUR (environ 2 850 CHF ou 4 650 CAD) pour un assistant qui répond à partir de vos propres documents, et à partir de 30 000 EUR (environ 28 500 CHF) pour des agents qui couvrent plusieurs processus. Le prix d'un agent IA dépend du périmètre, c'est-à-dire de ce qu'il lit et de ce qu'il peut faire, bien plus que de l'IA elle-même.

À titre de repère, les devis d'agences pour un agent sur un seul processus tournent couramment autour de 15 000 à 40 000 dollars, et de 40 000 à 150 000 dollars ou plus pour des intégrations multi-outils. Les plateformes d'agents hébergées, sans code, coûtent souvent de 20 à 250 dollars ou plus par mois. Ce sont des ordres de grandeur du marché, pas mes tarifs.

## Chatbot, assistant ou agent : ce que vous achetez vraiment

L'expression « chatbot IA » recouvre trois produits différents, dont le prix et le risque varient beaucoup.

| Type | Ce qu'il fait | Risque principal |
|---|---|---|
| Chatbot scripté | Suit des règles fixes, des boutons et des mots-clés | Frustre les visiteurs qui formulent autrement |
| Assistant avec sources | Répond à partir de vos documents et montre d'où vient la réponse | Une réponse fausse ou périmée |
| Agent avec outils | Lit, mais agit aussi : réserve, met à jour, rédige, envoie | Une mauvaise action dans un vrai système |

### L'assistant qui répond à partir de vos contenus

C'est ce dont la plupart des petites entreprises ont besoin. L'assistant cherche dans vos pages, vos PDF et vos grilles de prix, rédige la réponse à partir des passages trouvés et ajoute un lien vers la source. S'il ne trouve rien, il le dit au lieu d'inventer.

C'est le cœur de l'intégration IA : relier un modèle de langage à vos propres contenus pour qu'il réponde à partir de faits que vous maîtrisez.

### L'agent qui agit avec des outils

Un agent va plus loin et utilise des outils. Il peut consulter une commande, créer un prospect dans votre CRM, proposer un créneau de rendez-vous ou remplir un modèle de document. Chaque outil est une permission que vous accordez, donc aussi un coût, un risque et un cas de test.

Un agent sur mesure ne vaut la peine que si l'action fait gagner un vrai temps et si vous pouvez décrire précisément quand elle doit, ou ne doit pas, se déclencher.

## Cas d'usage concrets pour une PME

L'intelligence artificielle pour une PME n'a pas besoin de grands projets. Voici les usages qui rapportent en premier :

- **Répondre aux clients à partir de vos propres pages.** Horaires, zones de livraison, tarifs, conditions. Un chatbot IA sur votre site web répond à 2 h du matin et renvoie vers la page qu'il a utilisée.
- **Transformer les questions sans réponse en prospects.** Quand l'assistant ne sait pas répondre, il demande une adresse e-mail et vous transmet la question. Un visiteur qui serait parti devient un contact.
- **Rédiger des documents à partir de modèles.** Devis, courriers ou comptes rendus remplis à partir de votre modèle et des éléments du dossier, puis relus par une personne.
- **Trier les demandes.** Les e-mails ou tickets entrants sont classés, hiérarchisés et envoyés à la bonne personne.
- **Recherche interne.** L'équipe pose une question et obtient la réponse tirée du guide interne ou des anciens dossiers, avec la page source.

Remarquez ce qui manque : rien ici ne permet à l'IA de dépenser de l'argent, de supprimer des données ou d'écrire seule à vos clients. C'est voulu.

J'ai déjà construit ce type de système. [Helpdot](/projects?project=helpdot), que j'ai co-conçu avec Ala Baganne, est une bulle de chat IA pour les sites de petites entreprises : elle répond à partir des pages et des fichiers du propriétaire, en cinq langues, et transforme les questions restées sans réponse en prospects. C'est utile sur des marchés multilingues comme la Suisse, la Belgique ou le Québec. [Acta](/projects?project=acta), également co-conçu avec Ala Baganne, répond à partir des dossiers d'une étude notariale ou d'un cabinet d'avocats, avec la page source, et rédige, traduit et anonymise des documents.

## Ce que coûte le développement d'un agent IA

Mon point de départ pour un agent IA ou un chatbot est de 3 000 EUR. Cinq éléments font ensuite varier le prix :

1. **Les sources.** Dix pages propres, c'est simple. Des années de PDF, de tableurs et d'e-mails dispersés demandent un nettoyage avant que l'assistant puisse s'en servir.
2. **Les outils.** Un assistant en lecture seule est plus simple qu'un assistant qui réserve, met à jour un CRM ou envoie un message.
3. **Les canaux et les langues.** Une bulle sur le site est la base. WhatsApp, la voix ou cinq langues ajoutent du travail.
4. **L'évaluation.** Plus une mauvaise réponse vous coûte cher, plus le cas d'usage mérite de tests.
5. **L'administration.** Consulter les conversations, combler les lacunes et modifier les contenus demande un petit espace d'administration.

Si l'assistant n'est qu'une fonctionnalité d'un produit plus large, il relève d'un projet de type Produit, à partir de 15 000 EUR (environ 14 250 CHF). Les paliers sont détaillés sur la [page des tarifs](/pricing#packages).

Vous pouvez aussi dépenser moins. Si vous avez une douzaine de questions fixes, une page FAQ bien écrite ou un widget de chat sans code coûte moins cher et peut suffire. Le développement d'un agent IA sur mesure se justifie quand les réponses doivent venir de vos propres documents, quand il faut plusieurs langues, quand vous voulez garder la maîtrise de vos données, ou quand l'assistant doit se brancher sur vos outils.

## Ce que coûte l'exploitation d'un agent IA

La construction est un coût ponctuel. L'exploitation est un coût continu, qui comprend quatre postes :

| Poste | Ce qu'il couvre | Comment il évolue |
|---|---|---|
| Utilisation du modèle | Payée selon la quantité de texte traitée à chaque conversation | Augmente avec le trafic et la longueur des échanges |
| Hébergement | L'application, l'index de documents et les journaux | Faible et stable |
| Suivi et mises à jour | Alertes, mises à jour de sécurité, réindexation quand vos contenus changent | Stable |
| Relecture humaine | Une personne lit les conversations signalées et comble les lacunes | Votre temps, une courte revue hebdomadaire au début |

Une courte question client traitée à partir de vos pages coûte en général quelques centimes d'utilisation du modèle, pas des euros. Les longues conversations, les gros documents joints et un fort trafic font monter la facture, donc je fixe des limites de longueur de message et de requêtes par visiteur. Je préfère créer le compte du modèle à votre nom, pour que la facture et le contrôle restent chez vous.

Pour l'hébergement, le suivi et les mises à jour, mon forfait Care démarre à 150 EUR par mois (environ 140 CHF ou 230 CAD) et couvre l'hébergement, les mises à jour, les sauvegardes, la surveillance et 2 heures de modifications. Le [guide sur le prix de la maintenance](/blogs/maintenance-site-internet-prix) explique ce qu'il faut attendre de n'importe quel contrat de maintenance.

## Les risques, et comment les maîtriser

Un assistant qui parle à vos clients est un système public : traitez-le comme tel. Voici les risques que je prévois :

1. **Les réponses fausses.** L'assistant ne répond qu'à partir des contenus retrouvés, affiche la source, dit qu'il ne sait pas quand rien ne correspond, puis propose un contact humain.
2. **La vie privée et le RGPD.** Décidez quelles données personnelles peuvent entrer dans une conversation, informez les visiteurs de ce qu'elles deviennent, conservez les journaux le temps nécessaire seulement, et signez un accord de traitement des données avec chaque prestataire. Les équivalents suisse et québécois du RGPD posent des exigences voisines. Pour des données juridiques, médicales ou financières, prenez conseil auprès d'un juriste avant le lancement : je suis développeur, pas juriste.
3. **Les actions sans limites.** On commence en lecture seule. Chaque outil a une mission étroite, une étape de validation précède tout ce qui dépense de l'argent, modifie une fiche ou écrit à un client, et le nombre de requêtes par visiteur est plafonné.
4. **Le manque de visibilité.** Je journalise chaque conversation, les sources utilisées et chaque appel d'outil, pour qu'une mauvaise réponse puisse être retrouvée et corrigée.
5. **Les contenus périmés.** Quand les prix ou les conditions changent, l'assistant doit être réindexé, sinon il répète les anciens.

> Ma règle sur chaque projet : la première version lit et propose, et une personne valide tout ce qui ne peut pas être annulé.

J'exploite moi-même des assistants, donc je vois comment ils se comportent au-delà d'une démonstration. L'assistant IA de ce portfolio répond aux questions des visiteurs à partir du contenu du site, avec des boutons de questions prêtes à l'emploi qui fonctionnent même si le modèle est indisponible, et des limites de requêtes contre les abus. Helpi, l'assistant d'Octopora, l'espace de travail d'équipe que j'ai construit seul, vit dans un produit qui contient des données de projet, un cadre plus exigeant qu'une bulle de FAQ.

## Ma méthode pour mettre en place un agent IA

Mes [services de développement d'agents IA](/services#ai) suivent le même chemin sur chaque projet :

1. **Un seul processus d'abord.** On choisit la question ou la tâche qui vous prend le plus de temps et on ne construit que celle-là.
2. **Une recherche dans vos propres contenus.** L'assistant lit vos pages et vos fichiers au lieu de se fier à ce que le modèle a retenu, ce qui garde les réponses proches de vos faits.
3. **Des réponses sourcées.** Chaque réponse renvoie à sa source, pour que vous et vos clients puissiez vérifier en un clic.
4. **Une évaluation sur de vraies questions avant le lancement.** Je rassemble de vraies questions tirées de vos e-mails, de vos appels et de vos conversations, y compris les plus tordues, j'écris la réponse attendue pour chacune, et je relance la liste après chaque modification.
5. **Un lancement modeste, puis un élargissement.** Je surveille les journaux pendant quelques semaines, je comble les lacunes, et seulement ensuite j'ajoute un deuxième processus ou un outil.

## Étape suivante

Le plus rapide pour obtenir un chiffre est l'[estimateur de prix](/pricing#estimator) : choisissez le type de projet, la taille, les fonctionnalités et les options, et vous obtenez une fourchette de prix et un délai en EUR, USD, GBP, CHF ou CAD.

Si vous connaissez déjà votre premier processus, envoyez-moi trois vraies questions que vos clients posent. Je vous dirai honnêtement s'il vous faut un assistant, un agent ou simplement une meilleure page FAQ, et ce que cela coûterait.`,
    faq: [
      {
        question: "Quel est le prix d'un agent IA pour une entreprise ?",
        answer:
          "Cela dépend du périmètre. Mes projets d'agent IA ou de chatbot démarrent à 3 000 EUR pour un processus ciblé, et les agents qui couvrent plusieurs processus démarrent à 30 000 EUR. Côté agences, les devis pour un agent sur un seul processus tournent couramment autour de 15 000 à 40 000 dollars.",
      },
      {
        question: "Comment mettre en place un agent IA dans mon entreprise ?",
        answer:
          "On commence par choisir un seul processus qui vous fait perdre du temps, par exemple répondre aux questions fréquentes de vos clients. On relie ensuite l'assistant à vos propres documents, on le teste sur de vraies questions, puis on le lance en surveillant les journaux. Les outils et les actions viennent après, une fois les réponses fiables.",
      },
      {
        question: "Quelle est la différence entre un chatbot et un agent IA ?",
        answer:
          "Un chatbot répond à des questions, à partir de règles fixes ou de vos documents. Un agent agit aussi grâce à des outils, par exemple créer un prospect, réserver un créneau ou rédiger un document. Comme il peut modifier des choses dans vos systèmes, il demande des étapes de validation et des limites.",
      },
      {
        question: "Quel est le meilleur outil d'IA pour les entreprises ?",
        answer:
          "Il n'existe pas de meilleur outil universel : tout dépend du cas d'usage. Un outil généraliste convient pour écrire ou résumer, mais pour répondre à vos clients à partir de vos propres documents, mieux vaut un assistant relié à vos contenus, avec sources et limites. Commencez par définir le processus à améliorer avant de choisir la technologie.",
      },
      {
        question: "Un agent IA est-il conforme au RGPD ?",
        answer:
          "Il peut l'être si vous décidez à l'avance quelles données personnelles entrent dans les conversations, si vous limitez la durée de conservation des journaux et si vous signez un accord de traitement des données avec chaque prestataire. Pour des données juridiques, médicales ou financières, demandez conseil à un juriste avant le lancement.",
      },
    ],
  },
};

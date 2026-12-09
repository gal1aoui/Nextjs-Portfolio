import {
  carePlans,
  DAY_RATE_EUR,
  packages,
  serviceStartingPrices,
  type CarePlan,
  type CarePlanId,
  type PackageId,
  type PricingPackage,
} from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { type AppLanguage } from "@/i18n/settings";

export interface RecruiterQuestion {
  id: string;
  question: string;
  answers: string[];
}

/*
 * The suggested questions in the QA drawer and dock, answered instantly
 * without the model. They are written for potential clients, in priority
 * order: only the first four show at once, and the next one takes the place
 * of each question asked. Prices, timelines and years come from config, so
 * the answers never drift from the pricing page.
 */

const packageById = Object.fromEntries(
  packages.map((pack) => [pack.id, pack]),
) as Record<PackageId, PricingPackage>;

const planById = Object.fromEntries(
  carePlans.map((plan) => [plan.id, plan]),
) as Record<CarePlanId, CarePlan>;

const years = siteConfig.yearsOfExperience;
const { launch, mvp, product } = packageById;
const { care, growth, partner } = planById;

function euros(amount: number, language: AppLanguage) {
  return new Intl.NumberFormat(language === "fr" ? "fr-FR" : "en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const eurEn = (amount: number) => euros(amount, "en");
const eurFr = (amount: number) => euros(amount, "fr");
const weeksEn = ({ weeks: [min, max] }: PricingPackage) =>
  `${min} to ${max} weeks`;
const weeksFr = ({ weeks: [min, max] }: PricingPackage) =>
  `${min} à ${max} semaines`;

const recruiterQaByLanguage: Record<AppLanguage, RecruiterQuestion[]> = {
  en: [
    {
      id: "services",
      question: "What services do you offer?",
      answers: [
        "I cover the whole product: web apps and SaaS, mobile and desktop apps, AI agents, design, deployment and hosting, SEO, AI video and maintenance. You can hire me for one of them or for a complete product. [[services]]",
        "Services combine: a web or mobile app with its design and deployment, then monthly maintenance after launch. Each one has a published starting price. [[services]] [[pricing]]",
        "From the first wireframe to the store release and the years after launch: design, development, deployment, domains, SEO and maintenance. When a project needs a specialist I do not cover, I say so upfront. [[services]]",
      ],
    },
    {
      id: "pricing",
      question: "How much does a project cost?",
      answers: [
        `A website starts from ${eurEn(launch.fromEur)}, an MVP from ${eurEn(mvp.fromEur)} and a complete product from ${eurEn(product.fromEur)}. The estimator gives you a range for your own scope in about two minutes, and the final price is a written fixed quote. [[pricing]]`,
        `My day rate is ${eurEn(DAY_RATE_EUR)}, and most projects are fixed-price per milestone, agreed in writing before work starts. Packages start from ${eurEn(launch.fromEur)} for a website and ${eurEn(mvp.fromEur)} for an MVP. [[pricing]]`,
        `It depends on the scope: a Launch website starts from ${eurEn(launch.fromEur)}, an MVP from ${eurEn(mvp.fromEur)}, and larger platforms are quoted after a scoping call. Hosting, domains and paid APIs stay on your own accounts. [[pricing]]`,
      ],
    },
    {
      id: "timeline",
      question: "How long does a project take?",
      answers: [
        `A website usually takes ${weeksEn(launch)}, an MVP ${weeksEn(mvp)} and a complete product ${weeksEn(product)}. The written quote sets the milestones and the timeline before work starts. [[pricing]]`,
        `An MVP typically takes ${weeksEn(mvp)} and a website ${weeksEn(launch)}. For a fixed date, the estimator includes a fast-track option. [[pricing]]`,
        "It depends on the scope, but you see progress early: I share regular demos on a live staging link. The estimator gives a timeline for your own project. [[pricing]]",
      ],
    },
    {
      id: "availability",
      question: "When can you start?",
      answers: [
        "I usually reply within one business day. Send me a short brief, message me on WhatsApp or ask for a call, and I will confirm when I can start. [[contact]] [[whatsapp]]",
        "It depends on my current projects, so the quickest way to know is a short brief or a WhatsApp message. I usually reply within one business day. [[contact]] [[whatsapp]]",
        "Tell me about the project and your deadline, and the start date will be in the written quote. For a tight date, there is a fast-track option. [[contact]] [[pricing]]",
      ],
    },
    {
      id: "about",
      question: "Who are you, and what do you do?",
      answers: [
        `I am Achref Gallaoui, a freelance full-stack developer with ${years}+ years of production experience. I design, build, launch and maintain web apps, mobile and desktop apps, AI agents and websites for startups and small businesses. [[services]]`,
        "I build web, mobile and AI products for clients in Europe, the US, Canada and Tunisia, and I run products of my own, such as Octopora and 9hiwa. That is why I design for what happens after launch. [[projects]]",
        `You work directly with me, from the first call to maintenance, with no account managers and no hand-offs. I have been shipping software to production for ${years}+ years. [[services]] [[resume]]`,
      ],
    },
    {
      id: "process",
      question: "How does a project with you work?",
      answers: [
        "It starts with a discovery call about your goals, users and budget. You then get a written scope with a fixed price per milestone, follow the build through regular demos, and own every account at launch. [[contact]]",
        "Five steps: discovery call, written scope and quote, design and build with regular demos, launch in accounts you own, then an optional care plan. Nothing starts before you approve the quote. [[contact]]",
        "You talk to me directly at every step. After a short call I send a written scope and a fixed quote, then you follow real progress on a live staging link. [[contact]] [[pricing]]",
      ],
    },
    {
      id: "ai",
      question: "Can you add AI to my product or website?",
      answers: [
        `Yes. I build assistants that answer from your own documents, agents that act in your tools with human approval, and AI features inside existing products. AI projects start from ${eurEn(serviceStartingPrices.ai)}. [[services]] [[projects]]`,
        "I co-built two AI products with Ala Baganne: Acta, for notaries and law firms, and Helpdot, a chat assistant for small business websites. Model usage stays on your own account, so you keep control of the running costs. [[projects]]",
        `A website chatbot grounded in your own content, a document assistant or an agent that updates records: each one starts with a clear scope and a fixed quote, from ${eurEn(serviceStartingPrices.ai)}. [[services]] [[pricing]]`,
      ],
    },
    {
      id: "maintenance",
      question: "Do you maintain the product after launch?",
      answers: [
        `Yes. Care plans start from ${eurEn(care.monthlyEur)} per month and cover hosting, security updates, backups, monitoring and monthly hours for changes. [[pricing]]`,
        "The Launch and MVP packages include 30 days of support after launch, and Product includes 60. After that, a monthly care plan keeps it safe and improving. [[pricing]]",
        `Yes, through a monthly care plan: Care at ${eurEn(care.monthlyEur)}, Growth at ${eurEn(growth.monthlyEur)} or Partner at ${eurEn(partner.monthlyEur)} per month, depending on how much development you need. [[pricing]]`,
      ],
    },
    {
      id: "projects",
      question: "What have you built?",
      answers: [
        "I run my own products, Octopora, 9hiwa and 9hiwa Coffee, and I built client websites such as NGS Partners and AssistRomande. I also co-built the AI products Acta and Helpdot with Ala Baganne. [[projects]]",
        "My work covers SaaS platforms, mobile apps, AI products and business websites, from products I founded to sites for clients. [[projects]]",
        "Octopora, 9hiwa and 9hiwa Coffee are products I founded and still run, so I know what a product needs after launch, not only before it. [[projects]]",
      ],
    },
    {
      id: "existing",
      question: "Can you take over an existing project?",
      answers: [
        "Yes. I start with an audit of the code, the hosting and the open issues, then propose fixes, a maintenance plan or a rebuild only where it is worth it. [[contact]]",
        "Yes, even when another developer or agency built it. The audit tells you what to fix first, and a care plan can keep it updated and monitored afterwards. [[contact]] [[pricing]]",
        "Yes. After an audit, I propose the smallest change that solves the problem: fixes, updates, a care plan, or a rebuild only where it is worth it. [[contact]]",
      ],
    },
    {
      id: "ownership",
      question: "Who owns the code and the accounts?",
      answers: [
        "You do. The repository, hosting, domains and third-party accounts are created in your name or transferred to you at handover.",
        "Everything is yours: code, hosting, domains and accounts. You are never locked in, and you can take the code to another developer at any time.",
        "You own all of it. Third-party costs such as hosting, domains and AI model usage also stay on your own accounts, so you are never locked in. [[pricing]]",
      ],
    },
    {
      id: "location",
      question: "Where are you based?",
      answers: [
        "I am based in Tunisia and work remotely with clients in Europe, the US and Canada. My working day (UTC+1) overlaps fully with European business hours and with mornings in North America.",
        "In Tunisia, on UTC+1. I work in English and French, for calls, documents and the product itself, and I invoice in the currency of your region. [[contact]]",
        "I work remotely from Tunisia, with a lower cost base than London, Paris or New York, and the same stack and standards. [[pricing]]",
      ],
    },
    {
      id: "resume",
      question: "Can I see your resume?",
      answers: [
        "Of course. My resume lists my roles, dates and stack in full. [[resume]]",
        "Sure, here it is. It covers my experience, skills and education. [[resume]]",
        "Yes. This is the current version, feel free to share it with your team. [[resume]]",
      ],
    },
  ],
  fr: [
    {
      id: "services",
      question: "Quels services proposez-vous ?",
      answers: [
        "Je couvre tout le produit : applications web et SaaS, applications mobiles et desktop, agents IA, design, déploiement et hébergement, SEO, vidéo IA et maintenance. Vous pouvez faire appel à moi pour un seul service ou pour un produit complet. [[services]]",
        "Les services se combinent : une application web ou mobile avec son design et son déploiement, puis une maintenance mensuelle après la mise en ligne. Chacun a un prix de départ publié. [[services]] [[pricing]]",
        "De la première maquette à la publication sur les stores, puis les années qui suivent : design, développement, déploiement, domaines, SEO et maintenance. Quand un projet demande une expertise que je ne couvre pas, je vous le dis dès le départ. [[services]]",
      ],
    },
    {
      id: "pricing",
      question: "Combien coûte un projet ?",
      answers: [
        `Un site démarre à partir de ${eurFr(launch.fromEur)}, un MVP à partir de ${eurFr(mvp.fromEur)} et un produit complet à partir de ${eurFr(product.fromEur)}. Le simulateur vous donne une fourchette adaptée à votre projet en deux minutes environ, et le prix final fait l'objet d'un devis écrit à prix fixe. [[pricing]]`,
        `Mon TJM est de ${eurFr(DAY_RATE_EUR)}, et la plupart des projets sont au forfait, par jalon, validés par écrit avant le démarrage. Les formules démarrent à ${eurFr(launch.fromEur)} pour un site et à ${eurFr(mvp.fromEur)} pour un MVP. [[pricing]]`,
        `Cela dépend du périmètre : un site Lancement démarre à ${eurFr(launch.fromEur)}, un MVP à ${eurFr(mvp.fromEur)}, et les plateformes plus larges sont chiffrées après un appel de cadrage. L'hébergement, les domaines et les API payantes restent sur vos propres comptes. [[pricing]]`,
      ],
    },
    {
      id: "timeline",
      question: "Combien de temps faut-il pour un projet ?",
      answers: [
        `Un site prend en général ${weeksFr(launch)}, un MVP ${weeksFr(mvp)} et un produit complet ${weeksFr(product)}. Le devis écrit fixe les jalons et le planning avant le démarrage. [[pricing]]`,
        `Un MVP prend en général ${weeksFr(mvp)} et un site ${weeksFr(launch)}. Pour une date imposée, le simulateur propose une option accélérée. [[pricing]]`,
        "Cela dépend du périmètre, mais vous voyez les progrès très tôt : je partage des démos régulières sur un lien de préproduction. Le simulateur vous donne un délai pour votre propre projet. [[pricing]]",
      ],
    },
    {
      id: "availability",
      question: "Quand pouvez-vous commencer ?",
      answers: [
        "Je réponds en général sous un jour ouvré. Envoyez-moi un court descriptif, écrivez-moi sur WhatsApp ou demandez un appel, et je vous confirme quand je peux commencer. [[contact]] [[whatsapp]]",
        "Cela dépend de mes projets en cours : le plus rapide est de m'envoyer un court descriptif ou un message WhatsApp. Je réponds en général sous un jour ouvré. [[contact]] [[whatsapp]]",
        "Présentez-moi le projet et votre échéance : la date de démarrage figurera dans le devis écrit. Pour un délai serré, une option accélérée existe. [[contact]] [[pricing]]",
      ],
    },
    {
      id: "about",
      question: "Qui êtes-vous et que faites-vous ?",
      answers: [
        `Je suis Achref Gallaoui, développeur full stack freelance avec plus de ${years} ans d'expérience en production. Je conçois, développe, mets en ligne et maintiens des applications web, mobiles et desktop, des agents IA et des sites pour des startups et des petites entreprises. [[services]]`,
        "Je développe des produits web, mobiles et IA pour des clients en Tunisie, en Europe, aux États-Unis et au Canada, et je gère mes propres produits, comme Octopora et 9hiwa. C'est pourquoi je conçois en pensant à l'après-lancement. [[projects]]",
        `Vous travaillez directement avec moi, du premier appel à la maintenance, sans intermédiaire ni passage de relais. Je mets du code en production depuis plus de ${years} ans. [[services]] [[resume]]`,
      ],
    },
    {
      id: "process",
      question: "Comment se déroule un projet avec vous ?",
      answers: [
        "Tout commence par un appel découverte sur vos objectifs, vos utilisateurs et votre budget. Vous recevez ensuite un cadrage écrit avec un prix fixe par jalon, vous suivez le développement grâce à des démos régulières, et tous les comptes sont à votre nom au lancement. [[contact]]",
        "Cinq étapes : appel découverte, cadrage et devis écrits, design et développement avec des démos régulières, mise en ligne sur vos propres comptes, puis un contrat de maintenance si vous le souhaitez. Rien ne commence avant votre validation du devis. [[contact]]",
        "Vous échangez directement avec moi à chaque étape. Après un court appel, je vous envoie un cadrage écrit et un devis à prix fixe, puis vous suivez l'avancement réel sur un lien de préproduction. [[contact]] [[pricing]]",
      ],
    },
    {
      id: "ai",
      question: "Pouvez-vous ajouter de l'IA à mon produit ou à mon site ?",
      answers: [
        `Oui. Je crée des assistants qui répondent à partir de vos propres documents, des agents qui agissent dans vos outils avec une validation humaine, et des fonctions IA dans des produits existants. Les projets IA démarrent à ${eurFr(serviceStartingPrices.ai)}. [[services]] [[projects]]`,
        "J'ai co-construit deux produits IA avec Ala Baganne : Acta, pour les notaires et les cabinets d'avocats, et Helpdot, un assistant de chat pour les sites de petites entreprises. L'usage des modèles reste sur votre propre compte, vous gardez donc la main sur les coûts. [[projects]]",
        `Un chatbot qui s'appuie sur le contenu de votre site, un assistant documentaire ou un agent qui met à jour vos fiches : chaque projet part d'un périmètre clair et d'un devis à prix fixe, à partir de ${eurFr(serviceStartingPrices.ai)}. [[services]] [[pricing]]`,
      ],
    },
    {
      id: "maintenance",
      question: "Assurez-vous la maintenance après la mise en ligne ?",
      answers: [
        `Oui. Les contrats de maintenance démarrent à ${eurFr(care.monthlyEur)} par mois et couvrent l'hébergement, les mises à jour de sécurité, les sauvegardes, la supervision et des heures de modifications chaque mois. [[pricing]]`,
        "Les formules Lancement et MVP incluent 30 jours de support après la mise en ligne, et la formule Produit 60 jours. Ensuite, un contrat de maintenance mensuel garde votre produit sécurisé et le fait évoluer. [[pricing]]",
        `Oui, avec un contrat mensuel : Essentiel à ${eurFr(care.monthlyEur)}, Évolution à ${eurFr(growth.monthlyEur)} ou Partenaire à ${eurFr(partner.monthlyEur)} par mois, selon le volume de développement dont vous avez besoin. [[pricing]]`,
      ],
    },
    {
      id: "projects",
      question: "Qu'avez-vous déjà réalisé ?",
      answers: [
        "Je gère mes propres produits, Octopora, 9hiwa et 9hiwa Coffee, et j'ai réalisé des sites pour des clients comme NGS Partners et AssistRomande. J'ai aussi co-construit les produits IA Acta et Helpdot avec Ala Baganne. [[projects]]",
        "Mes réalisations couvrent des plateformes SaaS, des applications mobiles, des produits IA et des sites d'entreprise, des produits que j'ai fondés aux sites réalisés pour des clients. [[projects]]",
        "Octopora, 9hiwa et 9hiwa Coffee sont des produits que j'ai fondés et que je fais toujours tourner : je sais donc ce dont un produit a besoin après son lancement, pas seulement avant. [[projects]]",
      ],
    },
    {
      id: "existing",
      question: "Pouvez-vous reprendre un projet existant ?",
      answers: [
        "Oui. Je commence par un audit du code, de l'hébergement et des problèmes en cours, puis je propose des corrections, un contrat de maintenance ou une refonte uniquement là où elle se justifie. [[contact]]",
        "Oui, même s'il a été développé par un autre développeur ou une agence. L'audit vous indique quoi corriger en priorité, et un contrat de maintenance peut ensuite le garder à jour et sous surveillance. [[contact]] [[pricing]]",
        "Oui. Après un audit, je propose le changement le plus simple qui règle le problème : corrections, mises à jour, maintenance, ou une refonte seulement là où elle se justifie. [[contact]]",
      ],
    },
    {
      id: "ownership",
      question: "À qui appartiennent le code et les comptes ?",
      answers: [
        "À vous. Le dépôt de code, l'hébergement, les domaines et les comptes tiers sont créés à votre nom ou vous sont transférés à la livraison.",
        "Tout vous appartient : code, hébergement, domaines et comptes. Vous n'êtes jamais captif et pouvez confier le code à un autre développeur à tout moment.",
        "Tout est à vous. Les frais tiers comme l'hébergement, les domaines ou l'usage des modèles d'IA restent aussi sur vos propres comptes, vous n'êtes donc jamais captif. [[pricing]]",
      ],
    },
    {
      id: "location",
      question: "Où êtes-vous basé ?",
      answers: [
        "Je suis basé en Tunisie et je travaille à distance avec des clients en France, en Suisse, en Belgique, au Canada et aux États-Unis. Ma journée de travail (UTC+1) correspond aux horaires européens et recoupe les matinées nord-américaines.",
        "En Tunisie, sur le fuseau UTC+1. Je travaille en français et en anglais, pour les échanges, les documents et le produit lui-même, et je facture dans la devise de votre région. [[contact]]",
        "Je travaille à distance depuis la Tunisie, avec des coûts inférieurs à ceux de Paris, Genève ou Montréal, pour la même stack et les mêmes standards. [[pricing]]",
      ],
    },
    {
      id: "resume",
      question: "Puis-je voir votre CV ?",
      answers: [
        "Bien sûr. Mon CV détaille mes postes, les dates et la stack. [[resume]]",
        "Avec plaisir, le voici. Il reprend mon expérience, mes compétences et ma formation. [[resume]]",
        "Oui. C'est la version à jour, n'hésitez pas à la transmettre à votre équipe. [[resume]]",
      ],
    },
  ],
};

export function getRecruiterQa(language: AppLanguage): RecruiterQuestion[] {
  return recruiterQaByLanguage[language];
}

export function getRandomAnswer(
  language: AppLanguage,
  questionId: string,
): string {
  const question = recruiterQaByLanguage[language].find(
    (item) => item.id === questionId,
  );

  if (!question) {
    return language === "fr"
      ? "Aucune réponse disponible."
      : "No answer available.";
  }

  return question.answers[Math.floor(Math.random() * question.answers.length)];
}

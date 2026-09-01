// Job-specific resumes. These are NOT published with the site — they render to
// /tailored-resumes (gitignored) for uploading to an application.
//
// Same conventions as resume-content.mjs: **double asterisks** mark a keyword,
// `pageBreakBefore: true` forces a role onto a fresh page.
//
// Per the standing rule: tailor by re-ordering and re-emphasising genuinely
// held experience. Never add a skill or a project that isn't real.

const contact = {
  email: "achref.gallaoui.dev@gmail.com",
  phone: "(+216) 52 015 939",
  github: "github.com/gal1aoui",
  website: "achref-gallaoui.me",
};

const contactLine = [
  contact.email,
  contact.phone,
  contact.github,
  contact.website,
].join(" · ");

export const tailoredResumes = {
  // DECADE — Expert Technique JS (e-commerce). Emphasis: JS/React/Node mastery,
  // complex development, performance/robustness/security, technical support and
  // best-practice leadership, several projects in parallel, delivery discipline.
  // Deliberately omits C#/Unity and the MenuMate product.
  "decade-expert-js": {
    fileName: "Gallaoui_Achref_CV_Expert_Technique_JS.pdf",
    name: "Achref Gallaoui",
    headline: "Expert Technique JavaScript · React & Node.js",
    contactLine,
    sections: [
      {
        heading: "PROFIL",
        paragraph:
          "Ingénieur logiciel senior, plus de **5 ans** sur l'environnement **JavaScript** : **React**, **Next.js**, **Angular**, **Node.js** et **TypeScript**. Je prends en charge les **développements complexes** et les sujets de **performance, de robustesse et de sécurité**, de l'architecture jusqu'à la livraison en production. Habitué à mener **plusieurs projets en parallèle**, à apporter le **support technique** à l'équipe de développement, à garantir la **cohérence technique** des développements et à faire vivre les **bonnes pratiques** par la revue de code et le mentorat. Bac +5 ingénieur, à l'aise à l'oral comme à l'écrit avec les interlocuteurs techniques et fonctionnels.",
      },
      {
        heading: "EXPÉRIENCE",
        roles: [
          {
            title: "Fondateur & CTO",
            dates: "Août 2025 – Aujourd'hui",
            company: "Octopora & 9hiwa.tn + freelance · Remote",
            bullets: [
              "**Direction technique** de l'ensemble du portefeuille : architecture, choix de stack, standards de développement et **cohérence technique** entre les projets.",
              "**Développements complexes** de bout en bout en **Node.js**, **React**, **Next.js** et **TypeScript**, du prototype à la mise en production.",
              "**9hiwa.tn** côté **B2C** : plateforme **temps réel** sur **WebSockets** qui gère l'état de jeu en direct, les files de matchmaking et les mises à jour asynchrones à l'échelle — un terrain exigeant en **performance** et en **robustesse**.",
              "**9hiwa.tn** côté **B2B** pour les cafés : **CRM**, **système de commande par QR code** et **système de gestion des commandes**, avec catalogue, parcours de commande en ligne et suivi côté établissement.",
              "**Octopora** : SaaS **B2B** de gestion de projet appuyé sur des **APIs REST**, des workers en arrière-plan et des **files de tâches asynchrones**.",
              "Conduite de **plusieurs projets en parallèle** (produits internes et missions freelance) : gestion des priorités, du planning, des livraisons et de leur suivi.",
              "Optimisation des **performances** (rendu, caching, traitements asynchrones) et attention constante portée à la **sécurité** des applications.",
              "Exploitation en production : **Docker**, **NGINX**, **CI/CD**, déploiements sur **Vercel** et sur **VPS** auto-gérés, avec maintenance et correction en continu.",
            ],
          },
          {
            title: "Ingénieur Logiciel",
            dates: "Août 2023 – Août 2025",
            company: "KPIT Technologies · CDI",
            bullets: [
              "Développement et optimisation de fonctionnalités à forte composante frontend en **React**, **Angular** et **TypeScript**, avec des gains mesurés sur la vitesse de livraison et les **performances** d'exécution.",
              "**Optimisations de performance** sur plusieurs modules : refactoring de composants, réglage de la **gestion d'état** et amélioration du rendu.",
              "**Support technique** de l'équipe de développement : **revues de code** régulières, retours constructifs et application des **bonnes pratiques** de développement.",
              "**Encadrement des stages et des projets juniors** : orientation des choix d'implémentation, revue des livrables et alignement avec les standards de l'équipe.",
              "Collaboration étroite avec les designers UI/UX sur **Figma**, les product owners et les ingénieurs backend pour traduire le besoin fonctionnel en **composants maintenables et scalables**.",
              "Intégration et maintenance des pipelines **GitLab CI/CD** : fiabilité des builds, **gestion des sources** et **suivi des livraisons**.",
              "Utilisation d'**outils de développement assistés par IA** pour accélérer le code, le refactoring et les tests sans compromis sur la qualité.",
              "Participation active aux cérémonies **Agile/Scrum** (sprint planning, revues, rétrospectives) et contribution à l'**outillage interne**, dont une **extension VS Code**.",
            ],
          },
          {
            title: "Développeur Full Stack",
            dates: "Juin 2021 – Juin 2023",
            company: "Global Web Marketing · Temps partiel",
            bullets: [
              "Modernisation de plateformes **ERP** et métiers en **JavaScript**, **Tailwind CSS**, **Laravel** et **MySQL**, avec un gain net d'ergonomie pour les utilisateurs quotidiens.",
              "Travail direct avec les parties prenantes pour définir et **prioriser** les fonctionnalités, avec suivi des tâches et des bugs via **Jira** en équipe **Agile**.",
              "Automatisation des workflows de test et écriture de **tests unitaires et fonctionnels**, réduisant la QA manuelle.",
            ],
          },
        ],
      },
      {
        heading: "COMPÉTENCES",
        skills: [
          [
            "JavaScript / TypeScript",
            "JavaScript (ES6+), TypeScript, React, Next.js, Angular, gestion d'état, composants réutilisables, HTML5, CSS3, Tailwind CSS",
          ],
          [
            "Node.js & APIs",
            "Node.js, NestJS, Express.js, APIs REST, WebSockets, workers et files de tâches asynchrones",
          ],
          [
            "Bases de données",
            "PostgreSQL, MySQL, SQL, MongoDB, Redis, Supabase",
          ],
          [
            "Performance, robustesse & sécurité",
            "Optimisation du rendu et des temps de chargement, caching, architectures temps réel et événementielles, sécurité applicative, tests unitaires et fonctionnels",
          ],
          [
            "DevOps & livraison",
            "Docker, NGINX, Git, GitLab CI/CD, Vercel, déploiement VPS/cloud, gestion des sources, suivi des livraisons",
          ],
          [
            "Méthodes & posture",
            "Support technique, revue de code, mentorat, bonnes pratiques, Agile/Scrum, conduite de plusieurs projets en parallèle, communication avec les parties prenantes",
          ],
        ],
      },
      {
        heading: "FORMATION",
        education: {
          school: "Institut Supérieur d'Informatique et de Multimédia de Sfax",
          degrees: [
            ["Master en Gestion de Projet & Innovation (Bac +5)", "2021 – 2023"],
            ["Licence en Informatique", "2018 – 2021"],
          ],
        },
      },
    ],
  },
};

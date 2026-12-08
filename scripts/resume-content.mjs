// Source of truth for both resume PDFs. `npm run resume:generate` renders this
// into public/Achref_Gallaoui_Resume.pdf (en) and public/Gallaoui_Achref_CV.pdf
// (fr). Edit the content here, never the PDFs directly.
//
// **Double asterisks** mark a keyword: the renderer draws those runs bold and
// in navy. Use them for technologies, product names and outcomes — not whole
// sentences, or the emphasis stops meaning anything.
//
// `pageBreakBefore: true` on a role forces it to start a fresh page.
//
// Keep the years figure in sync with `siteConfig.yearsOfExperience`
// (config/site.ts) and the "5+ years" strings in i18n/locales/*/home.json and
// i18n/locales/*/seo.json.

const contact = {
  email: "achref.gallaoui.dev@gmail.com",
  phone: "(+216) 52 015 939",
  github: "github.com/gal1aoui",
  website: "achref-gallaoui.me",
};

export const resumes = {
  en: {
    fileName: "Achref_Gallaoui_Resume.pdf",
    name: "Achref Gallaoui",
    headline: "Senior Full Stack Software Engineer",
    contactLine: [contact.email, contact.phone, contact.github, contact.website].join(
      " · ",
    ),
    sections: [
      {
        heading: "SUMMARY",
        paragraph:
          "Senior full-stack engineer with **5+ years** building and shipping production software in **React**, **Next.js**, **Node.js** and **TypeScript**. I own projects from architecture to deployment and care about **scalable systems**, reusable components and code that stays maintainable. Hands-on with **REST APIs**, SQL and NoSQL databases, real-time systems with **WebSockets**, **Docker** and **CI/CD** pipelines. I also integrate **LLMs** into products (RAG, AI agents, speech-to-text and text-to-speech), use **AI coding agents** daily in my workflow, review code, write tests and mentor other developers.",
      },
      {
        heading: "EXPERIENCE",
        roles: [
          {
            title: "Founder & CTO",
            dates: "Aug 2025 to Present",
            company: "Octopora & 9hiwa.tn + freelance · Remote",
            bullets: [
              "Own products end to end in **Node.js**, **React** and **TypeScript**, from first prototype through testing and production, working directly with users and stakeholders to shape what gets built.",
              "Set the **technical direction** across the portfolio: architecture, stack choices, infrastructure and delivery standards.",
              "Design interactive prototypes, iterate on the **UI/UX** and improve user flows based on **analytics** and how people actually use the product.",
              "Built **Octopora**, a **B2B SaaS** workspace for project delivery, tickets, messaging, calendars and time tracking, backed by **REST APIs**, background workers and **async job queues**.",
              "Developed **Helpi**, an **AI agent** that manages project resources using **LLM integration** and **retrieval-augmented generation (RAG)**, with speech-to-text, text-to-speech and transcription built on free infrastructure.",
              "Built **9hiwa.tn** on the **B2C** side: a **real-time multiplayer** platform on **WebSockets** that handles live game state, matchmaking queues and async updates at scale.",
              "Extended 9hiwa into a **B2B** product for cafés: a **CRM**, a **QR code ordering system** and an **order management system** venues run for their own customers.",
              "Deliver freelance client work full cycle: design, development, hosting, **SEO** and analytics. Projects include **SolarixPro** and other data-heavy dashboards and integrations.",
              "Handle maintenance, bug fixing and tech debt to keep codebases healthy, and deploy to **Vercel** and self-managed **VPS** servers with **Docker**, **NGINX** and **CI/CD** pipelines.",
              "Use **AI coding agents** (Claude, Codex, Cursor) daily for development, debugging and documentation.",
            ],
          },
          {
            title: "Software Engineer",
            dates: "Feb 2023 to Aug 2025",
            company:
              "KPIT Technologies (ex-Primatec Engineering) · Internship, then full-time",
            bullets: [
              "Joined for a six-month engineering internship while the company still traded as **Primatec Engineering**, integrating **Unity 3D** builds into a **C# WinForms** desktop application over **WebSockets**, then returned full-time for two years.",
              "Built and optimized frontend-heavy features using **React**, **Angular** and **TypeScript**, improving delivery speed and runtime performance.",
              "Applied **performance optimizations** (component refactoring, state management tuning, rendering improvements) across multiple modules.",
              "Collaborated closely with UI/UX designers using **Figma**, product owners and backend engineers to translate designs into maintainable, **scalable components**.",
              "Integrated and maintained **GitLab CI/CD** pipelines, improving build reliability and reducing manual deployment effort.",
              "Leveraged **AI-assisted development tools** to accelerate coding, refactoring and testing while maintaining code quality.",
              "Regularly participated in **code reviews**, providing constructive feedback, enforcing best practices and maintaining frontend code quality standards.",
              "Took responsibility for **internship and junior project supervision**, guiding implementation decisions, reviewing deliverables and ensuring alignment with team standards.",
              "Actively participated in **Agile/Scrum** ceremonies (sprint planning, reviews, retrospectives).",
              "Contributed to **internal tooling**, including a **VS Code extension**, improving developer productivity across the team.",
            ],
          },
          {
            title: "Full Stack Developer",
            dates: "Jun 2021 to Jun 2023",
            company: "Global Web Marketing · Part-time",
            bullets: [
              "Two years building and modernizing **ERP** and business platforms (**JavaScript**, **Tailwind CSS**, **Laravel**, **MySQL**, **PHP**), improving usability for daily business users.",
              "Worked directly with stakeholders to define and prioritize features, managing tasks, bugs and feedback through **Jira** in **Agile/Scrum** teams.",
              "Automated testing workflows and wrote **unit and functional tests**, reducing manual QA effort.",
            ],
          },
        ],
      },
      {
        heading: "SKILLS",
        skills: [
          [
            "Frontend",
            "React, Next.js, TypeScript, JavaScript (ES6+), Angular, HTML5, CSS3, Tailwind CSS, responsive design, reusable component libraries",
          ],
          ["Backend", "Node.js, NestJS, Express.js, REST APIs, WebSockets, PHP, Laravel"],
          ["Databases", "PostgreSQL, MySQL, SQL, MongoDB, Redis, Supabase"],
          [
            "AI & LLM",
            "LLM integration, retrieval-augmented generation (RAG), AI agents, prompt engineering, speech-to-text, text-to-speech, AI coding agents (Claude, Codex, Cursor)",
          ],
          [
            "DevOps & Tooling",
            "Docker, NGINX, Git, GitLab CI/CD, Vercel, VPS/cloud deployment, testing (Jest, unit & functional tests)",
          ],
          [
            "Architecture",
            "Scalable system design, clean architecture, design patterns, performance & security, real-time and asynchronous/event-driven systems, caching",
          ],
          [
            "Ways of working",
            "Project ownership, product discovery, code review, mentoring, Agile/Scrum, stakeholder communication",
          ],
        ],
      },
      {
        heading: "EDUCATION",
        education: {
          school: "Higher Institute of Computer Science and Multimedia of Sfax",
          degrees: [
            ["Master's in Project Management & Innovation", "2021 to 2023"],
            ["Bachelor's in Computer Science", "2018 to 2021"],
          ],
        },
      },
    ],
  },

  fr: {
    fileName: "Gallaoui_Achref_CV.pdf",
    name: "Achref Gallaoui",
    headline: "Ingénieur Logiciel Full Stack Senior",
    contactLine: [contact.email, contact.phone, contact.github, contact.website].join(
      " · ",
    ),
    sections: [
      {
        heading: "PROFIL",
        paragraph:
          "Ingénieur full-stack senior avec **plus de 5 ans** d'expérience à concevoir et livrer des logiciels en production en **React**, **Next.js**, **Node.js** et **TypeScript**. Je porte les projets de l'architecture au déploiement, avec un vrai souci des **systèmes scalables**, des composants réutilisables et d'un code qui reste maintenable. À l'aise sur les **APIs REST**, les bases SQL et NoSQL, le temps réel avec **WebSockets**, **Docker** et les pipelines **CI/CD**. J'intègre aussi des **LLM** dans les produits (RAG, agents IA, speech-to-text et text-to-speech), j'utilise des **agents IA de code** au quotidien, je fais des revues de code, j'écris des tests et j'accompagne d'autres développeurs.",
      },
      {
        heading: "EXPÉRIENCE",
        roles: [
          {
            title: "Fondateur & CTO",
            dates: "Août 2025 à aujourd'hui",
            company: "Octopora & 9hiwa.tn + freelance · Remote",
            bullets: [
              "Je porte mes produits de bout en bout en **Node.js**, **React** et **TypeScript**, du premier prototype aux tests et à la production, en travaillant directement avec les utilisateurs et les parties prenantes.",
              "Je définis la **direction technique** de l'ensemble du portefeuille : architecture, choix de stack, infrastructure et standards de livraison.",
              "Je conçois des prototypes interactifs, j'itère sur l'**UI/UX** et j'améliore les parcours à partir de l'**analytics** et des usages réels.",
              "**Octopora** : espace de travail **SaaS B2B** pour la gestion de projet, les tickets, la messagerie, les calendriers et le suivi du temps, appuyé sur des **APIs REST**, des workers en arrière-plan et des **files de tâches asynchrones**.",
              "**Helpi** : **agent IA** qui gère les ressources d'un projet via l'**intégration de LLM** et la **génération augmentée par récupération (RAG)**, avec speech-to-text, text-to-speech et transcription sur une infrastructure gratuite.",
              "**9hiwa.tn** côté **B2C** : plateforme **multijoueur temps réel** sur **WebSockets** qui gère l'état de jeu en direct, les files de matchmaking et les mises à jour asynchrones à l'échelle.",
              "Extension de 9hiwa en produit **B2B** pour les cafés : **CRM**, **système de commande par QR code** et **système de gestion des commandes** exploités par les établissements.",
              "Missions freelance complètes : design, développement, hébergement, **SEO** et analytics. Projets dont **SolarixPro** et d'autres dashboards et intégrations à forte volumétrie.",
              "Maintenance, correction de bugs et gestion de la dette technique, avec des déploiements sur **Vercel** et sur des **VPS** auto-gérés en **Docker**, **NGINX** et **CI/CD**.",
              "Utilisation quotidienne d'**agents IA de code** (Claude, Codex, Cursor) pour le développement, le débogage et la documentation.",
            ],
          },
          {
            title: "Ingénieur Logiciel",
            dates: "Fév 2023 à août 2025",
            company:
              "KPIT Technologies (ex-Primatec Engineering) · Stage, puis CDI",
            bullets: [
              "Arrivé pour un stage d'ingénieur de six mois alors que l'entreprise s'appelait encore **Primatec Engineering** : intégration de builds **Unity 3D** dans une application desktop **C# WinForms** via **WebSockets**, puis retour en CDI pour deux ans.",
              "Développement et optimisation de fonctionnalités à forte composante frontend en **React**, **Angular** et **TypeScript**, avec des gains sur la vitesse de livraison et les performances.",
              "**Optimisations de performance** (refactoring de composants, réglage de la gestion d'état, amélioration du rendu) sur plusieurs modules.",
              "Collaboration étroite avec les designers UI/UX sur **Figma**, les product owners et les ingénieurs backend pour traduire les maquettes en **composants scalables** et maintenables.",
              "Intégration et maintenance des pipelines **GitLab CI/CD** : builds plus fiables et moins de déploiements manuels.",
              "Utilisation d'**outils de développement assistés par IA** pour accélérer le code, le refactoring et les tests sans compromis sur la qualité.",
              "Participation régulière aux **revues de code** : retours constructifs, application des bonnes pratiques et maintien des standards de qualité du frontend.",
              "Prise en charge de l'**encadrement des stages et des projets juniors** : orientation des choix d'implémentation, revue des livrables et alignement avec les standards de l'équipe.",
              "Participation active aux cérémonies **Agile/Scrum** (sprint planning, revues, rétrospectives).",
              "Contribution à l'**outillage interne**, dont une **extension VS Code**, améliorant la productivité de toute l'équipe.",
            ],
          },
          {
            title: "Développeur Full Stack",
            dates: "Juin 2021 à juin 2023",
            company: "Global Web Marketing · Temps partiel",
            bullets: [
              "Deux ans à construire et moderniser des plateformes **ERP** et métiers (**JavaScript**, **Tailwind CSS**, **Laravel**, **MySQL**, **PHP**), en améliorant l'usage quotidien des équipes.",
              "Travail direct avec les parties prenantes pour définir et prioriser les fonctionnalités, avec la gestion des tâches, bugs et retours via **Jira** en équipe **Agile/Scrum**.",
              "Automatisation des workflows de test et écriture de **tests unitaires et fonctionnels**, réduisant la QA manuelle.",
            ],
          },
        ],
      },
      {
        heading: "COMPÉTENCES",
        skills: [
          [
            "Frontend",
            "React, Next.js, TypeScript, JavaScript (ES6+), Angular, HTML5, CSS3, Tailwind CSS, design responsive, bibliothèques de composants réutilisables",
          ],
          ["Backend", "Node.js, NestJS, Express.js, APIs REST, WebSockets, PHP, Laravel"],
          [
            "Bases de données",
            "PostgreSQL, MySQL, SQL, MongoDB, Redis, Supabase",
          ],
          [
            "IA & LLM",
            "Intégration de LLM, génération augmentée par récupération (RAG), agents IA, prompt engineering, speech-to-text, text-to-speech, agents IA de code (Claude, Codex, Cursor)",
          ],
          [
            "DevOps & Outils",
            "Docker, NGINX, Git, GitLab CI/CD, Vercel, déploiement VPS/cloud, tests (Jest, tests unitaires & fonctionnels)",
          ],
          [
            "Architecture",
            "Conception de systèmes scalables, clean architecture, design patterns, performance & sécurité, systèmes temps réel et asynchrones/événementiels, caching",
          ],
          [
            "Méthodes de travail",
            "Prise en charge de projet, product discovery, revue de code, mentorat, Agile/Scrum, communication avec les parties prenantes",
          ],
        ],
      },
      {
        heading: "FORMATION",
        education: {
          school:
            "Institut Supérieur d'Informatique et de Multimédia de Sfax",
          degrees: [
            ["Master en Gestion de Projet & Innovation", "2021 à 2023"],
            ["Licence en Informatique", "2018 à 2021"],
          ],
        },
      },
    ],
  },
};

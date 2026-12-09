import type { BlogPost } from "../types";

/** The founder story (ISIMS to first job), kept at its first slug. */
export const backgroundPost: BlogPost = {
  id: "1",
  author: "Achref Gallaoui",
  publishedAt: "2024-12-15",
  updatedAt: "2026-12-09",
  en: {
    slug: "no-matter-the-stack-im-ready-for-it",
    title: "My Background: From ISIMS Sfax to Full Stack Developer",
    part: "My story",
    subtitle:
      "A failed semester, a ping-pong table, four internships and one habit: no matter the stack, I'm ready for it.",
    description:
      "My background: a bachelor's and a master's at ISIMS Sfax, four internships, Symfony, Unity and real-time apps, and the habit of learning any stack fast.",
    readingTime: "6 min read",
    keywords: [
      "isims",
      "isims sfax",
      "higher institute of computer science and multimedia of sfax",
      "achref gallaoui",
      "full stack developer tunisia",
      "computer science degree sfax",
    ],
    content: `In 2018, I was 19, I had just passed my Computer Science baccalaureate, and I had a suitcase and very little idea of what was coming. I moved to Sfax to study at **ISIMS**, the Higher Institute of Computer Science and Multimedia of Sfax (Institut Supérieur d'Informatique et de Multimédia de Sfax).

I left five years later with a bachelor's, a master's, four internships and one belief I still work by: no matter the stack, I'm ready for it. This is how that happened, failures included.

## Year one at ISIMS: games, code and a ping-pong table

ISIMS opened the door fast: C, HTML, CSS, jQuery and JavaScript in the first year. Then came the first real choice, Audio-Visual studies or Game Development. I picked games without hesitating. I wanted to know how they work behind the screen.

Code was only half of it. I had grown up competing at my neighborhood ping-pong club, and I soon became the ping-pong guy on campus. It made friends easy, earned me respect, and caught the eye of teachers, who noticed how fast I learned, sometimes more than my grades did. I finished the year feeling I belonged.

## Year two: the 8/20 wake-up call

Then the first semester of year two ended with an 8/20. A fail.

I didn't quit. I changed how I studied, refocused and fought back. The next semester, I climbed to nearly 14/20 and passed the year. That jump taught me more than any course: a bad result is information, not a verdict.

The program got serious: advanced mathematics, system design, architecture, sorting algorithms, networking, SQL, electronics and computer components. I discovered my first framework, Laravel, and started building interfaces with Bootstrap in 2020.

### Summer at TADA: math you can watch

That summer, I joined TADA as a Processing.js Developer Intern. The job: turn mathematical logic into animated graphics made of vector shapes. Processing.js brings Processing, the language built so designers and artists could sketch with code, to the browser's canvas, so every idea moves on screen the moment you write it.

It was the best way to learn object-oriented programming and abstraction: when an abstract idea moves, you understand it. The team liked my experiments, especially from someone my age, and I came back with real confidence.

## Year three: computer science on fast-forward

The last year of the bachelor's at ISIMS went deep: advanced OOP, heavier database work, frameworks, graded game projects, Android basics, AI concepts, MVC, REST APIs, and Dijkstra's algorithm, the shortest-path method games use so a character finds its way across a map.

### Six months, two frameworks I had never used

The second semester was a six to seven month internship. Professors offered me places, but I wanted industry experience, closer to home. I joined Development Engineering Services as a Web Developer Intern, with Symfony on the backend, Vue.js on the frontend and MySQL underneath. A friend built the mobile app on the same data model.

The product was a job platform: companies posted jobs, candidates applied, and both sides rated each other. I built user management, roles and permissions, authentication, and the hardest part, real-time notifications. After a lot of research, I shipped them with Mercure, a publish/subscribe hub for Symfony that pushes updates to the browser over Server-Sent Events, simpler than WebSockets for one-way updates like notifications.

I learned both frameworks on the job, from the docs, StackOverflow, GitHub projects and late nights of YouTube tutorials. Six months later the product worked, I delivered, and I graduated.

## Freelancing: open whatever lands on the desk

After the bachelor's, I freelanced: school platforms, hotel websites and more. If a project came with a stack I didn't know, I opened it anyway. Docker, Laravel, early Tailwind, Vue.js and Git joined the toolbox, along with Trello, Jira, Teams, Slack, Monday, and WhatsApp for quick client chats.

I also maintained legacy React apps built on class components, where lifecycle methods such as componentWillMount and componentWillReceiveProps, since deprecated, had to be understood before they could be refactored safely.

## The master's at ISIMS: how products get built, not just coded

In 2021, I asked a bigger question: what if I learned how projects are planned, run and brought to market, not only how software is written? So I stayed at ISIMS for a Master's in Project Management and Innovation.

We compared Scrum, Kanban and Crystal with Waterfall and the V-model, and learned when each one fits. I practiced risk management, effort estimation, backlog preparation, ticketing and effective meetings, plus the Scrum roles: the Product Owner who owns the vision and the backlog, the Scrum Master who removes blockers, and the team that builds.

There was strategic marketing too: scripts for product videos, camera angles, UI and UX, target audiences and SEO. Those lessons still pay off, and my [AI vs AI agents film](/blogs/ai-vs-ai-agents) started as a script, too. On the technical side, I added Java and Spring Boot, and learned how an ORM like Hibernate maps objects to database tables.

### Meducol: Product Owner and developer at once

Before the second year, I spent two and a half months at Meducol as a Game Developer. I sharpened my C#, convinced the trainer to try Scrum, and ended up as Product Owner while still writing code. A funny combination, but we delivered.

### Global Web Marketing: my first contract

Then came a contractor offer from Global Web Marketing as a Full Stack PHP Developer. I worked across frontend and backend, wrote test automation with Selenium and Robot Framework, and automated desktop tasks with RPA for tools that still needed manual-style workflows.

### Primatec Engineering: Unity meets WinForms

For the final semester, I chose game development again, went deeper into Unity and validated it with a 16/20. Then came six months at Primatec Engineering as a Software Developer Intern, building a Unity application that had to work with their C# WinForms desktop software. Apps like these can talk through shared libraries, DLLs, local IPC or WebSockets, and the right bridge depends on deployment and performance.

I completed my tasks quickly, helped my teammates, and the feedback was clear: they did not expect that level of output from a trainee.

## What ISIMS taught me

- **A bad grade is data.** The 8/20 semester made me a better learner than any good one.
- **Any stack can be learned on the job.** Symfony, Vue.js, Unity, WinForms: none were familiar on day one.
- **Shipping is a team sport.** Scrum, estimation and clear meetings matter as much as code.
- **Show, don't tell.** Processing.js taught me that people understand what they can see.

I earned my master's feeling ready. One week after graduation, my phone rang. A recruiter. What happened next is on my [experience page](/experience), and what I build today is in my [projects](/projects).`,
  },
  fr: {
    slug: "no-matter-the-stack-im-ready-for-it",
    title: "Mon parcours : de l'ISIMS Sfax au développement full stack",
    part: "Mon histoire",
    subtitle:
      "Un semestre raté, une table de ping-pong, quatre stages et une habitude : peu importe la stack, je suis prêt.",
    description:
      "Mon parcours : licence et master à l'ISIMS Sfax, quatre stages, Symfony, Unity et temps réel, et l'habitude d'apprendre vite n'importe quelle stack.",
    readingTime: "6 min de lecture",
    keywords: [
      "isims",
      "isims sfax",
      "institut supérieur d'informatique et de multimédia de sfax",
      "achref gallaoui",
      "développeur full stack tunisie",
      "licence informatique sfax",
    ],
    content: `En 2018, j'avais 19 ans, je venais d'obtenir mon baccalauréat en informatique, et j'avais une valise et très peu d'idée de ce qui m'attendait. Je me suis installé à Sfax pour étudier à l'**ISIMS**, l'Institut Supérieur d'Informatique et de Multimédia de Sfax.

J'en suis reparti cinq ans plus tard avec une licence, un master, quatre stages et une conviction qui guide encore mon travail : peu importe la stack, je suis prêt. Voici comment, échecs compris.

## Première année à l'ISIMS : jeux, code et table de ping-pong

L'ISIMS a ouvert la porte très vite : C, HTML, CSS, jQuery et JavaScript dès la première année. Puis est venu le premier vrai choix, l'audiovisuel ou le développement de jeux. J'ai choisi les jeux sans hésiter. Je voulais comprendre comment ils fonctionnent derrière l'écran.

Le code n'était que la moitié de l'histoire. J'avais grandi en faisant de la compétition dans mon club de ping-pong de quartier, et je suis vite devenu le gars du ping-pong sur le campus. Ça m'a aidé à me faire des amis, à gagner le respect de mes camarades, et même certains enseignants ont remarqué ma capacité d'apprentissage, parfois plus que mes notes. J'ai terminé l'année avec le sentiment d'être à ma place.

## Deuxième année : le réveil du 8/20

Puis le premier semestre de deuxième année s'est terminé sur un 8/20. Un échec.

Je n'ai pas abandonné. J'ai changé ma façon d'étudier, je me suis recentré et je me suis battu. Au semestre suivant, je suis remonté presque à 14/20 et j'ai validé l'année. Ce saut m'a appris plus que n'importe quel cours : un mauvais résultat est une information, pas un verdict.

Le programme est devenu sérieux : mathématiques avancées, conception de systèmes, architecture, algorithmes de tri, réseaux, SQL, électronique et composants informatiques. J'ai découvert mon premier framework, Laravel, et j'ai commencé à construire des interfaces avec Bootstrap en 2020.

### Un été chez TADA : des maths qu'on voit bouger

Cet été-là, j'ai rejoint TADA comme stagiaire développeur Processing.js. Le travail : transformer de la logique mathématique en graphiques animés faits de formes vectorielles. Processing.js amène Processing, le langage pensé pour que designers et artistes dessinent avec du code, dans le canvas du navigateur : chaque idée bouge à l'écran dès qu'on l'écrit.

C'était la meilleure façon d'apprendre la programmation orientée objet et l'abstraction : quand une idée abstraite bouge, on la comprend. L'équipe a apprécié mes expérimentations, surtout venant de quelqu'un de mon âge, et je suis revenu avec une vraie confiance.

## Troisième année : l'informatique en accéléré

La dernière année de licence à l'ISIMS est entrée dans le dur : OOP avancée, bases de données plus exigeantes, frameworks, projets de jeux notés, bases d'Android, notions d'IA, MVC, APIs REST, et l'algorithme de Dijkstra, la méthode du plus court chemin qu'utilisent les jeux pour qu'un personnage trouve sa route sur une carte.

### Six mois, deux frameworks inconnus

Le second semestre était un stage de six à sept mois. Des professeurs m'ont proposé des places, mais je voulais une expérience en entreprise, plus près de chez moi. J'ai rejoint Development Engineering Services comme stagiaire en développement web, avec Symfony côté backend, Vue.js côté frontend et MySQL en dessous. Un ami construisait l'application mobile sur le même modèle de données.

Le produit était une plateforme d'emploi : les entreprises publiaient des offres, les candidats postulaient, et les deux parties se notaient. J'ai construit la gestion des utilisateurs, les rôles et permissions, l'authentification, et la partie la plus difficile, les notifications en temps réel. Après beaucoup de recherche, je les ai livrées avec Mercure, un hub publish/subscribe pour Symfony qui pousse les mises à jour vers le navigateur via les Server-Sent Events, plus simples que les WebSockets pour des mises à jour à sens unique comme les notifications.

J'ai appris les deux frameworks sur le tas, avec la documentation, StackOverflow, des projets GitHub et des nuits de tutoriels YouTube. Six mois plus tard, le produit fonctionnait, j'ai livré et j'ai obtenu mon diplôme.

## Le freelance : ouvrir tout ce qui arrive sur le bureau

Après la licence, j'ai travaillé en freelance : plateformes scolaires, sites d'hôtels et d'autres. Si un projet arrivait avec une stack que je ne connaissais pas, je l'ouvrais quand même. Docker, Laravel, les débuts de Tailwind, Vue.js et Git ont rejoint la boîte à outils, avec Trello, Jira, Teams, Slack, Monday, et WhatsApp pour les échanges rapides avec les clients.

J'ai aussi maintenu des applications React legacy écrites en composants de classe, où des méthodes de cycle de vie comme componentWillMount et componentWillReceiveProps, dépréciées depuis, devaient être comprises avant d'être refactorées proprement.

## Le master à l'ISIMS : comment on construit un produit, pas seulement du code

En 2021, je me suis posé une question plus large : et si j'apprenais comment on planifie un projet, comment on le mène et comment on l'amène sur le marché, pas seulement comment on écrit un logiciel ? Je suis donc resté à l'ISIMS pour un master en gestion de projet et innovation.

Nous avons comparé Scrum, Kanban et Crystal avec Waterfall et le cycle en V, et appris quand chacun convient. J'ai pratiqué la gestion des risques, l'estimation de charge, la préparation du backlog, le ticketing et les réunions efficaces, ainsi que les rôles Scrum : le Product Owner qui porte la vision et le backlog, le Scrum Master qui lève les blocages, et l'équipe qui construit.

Il y avait aussi du marketing stratégique : scripts de vidéos produit, angles de prise de vue, UI et UX, audiences cibles et SEO. Ces leçons servent encore, et mon [film sur l'IA et les agents IA](/blogs/difference-ia-agent-ia) a lui aussi commencé par un script. Côté technique, j'ai ajouté Java et Spring Boot, et compris comment un ORM comme Hibernate relie les objets aux tables d'une base de données.

### Meducol : Product Owner et développeur à la fois

Avant la deuxième année, j'ai passé deux mois et demi chez Meducol comme développeur de jeux. J'ai renforcé mon C#, convaincu le formateur d'essayer Scrum, et je me suis retrouvé Product Owner tout en continuant à coder. Une combinaison amusante, mais nous avons livré.

### Global Web Marketing : ma première mission

Ensuite est arrivée une proposition de mission chez Global Web Marketing comme développeur Full Stack PHP. Je travaillais sur le frontend et le backend, j'écrivais des tests automatisés avec Selenium et Robot Framework, et j'automatisais des tâches desktop avec la RPA pour des outils qui imposaient encore des processus quasi manuels.

### Primatec Engineering : Unity rencontre WinForms

Pour le dernier semestre, j'ai de nouveau choisi le développement de jeux, approfondi Unity et validé avec un 16/20. Puis six mois chez Primatec Engineering comme stagiaire développeur logiciel, à construire une application Unity qui devait fonctionner avec leur logiciel desktop en C# WinForms. Ce type d'applications peut communiquer via des bibliothèques partagées, des DLL, de l'IPC local ou des WebSockets, et le bon pont dépend du déploiement et des performances.

J'ai terminé mes tâches rapidement, j'ai aidé mes coéquipiers, et le retour était clair : ils ne s'attendaient pas à ce niveau de production de la part d'un stagiaire.

## Ce que l'ISIMS m'a appris

- **Une mauvaise note est une donnée.** Le semestre à 8/20 m'a rendu meilleur pour apprendre que n'importe quel bon semestre.
- **Toute stack s'apprend sur le terrain.** Symfony, Vue.js, Unity, WinForms : aucun ne m'était familier le premier jour.
- **Livrer est un sport d'équipe.** Scrum, estimation et réunions claires comptent autant que le code.
- **Montrer plutôt qu'expliquer.** Processing.js m'a appris qu'on comprend ce qu'on peut voir.

J'ai obtenu mon master en me sentant prêt. Une semaine après la remise du diplôme, mon téléphone a sonné. Un recruteur. La suite est sur ma [page expérience](/experience), et ce que je construis aujourd'hui est dans mes [projets](/projects).`,
  },
};

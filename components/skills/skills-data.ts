export const skillCategoryIds = [
  "frontend",
  "backend",
  "mobile",
  "ai",
  "databases",
  "devops",
  "testing",
  "api",
  "collaboration",
] as const;

export type SkillCategoryId = (typeof skillCategoryIds)[number];

export interface SkillEntry {
  id: string;
  /** Display name; also the label the QA knowledge base uses. */
  name: string;
  /**
   * Key of a localized display name inside the "skills" i18n namespace, for
   * names that are not the same in every language (e.g. "AI agents").
   */
  nameKey?: string;
  /** Key of the skill description inside the "skills" i18n namespace. */
  translationKey: string;
}

/**
 * Single source of truth for skill names per category. Pure data — safe to
 * import server-side (QA knowledge base) and client-side (category panels,
 * modern experience). Icons live in skill-icons.ts, keyed by id.
 *
 * Only list what a project, a role or the resume shows: the services page
 * may offer more (e.g. Tauri or Electron), but skills are what I have shipped.
 */
export const skillsData: Record<SkillCategoryId, SkillEntry[]> = {
  frontend: [
    { id: "react", name: "React", translationKey: "items.react" },
    { id: "nextjs", name: "Next.js", translationKey: "items.nextjs" },
    {
      id: "typescript",
      name: "TypeScript",
      translationKey: "items.typescript",
    },
    { id: "angular", name: "Angular", translationKey: "items.angular" },
    { id: "spartan-ng", name: "Spartan NG", translationKey: "items.spartanng" },
    { id: "tailwind", name: "Tailwind CSS", translationKey: "items.tailwind" },
    { id: "shadcn", name: "shadcn/ui", translationKey: "items.shadcn" },
    {
      id: "material-ui",
      name: "Material UI",
      translationKey: "items.materialui",
    },
    { id: "tanstack", name: "TanStack", translationKey: "items.tanstack" },
    { id: "zod", name: "Zod", translationKey: "items.zod" },
    { id: "zustand", name: "Zustand", translationKey: "items.zustand" },
    { id: "seo", name: "SEO", translationKey: "items.seo" },
  ],
  backend: [
    { id: "laravel", name: "Laravel", translationKey: "items.laravel" },
    { id: "symfony", name: "Symfony", translationKey: "items.symfony" },
    { id: "supabase", name: "Supabase", translationKey: "items.supabase" },
    { id: "node.js", name: "Node.js", translationKey: "items.nodejs" },
    { id: "express.js", name: "Express.js", translationKey: "items.expressjs" },
    { id: "nest.js", name: "Nest.js", translationKey: "items.nestjs" },
    { id: ".net", name: ".NET", translationKey: "items.dotnet" },
    {
      id: "websockets",
      name: "WebSockets",
      translationKey: "items.websockets",
    },
  ],
  mobile: [
    {
      id: "react-native",
      name: "React Native",
      translationKey: "items.reactnative",
    },
    { id: "expo", name: "Expo", translationKey: "items.expo" },
    { id: "winforms", name: "WinForms", translationKey: "items.winforms" },
  ],
  ai: [
    {
      id: "llm",
      name: "LLM integration",
      nameKey: "names.llm",
      translationKey: "items.llm",
    },
    { id: "rag", name: "RAG", translationKey: "items.rag" },
    {
      id: "ai-agents",
      name: "AI agents",
      nameKey: "names.aiagents",
      translationKey: "items.aiagents",
    },
    {
      id: "prompt-engineering",
      name: "Prompt engineering",
      translationKey: "items.promptengineering",
    },
    {
      id: "ai-coding",
      name: "AI coding agents",
      nameKey: "names.aicoding",
      translationKey: "items.aicoding",
    },
  ],
  databases: [
    { id: "mysql", name: "MySQL", translationKey: "items.mysql" },
    { id: "mongodb", name: "MongoDB", translationKey: "items.mongodb" },
    {
      id: "postgresql",
      name: "PostgreSQL",
      translationKey: "items.postgresql",
    },
    { id: "sqlite", name: "SQLite", translationKey: "items.sqlite" },
    { id: "redis", name: "Redis", translationKey: "items.redis" },
  ],
  devops: [
    { id: "docker", name: "Docker", translationKey: "items.docker" },
    { id: "git", name: "Git", translationKey: "items.git" },
    { id: "gitlab", name: "GitLab", translationKey: "items.gitlab" },
    { id: "github", name: "GitHub", translationKey: "items.github" },
    { id: "ci/cd", name: "CI/CD", translationKey: "items.cicd" },
    { id: "nginx", name: "Nginx", translationKey: "items.nginx" },
    { id: "caddy", name: "Caddy", translationKey: "items.caddy" },
    { id: "vercel", name: "Vercel", translationKey: "items.vercel" },
    {
      id: "vps",
      name: "VPS hosting",
      nameKey: "names.vps",
      translationKey: "items.vps",
    },
  ],
  testing: [
    { id: "robot", name: "Robot Framework", translationKey: "items.robot" },
    { id: "postman", name: "Postman", translationKey: "items.postman" },
    { id: "jest", name: "Jest.js", translationKey: "items.jest" },
    { id: "mocha", name: "Mocha", translationKey: "items.mocha" },
  ],
  api: [
    { id: "graphql", name: "GraphQL", translationKey: "items.graphql" },
    { id: "restapi", name: "REST API", translationKey: "items.restapi" },
    { id: "uml", name: "UML", translationKey: "items.uml" },
  ],
  collaboration: [
    { id: "figma", name: "Figma", translationKey: "items.figma" },
    { id: "jira", name: "Jira", translationKey: "items.jira" },
    { id: "scrum", name: "Agile/Scrum", translationKey: "items.scrum" },
    { id: "kanban", name: "Kanban", translationKey: "items.kanban" },
  ],
};

export const getSkillCount = (categoryId: SkillCategoryId) =>
  skillsData[categoryId].length;

export const getTotalSkillCount = () =>
  Object.values(skillsData).reduce(
    (total, entries) => total + entries.length,
    0,
  );

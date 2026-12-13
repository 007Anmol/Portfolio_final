// ===== EDIT THESE =====
export const GITHUB_USERNAME = "007Anmol"; // projects load from github.com/007Anmol automatically
export const LINKEDIN = "https://www.linkedin.com/in/anmoldthakur";
export const EMAIL = "anmolthakur0730@gmail.com";

export const services = [
  { t: "AI assistants", d: "Build a chat assistant that answers from your documents and uses your tools for tasks like calculations or lookups." },
  { t: "Full-stack web apps", d: "Turn a product idea or internal workflow into a web app, from the interface through the API and database." },
  { t: "Mobile apps", d: "Build a cross-platform React Native app, including the backend and AI features that work with text or images." },
  { t: "Deployment automation", d: "Automate database scripts, hotfixes, and releases to save time and route failures to the right developer." },
];

export const skillGroups = [
  { id: "ai", label: "AI systems", items: ["AWS Bedrock", "LangGraph", "RAG", "MCP", "OpenSearch", "Prompt Engineering"] },
  { id: "apps", label: "Web & mobile", items: ["Next.js", "React", "React Native", "TypeScript", "FastAPI", "Node.js", "Supabase"] },
  { id: "infra", label: "Infrastructure", items: ["Java", "Oracle", "Jenkins", "Python", "LDAP + JWT"] },
];

// Shown when GITHUB_USERNAME is empty or GitHub cannot be reached. Entries can include a video object.
export const fallbackProjects = [
  { name: "Secure Access Hub", blurb: "One login for internal apps with role based control and encrypted auth flows.", tags: ["LDAP","JWT","Oracle","FastAPI"] },
];

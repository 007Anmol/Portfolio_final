// ===== EDIT THESE =====
export const GITHUB_USERNAME = "007Anmol"; // projects load from github.com/007Anmol automatically
export const LINKEDIN = "https://www.linkedin.com/in/anmoldthakur";
export const EMAIL = "anmolthakur0730@gmail.com";

// Keys are exact GitHub repository names or featured case study preview keys.
// A file in public/previews is served from /previews.
// "HF-Insights": { src: "/previews/hf-insights.mp4", poster: "/previews/hf-insights.jpg", captions: "/previews/hf-insights.vtt" },
// "ETH_Online_2026": { youtube: "https://youtu.be/VIDEO_ID" },
// "insurance-advisor": { src: "/previews/insurance-advisor.mp4" },
// "arcon-deployment-automation": { src: "/previews/arcon-automation.mp4" },
export const projectPreviews = {};

export function getProjectPreview(key) {
  return Object.hasOwn(projectPreviews, key) ? projectPreviews[key] : null;
}

export const caseStudies = [
  {
    previewKey: "insurance-advisor",
    accent: "blue",
    context: "Document-grounded AI · ICICI Life Insurance",
    title: "Insurance Advisor AI",
    problem: "Answer insurance questions using policy documents and bring policy comparisons and premium calculations into the same conversation.",
    contribution: "I built the retrieval pipeline from PDF ingestion through semantic search and connected it to a React interface and FastAPI backend. I added MCP tools for premium calculations, policy comparison, and document analysis.",
    result: "The advisor answers questions using the retrieved policy documents and runs calculations and comparisons in the same chat.",
    tags: ["AWS Bedrock", "LangGraph", "OpenSearch", "FastAPI", "React"],
  },
  {
    previewKey: "HF-Insights",
    accent: "teal",
    repository: "HF-Insights",
    context: "Freelance mobile app",
    title: "HF Insights",
    problem: "Make technical language in radiology reports easier to understand on a phone.",
    contribution: "I owned the React Native app, Node.js and Supabase integrations, and deployment. I added multilingual explanations and integrated Gemini with a GPT-4o fallback.",
    result: "Users can upload an X-ray or report and read a plain-language explanation in a supported language.",
    tags: ["React Native", "Node.js", "Supabase", "Gemini"],
    testimonial: {
      name: "Yash Khatwani",
      excerpt: "He handled the end-to-end development, including frontend, backend integrations, and deployment, with a high level of professionalism and clarity.",
    },
  },
  {
    previewKey: "arcon-deployment-automation",
    accent: "violet",
    context: "DevOps automation · ARCON",
    title: "Deployment automation",
    problem: "Cut the time spent running database scripts and deploying Linux UI and API updates.",
    contribution: "I built Jenkins pipelines for database scripts and automated Linux deployments with Python. I also automated hotfix delivery and routed SQL errors to the developer who committed the change.",
    tags: ["Jenkins", "Python", "SQL"],
    metrics: [
      { value: 50, label: "less time running database scripts" },
      { value: 37, label: "less time deploying Linux UI and APIs" },
    ],
  },
];

// Paste real LinkedIn recommendations here. The section stays hidden while this is empty.
// { quote: "Exact text of the recommendation", name: "Their name", role: "Their title, company" }
export const recommendations = [
  {
    name: "Yash Khatwani",
    role: "Applied AI & Data Science, managed Anmol directly",
    date: "April 8, 2026",
    url: "https://www.linkedin.com/in/yash-khatwani-019175ab/",
    quote: `I had the pleasure of working with Anmol on the development of our mobile application, and I was genuinely impressed by his technical expertise and ownership throughout the project. He handled the end-to-end development, including frontend, backend integrations, and deployment, with a high level of professionalism and clarity.

What stood out the most was his ability to think beyond just implementation. He not only built the core features such as AI-based X-ray analysis, multilingual support, and structured UI, but also proactively suggested improvements that enhanced both usability and scalability of the product.

Anmol demonstrated strong problem-solving skills when dealing with real-world challenges, ensuring that the application remained stable and user-friendly. He was also mindful of keeping the solution cost-efficient while maintaining a clean and scalable architecture.

Communication was always smooth, and he consistently took initiative in driving the project forward. His approach reflects both technical depth and a product-oriented mindset, which is rare.

I would highly recommend Anmol to anyone looking for a reliable developer who can take full ownership of a project and deliver high-quality results.`,
  },
];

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

export const experience = [
  { role: "Management Trainee, Software Engineer", org: "ICICI Life Insurance", when: "Jun 2026 to now", points: ["Full time on enterprise AI and internal platforms after a successful internship."] },
  { role: "Software Engineer Intern", org: "ICICI Life Insurance", when: "Mar to Jun 2026", points: ["Built an AI insurance advisor on AWS Bedrock (Claude 3 Sonnet), Titan Embeddings, OpenSearch, FastAPI, React and LangGraph.", "Designed the full RAG pipeline: PDF parsing, LLM chunking, embeddings, semantic retrieval and grounded answers.", "Added MCP tool calling for premium calculators, policy comparison and document analysis.", "Shipped an internal access system with LDAP, Oracle, JWT and role based admin and user views."] },
  { role: "Freelance Developer", org: "Self-employed", when: "Feb to Jun 2026", points: ["Built a React Native, Node.js and Supabase app that explains X-rays and radiology reports in plain language, using Gemini 2.5 Flash with GPT-4o as fallback."] },
  { role: "Prompt Engineer", org: "Outlier", when: "Apr 2025 to Jun 2026", points: ["Tested hundreds of prompt variations, reduced hallucinations and documented evaluation methods for LLM quality."] },
  { role: "SDE Intern", org: "ARCON", when: "Jun to Jul 2025", points: ["Jenkins pipelines for DB scripts cut execution time 50%; Python scripts cut Linux UI and API deployment time 37%.", "Automated hotfix deployment and emailed SQL errors to the developer who committed."] },
  { role: "Technical Intern", org: "DataXLR8.ai", when: "Dec 2024 to May 2025", points: ["Rebuilt the company site and built the ACE learning platform UI in Next.js."] },
  { role: "Research Intern", org: "AI Institute of South Carolina", when: "Feb to Apr 2025", points: ["Reviewed text to speech research under Dr Amitava Das and Dr Vipula Rawte."] },
];

// Shown when GITHUB_USERNAME is empty or GitHub cannot be reached. Entries can include a video object.
export const fallbackProjects = [
  { name: "Secure Access Hub", blurb: "One login for internal apps with role based control and encrypted auth flows.", tags: ["LDAP","JWT","Oracle","FastAPI"] },
];

export const achievements = [
  { t: "DJS Trinity 2024, Kabaddi", d: "Winner", gold: true },
  { t: "Cerebro'24 Ideathon", d: "Finalist" },
  { t: "Logithon 2025", d: "Finalist" },
  { t: "HackX 2025", d: "Finalist" },
  { t: "Data2Knowledge 2025", d: "Finalist" },
];

export const certifications = ["Google AI Essentials", "Connect and Protect: Networks and Network Security", "Assets, Threats, and Vulnerabilities", "Converged Identity Fundamentals"];

// Formation: attack at the top, keeper at the bottom (x and y are % of the pitch)
export const startingXI = [
  { pos: "FW", skill: "Next.js", x: 20, y: 16 }, { pos: "FW", skill: "React", x: 50, y: 12 }, { pos: "FW", skill: "React Native", x: 80, y: 16 },
  { pos: "MF", skill: "AWS Bedrock", x: 24, y: 42 }, { pos: "MF", skill: "LangGraph + RAG", x: 50, y: 46 }, { pos: "MF", skill: "MCP Tools", x: 76, y: 42 },
  { pos: "DF", skill: "FastAPI", x: 13, y: 70 }, { pos: "DF", skill: "Node.js", x: 38, y: 74 }, { pos: "DF", skill: "Oracle + SQL", x: 62, y: 74 }, { pos: "DF", skill: "Jenkins CI/CD", x: 87, y: 70 },
  { pos: "GK", skill: "LDAP + JWT", x: 50, y: 91 },
];

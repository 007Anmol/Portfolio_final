import Home from "../components/Home";
import { GITHUB_USERNAME, caseStudies, fallbackProjects, getProjectPreview } from "../components/data";

const featuredRepos = new Set(caseStudies.map((study) => study.repository).filter(Boolean));

async function getProjects() {
  if (!GITHUB_USERNAME) return { projects: fallbackProjects, live: false };
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, { headers: { Accept: "application/vnd.github+json", ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) }, next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(String(res.status));
    const repos = (await res.json()).filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase() && !featuredRepos.has(r.name));
    repos.sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at));
    const projects = repos.slice(0, 6).map((r) => ({
      name: r.name.replace(/[-_]/g, " "), blurb: r.description || "Open source project on GitHub.",
      tags: [r.language, ...(r.topics || []).slice(0, 3)].filter(Boolean), url: r.html_url, live: r.homepage || null, stars: r.stargazers_count,
      video: getProjectPreview(r.name),
    }));
    return projects.length ? { projects, live: true } : { projects: fallbackProjects, live: false };
  } catch {
    return { projects: fallbackProjects, live: false };
  }
}

export default async function Page() {
  const { projects, live } = await getProjects();
  return <Home projects={projects} fromGithub={live} />;
}

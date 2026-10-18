const isGitHubPages = import.meta.env.VITE_GITHUB_PAGES === "true";

export const SITE_URL = isGitHubPages
  ? "https://norvenxa.github.io/norvenxa"
  : "https://norvenxa.norvenxa.workers.dev";
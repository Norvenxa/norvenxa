import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env.VITE_GITHUB_PAGES === "true";

export default defineConfig({
  vite: {
    base: isGitHubPages ? "/norvenxa/" : "/",
  },

  nitro: isGitHubPages ? false : undefined,

  tanstackStart: isGitHubPages
    ? {
        prerender: {
          enabled: true,
          autoStaticPathsDiscovery: true,
          crawlLinks: true,
          autoSubfolderIndex: true,
          failOnError: true,
          filter: ({ path }) => !path.includes("/buscar"),
        },
      }
    : {
        server: { entry: "server" },
      },
});
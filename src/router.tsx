import { QueryClient } from "@tanstack/react-query";

import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

const isGitHubPages = import.meta.env.VITE_GITHUB_PAGES === "true";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    basepath: isGitHubPages ? "/norvenxa" : "/",
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
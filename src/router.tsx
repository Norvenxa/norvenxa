import { QueryClient } from "@tanstack/react-query";

import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // GitHub Pages publica en la raíz (https://norvenxa.github.io/), igual que
    // el respaldo Cloudflare: sin subruta, basepath "/".
    basepath: "/",
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  // Prerender de GitHub Pages: /404 no es una ruta del router, así que al
  // cargarla el router responde con status 404 (globalNotFound sobre la raíz)
  // y el prerenderizador de TanStack Start aborta el build porque exige una
  // respuesta `ok` para escribir dist/client/404/index.html (origen de
  // 404.html). Solo durante el prerender de build (TSS_PRERENDERING) se
  // responde 200 para que ese HTML se genere: el contenido es idéntico y, en
  // producción, GitHub Pages sirve 404.html con su propio status 404. En el
  // SSR real (dev y respaldo Workers) la variable no existe y el 404 se
  // conserva tal cual.
  const originalLoad = router.load;
  router.load = async (opts) => {
    await originalLoad(opts);

    if (
      typeof process !== "undefined" &&
      process.env?.TSS_PRERENDERING === "true" &&
      router.isServer &&
      router.stores.statusCode.get() === 404
    ) {
      router.stores.statusCode.set(200);
    }
  };

  return router;
};
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env.VITE_GITHUB_PAGES === "true";

export default defineConfig({
  vite: {
    // GitHub Pages publica en la raíz del dominio: https://norvenxa.github.io/
    // (repositorio Norvenxa/norvenxa.github.io). Sin subruta → base "/".
    base: "/",
  },

  nitro: isGitHubPages ? false : undefined,

  tanstackStart: isGitHubPages
    ? {
        // /404 no es una ruta del router: es una URL sin match, que es como
        // GitHub Pages sirve los errores (404.html) y como se hidrata en el
        // navegador cualquier URL inexistente (globalNotFound sobre la raíz).
        // Se pide explícitamente para que exista dist/client/404/index.html,
        // que scripts/generate-github-pages-seo.mjs copia a 404.html.
        pages: [{ path: "/404" }],
        prerender: {
          enabled: true,
          autoStaticPathsDiscovery: true,
          crawlLinks: true,
          autoSubfolderIndex: true,
          failOnError: true,
          // Se prerenderiza todo lo público, INCLUIDA /buscar: necesita HTML
          // propio para que la carga directa funcione (búsqueda 100 % cliente;
          // el head ya declara `noindex, follow` y el script SEO la excluye del
          // sitemap).
          // Excepciones:
          // - /contacto: retirado provisionalmente (CONTACTO_OCULTO): oculto,
          //   noindex y fuera del sitemap → sin HTML publicado (404 en GH).
          // - /sitemap.xml: route SSR que no existe en estático; lo genera
          //   scripts/generate-github-pages-seo.mjs con el dominio definitivo.
          // - Cualquier URL con `?` o `#`: el crawler no decodifica entidades
          //   HTML y las variantes de consulta de /buscar (?q=…&amp;page=…)
          //   se re-escaparían en cada salto multiplicándose hasta agotar la
          //   memoria. /buscar solo necesita su página base: paginar y filtrar
          //   es trabajo del cliente.
          filter: ({ path }: { path: string }) =>
            !path.includes("/contacto") && !path.includes("/sitemap.xml") && !/[?#]/.test(path),
        },
      }
    : {
        server: { entry: "server" },
      },
});

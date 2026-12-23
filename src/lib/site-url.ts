// Constante ÚNICA de la identidad pública de NORVENXA.
//
// Decisión documentada en docs/NORVENXA-BRIEF.md (§6) y en el informe de
// publicación en GitHub Pages:
// - Modo GitHub Pages (VITE_GITHUB_PAGES=true): la web se publica en la RAÍZ
//   del dominio gratuito https://norvenxa.github.io desde el repositorio
//   Norvenxa/norvenxa.github.io. Todas las URLs canónicas, og:url y JSON-LD
//   derivan de esta constante y son absolutas.
// - Modo normal (respaldo Cloudflare, SSR): subdominio de Workers.
// - PROHIBIDO el host antiguo `norvenxa-norvenxa.norvenxa.workers.dev`
//   (protegido por Cloudflare Access, no público).
// - No existe dominio propio comprado; si algún día lo hay, cambia SOLO aquí.

const isGitHubPages = import.meta.env.VITE_GITHUB_PAGES === "true";

export const SITE_URL = isGitHubPages
  ? "https://norvenxa.github.io"
  : "https://norvenxa.norvenxa.workers.dev";

/**
 * URL pública absoluta de una ruta indexable ("/", "/articulos/...", etc.).
 *
 * GitHub Pages sirve las rutas como directorios: `/foo` responde con un 301
 * hacia `/foo/`. Para que canonical, og:url y JSON-LD coincidan con la URL
 * final (y el sitemap no arrastre redirecciones), en modo GitHub Pages se
 * añade la barra final a las rutas de directorio. Fuera de ese modo se
 * conserva el comportamiento anterior (sin barra).
 *
 * Conserva query y fragmento:
 *   pageUrl("/articulos/ia")       → https://norvenxa.github.io/articulos/ia/
 *   pageUrl("/buscar?q=redes")     → https://norvenxa.github.io/buscar/?q=redes
 *   pageUrl("/#organization")      → https://norvenxa.github.io/#organization
 *   pageUrl("/")                   → https://norvenxa.github.io/
 */
export function pageUrl(routePath: string): string {
  const path = routePath.startsWith("/") ? routePath : `/${routePath}`;
  const parts = /^([^?#]*)(.*)$/.exec(path);
  const pathname = parts?.[1] ?? path;
  const rest = parts?.[2] ?? "";

  if (!isGitHubPages || pathname.endsWith("/")) {
    return `${SITE_URL}${path}`;
  }

  return `${SITE_URL}${pathname}/${rest}`;
}

import { copyFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Genera los ficheros SEO estáticos de NORVENXA para GitHub Pages:
//   - dist/client/sitemap.xml (URLs indexables, con barra final de directorio)
//   - dist/client/robots.txt  (alineado con el dominio definitivo)
//   - dist/client/404.html    (copia de la ruta /404 prerenderizada)
//   - dist/client/.nojekyll   (evita el procesado Jekyll de GitHub Pages)
//
// Dominio definitivo: https://norvenxa.github.io (raíz; ver informe de
// publicación). Excluye del sitemap /buscar (noindex, follow), /contacto
// (retirado provisionalmente) y /404 (página de error).
//
// Se ejecuta SIEMPRE después de `VITE_GITHUB_PAGES=true npm run build`.

const enabled = process.env.VITE_GITHUB_PAGES === "true";

if (!enabled) {
  console.log("GitHub Pages desactivado. No se modifican los archivos SEO.");
  process.exit(0);
}

const outputDir = path.resolve("dist/client");
const siteUrl = "https://norvenxa.github.io";

// Rutas nunca indexables (solo se publican sus HTML, no entran en el sitemap).
const excludedRoutes = new Set(["/buscar", "/contacto", "/404"]);

const routes = [];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await walk(fullPath);
      continue;
    }

    if (!entry.isFile() || entry.name.toLowerCase() !== "index.html") {
      continue;
    }

    const relativeDir = path
      .relative(outputDir, path.dirname(fullPath))
      .split(path.sep)
      .join("/");

    const route = relativeDir ? `/${relativeDir}` : "/";

    if (excludedRoutes.has(route)) {
      continue;
    }

    routes.push(route);
  }
}

await walk(outputDir);

const uniqueRoutes = [...new Set(routes)].sort();

if (uniqueRoutes.length === 0) {
  throw new Error("No se encontraron páginas HTML para generar el sitemap.");
}

// GitHub Pages sirve rutas de directorio: la URL sin barra final recibe un
// 301. El sitemap debe apuntar directamente a la URL final.
function absoluteUrl(route) {
  if (route === "/") return `${siteUrl}/`;
  return route.endsWith("/") ? `${siteUrl}${route}` : `${siteUrl}${route}/`;
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueRoutes.map((route) => {
    const url = absoluteUrl(route);

    return [
      "  <url>",
      `    <loc>${escapeXml(url)}</loc>`,
      "  </url>",
    ].join("\n");
  }),
  "</urlset>",
  "",
].join("\n");

await writeFile(path.join(outputDir, "sitemap.xml"), xml, "utf8");
await writeFile(path.join(outputDir, "norvenxa-sitemap.xml"), xml, "utf8");

const robots = [
  "User-agent: *",
  "Allow: /",
  "",
  `Sitemap: ${siteUrl}/sitemap.xml`,
  "",
].join("\n");

await writeFile(path.join(outputDir, "robots.txt"), robots, "utf8");

// GitHub Pages no tiene página de error propia: sirve 404.html desde la raíz.
// Se copia el HTML prerenderizado de la ruta /404 (identidad NORVENXA).
const notFoundSource = path.join(outputDir, "404", "index.html");

try {
  await copyFile(notFoundSource, path.join(outputDir, "404.html"));
} catch {
  throw new Error(
    `No existe ${notFoundSource}. La ruta /404 debe prerenderizarse para poder generar 404.html.`,
  );
}

// GitHub Pages ignora Jekyll si este fichero existe (necesario para rutas y
// ficheros que empiezan por _ o para mantener el artefacto tal cual se genera).
await writeFile(path.join(outputDir, ".nojekyll"), "", "utf8");

// Resumen para diagnóstico en Actions.
const count = (prefix) => uniqueRoutes.filter((r) => r.startsWith(prefix)).length;
const articles = count("/articulos/");
const categories = count("/categoria/");
const paths = count("/rutas-de-aprendizaje/");
const others = uniqueRoutes.length - articles - categories - paths;

console.log(`Sitemap generado con ${uniqueRoutes.length} URLs: ${siteUrl}/sitemap.xml`);
console.log(
  `  artículos: ${articles} | categorías: ${categories} | rutas: ${paths} | resto (home, índices, legales): ${others}`,
);
console.log(`404.html y .nojekyll escritos en ${outputDir}`);

import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const enabled = process.env.VITE_GITHUB_PAGES === "true";

if (!enabled) {
  console.log("GitHub Pages desactivado. No se modifican los archivos SEO.");
  process.exit(0);
}

const outputDir = path.resolve("dist/client");
const siteUrl = "https://norvenxa.github.io/norvenxa";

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

    // La búsqueda no debe entrar en el sitemap.
    if (route === "/buscar" || route.startsWith("/buscar/")) {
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
    const url = `${siteUrl}${route === "/" ? "/" : route}`;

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

const robots = [
  "User-agent: *",
  "Allow: /",
  "",
  `Sitemap: ${siteUrl}/sitemap.xml`,
  "",
].join("\n");

await writeFile(path.join(outputDir, "robots.txt"), robots, "utf8");

console.log(`Sitemap generado con ${uniqueRoutes.length} páginas.`);
console.log(`Ubicación: ${path.join(outputDir, "sitemap.xml")}`);
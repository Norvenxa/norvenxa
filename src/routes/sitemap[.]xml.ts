import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { ARTICLES, CATEGORIES } from "@/data/articles";
import { LEARNING_PATHS } from "@/data/paths";
import { pageUrl } from "../lib/site-url";

// Sitemap unificado (ver docs/NORVENXA-BRIEF.md §6):
// - Host único SITE_URL (el mismo que usan los canonical).
// - Incluye las tres páginas legales.
// - Excluye /buscar (noindex).
// - Excluye /contacto mientras esté retirado provisionalmente (noindex; ver
//   el marcador CONTACTO_OCULTO en site-header/site-footer).
// - `lastmod` SOLO cuando exista una fecha real (date/updatedDate del artículo);
//   no se inventan fechas de modificación.

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPages: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/articulos", changefreq: "daily", priority: "0.9" },
          { path: "/rutas-de-aprendizaje", changefreq: "weekly", priority: "0.8" },
          ...LEARNING_PATHS.map((p) => ({
            path: `/rutas-de-aprendizaje/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/sobre", changefreq: "monthly", priority: "0.4" },
          // CONTACTO_OCULTO (2026-12-19): /contacto retirado provisionalmente
          // de la navegación y con `noindex`; fuera del sitemap mientras siga
          // desactivado. Descomentar para restaurar.
          // { path: "/contacto", changefreq: "monthly", priority: "0.4" },
          { path: "/aviso-legal", changefreq: "yearly", priority: "0.3" },
          { path: "/politica-privacidad", changefreq: "yearly", priority: "0.3" },
          { path: "/politica-cookies", changefreq: "yearly", priority: "0.3" },
        ];

        const entries: SitemapEntry[] = [
          ...staticPages,
          ...CATEGORIES.map((c) => ({
            path: `/categoria/${c.slug}`,
            changefreq: "weekly" as const,
            priority: "0.7",
          })),
          ...ARTICLES.map((a) => {
            const lastmod = a.updatedDate ?? a.date;
            return {
              path: `/articulos/${a.slug}`,
              // Solo fechas reales; el modelo educativo deja `date` vacío hasta
              // que haya una publicación real, así que hoy se omite lastmod.
              ...(lastmod ? { lastmod: lastmod.slice(0, 10) } : {}),
              changefreq: "weekly" as const,
              priority: "0.8",
            };
          }),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${pageUrl(e.path)}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

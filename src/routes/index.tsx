import { createFileRoute, Link } from "@tanstack/react-router";
import { ARTICLES, CATEGORIES, byCategory } from "@/data/articles";
import { LEARNING_PATHS, pathStats } from "@/data/paths";
import { PathIcon } from "@/components/path-icon";
import { ArticleCard } from "@/components/article-card";
import { HeroTechBanner } from "@/components/hero-tech-banner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight } from "lucide-react";
import { SITE_URL, pageUrl } from "../lib/site-url";

// Imagen real de NORVENXA: la portada del artículo destacado, que ya se sirve
// en la home. Se usa como og:image por defecto de la web (1200x675).
export const HOME_OG_IMAGE = ARTICLES[0].cover;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NORVENXA — Aprende tecnología desde cero: IA, ciberseguridad y más" },
      { name: "description", content: `Biblioteca para aprender informática y tecnología desde cero: rutas guiadas y ${ARTICLES.length} artículos explicados para principiantes.` },
      { property: "og:title", content: "NORVENXA — Aprende tecnología desde cero" },
      { property: "og:description", content: "Rutas de aprendizaje y artículos claros sobre IA, ciberseguridad, redes, hardware y programación." },
      { property: "og:url", content: pageUrl("/") },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HOME_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      { property: "og:image:alt", content: "NORVENXA — biblioteca educativa de tecnología" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HOME_OG_IMAGE },
    ],
    links: [
      {
        rel: "canonical",
        href: pageUrl("/"),
        }
      ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": pageUrl("/#website"),
              url: pageUrl("/"),
              name: "NORVENXA",
              description: "Biblioteca educativa de informática y tecnología para principiantes.",
              inLanguage: "es",
              publisher: { "@id": pageUrl("/#organization") },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: pageUrl("/buscar?q={search_term_string}"),
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "Organization",
              "@id": pageUrl("/#organization"),
              name: "NORVENXA",
              url: pageUrl("/"),
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/apple-touch-icon.png`,
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = ARTICLES[0];
  const latest = ARTICLES.slice(1, 7);
  const popular = ARTICLES.slice(7, 13);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Biblioteca tecnológica para principiantes
                </span>
                <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl">
                  Entiende la tecnología desde cero.
                </h1>
                <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
                  NORVENXA es una biblioteca de aprendizaje: {ARTICLES.length}{" "}
                  artículos sobre inteligencia artificial, ciberseguridad, redes,
                  hardware y desarrollo, explicados para principiantes. Con rutas
                  guiadas para saber qué leer primero.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/rutas-de-aprendizaje"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Empezar a aprender <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/categoria/$slug"
                    params={{ slug: "inteligencia-artificial" }}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    Empezar por IA
                  </Link>
                </div>
              </div>

              {/* Banner tecnológico 3D con parallax ligado al scroll.
                  En móvil queda debajo del texto, con amplitud reducida. */}
              <div className="mx-auto mt-4 w-[88%] max-w-[360px] lg:mt-0 lg:w-full lg:max-w-none">
                <HeroTechBanner />
              </div>
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Destacado</h2>
          </div>
          <ArticleCard article={featured} featured />
        </section>

        {/* Rutas de aprendizaje */}
        <section className="mx-auto max-w-6xl px-4 py-10">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Rutas de aprendizaje</h2>
            <Link to="/rutas-de-aprendizaje" className="text-sm font-medium text-primary hover:underline">Ver todas →</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_PATHS.map((p) => {
              const stats = pathStats(p);
              return (
                <Link
                  key={p.slug}
                  to="/rutas-de-aprendizaje/$slug"
                  params={{ slug: p.slug }}
                  className="group rounded-xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow"
                >
                  <div className="flex items-center gap-2.5">
                    <PathIcon name={p.icon} className="h-5 w-5 shrink-0 text-primary" />
                    <div className="text-sm font-semibold text-foreground group-hover:text-primary">{p.title}</div>
                  </div>
                  <div className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{p.tagline}</div>
                  <div className="mt-3 text-xs font-medium text-muted-foreground">
                    {stats.steps} pasos · ~{stats.minutes} min
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-6xl px-4 py-6">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">Explora por categoría</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to="/categoria/$slug"
                params={{ slug: c.slug }}
                className="group rounded-xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow"
              >
                <div className="text-sm font-semibold text-foreground group-hover:text-primary">{c.name}</div>
                <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</div>
                <div className="mt-3 text-xs font-medium text-muted-foreground">
                  {byCategory(c.slug).length} artículos
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest */}
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Últimos artículos</h2>
            <Link to="/articulos" className="text-sm font-medium text-primary hover:underline">Ver todos →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        {/* Popular */}
        <section className="mx-auto max-w-6xl px-4 py-6">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">También populares</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popular.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

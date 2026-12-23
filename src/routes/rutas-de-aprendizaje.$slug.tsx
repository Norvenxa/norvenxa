import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CircleDashed, CheckCircle2, Clock3, ArrowLeft } from "lucide-react";
import { getPath, pathStats, stepsAsArticles, optionalAsArticles } from "@/data/paths";
import { getArticle, type Article } from "@/data/articles";
import { PathIcon } from "@/components/path-icon";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { pageUrl } from "../lib/site-url";

export const Route = createFileRoute("/rutas-de-aprendizaje/$slug")({
  loader: ({ params }) => {
    const path = getPath(params.slug);
    if (!path) throw notFound();
    return { path };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Ruta no encontrada — NORVENXA" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.path;
    const url = pageUrl(`/rutas-de-aprendizaje/${params.slug}`);
    return {
      meta: [
        { title: `${p.title} — Ruta de aprendizaje — NORVENXA` },
        { name: "description", content: p.description.slice(0, 155) },
        { property: "og:title", content: `${p.title} — NORVENXA` },
        { property: "og:description", content: p.tagline },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: pageUrl("/") },
              {
                "@type": "ListItem",
                position: 2,
                name: "Rutas de aprendizaje",
                item: pageUrl("/rutas-de-aprendizaje"),
              },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: PathDetail,
});

function StepCard({
  order,
  article,
  why,
  optional,
  connect,
}: {
  order: number;
  article: Article;
  why: string;
  optional: boolean;
  connect: boolean;
}) {
  const Icon = optional ? CircleDashed : CheckCircle2;
  return (
    <li className="relative pb-7 pl-11 last:pb-0">
      {/* Marcador con número / línea de conexión */}
      {optional ? (
        <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <span aria-hidden="true">+</span>
        </span>
      ) : (
        <>
          <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {order}
          </span>
          {connect && (
            <span
              className="absolute left-[15px] top-9 bottom-0 w-px bg-border"
              aria-hidden="true"
            />
          )}
        </>
      )}
      <div>
        <Link
          to="/articulos/$slug"
          params={{ slug: article.slug }}
          className="text-base font-semibold leading-snug text-foreground hover:text-primary"
        >
          {article.title}
        </Link>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readingMinutes} min
          </span>
          <span aria-hidden="true">·</span>
          <Link
            to="/categoria/$slug"
            params={{ slug: article.categorySlug }}
            className="hover:text-foreground"
          >
            {article.category}
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{why}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
          {optional ? "Lectura opcional" : "Paso de la ruta"}
        </span>
      </div>
    </li>
  );
}

function PathDetail() {
  const { path } = Route.useLoaderData();
  const stats = pathStats(path);
  const steps = stepsAsArticles(path);
  const optional = optionalAsArticles(path);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* Cabecera */}
        <section className="border-b border-border bg-muted/40">
          <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
            <Link
              to="/rutas-de-aprendizaje"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Todas las rutas
            </Link>
            <div className="mt-6 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <PathIcon name={path.icon} className="h-7 w-7" />
              </span>
              <div>
                <h1 className="text-2xl font-bold tracking-tight md:text-4xl">{path.title}</h1>
                <p className="mt-2 text-muted-foreground">{path.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-sm text-muted-foreground md:text-base">
              {path.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-medium text-muted-foreground">
              <span>{stats.steps} pasos</span>
              <span aria-hidden="true">·</span>
              <span>~{stats.minutes} min en total</span>
              <span aria-hidden="true">·</span>
              <span>Orden sugerido: de arriba abajo</span>
            </div>
          </div>
        </section>

        {/* Pasos */}
        <section className="mx-auto max-w-4xl px-4 py-12">
          <h2 className="mb-6 text-xl font-bold tracking-tight">
            Tu recorrido paso a paso
          </h2>
          <ol>
            {path.steps.map((s, i) => {
              const article = steps[i];
              if (!article) return null;
              return (
                <StepCard
                  key={s.slug}
                  order={i + 1}
                  article={article}
                  why={s.why}
                  optional={false}
                  connect={i < path.steps.length - 1}
                />
              );
            })}
          </ol>
        </section>

        {/* Profundización opcional */}
        {optional.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 pb-12">
            <h2 className="mb-4 text-xl font-bold tracking-tight">
              Para profundizar (opcional)
            </h2>
            <ol>
              {path.optional?.map((s) => {
                const article = optional.find((a) => a.slug === s.slug);
                if (!article) return null;
                return (
                  <StepCard
                    key={s.slug}
                    order={0}
                    article={article}
                    why={s.why}
                    optional
                    connect={false}
                  />
                );
              })}
            </ol>
          </section>
        )}

        {/* Huecos documentados — texto plano, nunca enlaces */}
        {path.missing.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 pb-12">
            <div className="rounded-xl border border-border/60 bg-muted/40 p-5">
              <h2 className="text-sm font-semibold">Completa esta ruta en el futuro</h2>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Estos temas encajarían en la ruta pero todavía no tienen artículo
                publicado en la biblioteca. Se añadirán cuando existan:
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
                {path.missing.map((m) => (
                  <li key={m} className="mt-1">{m}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

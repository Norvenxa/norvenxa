import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getArticle, getRelated, CATEGORIES } from "@/data/articles";
import { pathContextFor } from "@/data/paths";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode } from "react";
import { SITE_URL, pageUrl } from "../lib/site-url";

// Recurso estático (fichero, no ruta de directorio): sin barra final.
const LOGO_URL = `${SITE_URL}/apple-touch-icon.png`;

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export const Route = createFileRoute("/articulos/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Artículo no encontrado — NORVENXA" }, { name: "robots", content: "noindex" }] };
    }
    const a = loaderData.article;
    const url = pageUrl(`/articulos/${params.slug}`);
    const categoryUrl = pageUrl(`/categoria/${a.categorySlug}`);
    // Fechas SOLO si son reales: el modelo educativo deja date/updatedDate
    // vacíos hasta que exista una publicación o actualización real.
    const dateMeta = [
      ...(a.date ? [{ property: "article:published_time", content: a.date }] : []),
      ...(a.updatedDate ? [{ property: "article:modified_time", content: a.updatedDate }] : []),
    ];
    return {
      meta: [
        { title: `${a.title} — NORVENXA` },
        { name: "description", content: a.description },
        { name: "author", content: a.author },
        { name: "keywords", content: a.tags.join(", ") },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: a.cover },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "675" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: a.title },
        { name: "twitter:description", content: a.description },
        { name: "twitter:image", content: a.cover },
        ...dateMeta,
        { property: "article:section", content: a.category },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": `${url}#article`,
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
                headline: a.title,
                description: a.description,
                image: [a.cover],
                ...(a.date ? { datePublished: a.date } : {}),
                ...(a.updatedDate ? { dateModified: a.updatedDate } : {}),
                author: { "@type": "Organization", name: a.author, "@id": pageUrl("/#organization") },
                publisher: {
                  "@type": "Organization",
                  name: "NORVENXA",
                  "@id": pageUrl("/#organization"),
                  logo: { "@type": "ImageObject", url: LOGO_URL },
                },
                articleSection: a.category,
                keywords: a.tags.join(", "),
                inLanguage: "es",
                isPartOf: { "@id": pageUrl("/#website") },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Inicio",
                    item: pageUrl("/"),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: a.category,
                    item: categoryUrl,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: a.title,
                    item: url,
                  },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Artículo no encontrado</h1>
        <p className="mt-2 text-muted-foreground">Puede que haya sido movido o retirado.</p>
        <Link to="/articulos" className="mt-6 inline-block text-primary hover:underline">Ver todos los artículos</Link>
      </div>
      <SiteFooter />
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Algo ha fallado</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      </div>
    </div>
  ),
  component: ArticlePage,
});

const INLINE_LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

type InternalLink =
  | { to: "/articulos/$slug"; params: { slug: string } }
  | { to: "/categoria/$slug"; params: { slug: string } }
  | { to: "/rutas-de-aprendizaje"; params?: undefined };

/**
 * Resuelve el objetivo de un enlace inline SOLO si es interno y existe:
 * `articulo:slug`, `categoria:slug` o la portada de rutas. Cualquier otra cosa
 * se renderiza como texto plano (nunca enlaces rotos ni externos no revisados).
 */
function resolveInternalTarget(target: string): InternalLink | null {
  if (target.startsWith("articulo:")) {
    const slug = target.slice("articulo:".length);
    return getArticle(slug) ? { to: "/articulos/$slug", params: { slug } } : null;
  }
  if (target.startsWith("categoria:")) {
    const slug = target.slice("categoria:".length);
    return CATEGORIES.some((c) => c.slug === slug)
      ? { to: "/categoria/$slug", params: { slug } }
      : null;
  }
  if (target === "/rutas-de-aprendizaje") return { to: "/rutas-de-aprendizaje" };
  return null;
}

/** Texto con enlaces inline `[texto](articulo:slug)` → JSX con <Link>. */
function InlineText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  INLINE_LINK_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = INLINE_LINK_RE.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const link = resolveInternalTarget(m[2]);
    if (link) {
      nodes.push(
        <Link key={`l${m.index}`} to={link.to} params={link.params} className="text-primary hover:underline">
          {m[1]}
        </Link>,
      );
    } else {
      nodes.push(m[1]);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

/**
 * Convierte los bloques del seed en JSX:
 * - "## " → h2 · "### " → h3
 * - bloques "- " consecutivos → <ul>; bloques "N. " consecutivos → <ol>
 *   (el <ol> usa start=N del primer ítem, para listas divididas por un h2)
 * - texto normal → párrafo con soporte de enlaces internos inline
 */
function renderBlocks(blocks: readonly string[]): ReactNode[] {
  const out: ReactNode[] = [];
  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    if (block.startsWith("## ")) {
      out.push(
        <h2 key={i} className="mt-10 text-2xl font-bold tracking-tight text-foreground">
          {block.replace(/^##\s+/, "")}
        </h2>,
      );
      i += 1;
      continue;
    }
    if (block.startsWith("### ")) {
      out.push(
        <h3 key={i} className="mt-8 text-lg font-semibold tracking-tight text-foreground">
          {block.replace(/^###\s+/, "")}
        </h3>,
      );
      i += 1;
      continue;
    }
    if (block.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) {
        items.push(blocks[i].replace(/^-\s+/, ""));
        i += 1;
      }
      out.push(
        <ul key={`ul${i}`} className="list-disc space-y-2 pl-6 marker:text-primary/60">
          {items.map((it, j) => (
            <li key={j} className="text-muted-foreground">
              <InlineText text={it} />
            </li>
          ))}
        </ul>,
      );
      continue;
    }
    if (/^\d+\.\s/.test(block)) {
      const items: string[] = [];
      const firstNumber = Number.parseInt(block.match(/^(\d+)\./)?.[1] ?? "1", 10);
      while (i < blocks.length && /^\d+\.\s/.test(blocks[i])) {
        items.push(blocks[i].replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      out.push(
        <ol start={firstNumber} key={`ol${i}`} className="list-decimal space-y-2 pl-6 marker:font-medium marker:text-primary/70">
          {items.map((it, j) => (
            <li key={j} className="text-muted-foreground">
              <InlineText text={it} />
            </li>
          ))}
        </ol>,
      );
      continue;
    }
    out.push(
      <p key={i} className="text-muted-foreground">
        <InlineText text={block} />
      </p>,
    );
    i += 1;
  }
  return out;
}

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const related = getRelated(article.slug);
  const pathContext = pathContextFor(article.slug);
  const nextStep = pathContext?.next;
  const nextInPath = nextStep ? getArticle(nextStep.slug) : undefined;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <div className="relative overflow-hidden bg-muted">
          <img
            src={article.cover}
            alt={article.title}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" />
          <div className="relative mx-auto max-w-3xl px-4 py-16 text-white md:py-24">
            <nav aria-label="Migas de pan" className="text-xs text-white/75">
              <Link
                to="/"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                Inicio
              </Link>
              <span aria-hidden="true" className="mx-1.5">/</span>
              <Link
                to="/categoria/$slug"
                params={{ slug: article.categorySlug }}
                className="inline-flex items-center gap-1 hover:text-white"
              >
                {article.category}
              </Link>
            </nav>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-white/85 md:text-lg">{article.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/80">
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingMinutes} min de lectura</span>
              {(article.updatedDate || article.date) && (
                <>
                  <span aria-hidden="true">·</span>
                  <time
                    dateTime={article.updatedDate ?? article.date}
                  >
                    {article.updatedDate
                      ? `Actualizado el ${formatDate(article.updatedDate)}`
                      : formatDate(article.date!)}
                  </time>
                </>
              )}
            </div>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-4 py-12">
          <Link to="/articulos" className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Todos los artículos
          </Link>
          <div className="prose-content space-y-5 text-[17px] leading-relaxed text-foreground">
            {renderBlocks(article.content)}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-border/60 pt-6">
            {article.tags.map((t: string) => (
              <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                #{t}
              </span>
            ))}
          </div>
        </article>

        {pathContext && nextInPath && (
          <section className="mx-auto mb-6 mt-10 max-w-6xl px-4">
            <Link
              to="/articulos/$slug"
              params={{ slug: nextInPath.slug }}
              className="group block rounded-2xl border border-primary/30 bg-primary/5 p-5 transition-colors hover:border-primary/50 hover:bg-primary/10 md:p-6"
            >
              <div className="text-xs font-medium uppercase tracking-wider text-primary">
                Sigue la ruta «{pathContext.path.title}»
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-xs text-muted-foreground">
                  Paso {pathContext.index + 2} de {pathContext.path.steps.length}:
                </span>
                <span className="text-lg font-semibold text-foreground group-hover:text-primary">
                  {nextInPath.title}
                </span>
              </div>
              <p className="mt-1.5 max-w-3xl text-sm text-muted-foreground">
                {nextStep?.why}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Leer el siguiente paso <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </section>
        )}

        {related.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pb-4">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">También te puede interesar</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

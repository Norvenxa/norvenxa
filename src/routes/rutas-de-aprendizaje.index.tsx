import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { LEARNING_PATHS, pathStats } from "@/data/paths";
import { PathIcon } from "@/components/path-icon";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { pageUrl } from "../lib/site-url";

export const Route = createFileRoute("/rutas-de-aprendizaje/")({
  head: () => ({
    meta: [
      { title: "Rutas de aprendizaje — NORVENXA" },
      { name: "description", content: "Seis rutas guiadas para empezar en tecnología: informática desde cero, IA, ciberseguridad, redes y servidores, programación y profesiones del sector." },
      { property: "og:title", content: "Rutas de aprendizaje — NORVENXA" },
      { property: "og:description", content: "Seis caminos guiados para aprender tecnología paso a paso, desde cero." },
      { property: "og:url", content: pageUrl("/rutas-de-aprendizaje") },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/rutas-de-aprendizaje") }],
  }),
  component: PathsIndex,
});

function PathsIndex() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
            <div className="flex items-center gap-2 text-sm font-medium text-primary">
              <Compass className="h-5 w-5" aria-hidden="true" />
              Rutas de aprendizaje
            </div>
            <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
              Aprende tecnología paso a paso, sin perderte
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Cada ruta ordena artículos reales de la biblioteca de mayor a menor
              dificultad, para que sepas siempre qué leer a continuación. Sin
              prisa: elige el camino que más te interese y avanza a tu ritmo.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-5 md:grid-cols-2">
            {LEARNING_PATHS.map((p) => {
              const stats = pathStats(p);
              return (
                <Link
                  key={p.slug}
                  to="/rutas-de-aprendizaje/$slug"
                  params={{ slug: p.slug }}
                  className="group flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <PathIcon name={p.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
                        {p.title}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-4 line-clamp-3 text-sm text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-auto flex items-center gap-4 pt-5 text-xs font-medium text-muted-foreground">
                    <span>{stats.steps} pasos guiados</span>
                    <span aria-hidden="true">·</span>
                    <span>~{stats.minutes} min de lectura</span>
                    {stats.steps !== p.steps.length && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-600 dark:text-amber-500">
                          {p.steps.length - stats.steps} paso(s) pendiente(s) de publicar
                        </span>
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="mt-10 rounded-xl border border-border/60 bg-muted/40 p-5 text-sm text-muted-foreground">
            Las rutas se construyen con los artículos disponibles hoy en la
            biblioteca. Cada una indica los temas previstos que aún no tienen
            artículo propio: se añadirán cuando se publiquen, sin alterar los
            enlaces existentes.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

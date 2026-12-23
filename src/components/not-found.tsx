import { Link } from "@tanstack/react-router";
import { Search, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

/**
 * Página de error 404 de NORVENXA.
 *
 * Se usa como `notFoundComponent` de la raíz (`__root.tsx`), de modo que
 * tanto el HTML prerenderizado para GitHub Pages (`404.html`, generado desde
 * `dist/client/404/index.html`) como la navegación en cliente renderizan
 * exactamente lo mismo: el shell de la raíz + este componente.
 *
 * GitHub Pages no ejecuta SSR: para las URLs inexistentes sirve el fichero
 * estático `404.html` de la raíz. Como esa URL no coincide con ninguna ruta,
 * el router resuelve con `globalNotFound` sobre la raíz (mismo estado que la
 * página /404 prerenderizada), lo que permite hidratar sin errores.
 *
 * Es una página de error, no de contenido: `noindex` y fuera del sitemap.
 */
export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Error 404</p>

          <h1 className="mt-4 text-6xl font-bold tracking-tight text-foreground sm:text-7xl">
            404
          </h1>

          <h2 className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
            Esta página no existe
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Puede que la dirección sea incorrecta o que el contenido se haya movido. Vuelve al
            inicio o sigue aprendiendo con nuestros artículos.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver al inicio
            </Link>

            <Link
              to="/buscar"
              search={{ q: "", tag: "", page: 1 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:w-auto"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Buscar artículos
            </Link>
          </div>

          <nav
            aria-label="Secciones de NORVENXA"
            className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            <Link to="/articulos" className="hover:text-foreground">
              Artículos
            </Link>
            <Link to="/rutas-de-aprendizaje" className="hover:text-foreground">
              Rutas de aprendizaje
            </Link>
            <Link to="/sobre" className="hover:text-foreground">
              Sobre NORVENXA
            </Link>
          </nav>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

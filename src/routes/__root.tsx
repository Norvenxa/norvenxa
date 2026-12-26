import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { pageUrl } from "../lib/site-url";
import { NotFoundPage } from "../components/not-found";

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, "");

// Metadatos de la página de error 404. Se aplican en la raíz cuando el router
// resuelve con `globalNotFound` (URL que no coincide con ninguna ruta), que es
// exactamente el estado en el que se prerenderiza /404 para GitHub Pages y en
// el que se hidrata en el navegador cualquier URL inexistente.
const NOT_FOUND_META = {
  title: "Página no encontrada — NORVENXA",
  description:
    "La página que buscas no existe o ha cambiado de dirección. Vuelve al inicio de NORVENXA o explora nuestros artículos de tecnología.",
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ match }) => ({
    meta: [{ name: "google-site-verification", content: "8WH6M6ezu-Dwyk1pNKzVrzspH8gVwAJYVRtKJq0_MnE" },
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#2563EB" },
      { name: "google-site-verification", content: "BP1uEkrgbhkvwOX_Ip2rEYp0EDmuAL7-JD9k8l9v16o" },
      ...(match.globalNotFound
        ? [
            { title: NOT_FOUND_META.title },
            { name: "description", content: NOT_FOUND_META.description },
            // Página de error, no de contenido: nunca se indexa.
            { name: "robots", content: "noindex" },
            { property: "og:title", content: NOT_FOUND_META.title },
            { property: "og:url", content: pageUrl("/404") },
          ]
        : [
            { title: "NORVENXA — Tecnología con criterio" },
            {
              name: "description",
              content:
                "NORVENXA: análisis, guías y noticias de tecnología con criterio. IA, ciberseguridad, cloud, hardware y desarrollo.",
            },
          ]),
      { name: "author", content: "NORVENXA" },
      { property: "og:site_name", content: "NORVENXA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@norvenxa" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: `${BASE_URL}/favicon.ico`, sizes: "any" },
      { rel: "icon", href: `${BASE_URL}/favicon.png`, type: "image/png" },
      { rel: "icon", href: `${BASE_URL}/favicon.svg`, type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: `${BASE_URL}/apple-touch-icon.png`, sizes: "180x180" },
      { rel: "manifest", href: `${BASE_URL}/site.webmanifest` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  // 404 de NORVENXA: se renderiza dentro del shell de la raíz tanto en el
  // HTML prerenderizado (404.html) como en el navegador para URLs inexistentes.
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

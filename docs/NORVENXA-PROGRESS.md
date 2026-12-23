# NORVENXA — Progreso de la reconstrucción

> **Estado vivo del trabajo.** Actualizar OBLIGATORIAMENTE al terminar cada lote.
> Complemento de `docs/NORVENXA-BRIEF.md` (decisiones permanentes) y del estado
> de git. Última actualización: **2026-12-22 — FASE GH: adaptación completa a
> GitHub Pages verificada en local (build, sitemap 84, tests HTTP 54/54,
> revisión visual OK, 404 sin errores de consola; sesión S; ver §7).**
> Antes: 2026-12-21 — FASE E2: 5 artículos nuevos en «Informática básica» →
> 62 artículos / 9 categorías (sesión R; ver §7); 2026-12-19 — banner
> tecnológico 3D con parallax y retirada provisional de Contacto (sesión Q);
> 2026-12-06 — lote 13 de FASE C cerrado (57/57) y logotipo reparado.

---

## 1. Estado por fases

| Fase | Contenido | Estado |
|---|---|---|
| A | Proteger trabajo previo (rama `redisenio-norvenxa`) y corregir técnicos locales del modelo de datos | ✅ Completada (sesiones C–D; ver §3 y §7) |
| A | Canonicals absolutos (sobre/contacto/buscar), legales con `head()`, sitemap con dominio+legales, noindex/robots, og:image home, footer 9 categorías, separador duplicado, breadcrumbs, datos estructurados | ✅ Completada y verificada (sesión D: tsc limpio, build OK, pruebas HTTP en servidor local; ver §7) |
| B | Rutas de aprendizaje (página índice + 6 rutas con pasos guiados), navegación (header/footer/home), banner «sigue la ruta» en artículos, sitemap con rutas, recuentos en tiles de categoría | ✅ Completada y verificada (sesión D — FASE B; ver §7) |
| C | Reescribir los 57 artículos por lotes de 3–5 | ✅ **57/57** (lotes 1–13 cerrados y verificados; ver §4 y §7) |
| D | Verificación: 57 revisados, 800–1.000 palabras, build producción, rutas sin romper, imágenes, canonical, sitemap/robots, cuenta de palabras real individualizada | 🔶 En curso: QC editorial 57/57 ✅ (812–999 palabras); pendiente revisión visual integral del usuario |
| E | Banner tecnológico 3D con parallax por scroll en la portada + retirada provisional de Contacto (navegación, footer, sitemap) | ✅ Completada y verificada (sesión Q 2026-12-19: tsc/build/diff limpios + batería visual CDP 26/26; ver §2 y §7) |
| E2 | 5 artículos NUEVOS en «Informática básica» (que hoy tenía 0) → **62 artículos / 9 categorías / 5 en Informática básica** | ✅ Completada y verificada (sesión R 2026-12-21: QC 5/5 en rango, tsc/lint/build/diff limpios, verificación HTTP+CDP completa; ver §2, §5 y §7) |
| GH | Adaptación técnica completa a GitHub Pages (`https://norvenxa.github.io/`): `SITE_URL` condicional, prerender (88 páginas), `404.html` con hidratación limpia, sitemap 84, workflow push+dispatch, `.nojekyll`/robots | ✅ Completada y verificada (sesión S 2026-12-22 build local; sesión T 2026-12-23 fix conflicto zod + commit b277ce6 + push a origin/redisenio-norvenxa; workflow activado por push; ver §2, §3 y §7) |

## 2. Ficheros técnicos (estado real)

Creados o modificados en la rama `redisenio-norvenxa` (sin commits):

| Fichero | Estado | Notas |
|---|---|---|
| `src/data/articles.ts` | ✏️ Reescrito | Ensamblador nuevo: legacy + remap + overrides; fechas legado ignoradas |
| `src/data/seeds-legacy.ts` | ➕ Nuevo | Copia exacta de los 57 seeds del commit `0654f61`; exporta `LEGACY_SEEDS`; bloque de ensamblaje antiguo eliminado; contenido verificado sin mojibake tras restaurarlo de git |
| `src/data/categories.ts` | ➕ Nuevo | 9 categorías educativas |
| `src/data/types.ts` | ➕ Nuevo | `Category`, `ArticleSeed`, `Article` |
| `src/data/covers.ts` | ➕ Nuevo | Pool de portadas + `coverFor` + `poolKeyForCategory` |
| `src/data/rewritten/index.ts` | ➕ FASE C | Registro de reescrituras: 57 entradas (lotes 1–13); importa y llama las funciones de cada fichero (`agentesDeIA()`, …) |
| `src/lib/reading.ts` | ➕ Nuevo | `countWords`, `estimateReadingMinutes`, `toMetaDescription` |
| `docs/NORVENXA-BRIEF.md` | ➕ Nuevo | Memoria permanente del proyecto |
| `docs/NORVENXA-PROGRESS.md` | ➕ Nuevo | Este fichero |
| `src/routes/sobre.tsx` | ✏️ FASE A | Canonical + og:url absolutos con `SITE_URL`; description nueva (biblioteca educativa) |
| `src/routes/contacto.tsx` | ✏️ FASE A | Canonical + og:url absolutos |
| `src/routes/buscar.tsx` | ✏️ FASE A | Canonical absoluto + `robots: noindex, follow`; og:url genérica eliminada |
| `src/routes/aviso-legal.tsx` | ✏️ FASE A | `head()` con title/description/og/canonical (sin datos de titular inventados) |
| `src/routes/politica-privacidad.tsx` | ✏️ FASE A | `head()` con title/description/og/canonical |
| `src/routes/politica-cookies.tsx` | ✏️ FASE A | `head()` con title/description/og/canonical |
| `src/routes/sitemap[.]xml.ts` | ✏️ FASE A | Reescrito: `SITE_URL` único, 3 legales incluidas, `/buscar` excluida, `lastmod` solo con fechas reales (hoy: ninguno) |
| `src/routes/index.tsx` | ✏️ FASE A | og:image/twitter:image reutilizando portada real (`HOME_OG_IMAGE`), `@graph` WebSite+SearchAction+Organization (logo `apple-touch-icon.png`) |
| `src/routes/articulos.$slug.tsx` | ✏️ FASE A | Breadcrumbs UI + BreadcrumbList, Article completo (mainEntityOfPage, publisher Organization, author Organization, dates solo reales), separador «· ·» corregido, fecha mostrada solo si real |
| `src/routes/categoria.$slug.tsx` | ✏️ FASE A | BreadcrumbList JSON-LD; import de tipo `Article` + anotación |
| `src/components/site-footer.tsx` | ✏️ FASE A | Las 9 categorías (sin `slice(0,6)`), lista en rejilla 2 col |
| `src/lib/site-url.ts` | ✏️ FASE A | `SITE_URL` única fija `https://norvenxa.norvenxa.workers.dev` (sin rama GitHub Pages) |
| `vite.config.ts` | ✏️ FASE A | Anotación de tipos en el filtro de prerender (para tsc estricto) |
| `AGENTS.md` | ✏️ Memoria | Bloque Lovable intacto + bloque NORVENXA con reglas operativas |
| `src/data/paths.ts` | ➕ FASE B | 6 rutas de aprendizaje: steps reales (con `why`), lecturas opcionales, huecos declarados en `missing`; guardas en runtime (slug inexistente = aviso + filtrado) |
| `src/routes/rutas-de-aprendizaje.index.tsx` | ➕ FASE B | Índice de rutas con tarjetas (pasos, minutos, huecos pendientes en pantalla); canonical + og |
| `src/routes/rutas-de-aprendizaje.$slug.tsx` | ➕ FASE B | Detalle de ruta: pasos numerados con conexión vertical, lectura opcional, bloque de huecos (texto plano, nunca enlaces), BreadcrumbList + canonical |
| `src/components/path-icon.tsx` | ➕ FASE B | Icono lucide por ruta (compartido home/rutas) |
| `src/components/site-header.tsx` | ✏️ FASE B | Enlace «Rutas» en desktop y móvil |
| `src/components/site-footer.tsx` | ✏️ FASE B | Columna «Aprende» con enlace a rutas; legales agrupadas |
| `src/routes/index.tsx` | ✏️ FASE B | Home educativa: hero reformulado (biblioteca + rutas), nueva sección de rutas, recuento de artículos por categoría |
| `src/routes/articulos.$slug.tsx` | ✏️ FASE B | Banner «Sigue la ruta» con el siguiente paso cuando el artículo pertenece a una ruta |
| `src/routes/sitemap[.]xml.ts` | ✏️ FASE B | +7 URLs (índice de rutas + 6 rutas) = 80 en total |
| `src/routeTree.gen.ts` | ♻️ generado | Regenerado por el plugin de rutas (sin Ediciones manuales) |
| `src/components/logo.tsx` | ✏️ FASE C (logo) | Usa `${import.meta.env.BASE_URL}norvenxa-logo.jpg` (sin doble barra) y `width/height` 32 |
| `src/routes/__root.tsx` | ✏️ FASE C (logo) | `BASE_URL` sin barra final + `/` explícita en las 5 refs de favicon/manifest |
| `public/norvenxa-logo.jpg` | ➕ FASE C (logo) | Logotipo original recuperado (JPEG 120×120, 11.609 bytes); identidad intacta |
| `public/favicon.png` | ✏️ FASE C (logo) | PNG real 120×120 (14.739 bytes), antes JPEG con extensión `.png` |
| `public/apple-touch-icon.png` | ✏️ FASE C (logo) | PNG real 180×180 (31.962 bytes), antes JPEG de 120×120 |
| `src/components/hero-tech-banner.tsx` | ➕ FASE E (sesión Q) | Banner 3D decorativo (`aria-hidden`): chip con patillas/die, rejilla de suelo en perspectiva, trazas SVG, 3 paneles flotantes y red de nodos. Parallax: el scroll escribe `--py` (0→1, rango 700 px, easing 0.15) con `requestAnimationFrame` en el nodo raíz; sin estado React → sin re-render. `prefers-reduced-motion` → `--py=0` (JS+CSS) |
| `src/styles.css` | ✏️ FASE E (sesión Q) | Bloque `.banner-scene/.banner-stage/.banner-chip/.banner-panel/…` con `perspective`/`preserve-3d`; cada capa interpreta `--py` con su amplitud (`--amp`, 0.5 en móvil); glow sin arista por recorte; media query reduced-motion con `!important` |
| `src/routes/index.tsx` | ✏️ FASE E (sesión Q) | Hero en grid `lg:grid-cols-[1.2fr_0.8fr]` con `<HeroTechBanner />` a la derecha (debajo del texto en móvil, caja `max-w-[360px]`); título y CTA siguen protagonistas |
| `src/components/site-header.tsx` | ✏️ FASE E (sesión Q) | `CONTACTO_OCULTO (2026-12-19)`: enlace Contacto comentado en nav desktop y menú móvil (conservado para restaurar) |
| `src/components/site-footer.tsx` | ✏️ FASE E (sesión Q) | `CONTACTO_OCULTO (2026-12-19)`: ítem Contacto comentado en el footer |
| `src/routes/sitemap[.]xml.ts` | ✏️ FASE E (sesión Q) | Entrada `/contacto` comentada con marcador `CONTACTO_OCULTO` → **79 URLs** (antes 80); legales intactas |
| `src/routes/contacto.tsx` | ✏️ FASE E (sesión Q) | `robots: noindex, follow` + documentación de restauración; ruta, formulario y estilos intactos |
| `vite.config.ts` | ✏️ FASE E (sesión Q) | Filtro de prerender excluye `/contacto` además de `/buscar` (solo activo con `VITE_GITHUB_PAGES=true`) |
| `src/data/nuevos/index.ts` | ➕ FASE E2 | Registro de los 5 artículos nuevos: `NUEVOS_SEEDS` y `NUEVOS_COUNT`; un fichero por artículo al estilo de `rewritten/` |
| `src/data/nuevos/que-es-un-ordenador-y-como-funciona.ts` | ➕ FASE E2 | Slug nuevo `que-es-un-ordenador-y-como-funciona`; 999 palabras visibles |
| `src/data/nuevos/que-es-un-sistema-operativo.ts` | ➕ FASE E2 | Slug nuevo `que-es-un-sistema-operativo`; 993 palabras visibles |
| `src/data/nuevos/archivos-carpetas-y-extensiones.ts` | ➕ FASE E2 | Slug nuevo `archivos-carpetas-y-extensiones`; 992 palabras visibles |
| `src/data/nuevos/hardware-y-software-diferencias.ts` | ➕ FASE E2 | Slug nuevo `hardware-y-software-diferencias`; 852 palabras visibles |
| `src/data/nuevos/bits-y-bytes-como-funciona-la-informacion-digital.ts` | ➕ FASE E2 | Slug nuevo `bits-y-bytes-como-funciona-la-informacion-digital`; 988 palabras visibles |
| `src/data/articles.ts` | ✏️ FASE E2 | + `fromNew()` y `NUEVOS_SEEDS` al final de `ARTICLES` (los 57 legados y `ARTICLES[0]` no cambian de orden); guardas de slug/categoría/enlaces cubren también los nuevos |
| `src/data/paths.ts` | ✏️ FASE E2 | Ruta `aprender-informatica-desde-cero`: +3 pasos iniciales (ordenador, sistema operativo, archivos) y −3 huecos de `missing` ya publicados; comentario de cabecera a 62 artículos |
| `src/routes/sitemap[.]xml.ts` | ✏️ FASE E2 | Sin cambios de código: genera **84 URLs** desde `ARTICLES` (79 → 84, +5 artículos nuevos) |
| `src/lib/site-url.ts` | ✏️ FASE GH (sesión S) | `SITE_URL` condicional por `VITE_GITHUB_PAGES`: GH → `https://norvenxa.github.io`, por defecto → Workers respaldo; helper `pageUrl()` que añade **barra final** en modo GH (conserva query/fragmento); `SITE_URL` solo para recursos-fichero |
| 12 rutas (`pageUrl`) | ✏️ FASE GH (sesión S) | `index`, `articulos.$slug/index`, `categoria.$slug`, `rutas-de-aprendizaje.$slug/index`, `sobre`, `contacto`, `buscar`, 3 legales y `sitemap[.]xml`: 48 usos migrados de `SITE_URL` a `pageUrl()` |
| `vite.config.ts` | ✏️ FASE GH (sesión S) | `base: "/"`; `nitro: false` solo en GH; prerender activo con `pages: [{ path: "/404" }]` (la `/404` NO es ruta: es URL sin match = `globalNotFound`), filtro excluye `/contacto`, `/sitemap.xml` y paths con `?`/`#` (evita OOM del crawler) |
| `src/router.tsx` | ✏️ FASE GH (sesión S) | `basepath: "/"` + **shim de prerender**: durante `TSS_PRERENDERING=true` responde 200 a `/404` (si no, el prerenderizador aborta el build al recibir status 404); en dev/Workers la variable no existe y el 404 se conserva |
| `src/routes/__root.tsx` | ✏️ FASE GH (sesión S) | `notFoundComponent: NotFoundPage` (la 404 vive en el shell de la raíz) + `head()` condicional con `match.globalNotFound` → title/description/robots `noindex`/og de 404 |
| `src/components/not-found.tsx` | ➕ FASE GH (sesión S) | Página 404 completa de NORVENXA (header/main/footer, copy en español, `noindex`); usada por la raíz |
| `public/robots.txt` | ✏️ FASE GH (sesión S) | Alineado a `https://norvenxa.github.io/` + `Sitemap: https://norvenxa.github.io/sitemap.xml` |
| `scripts/generate-github-pages-seo.mjs` | ✏️ FASE GH (sesión S) | Base `https://norvenxa.github.io`; sitemap **84 URLs** (excluye `/buscar`, `/contacto`, `/404`); copia `404/index.html` → `404.html`; escribe `.nojekyll` |
| `.github/workflows/deploy-pages.yml` | ✏️ FASE GH (sesión S) | Solo `workflow_dispatch`; `npm ci` sin fallback; publica `dist/client` en `Norvenxa/norvenxa.github.io` con `NORVENXA_PAGES_TOKEN`; acciones versionadas; verificación de artefacto |
| `.github/workflows/deploy-pages.yml` | ✏️ FASE GH (sesión T) | Añadido trigger `push` limitado a `redisenio-norvenxa` (además de `workflow_dispatch`); nunca se publica desde `main` ni otras ramas |
| `package.json` | ✏️ FASE GH (sesión T) | Eliminada dependencia `@tanstack/zod-adapter` (requería `zod ^3`, proyecto usa `zod ^4`) |
| `package-lock.json` | ✏️ FASE GH (sesión T) | Actualizado coherentemente tras eliminar `@tanstack/zod-adapter` |
| `src/routes/buscar.tsx` | ✏️ FASE GH (sesión T) | `zodValidator`/`fallback` de `@tanstack/zod-adapter` migrados a Zod 4 nativo: `validateSearch: (search) => searchSchema.parse(search)`, `.default()` en lugar de `fallback()` |
| `src/components/not-found.tsx` | ✏️ FASE GH (sesión T) | `<Link to="/buscar">` añade `search={{ q: "", tag: "", page: 1 }}` requerido por `validateSearch` de `/buscar` |

Pendiente periódico: cuando un artículo se reescriba, añadir
`src/data/rewritten/<slug>.ts` y registrarlo aquí en la tabla §4.

## 3. Decisiones registradas

1. Fechas: los seeds legados llevan fechas fabricadas (`daysAgoISO`), **no se
   copian**; los artículos no muestran fecha hasta que exista una real
   (publicación o actualización efectivamente publicada). Punto de decisión
   futura: al aprobar la versión, fijar fecha única de republicación para los
   57 documentos.
2. Autor = `NORVENXA` (identificación editorial colectiva; sin personas
   ficticias).
3. Slugs: los 57 se conservan tal cual (recalculados con la misma función
   `slugify` del original). Ninguno cambió tras verificación.
4. Categorías: remap legacy → nueva taxonomía + 11 excepciones hardcoded
   (`SLUG_CATEGORY_REMAP` en `articles.ts`).
5. Fechas legales: no inventables; el usuario debe aportar datos del titular
   (nombre/razón, email real del contacto, NIF/domicilio si fuera aplicable)
   para `aviso-legal`, `politica-privacidad` y `politica-cookies`.
6. GitHub Pages: workflow intacto (no se toca), sin uso público.
7. Registro de reescritura: nuevo fichero por artículo en
   `src/data/rewritten/` (un slug = un fichero). El índice `rewritten/index.ts`
   agrega las entradas al registro `REWRITTEN`.
8. **FASE C — formato de seed reescrito**: cada fichero en `rewritten/`
   exporta una **función** que construye el `ArticleSeed` (p. ej.
   `export const agentesDeIA = (): ArticleSeed => ({…})`). El registro llama
   la función: `{ seed: agentesDeIA() }`.
9. **FASE C — renderizador de bloques ampliado** (FASE A/B solo pinta h2 y
   párrafos): `renderBlocks()` en `articulos.$slug.tsx` soporta `## ` → h2,
   `### ` → h3, líneas `- ` consecutivas → `<ul>` y `N. ` consecutivas →
   `<ol>`, siempre vía `InlineText()` con enlaces internos inline
   `[texto](articulo:slug)` / `[texto](categoria:slug)` /
   `[/rutas-de-aprendizaje]`. Un target inexistente se degrada a texto plano
   (nunca enlace roto).
10. **FASE C — guardas**: `articles.ts` recorre el contenido ensamblado y
    avisa por consola si algún `articulo:`/`categoria:` apunta a contenido
    inexistente.
11. **FASE C — conteo de palabras (métrica revisada 2026-11-03 por el
    usuario)**: lo que cuenta es el **texto visible** — títulos, listas,
    preguntas y el texto de los enlaces, NO las URLs de destino —. Los
    recuentos de §4 y §7 usan esa métrica (`qc-visible.mjs`, fuera del repo);
    los tres artículos del lote 1 fueron re-medidos con ella: 989 / 985 /
    985, todos dentro del rango 800–1.000.
12. **FASE C — lección de redacción**: escribir los bloques en tandas cortas
    revisadas (los textos largos de una sola pasada generan pasajes
    corruptos); QC con script que detecta caracteres no hispanos y palabras
    extrañas antes de considerar terminado un artículo.
13. **FASE C — sin markdown no renderizable**: el renderizador solo soporta
    h2/h3/listas/enlaces internos; queda PROHIBIDO usar `**negrita**` u otro
    markdown en los seeds (se muestra literal). Detectado y corregido en el
    lote 2 (passkeys/ransomware).
14. **FASE C — listas numeradas divididas (2026-11-11, lote 3)**: el
    renderizador de `articulos.$slug.tsx` elimina el prefijo «N. » y numera
    cada `<ol>` desde 1; si un listado se parte con un h2 (los 10 principios),
    la segunda mitad reiniciaría la numeración. Corregido de forma general:
    el `<ol>` toma `start=N` del primer ítem del bloque. Verificado en
    render («Los diez principios» continúa en 6).
15. **FASE C — hechos de actualidad verificados (2026-11-20, lote 9)**: los
    datos de productos y servicios se contrastaron con fuentes oficiales
    antes de escribirlos. Se documentan aquí para que no se den por vigentes
    indefinidamente y para poder re-verificarlos en FASE D:
    - **Arc** (The Browser Company): cuentas nuevas cerradas desde el
      2026-10-22 y cese de funcionamiento el **2026-12-22**; el equipo
      continúa con **Dia**. El artículo lo dice con la fecha y recomienda
      migrar, no lo presenta como navegador activo.
    - **Zen**: navegador libre basado en Firefox/Gecko, distribución en
      **beta**; se describen sus funciones (Workspaces, modo compacto, vista
      dividida, Glance, Zen Mods) con la advertencia de que son
      experimentales.
    - **Fastmail**: proveedor australiano de pago, sin anuncios, impulsor de
      JMAP, alias y Masked Email, dominio propio y elección de residencia de
      datos (UE o EE. UU.); **sin cifrado de extremo a extremo por defecto**.
    - **HEY** (37signals): Screener, Imbox, Paper Trail, Feed y calendario;
      sin rastreo publicitario, tampoco E2EE general. **Proton**: Suiza,
      cifrado integrado y auditorías.
    - **iPhone Duo**: primer iPhone plegable oficial de Apple; pantalla
      interior de 7,6", titanio de grado 5, IP68, chip A20 Pro, iOS 27 con
      Split View, StandBy y Apple Pencil USB-C. Sin precios.
    - **Apple Vision Pro (M5)**: 23 millones de píxeles micro-OLED, chip R1 y
      batería externa de hasta 2,5 h; **Quest 3S/3** autónomos, con unas 2,5
      y 2,2 h de batería según Meta. Sin precios.
    - Regla derivada: cuando un dato pueda cambiar (cierre de un producto,
      beta, autonomía), el artículo lo atribuye al fabricante y evita
      presentarlo como permanente.
16. **FASE C — hechos técnicos verificados (2026-11-25, lote 10)**: datos
    contrastados con documentación oficial (go.dev, rust-lang.org,
    webassembly.org, wasi.dev, react.dev, pypy.org, nuitka.net,
    docs.modular.com), sin cifras de benchmarks propias:
    - **Go**: diseño iniciado en Google el 2007-09-21 (Griesemer, Pike,
      Thompson); proyecto abierto el 2009-11-10; recolector de basura,
      goroutines, canales, sin excepciones; genéricos desde 1.18. Docker y
      Kubernetes están escritos en Go.
    - **Rust**: origen en Mozilla (Graydon Hoare, 2006), 1.0 en 2015;
      propiedad y préstamos, sin recolector de basura; el núcleo Linux admite
      Rust desde la versión 6.1.
    - **WebAssembly**: formato binario para una máquina virtual de pila,
      presentado en 2015 y recomendación del W3C en 2019; sandbox con memoria
      propia; **WASI** con modelo de capacidades y versiones 0.1, 0.2 y 0.3;
      runtimes Wasmtime, Wasmer, WasmEdge y wazero.
    - **React Server Components**: se renderizan antes del bundling en un
      entorno separado (build o por petición), estables en React 19, sin
      directiva propia; `use client` para cliente y `use server` para Server
      Functions; no admiten `useState`; pueden ser asíncronos.
    - **PyPy**: implementación alternativa con JIT; admite Python 3.12, 3.11 y
      2.7; publica sus propias comparativas (no se reproducen cifras).
    - **Nuitka**: compilador de Python escrito en Python que genera código C;
      admite Python 3.4–3.14 y 2.6/2.7; exige CPython y un compilador de C;
      modos acelerado (por defecto), standalone, onefile y app.
    - **Mojo**: Modular; documentación 1.2.0; **Mojo 1.0 en agosto de 2026** y
      compilador abierto desde el **2026-08-18** (Apache 2.0 con excepciones
      LLVM); sintaxis tipo Python con tipado fuerte y compilación; interopera
      con Python, pero no es un reemplazo directo ni ejecuta código Python sin
      adaptarlo.
17. **FASE C — hechos verificados (2026-11-27, lote 11)**: datos contrastados
    con fuentes oficiales y actuales; se documentan para re-verificarlos en
    FASE D y no dar por vigentes anuncios de producto:
    - **Computación cuántica**: NIST publicó el **2024-08-13** los estándares
      post-cuánticos **FIPS 203 (ML-KEM)**, **FIPS 204 (ML-DSA)** y **FIPS 205
      (SLH-DSA)**. No se afirma ventaja práctica ni fecha de máquina útil; se
      distingue hardware accesible por nube, corrección de errores a pequeña
      escala y promesas industriales.
    - **Coches autónomos** (AIE, *Global EV Outlook 2026*, 2026-05-20):
      alrededor de la mitad de los coches nuevos vendidos en 2025 tenía nivel
      2; nivel 2+ en el 10 % de China y el 6 % de EE. UU.; robotaxis de nivel 4
      comerciales en más de 20 ciudades y una flota de unos **8.000** vehículos
      (Waymo, Baidu, WeRide, Pony.AI); nivel 3 muy raro. Mercedes Drive Pilot
      llegó a **95 km/h** en partes de Alemania y EE. UU. con aviso de 10 s y
      **dejó de ofrecerse en la actualización de 2026**; BMW habría hecho lo
      mismo; China concedió sus primeros permisos de nivel 3 en 2025.
    - **Baterías de estado sólido** (AIE, *Global EV Outlook 2026*): las
      ventajas «aún no se han demostrado en aplicaciones reales»; las
      semisólidas comerciales usan polímero y operan a **60–90 °C**; las de
      estado sólido completo siguen en prototipo y producción de muestras.
      Fechas anunciadas: **Toyota 2028**, **BYD 2027** (masa desde 2030),
      Samsung SDI plazos similares; QuantumScape probó una batería en moto en
      2025 y Factorial anunció una prueba de más de 1.000 km.
    - **Green IT** (AIE, *Energy and AI*, 2025): los centros de datos
      consumieron unos **415 TWh** en 2024 (**1,5 %** de la electricidad
      mundial) y la previsión base es de unos **945 TWh** en 2030. No se
      inventan porcentajes de ahorro ni emisiones por aplicación.
    - **Ethereum** (ethereum.org, actualizado 2026-07-28): *The Merge* en
      septiembre de 2022 pasó la red a prueba de participación; CCRI estima
      unos **0,0026 TWh/año** y más del **99,988 %** menos electricidad. MiCA
      regula los criptoactivos en la UE desde finales de 2024. Se distingue
      stablecoins/DeFi/tokenización de las promesas de sustituir notarios y
      registros.
18. **FASE C — hechos verificados (2026-11-28, lote 12)**: se documentan para
    re-verificarlos en FASE D; no se presentan versiones concretas como
    vigentes:
    - **LLM**: se describen familias (OpenAI/GPT, Anthropic/Claude,
      Google/Gemini) y conceptos (transformer, token, ventana de contexto,
      preentrenamiento, RLHF, inferencia, modelos abiertos/cerrados,
      multimodalidad), sin precios ni capacidades actuales. El slug original
      nombraba GPT-5, Claude 4 y Gemini 2; el título se cambió a una guía
      atemporal y se conservó la URL.
    - **Observabilidad**: definiciones de logs, métricas y trazas; SLI, SLO,
      SLA y error budget; percentiles p50/p95/p99; el 99,9 % ≈ 43 min/mes es
      una conversión aritmética, no un dato de producto. Herramientas citadas
      como ejemplos (OpenTelemetry, Prometheus, Grafana, Jaeger, Loki, Sentry).
    - **Monorepos**: monorepo ≠ monolito; multirepo; código compartido;
      herramientas Bazel, Nx, Turborepo, Rush y pnpm Workspaces. No se afirma
      que el monorepo sea siempre mejor.
    - **pnpm Workspaces**: `pnpm-workspace.yaml` con `packages`; protocolo
      `workspace:`; lockfile único; store content-addressable; node_modules
      estricto con enlaces; `pnpm --filter` y `pnpm -r`. Se menciona que las
      versiones recientes pueden pedir aprobación de scripts de instalación.
    - **SEO e IA** (Google Search Central, *AI features and your website*,
      consultado 2026-11-28): no hay requisitos adicionales ni optimizaciones
      especiales para AI Overviews/AI Mode; la página debe estar indexada y ser
      elegible para snippet; no hacen falta archivos «AI text» ni schema
      especial; `Google-Extended` controla entrenamiento/grounding en otros
      sistemas de Google, no la presencia en Search; `llms.txt` es una
      propuesta de la industria, no un estándar oficial.
    - **Slug real del artículo 4**: `seeds-legacy.ts` genera
      `del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama`, no la variante
      abreviada `pnpm-workspaces-como-migrar-sin-drama`. Se conserva el slug
      original.
19. **FASE GH — URL raíz y barra final (2026-12-22, sesión S)**: GitHub Pages
    publica en `https://norvenxa.github.io/` (raíz, sin subruta). `SITE_URL`
    es condicional (`VITE_GITHUB_PAGES=true` → github.io; por defecto →
    Workers respaldo) y los enlaces/canonicals usan `pageUrl()`, que en modo GH
    añade **barra final**. **Caveat (b)**: mientras ambas publicaciones
    coexistan, Workers y GH Pages sirven el mismo contenido en dos hosts
    distintos = riesgo de **contenido duplicado**; decidir cuál es el canónico
    definitivo (recomendado: GH Pages) antes de indexar, p. ej. desactivando o
    redirigiendo el Workers.
20. **FASE GH — 404 sin ruta (2026-12-22, sesión S)**: NO existe ruta `/404`
    ni splat `/$`. GitHub Pages sirve `404.html` para cualquier URL
    inexistente; en el navegador el router resuelve esa URL sin match como
    `globalNotFound` sobre `__root__` (id estable `__root__/`), que es
    exactamente el estado en el que se prerenderiza `/404` → hidratación sin
    `Invariant`, sin React #418 y sin errores de consola. El prerender de
    `/404` devolvería status 404 y abortaría el build: shim en `router.tsx`
    (solo `TSS_PRERENDERING=true`) que responde 200 sin alterar dev/Workers.
21. **FASE GH — AdSense (pendiente, NO implementado)**: no se ha introducido
    ningún código, `ca-pub`, `ads.txt` ni anuncios. Cuando se autorice, irá:
    script de AdSense en `src/routes/__root.tsx` (head), fichero
    `public/ads.txt` y comprobación en `scripts/generate-github-pages-seo.mjs`
    de que `ads.txt` se copia a `dist/client`.
22. **FASE GH — Eliminación de @tanstack/zod-adapter (2026-12-23, sesión T)**:
    El paquete requería `zod ^3.23.8` pero el proyecto usa `zod ^4.4.3`, lo que
    bloqueaba `npm ci` en GitHub Actions (ERESOLVE). Se eliminó la dependencia
    y se migró `buscar.tsx` a la API nativa de Zod 4:
    - `validateSearch: (search) => searchSchema.parse(search)` en lugar de
      `zodValidator(searchSchema)`.
    - `z.string().max(100).default("")` en lugar de
      `fallback(z.string().max(100), "").default("")` (idem para `tag` y
      `page`).
    - El `<Link to="/buscar">` en `not-found.tsx` pasa ahora
      `search={{ q: "", tag: "", page: 1 }}` requerido por `validateSearch`.
    - Comportamiento del buscador idéntico: `q` (máx. 100), `tag` (máx. 60),
      `page` (int ≥1) con sus valores por defecto.
    - `npm ci --no-audit --no-fund` pasa sin flags especiales.
    - `tsc --noEmit` exit 0, `npm run build` exit 0, build GH Pages verde
      (88 páginas, sitemap 84, 404.html, .nojekyll).

## 4. Inventario de los 57 artículos — plan de reescritura

Convenciones de estado: ⬜ pendiente (legado) · ✅ reescrito (con fichero en
`rewritten/`) · segundo campo del lote = nº de lote asignado. Extensión objetivo:
800–1.000 palabras (anotar palabras reales al terminar). Verificado por
expresión regular sobre `seeds-legacy.ts`: **57 seeds**, ninguno con slug
duplicado.

| Lote | Slug (URL idéntica) | Categoría nueva | Estado |
|---|---|---|---|
| 1 | que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software | inteligencia-artificial | ✅ **989** |
| 1 | como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos | hardware | ✅ **985** |
| 1 | contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes | programacion | ✅ **985** |
| 1 | diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica | programacion | ✅ **998** (lote 2) |
| 1 | el-fin-de-las-contrasenas-passkeys-en-la-vida-real | ciberseguridad | ✅ **901** (lote 2) |
| 1 | ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna | ciberseguridad | ✅ **938** (lote 2) |
| 1 | como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos | programacion | ✅ **997** (lote 3) |
| 1 | como-escribir-codigo-legible-10-principios-que-si-importan | programacion | ✅ **982** (lote 3) |
| 1 | como-funciona-realmente-un-cdn-moderno | redes-y-servidores | ✅ **996** (lote 3) |
| 2 | typescript-vs-javascript-en-2026-tiene-sentido-volver-atras | programacion | ✅ **996** (lote 4) |
| 2 | sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos | programacion | ✅ **996** (lote 4) |
| 2 | el-backend-perfecto-para-un-side-project-en-2026 | programacion | ✅ **969** (lote 4) |
| 2 | tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun | programacion | ✅ **958** (lote 10) |
| 3 | rag-explicado-como-darle-memoria-y-contexto-a-tu-ia | inteligencia-artificial | ✅ **909** (lote 5) |
| 3 | servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia | inteligencia-artificial | ✅ **917** (lote 5) |
| 3 | automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy | inteligencia-artificial | ✅ **989** (lote 5) |
| 3 | mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento | inteligencia-artificial | ✅ **995** (lote 6) |
| 4 | zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta | ciberseguridad | ✅ **971** (lote 6) |
| 4 | cifrado-extremo-a-extremo-que-protege-y-que-no | ciberseguridad | ✅ **910** (lote 6) |
| 4 | prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia | ciberseguridad | ✅ **940** (lote 6) |
| 4 | coches-conectados-la-nueva-frontera-de-la-ciberseguridad | ciberseguridad | ✅ **973** (lote 7) |
| 5 | edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario | redes-y-servidores | ✅ **995** (lote 7) |
| 5 | autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres | redes-y-servidores | ✅ **995** (lote 7) |
| 5 | como-montar-un-homelab-en-2026-sin-arruinarte | redes-y-servidores | ✅ **949** (lote 8) |
| 5 | kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup | redes-y-servidores | ✅ **944** (lote 7) |
| 6 | apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil | hardware | ✅ **952** (lote 8) |
| 6 | servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer | hardware | ✅ **933** (lote 8) |
| 6 | el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente | hardware | ✅ **999** (lote 8) |
| 7 | gpt-5-claude-4-y-gemini-2-comparativa-practica-de-los-mejores-llms | inteligencia-artificial | ✅ **996** (lote 12) |
| 7 | bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia | inteligencia-artificial | ✅ **947** (lote 5) |
| 7 | datos-sinteticos-entrenar-ia-sin-tocar-datos-personales | inteligencia-artificial | ✅ **947** (lote 5) |
| 8 | rust-vs-go-en-2026-cuando-elegir-cada-uno | programacion | ✅ **990** (lote 10) |
| 8 | webassembly-fuera-del-navegador-la-plataforma-universal | programacion | ✅ **978** (lote 10) |
| 8 | react-server-components-que-son-y-cuando-usarlos | programacion | ✅ **995** (lote 10) |
| 8 | compilar-python-como-mojo-nuitka-y-pypy-cambian-el-juego | programacion | ✅ **993** (lote 10) |
| 9 | computacion-cuantica-util-que-es-real-y-que-es-marketing | tecnologia-emergente | ✅ **905** (lote 11) |
| 9 | web3-sin-ilusiones-donde-sigue-vivo-y-donde-no | tecnologia-emergente | ✅ **816** (lote 13) |
| 9 | contratos-inteligentes-donde-han-funcionado-de-verdad | tecnologia-emergente | ✅ **860** (lote 11) |
| 10 | el-renacer-del-correo-electronico-fastmail-hey-y-la-vuelta-a-lo-simple | vida-digital | ✅ **992** (lote 9) |
| 10 | el-nuevo-iphone-plegable-que-esperamos-y-que-no | vida-digital | ✅ **997** (lote 9) |
| 10 | el-futuro-de-los-navegadores-arc-zen-y-la-vuelta-al-usuario | vida-digital | ✅ **997** (lote 9) |
| 10 | fotografia-computacional-por-que-tu-movil-vence-a-tu-reflex | vida-digital | ✅ **931** (lote 8) |
| 10 | salud-digital-como-aprovechar-wearables-sin-obsesionarse | vida-digital | ✅ **996** (lote 9) |
| 10 | el-sdk-que-cambio-mi-productividad-por-que-merece-la-pena-pagar-herramientas | vida-digital | ✅ **857** (lote 13) |
| 11 | diseno-de-sistemas-como-prepararse-para-una-entrevista-tecnica-senior | profesiones-tech | ✅ **829** (lote 13) |
| 11 | devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final | profesiones-tech | ✅ **995** (lote 6) |
| 11 | observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan | profesiones-tech | ✅ **876** (lote 12) |
| 11 | seo-en-la-era-de-la-ia-que-cambia-y-que-sigue-igual | profesiones-tech | ✅ **840** (lote 12) |
| 12 | como-mantener-sano-un-monorepo-grande | programacion | ✅ **837** (lote 12) |
| 12 | del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama | programacion | ✅ **849** (lote 12) |
| 12 | antipatrones-en-microservicios-los-errores-que-veo-una-y-otra-vez | programacion | ✅ **812** (lote 13) |
| 12 | el-estado-del-ecosistema-linux-en-el-escritorio | programacion | ✅ **836** (lote 13) |
| 12 | baterias-de-estado-solido-por-que-2026-puede-ser-el-ano-del-despegue | tecnologia-emergente | ✅ **848** (lote 11) |
| 12 | realidad-mixta-apple-vision-quest-y-la-promesa-aun-por-cumplir | tecnologia-emergente | ✅ **993** (lote 9) |
| 12 | el-estado-real-de-los-coches-autonomos | tecnologia-emergente | ✅ **896** (lote 11) |
| 12 | green-it-como-hacer-que-tu-app-consuma-menos-y-contamine-menos | tecnologia-emergente | ✅ **894** (lote 11) |
| 12 | 5g-6g-y-la-red-del-futuro-que-llega-y-cuando | redes-y-servidores | ✅ **982** (lote 7) |

> ✅ VERIFICACIÓN 2026-11-01: la tabla se cotejó 1:1 contra los slugs
> calculados de `seeds-legacy.ts`: **57 slugs, cada uno exactamente una vez,
> sin duplicados ni restos.** Antes de empezar un lote reescrito, re-cotejar
> las filas del lote contra el fichero de datos (fuente definitiva).
>
> ✅ NOTA 2026-11-03: el usuario redujo el lote 1 ejecutado a **solo 3
> artículos** (los tres ya reescritos, arriba). Los otros 6 slugs que este
> plan marcaba como «lote 1» quedan pendientes y se repartirán en los lotes 2
> y siguientes según autorización del usuario (calidad > velocidad).

## 5. Huecos editoriales detectados (futuros artículos nuevos, fase avanzada)

La nueva taxonomía tiene 2 categorías casi vacías con el inventario actual.
Candidatas a artículos NUEVOS (transversos, no urgentes):

- Informática básica: **5 artículos publicados en FASE E2 (2026-12-21)** —
  qué es un ordenador, qué es un sistema operativo, archivos/carpetas/
  extensiones, hardware vs software y bits/bytes. Quedan como candidatas:
  ¿qué es un navegador?, ¿qué es una aplicación?, ¿HTTP vs HTTPS (básico)?,
  ¿qué es una VPN? (conceptos transversales para principiantes).
- Profesiones Tech: técnico de sistemas, administrador de sistemas, técnico de
  redes, analista de ciberseguridad, pentester, ingeniero cloud, DevOps,
  ingeniero de IA, analista de datos (guías de rol desde cero).
- Redes: ¿qué es una dirección IP?, ¿cómo funciona el DNS?, cables
  UTP/ethernet, routers domésticos.

Estos son opcionales y NO bloquean la reescritura de los 57.

## 6. Próximos pasos concretos (con orden)

1. **FASE C — lotes 1 a 11 ✅ CERRADOS (47/57)**: lote 1 = agentes de IA
   (989), GPU 2026 (985), contenedores 2026 (985); lote 2 = APIs (998),
   passkeys (901), ransomware (938); lote 3 = framework frontend (997), código
   legible (982), CDN (996); lote 4 = TypeScript vs JavaScript (996), SQLite
   en producción (996), backend side project (969); lote 5 = RAG (909), MCP
   (917), n8n (989), bases vectoriales (947), datos sintéticos (947); lote 6
   = MLOps (995), prompt injection (940), Zero Trust (971), cifrado E2E
   (910), DevSecOps (995); lote 7 = coches conectados (973), edge computing
   (995), autohosting (995), Kubernetes (944), 5G/6G (982); lote 8 = homelab
   (949), portátiles/NPU (952), Raspberry Pi (933), almacenamiento (999),
   fotografía computacional (931); lote 9 = correo/Fastmail (992), iPhone
   plegable (997), navegadores Arc/Zen (997), realidad mixta (993), salud
   digital (996); lote 10 = Rust vs Go (990), WebAssembly (978), React Server
   Components (995), testing (958), Python/PyPy/Nuitka/Mojo (993); lote 11 =
   cuántica (905), coches autónomos (896), estado sólido (848), Green IT
   (894), contratos inteligentes (860). Métrica visible (§3.11). Verificado:
   tsc/build/diff limpios + HTTP en dev.
2. **FASE C — lote 12 ✅ CERRADO (52/57)**: LLM (996), observabilidad (876),
   monorepo (837), pnpm Workspaces (849) y SEO/IA (840). Métrica visible
   (§3.11). Verificado: tsc/build/diff limpios + HTTP en dev. Quedan 5
   artículos para el lote 13: `web3-sin-ilusiones…`, `el-sdk-que-cambio-mi-productividad…`,
   `diseno-de-sistemas…`, `antipatrones-en-microservicios…` y
   `el-estado-del-ecosistema-linux-en-el-escritorio`.
3. **FASE C — lote 13 ✅ CERRADO (57/57)**: Web3 sin ilusiones (816), SDK y
   herramientas de pago (857), diseño de sistemas (829), antipatrones en
   microservicios (812) y Linux de escritorio (836). Métrica visible (§3.11).
   Verificado: tsc/build/diff limpios, 191 enlaces internos sin roturas, QC de
   los 57 en rango 812–999, canonical y metadescripciones 143–155, HTTP 13/13
   en dev, 0 caracteres no latinos y 0 `**` literales. **FASE C terminada.**
4. **FASE D** cuando 57/57: typecheck (`tsc --noEmit`), build producción
   (`vite build` sin `VITE_GITHUB_PAGES`), rutas y canonical verificados en
   prerender/HTML, pruebas desktop+móvil, informe final.
4. Decisiones del usuario pendientes (no bloquean FASE D):
   - Datos legales reales del titular (nombre/razón, email verificable) para
     completar las 3 páginas legales.
   - Comprobación de qué imagen usar como logo del Organization: se mantiene
     `apple-touch-icon.png` (ya es PNG real del logo original); decidir si se
     quiere otra variante.
   - Dominio propio (cuando exista: cambiar SOLO `SITE_URL`).
   - **Correo propio con el dominio de NORVENXA**: cuando exista, restaurar
     Contacto descomentando los marcados `CONTACTO_OCULTO (2026-12-19)` en
     `site-header.tsx` (nav desktop + menú móvil), `site-footer.tsx` y
     `sitemap[.]xml.ts`, y quitando el meta `noindex` de `contacto.tsx`
     (ver §2 y §7). No se ha inventado ningún correo.
   - `wrangler dev` no puede ejecutarse sin instalar dependencias (no está en
     `package.json`); si se decide validar el runtime de Cloudflare en local,
     pedir autorización para instalar `wrangler` como devDependency.
5. **FASE GH — publicación (bloqueada hasta autorización)**: adaptación local
   terminada y verificada (sesión S, §7). Pasos siguientes, solo cuando el
   usuario lo autorice: crear `Norvenxa/norvenxa.github.io`, añadir el secreto
   `NORVENXA_PAGES_TOKEN`, ejecutar el workflow manual `deploy-pages.yml` y
   revisar `https://norvenxa.github.io/`. Después: decidir el host canónico
   frente al respaldo Workers (contenido duplicado, §3.19) y, cuando se
   autorice, incorporar AdSense (§3.21).
## 7. Historial de sesiones

- **2026-10-31 (sesión A)**: auditoría inicial + diagnóstico técnico. Sin
  cambios de código. Hallazgos clave: canonical en producción roto
  (`norvenxa-norvenxa…` tras Cloudflare Access), GH Pages 404 (workflow falló),
  contenido delgado (~170 pal.), datos/autor ficticios. Demostrado con
  fetches en vivo.
- **2026-10-31 (sesión B)**: plan de corrección + inventario editorial. Sin
  cambios de código. Causa raíces localizadas (URL antigua hardcodeada en
  commits ≤ `8ef7ea6`; `.output` desincronizado).
- **2026-10-31 (sesión C, interrumpida por límite de mensajes)**: creada rama
  `redisenio-norvenxa`; nueva arquitectura de datos (types, categories, covers,
  rewritten/, articles.ts ensamblador, reading.ts); copia legacy creada. Co
  `Set-Content` de Windows corrompió acentos de `seeds-legacy.ts` (no se completó
  memoria ni reescrituras).
- **2026-11-01 (sesión D, actual)**: verificado estado de git; restaurado y
  confirmado `seeds-legacy.ts` (57 seeds íntegros, 0 mojibake, export
  `LEGACY_SEEDS`, bloque de ensamblaje antiguo eliminado con tasas 0 err);
  creados `docs/NORVENXA-BRIEF.md` y este fichero; memoria añadida a
  `AGENTS.md` sin borrar su bloque Lovable original. **0 artículos
  reescritos todavía.**
- **2026-11-01 (sesión D — cierre de FASE A)**: completadas y verificadas las
  correcciones SEO/técnicas (detalle en §2):
  - `SITE_URL` único fijo; canonical absoluto en home, sobre, contacto, buscar,
    artículo, categoría y 3 legales; `/buscar` con `noindex, follow`.
  - Sitemap: 73 URLs (artículos + 9 categorías + estáticas + 3 legales, sin
    `/buscar`, sin `lastmod` porque no hay fechas reales).
  - og:image en home (portada real reutilizada), `@graph`
    WebSite+SearchAction+Organization.
  - Artículo: breadcrumbs UI + BreadcrumbList + Article completo; separador
    «· ·» eliminado; fechas solo reales.
  - Footer con las 9 categorías.
  - Verificaciones ejecutadas: `tsc --noEmit` limpio; `npm run build` éxito
    (`.output/` client+server, nitro cloudflare-module); `git diff --check`
    sin errores; **0 apariciones de `norvenxa-norvenxa…` en `.output`** (la
    única en `src/` es el comentario documental de la prohibición en
    `site-url.ts`); prueba HTTP en servidor local (vite dev): home, artículo,
    categoría, buscar, sobre, contacto, 3 legales, sitemap.xml y robots.txt
    responden con los metas esperados.
  - Nota técnica: el preset cloudflare-module no corre con `node
    .output/server/index.mjs`; la prueba local se hizo con el servidor dev de
    Vite (SSR real) o se validará con `wrangler dev` si se desea versión de
    runtime Workers antes del despliegue.
  - Correcciones de tipos durante la fase: reexport `Article`/`ArticleSeed`
    desde `articles.ts`, import correcto en `rewritten/index.ts`, único uso de
    `CATEGORIES`, import de tipo en `categoria.$slug.tsx`, anotación en
    `vite.config.ts`.
  - **0 artículos reescritos todavía. FASE C no autorizada aún.**
- **2026-11-01 (sesión D — FASE B, autorizada por el usuario)**: experiencia
  educativa implementada y verificada (detalle en §2):
  - **Rutas de aprendizaje**: `/rutas-de-aprendizaje` (índice) + 6 rutas de
    detalle con pasos guiados ordenados de básico a avanzado: informática desde
    cero, IA, ciberseguridad, redes y servidores, programación y profesiones
    tech. Datos en `src/data/paths.ts`; 38 de 57 artículos integrados
    (9 puente entre varias rutas opcionalmente); los 19 restantes son piezas de
    actualidad sin hueco natural (documentado).
  - **Huecos documentados**: cada ruta declara en `missing` los temas previstos
    que aún no existen (se muestran como texto, nunca como enlaces rotos).
    La ruta «informática desde cero» es la que más huecos tiene: la categoría
    `informatica-basica` tiene 0 artículos hoy (ver §5).
  - **Navegación**: «Rutas» en header (desktop y móvil) y footer (columna
    «Aprende»); home con sección de rutas + recuento de artículos por
    categoría; hero reformulado como biblioteca educativa.
  - **Conexión artículos–rutas**: banner «Sigue la ruta» en artículos con paso
    siguiente (verificado: aparece y apunta al artículo correcto; fuera de
    rutas no aparece).
  - **Sitemap**: +7 URLs → 80 en total; sin dominio antiguo, sin `/buscar`.
  - **Verificación real**: `tsc --noEmit` limpio; `npm run build` éxito;
    `git diff --check` exit 0; pruebas HTTP en servidor local (7 páginas de
    rutas 200 con canonical/BreadcrumbList, 404 para ruta inexistente, banner,
    home, footer, sitemap). Corrección durante la fase: el fichero índice pasó
    a `rutas-de-aprendizaje.index.tsx` (sufijo `.index`) porque
    `rutas-de-aprendizaje.tsx` se convertía en layout del `$slug`.
  - **wrangler dev**: NO ejecutado; `wrangler` no está en `package.json` y no
    se pueden instalar dependencias sin autorización (por eso solo pruebas con
    servidor dev de Vite).
  - **0 artículos reescritos todavía. FASE C pendiente de autorización.**
- **2026-11-03 (sesión E — FASE C, lote 1, autorizada por el usuario)**:
  reescritura completa desde cero de los 3 artículos del lote 1 y renderizador
  de bloques ampliado. Todo en local, sin commits, sin despliegues.
  - **Artículos terminados** (palabras del contador `countWords`, que incluye
    las palabras de las URLs de enlaces internos; prosa real por debajo):
    1. `que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software` —
       **999 palabras** (función `agentesDeIA()` en `rewritten/`).
    2. `como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos` —
       **989** (`gpu2026()`).
    3. `contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes` —
       **993** (`contenedores2026()`).
  - Los tres: estructura nueva con h2/h3, listas `<ul>`/`<ol>`, FAQ y
    conclusión con enlaces internos reales (`automatizar…n8n`, comparativa
    LLMs, `prompt-injection`, `RAG`, `servidores MCP`, portátiles IA,
    `almacenamiento`, `backend side project`, `homelab`, `Kubernetes 2026`,
    `edge computing`); sin fechas, datos ni fuentes inventadas; enlaces solo a
    contenido que existe en el proyecto.
  - **Renderizador**: `articulos.$slug.tsx` ahora renderiza h3, `<ul>` y
    `<ol>`, y enlaces internos inline (`articulo:`/`categoria:`/rutas)
    mediante `InlineText` + `resolveInternalTarget` (target inválido = texto
    plano). Regex renombrado a `INLINE_LINK_RE` (evitó error de tsc).
  - **Guardas**: `articles.ts` avisa por consola de enlaces internos rotos.
  - **Bugs corregidos durante la fase**: rama de párrafo de `renderBlocks()`
    no incrementaba `i` → bucle infinito en SSR (OOM real con el dev server;
    corregido y re-verificado).
  - **QC**: script temporal (`qc-articles.mjs`, fuera del repo) que replica el
    regex de `countWords` + detección de caracteres no hispanos/palabras
    extrañas; múltiples pasadas hasta dejar los 3 en 989–999.
  - **Verificación final**: `tsc --noEmit` limpio; `npm run build` éxito;
    `git diff --check` exit 0; verificación HTTP contra dev server (puerto
    8080): los 3 artículos 200 con h2/h3, listas, enlaces internos
    funcionales, canonical absoluto, 0 mojibake, 0 dominio antiguo;
    `/articulos`, `/rutas-de-aprendizaje` y categoría 200.
  - **Registro**: los 3 seeds añadidos a `rewritten/index.ts` **→ 3/57**.
  - **Pendiente**: autorización del usuario para el lote 2 (no empezado).
- **2026-11-03 (sesión E — FASE C, lote 2, autorizada por el usuario)**:
  - **Re-medición del lote 1 con la métrica pedida** (texto visible, sin
    URLs): 989 / 985 / 985 — los 3 dentro de 800–1.000; sin ampliaciones
    necesarias. Anotado en §3 como decisión 11.
  - **Bug de `renderBlocks()` re-verified**: la rama de párrafo incrementa
    `i` desde la corrección de la sesión anterior; los 6 artículos (todos
    multi-párrafo) renderizan en SSR sin cuelgues ni OOM. El OOM real de la
    sesión anterior fue la evidencia del bug; la corrección quedó probada con
    la batería completa del dev server.
  - **Artículos del lote 2 terminados** (palabras visibles):
    1. `diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica` — **998**
       (`apis()`), categoría `programacion`.
    2. `el-fin-de-las-contrasenas-passkeys-en-la-vida-real` — **901**
       (`passkeys()`), categoría `ciberseguridad`.
    3. `ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna` —
       **938** (`ransomware()`), categoría `ciberseguridad`.
  - Los tres con estructura educativa (h2/h3, listas `<ul>`/`<ol>`, FAQ,
    conclusión), enlaces internos reales (backend side project, SQLite,
    tests, cifrado E2E, zero trust, passkeys↔ransomware cruzados), explicado
    cada concepto antes de usarse (API, clave pública/privada, MFA, 3-2-1,
    protobuf…), sin datos ni estadísticas inventados (se eliminó un «80%» no
    verificable detectado en QC) y con alusiones verificables solo (INCIBE,
    FIDO2, estándar WebAuthn sin nombrarlo por el detalle).
  - **Correctas durante QC**: marcadores `**negrita**` no renderizables
    eliminados (sección límites de passkeys y «cómo entra» de ransomware);
    nuevo evitar-decisión §3.13 (prohibido markdown no soportado en seeds).
  - **Registro**: 3 entradas más en `rewritten/index.ts` → **6/57**.
  - **Verificación final del lote**: `tsc --noEmit` exit 0; `npm run build`
    exit 0; `git diff --check` exit 0; batería HTTP (10 checks, todos
    ✓): 6 artículos con h2/h3/listas/enlaces/canonical correctos, 0 mojibake,
    0 `**` literal, 0 host antiguo; `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/ciberseguridad` y `/categoria/programacion` 200.
  - **Pendiente**: autorización del usuario para el lote 3 (no empezado).
- **2026-11-11 (sesión F — FASE C, lote 3, autorizada por el usuario)**:
  - **Slugs verificados** contra `seeds-legacy.ts` antes de escribir: los tres
    coinciden con el legado (`como-elegir-framework-frontend…`,
    `como-escribir-codigo-legible…`, `como-funciona-realmente-un-cdn…`);
    enlaces internos planificados verificados contra los títulos del legado.
  - **Artículos del lote 3 terminados** (palabras visibles):
    1. `como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos` —
       **997** (`frameworkFrontend()`), categoría `programacion`. Qué es un
       framework (esqueleto vs biblioteca), qué resuelve (componentes,
       estado, comunidad), React/Vue/Svelte por enfoque (no comparativa
       superficial), meta-frameworks, 4 preguntas de elección, errores, FAQ
       (web sin framework «Sí:…», TypeScript con enlace a la comparativa),
       conclusión con enlaces a código legible y tests.
    2. `como-escribir-codigo-legible-10-principios-que-si-importan` —
       **982** (`codigoLegible()`), categoría `programacion`. Los 10
       principios (nombres honestos, funciones pequeñas, sin sorpresas,
       regla de tres, menos código, coherencia, comentarios del porqué,
       errores explícitos, estructura arriba-abajo, tests como
       documentación), ejemplo antes/después en prosa (`p*r+(r*d)` vs
       `precio/tipoImpositivo/descuento`), hábitos, FAQ, conclusión con
       enlaces a tests, monorepo y framework.
    3. `como-funciona-realmente-un-cdn-moderno` — **996** (`cdnModerno()`),
       categoría `redes-y-servidores`. Distancia y física (fibra,
       Buenos Aires–Ámsterdam), qué es un PoP (analogía supermercado), caché
       con cabeceras y precarga, viaje de una petición en 4 pasos numerados,
       estático vs dinámico, ventajas, limitaciones, FAQ, conclusión con
       enlaces a edge computing, 5G/6G y homelab.
  - **Bug de render detectado y corregido (decisión §3.14)**: las listas
    numeradas partidas por un h2 reiniciaban la numeración (el renderizador
    elimina el prefijo «N. » y cada `<ol>` arranca en 1). Fix general en
    `articulos.$slug.tsx`: `<ol start={n}>` con el número del primer ítem;
    verificado en SSR (`start="6"` en los 10 principios).
  - **Registro**: 3 entradas más en `rewritten/index.ts` → **9/57**.
  - **Verificación final del lote**: `tsc --noEmit` exit 0; `npm run build`
    exit 0; `git diff --check` exit 0; batería HTTP (9 checks, todos ✓): los
    3 artículos del lote 3 con h2/h3/listas/enlaces/canonical correctos,
    0 mojibake, 0 `**` literal, 0 host antiguo, más 2 sanity de lotes
    previos y `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/programacion`, `/categoria/redes-y-servidores` 200.
  - **Pendiente**: autorización del usuario para el lote 4 (no empezado).
- **2026-11-11 (sesión G — FASE C, lote 4, autorizada por el usuario)**:
  - **Slugs verificados** contra `seeds-legacy.ts` antes de escribir: los tres
    coinciden con el legado (`typescript-vs-javascript…`,
    `sqlite-en-produccion…`, `el-backend-perfecto…`); enlaces internos
    planificados verificados contra los títulos del legado.
  - **Artículos del lote 4 terminados** (palabras visibles):
    1. `typescript-vs-javascript-en-2026-tiene-sentido-volver-atras` —
       **996** (`typescriptVsJavascript()`), categoría `programacion`. Qué es
       JavaScript (1995, Node.js, único lenguaje nativo del navegador), qué
       añade TypeScript (compilador, no lenguaje nuevo), tipos con ejemplo
       real de coerción («100» + 5 da «1005», porque `+` une textos), tres
       usos diarios de los tipos, coste reconocido, JSDoc como tercera vía,
       compilador nativo en Go (mejora de herramienta, no de lenguaje),
       cuándo conviene cada uno, FAQ, conclusión con enlaces a framework,
       código legible y backend side project.
    2. `sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos` —
       **996** (`sqliteProduccion()`), categoría `programacion`. Qué es una
       base de datos (tablas, SQL, agenda del móvil), dos arquitecturas
       (fichero embebido vs cliente-servidor), SQLite («más desplegado»
       según su propio proyecto; límite: escritura serializada), PostgreSQL
       (30+ años, réplicas, permisos, extensiones), tabla frente a frente,
       escenarios de cada uno, FAQ —incluido el matiz del título: el
       contenido NO afirma que SQLite reemplace a PostgreSQL; nota editorial
       en comentario del fichero—, conclusión con enlaces a APIs, backend y
       edge computing.
    3. `el-backend-perfecto-para-un-side-project-en-2026` — **969**
       (`backendSideProject()`), categoría `programacion`. Qué es un backend
       (separación por confianza), APIs/HTTP/JSON/REST (enlace a la guía de
       APIs), las 4 piezas numeradas (BD, autenticación, alojamiento, pagos/
       correo), arquitectura razonable (fullstack, datos gestionados, auth
       de terceros, deploy automático), alternativas sin dogma (todo-en-uno,
       SQLite, serverless/edge, backend por fases), errores típicos
       (microservicios, auth a mano, optimizar sin usuarios, saltarse
       tests), FAQ, conclusión con 4 enlaces (framework, TypeScript,
       SQLite/PostgreSQL, tests).
  - **Correctas durante QC**: encabezado h2 de PostgreSQL recuperado (había
    quedado dentro de un comentario de línea y no se renderizaba); ejemplo
    de coerción de JS corregido (suma, no multiplicación); `/**` literal de
    JSDoc eliminado de la prosa (no renderizable); frases afiladas.
  - **Registro**: 3 entradas más en `rewritten/index.ts` → **12/57**.
  - **Verificación final del lote**: `tsc --noEmit` exit 0; `npm run build`
    exit 0; `git diff --check` exit 0; batería HTTP (9 checks, todos ✓): los
    3 artículos del lote 4 con h2/h3/listas/enlaces/canonical correctos,
    0 mojibake, 0 `**` literal, 0 host antiguo, más 3 sanity de lotes
    previos y `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/programacion` 200. QC visible final de los 12 reescritos:
    todos en 901–998.
  - **Pendiente**: autorización del usuario para el lote 5 (no empezado).
- **2026-11-11 (sesión H — FASE C, lote 5, autorizado por el usuario con 5
  artículos)**:
  - **Slugs verificados** contra `seeds-legacy.ts` antes de escribir: los cinco
    coinciden con el legado (`rag-explicado…`, `servidores-mcp…`,
    `automatizar-tu-vida-con-n8n…`, `bases-de-datos-vectoriales…`,
    `datos-sinteticos…`); ninguno tenía fichero en `rewritten/` (0 trabajo
    repetido); enlaces internos planificados verificados (legacy: mlops,
    gpt-5, prompt-injection, autohosting, cifrado; reescritos: agentes, APIs,
    sqlite, los cruzados del propio lote).
  - **Artículos del lote 5 terminados** (palabras visibles; todos → categoría
    `inteligencia-artificial`):
    1. `rag-explicado-como-darle-memoria-y-contexto-a-tu-ia` — **909**
       (`ragExplicado()`). El problema (el modelo no sabe lo que tú sabes,
       3 alternativas), embeddings en sencillo (vector de números que
       captura significado; «coche averiado» ≈ «vehículo no arrancó»), RAG
       en 5 pasos numerados (trocear, convertir, indexar, recuperar,
       generar), por qué la calidad depende del troceado (sin reutilizar el
       «80%» del legado, no verificable), límites, FAQ (≠ entrenar; sin BD
       vectorial para empezar; reranking), conclusión con 4 enlaces.
    2. `servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia` —
       **917** (`servidoresMcp()`). Qué es MCP (estándar abierto anunciado
       por Anthropic a finales de 2024; analogía USB; compatibilidad de
       OpenAI y Google documentada), mapa cliente/servidor (asistente=
       cliente; servidores exponen herramientas; oficiales vs comunitarios),
       ejemplo de principio a fin, qué aporta frente a integraciones a mano
       (N×M → estándar), seguridad (permisos mínimos, credenciales en el
       servidor, inyección de prompt con enlace a su guía), FAQ, conclusión
       con 4 enlaces.
    3. `automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy` —
       **989** (`automatizarN8n()`). Vocabulario mínimo (workflow, nodo,
       trigger), **15 flujos reales** en lista numerada (el título lo
       promete y el contenido los entrega), IA en un nodo (agente con
       instrucciones, advertencia de salida de texto), cloud vs
       autoalojamiento con licencia descrita con precisión (fair-code, no
       open source estricto), errores típicos, FAQ, conclusión con 4
       enlaces.
    4. `bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia` —
       **947** (`basesVectoriales()`). Qué es un embedding y por qué
       guardarlos (texto/imágenes/productos), qué hace distinta a la
       vectorial (similitud coseno, índices aproximados, filtros,
       búsqueda híbrida), pgvector (extender PostgreSQL; ventana hasta
       decenas/cientos de millones), especializadas (Qdrant, Weaviate,
       Milvus; Pinecone gestionado; cuantización y memoria), cómo elegir
       en la práctica, FAQ (complementa, no reemplaza; aproximado ≠ error;
       RAG sin BD vectorial), conclusión con 4 enlaces.
    5. `datos-sinteticos-entrenar-ia-sin-tocar-datos-personales` — **947**
       (`datosSinteticos()`). Qué son (fabricados que imitan patrones),
       tres formas de generarlos (reglas/simulación, transformación,
       modelos generativos), para qué sirven (tests, entrenar con datos
       sensibles, equilibrar clases, compartir), ventajas y límites duros
       (solo sabe lo que se le enseña; sesgos heredados; utilidad hay que
       medirla), el riesgo central (sintético ≠ anónimo por defecto;
       memorización; mitigaciones como trabajo explícito), FAQ (datos de
       IA para generar datos de IA, con advertencia), conclusión con 4
       enlaces.
  - **Enfoques diferenciados** (sin solaparse): RAG = la técnica; MCP = el
    protocolo de conexión; n8n = la automatización práctica; bases
    vectoriales = la infraestructura; datos sintéticos = la fuente de datos.
  - **Registro**: 5 entradas más en `rewritten/index.ts` → **17/57**.
  - **Verificación final del lote** (conjunta, como autorizó el usuario):
    `tsc --noEmit` exit 0; `npm run build` exit 0; `git diff --check` exit 0;
    batería HTTP (10 checks, todos ✓): los 5 artículos con h2/h3/listas/
    enlaces/canonical correctos, 0 mojibake, 0 `**` literal, 0 host antiguo,
    más 2 sanity de lotes previos y `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/inteligencia-artificial` 200. QC visible final de los 17
    reescritos: todos en 901–998.
  - **Pendiente**: autorización del usuario para el lote 6 (no empezado).
- **2026-11-11 → 2026-11-14 (sesión I — FASE C, lote 6, autorizado por el
  usuario con 5 artículos; finalizada tras recuperación de sesión)**:
  - **Slugs verificados** contra `seeds-legacy.ts` antes de escribir: los
    cinco coinciden con el legado (`mlops-como-llevar…`,
    `prompt-injection…`, `zero-trust-explicado…`,
    `cifrado-extremo-a-extremo…`, `devsecops-seguridad…`); ninguno tenía
    fichero en `rewritten/`. Categorías según plan §4: MLOps →
    `inteligencia-artificial`; prompt injection, Zero Trust y cifrado →
    `ciberseguridad`; DevSecOps → `profesiones-tech`.
  - **Artículos del lote 6 terminados** (palabras visibles):
    1. `mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento`
       — **995** (`mlopsProduccion()`), categoría `inteligencia-artificial`.
       Entrenar un modelo (ejemplos, pesos), entrenamiento vs inferencia,
       qué es producción (reproducibilidad: datos+código+modelo), qué es
       MLOps y qué resuelve, recorrido en 6 pasos numerados, drift
       (desgaste silencioso y su monitorización), herramientas por
       funciones (MLflow, W&B, DVC) sin dogmas, FAQ, conclusión con 4
       enlaces (RAG, bases vectoriales, datos sintéticos, contenedores).
    2. `prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia` — **940**
       (`promptInjection()`), categoría `ciberseguridad`. El modelo no
       distingue instrucciones de datos, directa vs indirecta (la indirecta
       viaja en contenido externo), por qué funciona, el riesgo con
       herramientas (exfiltración), defensas con límites explícitos
       (separación, permisos mínimos, confirmación humana, aislamiento,
       vigilancia; ninguna infalible), OWASP LLM Top 10 como referencia
       verificable, FAQ con método de prueba seguro, conclusión con 4
       enlaces (agentes, MCP, RAG, Zero Trust).
    3. `zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta` — **971**
       (`zeroTrust()`), categoría `ciberseguridad`. El fallo del modelo
       castillo (confianza por ubicación), qué es Zero Trust (principio, no
       producto), identidad como perímetro (SSO, MFA, dispositivos,
       registro), 3 principios numerados (verificar siempre, mínimo
       privilegio, asumir la brecha/segmentación), sección específica
       «¿Y la VPN?»: sigue siendo útil y puede formar parte de la
       arquitectura (matiz pedido por el usuario), cómo empezar, FAQ,
       conclusión con 4 enlaces (passkeys, ransomware, DevSecOps, cifrado).
    4. `cifrado-extremo-a-extremo-que-protege-y-que-no` — **910**
       (`cifradoE2E()`), categoría `ciberseguridad`. Qué es cifrar,
       simétrico vs asimétrico (buzón con ranura, claves pública/privada),
       qué ocurre al enviar un mensaje E2E (qué ve y qué no ve el
       proveedor), qué queda fuera (metadatos, copias de seguridad,
       dispositivo comprometido, conducta del destinatario), los tres
       niveles (tránsito, reposo, E2E), FAQ (claves de verificación,
       pérdida de teléfono), conclusión con 4 enlaces (passkeys,
       ransomware, datos sintéticos, Zero Trust).
    5. `devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final`
       — **995** (`devsecops()`), categoría `profesiones-tech`. De DevOps a
       DevSecOps (pipeline CI/CD definido), por qué la auditoría final no
       funciona, integración por fases (SAST, SCA/dependencias, secretos,
       infra como código, pruebas y escaneo en despliegue), cultura y
       métricas, cómo entrar en la especialidad (base dev + ops +
       seguridad; juicio en años, herramientas en semanas), FAQ, conclusión
       con 4 enlaces (tests, código legible, Zero Trust, cifrado).
  - **Enfoques diferenciados**: MLOps = ciclo de vida del modelo; prompt
    injection = la vulnerabilidad de IA; Zero Trust = arquitectura de
    verificación; cifrado = la garantía criptográfica y sus límites;
    DevSecOps = la especialización profesional.
  - **Correctas durante QC**: línea rota recuperada en DevSecOps (h2 de
    carrera dentro de comentario); erratas corregidas («camasto», «obeyes»,
    «olvída», «Elije», «preventionista»→«preventiva», concordancia
    «necesarios»→«necesarias», «la moneda»→«los precios»).
  - **Registro**: 5 entradas más en `rewritten/index.ts` → **22/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0;
    `npm run build` exit 0; `git diff --check` exit 0; batería HTTP (11
    checks, todos ✓): los 5 artículos con h2/h3/listas/enlaces/canonical
    correctos, 0 mojibake, 0 `**` literal, 0 host antiguo, más 2 sanity de
    lotes previos y `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/ciberseguridad`, `/categoria/profesiones-tech` 200. QC
    visible final de los 22 reescritos: todos en 901–998.
  - **Pendiente**: autorización del usuario para el lote 7 (no empezado).
- **2026-11-14 (sesión J — FASE C, lote 7, autorizado por el usuario con 5
  artículos)**:
  - **Slugs verificados** contra `seeds-legacy.ts` antes de escribir: el
    mensaje del usuario decía «kubernetes-en-2026-sigue-**tiendo**-sentido…»
    (typo); el slug real es `kubernetes-en-2026-sigue-teniendo-sentido-para-tu-
    startup`. Los otros cuatro coinciden con el legado. Categorías según plan
    §4: coches → `ciberseguridad`; edge, autohosting, Kubernetes y 5G/6G →
    `redes-y-servidores` (5G/6G era «Ciencia y Futuro» en el legado).
  - **Artículos del lote 7 terminados** (palabras visibles):
    1. `coches-conectados-la-nueva-frontera-de-la-ciberseguridad` — **973**
       (`cochesConectados()`), categoría `ciberseguridad`. ECUs y módulo de
       conexión, comunicación en 4 puertas (app, marca, mundo, entorno),
       OTA con el doble filo y UNECE R155 (reglamento público verificable),
       riesgos educativos suaves/graves con consecuencias, privacidad
       (datos que viaja + 3 preguntas), protección en 5 bullets (2 pasos,
       OTA, permisos, adaptadores de terceros, desvincular al vender), FAQ,
       conclusión con 4 enlaces. Sin instrucciones para comprometer
       vehículos.
    2. `edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario` —
       **995** (`edgeComputing()`), categoría `redes-y-servidores`. Latencia
       como distancia (la luz no se acelera), qué es edge y nodo de borde,
       edge vs nube vs CDN, qué se ejecuta en el borde (auth, rate limiting,
       personalización, imágenes), el reto del dato (caché, réplicas, bases
       de datos de borde con renuncias), usos reales (juegos, comercio,
       industria, vehículos), ventajas/límites/costes, FAQ, conclusión con
       4 enlaces.
    3. `autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-
       libres` — **995** (`autohosting()`), categoría `redes-y-servidores`.
       Qué significa autohosting y servidor doméstico, hosting vs nube vs
       autohosting, kit básico (mini PC/Raspberry, Linux, Docker, VPN
       WireGuard/Tailscale, backups 3-2-1), servicios reales con licencias
       verificadas: Nextcloud (AGPL), Immich, Jellyfin, Bitwarden +
       Vaultwarden, Home Assistant, Pi-hole, n8n (fair-code, con matiz de
       que NO es open source estricto), seguridad (actualizar, no abrir
       puertos, cuentas), consumo «unos pocos vatios» sin cifras
       inventadas, ventajas/desventajas, FAQ, conclusión con 4 enlaces.
    4. `kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup` — **944**
       (`kubernetesStartup()`), categoría `redes-y-servidores`. Problema
       que resuelve (orquestar a escala), vocabulario (contenedor, clúster,
       nodo, pod, deployment), lo que hace a diario (distribuir, escalar,
       recuperar, actualizar), relación con Docker (piezas consecutivas),
       complejidad real (curva, operar el clúster, servicios gestionados),
       cuándo sí y cuándo NO, alternativas (Docker Compose, PaaS,
       gestionados) y el orden recomendado (contenedores bien hechos ahora,
       orquestación después), FAQ con matiz del título, conclusión con 3
       enlaces. No presentado como necesario para cualquier desarrollador.
    5. `5g-6g-y-la-red-del-futuro-que-llega-y-cuando` — **982**
       (`redMovil5g6g()`), categoría `redes-y-servidores`. Cómo funciona una
       red móvil (celdas, estaciones base, espectro, 3GPP), 4G vs 5G
       (capacidad, latencia, velocidad pico de laboratorio vs calle), bandas
       (bajas/intermedias/ondas milimétricas y su disyuntiva física), usos
       actuales (móviles, FWA rural, redes privadas industriales),
       6G SOLO como investigación y estandarización (3GPP, redes
       comerciales previstas alrededor de 2030; «cualquier producto que hoy
       se anuncie como 6G es marketing»), límites (infraestructura,
       brecha, coste), FAQ (¿móvil 5G ya?, salud: frecuencias no
       ionizantes y límites de organismos oficiales), conclusión con 3
       enlaces.
  - **Enfoques diferenciados**: coches = el IoT crítico del día a día; edge =
    la distancia como coste; autohosting = control y su precio en
    mantenimiento; Kubernetes = la orquestación y cuándo sobra; 5G/6G =
    separar comercial de experimental.
  - **Correctas durante QC**: línea rota recuperada en coches (h2 de
    comunicación) y en el recorte de la conclusión de edge (enlace
    truncado); dos enlaces con slug incorrecto detectados y corregidos
    (`como-funciona-realmente-un-cdn` → `como-funciona-realmente-un-cdn-
    moderno`, `sqlite-en-produccion-la-base-de-datos-que-nadie-toma-en-serio`
    → `sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-
    proyectos`; el enlace a n8n también se verificó contra el título legacy
    «Automatizar tu vida con n8n», slug `automatizar-tu-vida-con-n8n-…`).
    Erratas corregidas: «kilometro», «tu usuarios».
  - **Registro**: 5 entradas más en `rewritten/index.ts` → **27/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0 (x2);
    `npm run build` exit 0 (x2, también tras corregir enlaces); `git diff
    --check` exit 0; batería HTTP (12 checks, todos ✓): los 5 artículos con
    h2/h3/listas/enlaces/canonical correctos, 0 mojibake, 0 `**` literal, 0
    host antiguo, más 2 sanity de lotes previos y `/articulos`,
    `/rutas-de-aprendizaje`, `/categoria/ciberseguridad`,
    `/categoria/redes-y-servidores`, `/sitemap.xml` 200. Servidor detenido
    tras la batería. QC visible final de los 27 reescritos: todos en
    901–998, 0 caracteres no latinos, 0 markdown no renderizable.
  - **Pendiente**: autorización del usuario para el lote 8 (no empezado).
- **2026-11-20 (sesión K — FASE C, lote 8, autorizado por el usuario con 5
  artículos; sesión retomada tras corte y continuada desde la verificación
  de slugs)**:
  - **Slugs verificados** contra `seeds-legacy.ts` antes de escribir: los
    cinco coinciden con el legado. Categorías según plan §4: homelab →
    `redes-y-servidores`; Apple M5, Raspberry Pi y almacenamiento →
    `hardware`; fotografía computacional → `vida-digital`.
  - **Precisión editorial sobre nombres dudosos**: el slug de Apple dice
    «X Elite 2» pero el nombre oficial de la familia sucesora de Qualcomm es
    **Snapdragon X2 Elite**; se explica ambas formas en el cuerpo del
    artículo. Sobre **Raspberry Pi 6: no existe modelo anunciado
    oficialmente**; el artículo lo declara abiertamente y usa la **Pi 5**
    como referencia, tal como pidió el usuario. Los **SSD de 100 TB** se
    presentan como producto real de nicho (Nimbus Data ExaDrive DC100,
    2018, SATA, datacenter), no de consumo; la **memoria persistente** se
    explica como línea de investigación (Optane abandonado en 2022, CXL,
    memorias emergentes). Sin cifras de TOPS, autonomía, precios ni
    comparativas de rendimiento (no verificables con fuentes en esta
    sesión: websearch/webfetch no disponibles).
  - **Artículos del lote 8 terminados** (palabras visibles):
    1. `como-montar-un-homelab-en-2026-sin-arruinarte` — **949**
       (`homelab()`). Qué es y para qué sirve, hardware por presupuestos
       (reutilizar / mini PC / equipo con discos), ordenador vs servidor vs
       mini PC, Linux y virtualización (VM vs contenedores, Proxmox),
       Docker y docker compose, orden para montar servicios, red y
       almacenamiento separado, backups 3-2-1, seguridad y VPN, proyectos
       para empezar, FAQ, conclusión con 4 enlaces.
    2. `apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil`
       — **952** (`portatilesNPU()`). CPU/GPU/NPU definidas y comparadas en
       una frase, cómo se ejecuta la inferencia (memoria, cálculo, calor),
       qué aportan Apple M, Snapdragon X y Ryzen AI sin coronar a ninguno,
       local vs nube, qué mirar al comprar (memoria, NPU, compatibilidad
       ARM, batería), FAQ, conclusión con 3 enlaces.
    3. `servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer`
       — **933** (`raspberryPi()`). Aclaración inicial de que no hay Pi 6
       oficial; qué es una SBC, SoC y memoria compartida, GPIO, diferencias
       con un PC, Raspberry Pi OS y Linux ARM, proyectos, uso como
       servidor, límites (4K, bases de datos, IA, desgaste de microSD,
       refrigeración), accesorios, FAQ (incluye «¿Existe la Pi 6?» y qué
       modelo comprar), conclusión con 3 enlaces.
    4. `el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente`
       — **999** (`almacenamientoFuturo()`). Almacenamiento vs RAM, HDD
       mecánico, SSD NAND, SATA vs NVMe, celdas SLC/TLC/QLC, triángulo
       velocidad-capacidad-precio, «memoria persistente» como término y
       como tecnología (Optane/CXL), SSD de 100 TB reales de nicho,
       criterios de elección, FAQ, conclusión con 3 enlaces.
    5. `fotografia-computacional-por-que-tu-movil-vence-a-tu-reflex` —
       **931** (`fotografiaComputacional()`). Qué es, sensor y ruido,
       ráfaga y fusión, HDR y modo nocturno, papel de la IA (mejora vs
       invención, C2PA), retrato sintético y zoom digital vs óptico, dónde
       gana cada uno, factores reales de calidad (lista), FAQ que niega la
       superioridad absoluta, conclusión con 3 enlaces.
  - **Enfoques diferenciados**: homelab = laboratorio y método; portátiles =
    las tres unidades de cálculo; Raspberry Pi = qué es y qué no es un SBC;
    almacenamiento = capas y expectativas vs realidad; fotografía = el
    software como cámara.
  - **Correctas durante QC**: erratas («pequño» → «pequeño», «la Ram» →
    «la RAM»); ajustes de extensión en los cinco (1.066→949, 1.034→999,
    830→933 con ampliación útil, 896→931 con lista en «Qué determina la
    calidad»); verificación de que ninguna línea de contenido perdió su
    comilla de apertura.
  - **Registro**: 5 entradas más en `rewritten/index.ts` → **32/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0;
    `npm run build` exit 0; `git diff --check` exit 0; batería HTTP (13
    checks, todos ✓): los 5 artículos con h2/h3/listas/enlaces/canonical
    correctos, 0 mojibake, 0 `**` literal, 0 host antiguo, más 2 sanity de
    lotes previos y `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/hardware`, `/categoria/vida-digital`,
    `/categoria/redes-y-servidores`, `/sitemap.xml` 200. Servidor detenido.
    QC visible final de los 32 reescritos: todos en 901–999, 0 caracteres
    no latinos, 0 markdown no renderizable.
  - **Pendiente**: autorización del usuario para el lote 9 (no empezado).
- **2026-11-22 (sesión L — FASE C, lote 9, autorizado por el usuario con 5
  artículos; sesión retomada tras límite de mensajes, sin repetir trabajo)**:
  - **Estado recuperado antes de escribir**: rama `redisenio-norvenxa`
    confirmada; los cinco ficheros de `rewritten/` ya existían con contenido
    completo y se conservaron (solo se ajustó extensión y precisión); el lote
    ya estaba registrado en `rewritten/index.ts`. No se reescribió ningún
    artículo terminado.
  - **Slugs verificados** contra `seeds-legacy.ts`: los cinco coinciden con el
    legado. Categorías: correo, iPhone plegable, navegadores y salud digital
    → `vida-digital`; realidad mixta → `tecnologia-emergente`.
  - **Artículos del lote 9 terminados** (palabras visibles):
    1. `el-renacer-del-correo-electronico-fastmail-hey-y-la-vuelta-a-lo-simple`
       — **992** (`correoFastmail()`). Qué ocurre al enviar un correo
       (SMTP, registro MX, servidor de entrada), IMAP/POP3/JMAP, cifrado en
       tránsito vs de extremo a extremo (PGP/S/MIME), alias, Masked Email y
       dominio propio con MX/SPF/DKIM/DMARC, protección de la cuenta (MFA,
       passkeys, códigos de recuperación, sesiones), Fastmail, HEY, Proton,
       Gmail/Outlook sin caricaturas, «ningún proveedor es completamente
       privado» (metadatos, orden judicial), criterios de elección y FAQ.
    2. `el-nuevo-iphone-plegable-que-esperamos-y-que-no` — **997**
       (`iphonePlegable()`). OLED flexible y poliimida, por qué se marca la
       arruga, bisagra (levas, muelles, tolerancia), formato libro vs concha,
       ventajas y desventajas en lista, durabilidad/polvo/agua IP68 y coste
       de reparación, adaptación del software (Android; iOS 27 en el Duo),
       para quién merece la pena y FAQ. Declara que el **iPhone Duo es el
       primer plegable oficial de Apple**.
    3. `el-futuro-de-los-navegadores-arc-zen-y-la-vuelta-al-usuario` —
       **997** (`navegadoresArcZen()`). Qué hace un navegador (DNS, HTML/CSS/
       JS, pintado), motores Chromium/Gecko/WebKit y por qué importa la
       diversidad, pestañas/procesos/extensiones/perfiles/sincronización,
       cookies de primera y tercera parte, huella digital y límites de la
       ventana privada, estado real de **Arc** (cierre 2026-12-22, relevo en
       Dia) y **Zen** (libre, Gecko, beta), criterios para principiantes y
       FAQ.
    4. `realidad-mixta-apple-vision-quest-y-la-promesa-aun-por-cumplir` —
       **993** (`realidadMixta()`). VR/AR/MR con ejemplo comparado, pantallas
       y latencia, passthrough, sensores inerciales e infrarrojos, seguimiento
       ocular en Vision Pro, SLAM y tracking de manos, usos reales en lista,
       límites (peso, calor, autonomía, precio, contenido, mareo), Vision Pro
       (M5, visionOS) frente a Quest 3/3S (autónomos), decisión de compra y
       FAQ (insertos ópticos, Quest sin PC). Sin precios.
    5. `salud-digital-como-aprovechar-wearables-sin-obsesionarse` — **996**
       (`saludDigital()`). Qué es un wearable (reloj vs anillo), sensor PPG y
       resto de sensores, **medir vs estimar** (fases del sueño como
       inferencia), métricas útiles en lista, límites y errores de lectura,
       datos de salud y privacidad, trampa de la obsesión con tres reglas,
       consumo ≠ médico (regulación y autorizaciones puntuales) y FAQ. Sin
       cifras de precisión ni diagnósticos.
  - **Enfoques diferenciados**: correo = el protocolo y el modelo de
    confianza; plegables = la física del panel y la bisagra; navegadores = el
    motor y el modelo de negocio; realidad mixta = hardware vs promesa; salud
    = estimación vs diagnóstico.
  - **Correctas durante QC**: ajustes de extensión en los cinco (1.064→992,
    1.083→997, 1.036→997, 1.054→993, 1.052→996); dos FAQ añadidas donde
    faltaban (correo y realidad mixta) y dos en salud; erratas y frases
    redundantes recortadas. Verificado que ninguna línea de contenido perdió
    la comilla de apertura (fallo recurrente de sesiones anteriores).
  - **Registro**: 5 entradas en `rewritten/index.ts`
    (`// Lote 9 — FASE C (2026-11-22)`) → **37/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0;
    `npm run build` exit 0; `git diff --check` exit 0; batería HTTP (13
    checks, todos ✓): los 5 artículos con h2/h3/listas/enlaces/canonical
    correctos, 0 mojibake, 0 `**` literal, 0 host antiguo, más 2 sanity de
    lotes previos y `/articulos`, `/rutas-de-aprendizaje`,
    `/categoria/vida-digital`, `/categoria/tecnologia-emergente`,
    `/sitemap.xml` 200. Servidor detenido tras la batería. QC visible final de
    los 37 reescritos: todos en 901–999, 0 caracteres no latinos, 0 markdown
    no renderizable.
  - **Pendiente**: autorización del usuario para el lote 10 (no empezado).
  - **Datos legales del titular y dominio propio**: siguen pendientes de
    decisión del usuario; no bloquean FASE C.
- **2026-11-25 (sesión M — FASE C, lote 10, autorizado por el usuario con 5
  artículos; sesión retomada tras límite de mensajes, sin repetir trabajo)**:
  - **Estado recuperado antes de escribir**: rama `redisenio-norvenxa`
    confirmada; los artículos 1–3 ya estaban completos y en rango (990, 978 y
    995) y se conservaron tal cual; el artículo 4 existía sin medir y quedó en
    **958**; el artículo 5 no existía y se escribió completo. El lote aún no
    estaba registrado en `rewritten/index.ts` (37 entradas).
  - **Slugs verificados** contra `seeds-legacy.ts`: los cinco coinciden con el
    legado y los cinco van a `programacion`.
  - **Artículos del lote 10 terminados** (palabras visibles):
    1. `rust-vs-go-en-2026-cuando-elegir-cada-uno` — **990** (`rustVsGo()`).
       Qué es un lenguaje y por qué hay tantos; Rust (Mozilla, 2006; 1.0 en
       2015) con propiedad y préstamos; Go (diseñado en Google en 2007,
       publicado en 2009) con recolector, goroutines y canales; memoria,
       concurrencia, rendimiento, seguridad de memoria, aplicaciones reales,
       curva de aprendizaje, ventajas/límites y FAQ. Sin ganador absoluto.
    2. `webassembly-fuera-del-navegador-la-plataforma-universal` — **978**
       (`webAssembly()`). Formato binario para una VM de pila, origen (2015) y
       recomendación W3C (2019), validación y compilación por el motor, memoria
       lineal, puente con JavaScript, lenguajes, usos dentro y fuera del
       navegador, WASI y modelo de capacidades, runtimes, portabilidad,
       sandbox, límites y casos reales. No lo presenta como sustituto de JS ni
       de lo nativo.
    3. `react-server-components-que-son-y-cuando-usarlos` — **995**
       (`reactServerComponents()`). React, frontend/backend, componente y JSX;
       componentes de servidor (antes del bundling, en build o por petición,
       sin código al cliente) frente a cliente (`use client`); serialización e
       hidratación; ventajas, límites, errores habituales, `use server` y
       frameworks; distinción explícita con SSR y con Server Actions.
    4. `tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun` — **958**
       (`testsQueValen()`). Qué es probar, motivaciones, unitarias, integración
       y end-to-end, pirámide (Mike Cohn) y trofeo (Kent C. Dodds) con sus
       límites, regresión, automatización e integración continua, mocks y
       cuándo evitarlos, ejemplo de transferencia y qué probar o no. Sin cifras
       de cobertura ni estadísticas inventadas.
    5. `compilar-python-como-mojo-nuitka-y-pypy-cambian-el-juego` — **993**
       (`compilarPython()`). Bytecode y máquina virtual, interpretar vs
       compilar y JIT, por qué un programa tarda, CPython, PyPy (3.12/3.11/2.7,
       calentamiento y extensión de C), Nuitka (3.4–3.14 y 2.6/2.7, código C,
       standalone/onefile), Mojo 1.0 (agosto de 2026, compilador abierto desde
       el 2026-08-18, Apache 2.0), comparación, compatibilidad, cuándo medir y
       optimizar, y FAQ. Sin benchmarks propios.
  - **Enfoques diferenciados**: Rust/Go = decisión por contexto; Wasm = límite
    y portabilidad; RSC = frontera servidor/cliente (no SSR); testing = nivel
    adecuado y coste; Python = implementación vs lenguaje.
  - **Correctas durante QC**: los artículos 1–3 se conservaron; el 4 se midió
    (958, ya en rango); el 5 se recortó de 1.155 a 993 en varias pasadas,
    verificando después que ninguna línea perdió la comilla de apertura ni se
    rompió un slug. Se acortaron las metadescripciones de los cinco para
    dejarlas en 125–150 caracteres (límite editorial 120–155).
  - **Registro**: 5 entradas en `rewritten/index.ts`
    (`// Lote 10 — FASE C (2026-11-25)`) → **42/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0;
    `npm run build` exit 0; `git diff --check` exit 0 (solo avisos de fin de
    línea); batería HTTP (11 checks, todos ✓): los 5 artículos con h2/h3/
    listas/enlaces/canonical correctos, 0 mojibake, 0 `**` literal, 0 host
    antiguo, más 2 sanity de lotes previos y `/articulos`,
    `/rutas-de-aprendizaje`, `/categoria/programacion` y `/sitemap.xml` 200.
    Canonical exacto comprobado en los cinco. Servidor detenido tras la
    batería. QC visible final de los 42: rango 901–999, 0 caracteres no
    latinos, 0 markdown no renderizable.
  - **Reanudación 2026-11-27 (tras límite de mensajes)**: se comprobó el estado
    real (rama, 5 ficheros, registro de 42, PROGRESS) y no se reescribió ningún
    artículo terminado. Se repitieron `tsc --noEmit` (exit 0), `npm run build`
    (exit 0), `git diff --check` (exit 0) y la batería HTTP completa (11/11),
    incluidos canonical exacto y metadescripciones de 125–150 caracteres. Los
    recuentos visibles siguen siendo 990 / 978 / 995 / 958 / 993.
  - **Pendiente**: autorización del usuario para el lote 11 (no empezado).
- **2026-11-27 (sesión N — FASE C, lote 11, autorizada por el usuario)**:
  reescritura completa desde cero de los 5 artículos de `tecnologia-emergente`.
  Todo en local, sin commits, sin push, sin despliegues; producción Cloudflare
  intacta.
  - **Estado comprobado antes de escribir**: rama `redisenio-norvenxa`, 42
    entradas en el registro, 42 ✅ en §4 y ningún fichero del lote 11 existente.
    Los 5 slugs se recalcularon con `slugify` sobre `seeds-legacy.ts` y
    coinciden exactamente; no se sobrescribió ningún artículo terminado.
  - **Artículos terminados** (palabras visibles, métrica §3.11; entre paréntesis
    el recuento del contador del sitio, que incluye las URLs de los enlaces):
    1. `computacion-cuantica-util-que-es-real-y-que-es-marketing` — **905**
       (`computacionCuantica()`), 911 con URLs.
    2. `el-estado-real-de-los-coches-autonomos` — **896**
       (`cochesAutonomos()`), 902 con URLs.
    3. `baterias-de-estado-solido-por-que-2026-puede-ser-el-ano-del-despegue`
       — **848** (`bateriasEstadoSolido()`), 854 con URLs.
    4. `green-it-como-hacer-que-tu-app-consuma-menos-y-contamine-menos` —
       **894** (`greenIT()`), 900 con URLs.
    5. `contratos-inteligentes-donde-han-funcionado-de-verdad` — **860**
       (`contratosInteligentes()`), 866 con URLs.
  - **Enfoque**: lenguaje para principiantes, cada término definido antes de
    usarse y ejemplos cotidianos. Cuántica sin presentarla como sustituto de
    los ordenadores clásicos (acelerador especializado; se separan resultados
    científicos, acceso por nube y marketing). Coches autónomos con los seis
    niveles SAE J3016, distinción entre asistencia (nivel 2), nivel 3
    minoritario y robotaxis de nivel 4 en áreas acotadas; se explica la
    retirada del nivel 3 de Mercedes en 2026 sin ocultarla. Baterías con la
    distinción laboratorio / línea piloto / producto, y las fechas de Toyota,
    BYD y Samsung como objetivos, no como productos disponibles. Green IT sin
    inventar porcentajes: solo las cifras globales de la AIE, atribuidas.
    Contratos inteligentes separando stablecoins, DeFi y tokenización de las
    promesas de sustituir notarios y registros; errores (The DAO), oráculos,
    inmutabilidad y límites legales (MiCA).
  - **Enlaces internos**: 3 por artículo (15 en total), todos verificados
    contra los 47 slugs y las 9 categorías; 0 enlaces rotos. Sin `**` ni
    markdown no renderizable; 0 caracteres no latinos ni mojibake.
  - **Metadescripciones**: 141, 152, 149, 143 y 155 caracteres (límite
    120–155; la última no se trunca porque `toMetaDescription` solo recorta
    por encima de 155).
  - **Registro**: 5 imports y 5 entradas en `rewritten/index.ts`
    (`// Lote 11 - FASE C (2026-11-27)`) → **47/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0;
    `npm run build` exit 0; `git diff --check` exit 0 (solo avisos de fin de
    línea preexistentes); batería HTTP del lote 11 (11/11 checks): los 5
    artículos 200 con h2/h3/listas/enlaces/canonical, 0 `**` literal, 0 host
    antiguo, 0 mojibake, más 2 sanity de lotes previos y `/articulos`,
    `/rutas-de-aprendizaje`, `/categoria/tecnologia-emergente` y
    `/sitemap.xml` 200. Canonical exacto y metadescripciones comprobados en los
    cinco. Servidor detenido tras la batería. QC visible conjunto de los 47:
    rango 848–999, 0 caracteres no latinos, 0 markdown no renderizable.
  - **Reanudación 2026-11-28 (tras límite de mensajes)**: se comprobó el estado
    real (rama `redisenio-norvenxa`, 5 ficheros presentes, registro de 47,
    PROGRESS actualizado) y no se reescribió ningún artículo terminado. Se
    repitieron `tsc --noEmit` (exit 0), `npm run build` (exit 0),
    `git diff --check` (exit 0), el QC visible conjunto de los 47 y la batería
    HTTP completa (11/11), incluidos canonical exacto y metadescripciones de
    141–155 caracteres. `.output` sin el host antiguo.
  - **Pendiente**: autorización del usuario para el lote 12 (no empezado).
- **2026-11-28/29 (sesión O — FASE C, lote 12, autorizada por el usuario)**:
  reescritura completa desde cero de 5 artículos (LLM, observabilidad/SRE,
  monorepo, pnpm Workspaces y SEO/IA). Todo en local, sin commits, sin push,
  sin despliegues; producción Cloudflare intacta.
  - **Estado comprobado antes de escribir**: rama `redisenio-norvenxa`, 47
    entradas en el registro, 47 ✅ en §4 y los 5 ficheros del lote 12
    inexistentes. Los slugs se recalcularon con `slugify` sobre
    `seeds-legacy.ts`: cuatro coincidían y el cuarto real resultó ser
    `del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama` (no la variante
    abreviada del enunciado). Se usó el original y se documentó.
  - **Artículos terminados** (palabras visibles, métrica §3.11; entre paréntesis
    el recuento con URLs):
    1. `gpt-5-claude-4-y-gemini-2-comparativa-practica-de-los-mejores-llms` —
       **996** (`modelosLLM()`), 1002 con URLs. Título cambiado a «GPT, Claude
       y Gemini: cómo elegir un modelo de lenguaje sin mitos» para no presentar
       generaciones concretas como vigentes; slug intacto.
    2. `observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan` — **876**
       (`observabilidad()`), 882 con URLs.
    3. `como-mantener-sano-un-monorepo-grande` — **837** (`monorepoSano()`),
       843 con URLs.
    4. `del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama` — **849**
       (`pnpmWorkspaces()`), 855 con URLs.
    5. `seo-en-la-era-de-la-ia-que-cambia-y-que-sigue-igual` — **840**
       (`seoIA()`), 846 con URLs.
  - **Enfoque**: lenguaje para principiantes y términos definidos antes de
    usarse. LLM como guía atemporal (familias y conceptos, sin precios ni
    versiones vigentes). Observabilidad educativa con introducción a SRE
    (logs/métricas/trazas, SLI/SLO/SLA, error budget, postmortem sin culpa).
    Monorepo equilibrado (monorepo ≠ monolito; ventajas y costes; no se afirma
    que sea siempre mejor). pnpm Workspaces conceptual con ejemplo y sin ser
    solo comandos. SEO/IA separando la guía oficial de Google (sin requisitos
    adicionales para AI Overviews/AI Mode; `Google-Extended`; `llms.txt` como
    propuesta) de las hipótesis del sector.
  - **Enlaces internos**: 3 por artículo (15 en total), verificados contra los
    57 slugs derivados de los títulos y las 9 categorías; 0 enlaces rotos. Sin
    `**` ni markdown no renderizable; 0 caracteres no latinos ni mojibake.
  - **Metadescripciones**: 141, 151, 152, 152 y 147 caracteres, todas dentro
    del límite 120–155 (comprobadas en la batería HTTP final).
  - **Registro**: 5 imports y 5 entradas en `rewritten/index.ts`
    (`// Lote 12 - FASE C (2026-11-28)`) → **52/57**.
  - **Verificación final del lote** (conjunta): `tsc --noEmit` exit 0;
    `npm run build` exit 0; `git diff --check` exit 0 (solo avisos de fin de
    línea preexistentes); batería HTTP del lote 12 (11/11 checks) y QC visible
    conjunto de los 52 (rango 837–999, 0 no latinos, 0 `**`). Canonical exacto
    y metadescripciones comprobados. Servidor detenido tras la batería.
    `.output` sin el host antiguo.
  - **Reanudación 2026-11-29 (tras límite de mensajes)**: se comprobó el estado
    real (rama `redisenio-norvenxa`, 5 ficheros presentes, registro de 52,
    PROGRESS actualizado) y no se reescribió ningún artículo terminado. Se
    corrigió la metadescripción del artículo de SEO (de 161 a 147 caracteres) y
    se repitieron `tsc --noEmit` (exit 0), `npm run build` (exit 0),
    `git diff --check` (exit 0), el QC visible de los 5, la validación de los 15
    enlaces internos y la batería HTTP completa (11/11), incluidos canonical
    exacto y metadescripciones de 141–152 caracteres. `.output` sin el host
    antiguo; servidor detenido.
  - **Pendiente**: autorización del usuario para el lote 13 (5 artículos, no
    empezado).
- **2026-11-29 → 2026-12-06 (sesión P — FASE C, lote 13, y reparación del
  logotipo; autorizada por el usuario)**:
  - **Estado recuperado tras el límite de mensajes**: rama `redisenio-norvenxa`,
    57 ficheros en `rewritten/` y 57 entradas en el registro; los 5 artículos
    del lote 13 ya estaban escritos y el logo ya estaba corregido en el árbol
    de trabajo. No se reescribió ningún artículo terminado.
  - **Lote 13 (5 artículos, slugs originales intactos)**: métrica visible
    (títulos, subtítulos, listas, FAQ y texto de enlaces; sin URLs):
    1. `web3-sin-ilusiones-donde-sigue-vivo-y-donde-no` — **816**
       (`web3SinIlusiones()`), 822 con URLs.
    2. `el-sdk-que-cambio-mi-productividad-por-que-merece-la-pena-pagar-herramientas`
       — **857** (`sdkProductividad()`), 863 con URLs.
    3. `diseno-de-sistemas-como-prepararse-para-una-entrevista-tecnica-senior`
       — **829** (`disenoSistemas()`), 835 con URLs.
    4. `antipatrones-en-microservicios-los-errores-que-veo-una-y-otra-vez`
       — **812** (`antipatronesMicroservicios()`), 818 con URLs.
    5. `el-estado-del-ecosistema-linux-en-el-escritorio` — **836**
       (`linuxEscritorio()`), 842 con URLs.
  - **Enfoque**: Web3 separando usos reales (stablecoins, pagos, tokenización)
    de promesas incumplidas y citando MiCA como marco vigente; SDK como
    decisión construir/pagar con coste total y plan de salida, sin primera
    persona ni experiencias inventadas; diseño de sistemas con método de
    entrevista, conceptos (caché, réplicas, colas, CAP, sharding) y trade-offs;
    antipatrones como patrones conocidos (monolito distribuido, base
    compartida, reintentos sin control); Linux de escritorio describiendo
    distribuciones, escritorios, Wayland, Flatpak y Proton como opciones, sin
    cuotas de mercado.
  - **Metadescripciones**: 153, 155, 155, 152 y 143 caracteres (límite
    120–155). La de antipatrones se recortó de 164 a 152 en esta sesión.
  - **Enlaces internos**: 3 por artículo nuevo; validación global de los 57
    ficheros → **191 enlaces, 0 rotos** (artículos y categorías).
  - **Verificación final**: `tsc --noEmit` exit 0; `npm run build` exit 0;
    `git diff --check` exit 0 (solo avisos LF/CRLF preexistentes); QC visible
    de los 57 en rango **812–999**, 0 caracteres no latinos y 0 `**` literales;
    batería HTTP del lote 13 (7/7 artículos y rutas) y canonical/metadatos
    (5/5) contra el servidor local; `.output` sin el host antiguo; servidor
    detenido tras las pruebas.
  - **Logotipo — causa raíz**: `import.meta.env.BASE_URL` ya termina en `/` y
    el componente añadía otra barra, generando `//norvenxa-logo.jpg` (URL
    protocol-relative inválida → imagen rota en cabecera y footer). Además,
    `public/favicon.png` y `public/apple-touch-icon.png` contenían bytes JPEG
    (firma `ffd8ffe0`) servidos como `image/png`; `logo.svg` era un SVG
    genérico ajeno a la identidad y no se usa.
  - **Logotipo — solución**: recuperado el JPEG original del logotipo
    (`public/norvenxa-logo.jpg`, 120×120, 11.609 bytes, la «N» azul/violeta);
    `favicon.png` convertido a PNG real 120×120 y `apple-touch-icon.png` a PNG
    real 180×180; `logo.tsx` apunta a `${BASE_URL}norvenxa-logo.jpg` con
    `width/height`; `__root.tsx` usa `BASE_URL` sin barra final y añade `/`
    explícita en las 5 referencias de favicon/manifest (antes quedaban
    relativas en rutas profundas).
  - **Verificación visual real (Chrome headless + CDP, no solo HTTP 200)**:
    logo visible en cabecera de home, artículo, categoría, índice de rutas y
    detalle de ruta; en el footer (`/sobre` y home completo); y en móvil real
    (390×844, `deviceScaleFactor: 2`, emulación móvil) en home, artículo y
    rutas. Medición CDP en móvil: `scrollWidth = clientWidth = 390` (sin
    desbordamiento) y logo `naturalWidth 120`, 32×32 renderizado. El
    «texto cortado» de capturas anteriores era un artefacto de
    `--window-size` sin emulación móvil, no un fallo de la web.
  - **Favicon revisado por separado**: `.ico` (4.254 B), `.png` (PNG real),
    `.svg` y `site.webmanifest` responden 200 con su MIME correcto en rutas
    profundas.
  - **Pendiente**: revisión visual integral del usuario (FASE D). Decisiones
    abiertas: datos legales del titular, dominio propio y validación opcional
    con `wrangler`.
- **2026-12-19 (sesión Q — FASE E: banner 3D + retirada provisional de
  Contacto, autorizada por el usuario)**: todo en local, rama
  `redisenio-norvenxa`, sin commits/push/despliegues; producción Cloudflare
  intacta.
  - **TAREA A — banner tecnológico 3D con parallax**:
    - Componente nuevo `src/components/hero-tech-banner.tsx` (decorativo,
      `aria-hidden`): chip central 3D con patillas y die, rejilla de circuitos
      como plano de suelo en perspectiva, trazas SVG con nodos, 3 paneles
      flotantes (estado/métricas/código) y red de nodos en primer plano.
      Paleta NORVENXA (azul `#2563EB` / violeta `#7C3AED`), acabado
      premium, sin librerías nuevas (ni framer-motion/gsap/three).
    - **Parallax ligado al scroll real**: el listener de `scroll`
      (`passive`) calcula `--py = scrollY / 700` (0→1) y lo escribe en el
      componente con `requestAnimationFrame` + easing 0.15; se detiene al
      converger. Cada capa lo interpreta con su propia amplitud en
      `transform` (desplazamiento, escala/giro del chip) → capas a distintas
      velocidades, progresivo, reversible al subir, sin saltos. Sin estado
      React en el bucle → **0 re-renderizados**; idéntico en SSR/CSR (el
      `--py` inicial lo da el CSS) → sin desajustes de hidratación.
    - **Accesibilidad/rendimiento**: `prefers-reduced-motion` → `--py=0` y
      `--amp=0` con `!important` en CSS + comprobación en JS; móvil con
      `--amp: 0.5` y rejilla más fina; `overflow: hidden` en la escena +
      `will-change` solo en las capas móviles → sin scroll horizontal.
    - Hero de `src/routes/index.tsx` reestructurado en grid
      `lg:grid-cols-[1.2fr_0.8fr]`: título, descripción y CTA a la izquierda
      (siguen protagonistas), banner a la derecha; en móvil el banner queda
      debajo del texto con caja `max-w-[360px]`.
    - Ajustes visuales tras revisión de capturas: `.banner-glow` con
      gradientes que se desvanecen antes del borde (evita arista visible por
      el recorte) y `.banner-panel--b` con `right: 3%` (evita el borde
      derecho).
  - **TAREA B — Contacto retirado provisionalmente** (sin correo propio):
    enlace comentado con marcador `CONTACTO_OCULTO (2026-12-19)` en la nav
    desktop y el menú móvil (`site-header.tsx`), en el footer
    (`site-footer.tsx`) y como entrada del sitemap
    (`sitemap[.]xml.ts` → 79 URLs); `contacto.tsx` conserva ruta, formulario
    y estilos, ahora con `robots: noindex, follow` y comentario de
    restauración; `vite.config.ts` excluye `/contacto` del prerender (modo
    GitHub Pages). No se inventó ningún correo ni se redirigió la ruta; las
    páginas legales y sus enlaces siguen intactos. Restauración: descomentar
    los 4 marcadores + quitar el `noindex` (ver §6).
  - **Verificación (batería CDP `verify-banner-contact.mjs`, 26/26 OK)**:
    escritorio 1280×900 (nav sin Contacto, footer sin `/contacto`, sin
    desbordamiento `scrollWidth=clientWidth`, banner presente, título y CTA
    visibles, logo cargado); parallax `py 0 → 0.5714 (400px) → 1 (800px) →
    0` al volver, con transform distintos por capa; móvil 390×844 emulado
    (banner debajo del título, contenido en pantalla, `--amp 0.5`, menú móvil
    sin Contacto, parallax reversible, sin desbordamiento);
    `prefers-reduced-motion` → `py=0` también a 500 px; sitemap sin
    `/contacto` y con las 3 legales; `/contacto` responde 200 con `noindex`
    y conserva su formulario; `/aviso-legal`, `/politica-privacidad`,
    `/politica-cookies`, `/sobre` y `/articulos` 200; home sin
    `href="/contacto"`; **0 errores de consola reales** (solo 4 avisos de
    hidratación por `data-tsd-source`, atributo de desarrollo ausente en
    build). Capturas revisadas visualmente: escritorio arriba/scroll, móvil
    arriba/menú y reduced-motion.
  - **Comprobaciones de proyecto**: `npx tsc --noEmit` exit 0;
    `npm run build` exit 0 (banner incluido en el bundle `routes-*.js`, sin
    host antiguo ni enlaces a `/contacto` en `.output`); `git diff --check`
    exit 0 (solo avisos LF/CRLF preexistentes). `npm run lint` → 6.638
    errores **preexistentes** de `prettier/prettier` por fin de línea CRLF en
    TODO el repo (también en ficheros no tocados, p. ej.
    `src/components/article-card.tsx`); el fichero nuevo
    `hero-tech-banner.tsx` quedó **limpio** tras corregir su único error real
    de formato.
  - **Entorno**: dev server (8080) y Chrome headless de pruebas detenidos al
    terminar; scripts de prueba fuera del repo
    (`%TEMP%\opencode\verify-banner-contact.mjs`, `shot-top.mjs`).
  - **Pendiente**: revisión visual del usuario en su propio navegador
    (desktop + móvil) y decisiones abiertas (correo propio para restaurar
    Contacto, datos legales, dominio).

- **2026-12-21 (sesión R — FASE E2: 5 artículos nuevos en «Informática básica»)**:
  la categoría, que tenía 0 artículos, pasa a **5**; la biblioteca pasa de 57 a
  **62 artículos** manteniendo las **9 categorías** y las 6 rutas. Los 57
  existentes no se han tocado.
  - **Sin solapamiento previo**: verificado por títulos legados, contenido de
    `rewritten/` y categorías (Linux de escritorio trata una distribución concreta;
    el SSD/almacenamiento trata tecnología de discos; ambos quedan complementados,
    no repetidos).
  - **Artículos nuevos (palabras visibles, métrica §3.11)**:
    `que-es-un-ordenador-y-como-funciona` (999), `que-es-un-sistema-operativo`
    (993), `archivos-carpetas-y-extensiones` (992),
    `hardware-y-software-diferencias` (852) y
    `bits-y-bytes-como-funciona-la-informacion-digital` (988). Con URLs de
    destino incluidas (métrica `countWords` del sitio): 1009 / 1003 / 998 /
    860 / 998. Metadescripciones 137–155 caracteres.
  - **Arquitectura**: carpeta nueva `src/data/nuevos/` (un fichero por artículo
    + `index.ts` con `NUEVOS_SEEDS`/`NUEVOS_COUNT`), al estilo de `rewritten/`;
    `articles.ts` los añade al final de `ARTICLES` con el helper `fromNew()`
    (slug literal del seed, `rewritten: true`, mismas guardas). NO entran en el
    registro `REWRITTEN` (sigue contando las 57 reescrituras) ni cambian
    `ARTICLES[0]` (destacado de portada).
  - **Imágenes**: inspeccionado el sistema (`covers.ts` + pool legado) y
    revisadas las candidatas descargando y viéndolas una a una — los comentarios
    del fichero legado NO coinciden con el contenido real. Portadas finales
    (todas HTTP 200 y comprobadas en pantalla): ordenador → CPU sobre placa
    (`1591799264318-7e6ef8ddb7ea`), sistema operativo → iMac con interfaz de
    escritorio (`1547082299-de196ea013d6`), archivos → portátil con árbol de
    carpetas (`1555066931-4365d14bab8c`), hardware/software → CPU sobre placa
    (`1555617981-dac3880eac6e`), bits/bytes → placa de circuitos
    (`1518770660439-4636190af475`). Dos portadas iniciales se sustituyeron tras
    la revisión visual (panel de redes y PC montado no representaban el tema).
    `alt` = título del artículo, igual que en los 57.
  - **Rutas de aprendizaje**: en `aprender-informatica-desde-cero` los 3 huecos
    publicados (ordenador, sistema operativo, archivos) pasan de `missing` a
    pasos iniciales con su `why`; `hardware-y-software` y `bits-y-bytes` quedan
    fuera de la ruta (no estaban declarados como huecos) y se documentan aquí
    como decisión.
  - **QC editorial (script fuera del repo, `qc-nuevos.mjs`)**: 5/5 en rango
    800–1.000 visibles, descripciones 120–155, slug = fichero, slugs únicos
    frente a legado/rewritten, sin `**`, solo caracteres hispanos, estructura
    h2≥5/h3≥2/listas, 22 enlaces internos todos resueltos (0 rotos).
  - **Verificación runtime (HTTP + CDP)**: índice «Todos los artículos (62)»;
    9 categorías con 8+16+6+6+4+5+4+7+6 = 62 (las 8 restantes suman 57,
    intactas); `/categoria/informatica-basica` con 5 tarjetas; los 5 artículos
    con 200, título, metadescripción, canonical absoluto `SITE_URL`, JSON-LD
    `Article`+`BreadcrumbList` sin fechas inventadas, portada 200 y
    `naturalWidth>0`, ≥2 enlaces internos y recomendados con ≥1; sitemap 84 URLs
    con los 5 nuevos y sin host antiguo; ruta de aprendizaje actualizada; home
    sin desbordamiento. Móvil 390×844 emulado: 5 tarjetas, sin desbordamiento,
    imágenes cargadas. **0 errores de consola reales** (solo avisos
    `data-tsd-source` de dev).
  - **Comprobaciones de proyecto**: `npx tsc --noEmit` exit 0; `npx eslint
    src/data/nuevos src/data/articles.ts src/data/paths.ts` exit 0 (6 errores
    `prettier/prettier` preexistentes corregidos con `--fix` en los dos
    ficheros tocados); `npm run build` exit 0 sin avisos `[articles]`/`[paths]`;
    `git diff --check` exit 0.
  - **Entorno**: dev server (8080) y Chrome headless (9222) detenidos al
    terminar; scripts de prueba fuera del repo (`qc-nuevos.mjs`,
    `verify-nuevos.mjs`, `visual-nuevos.mjs`, `shot-mosaico.mjs`).
  - **Pendiente**: revisión visual del usuario; `alt` descriptivo distinto del
    título para los 5 nuevos (hoy = título, convención de los 57) si se quiere
    mejorar accesibilidad de forma transversal.

- **2026-12-22 (sesión S — FASE GH: adaptación técnica a GitHub Pages, solo
  local)**: el sitio queda preparado para publicar en
  `https://norvenxa.github.io/` (raíz) desde `Norvenxa/norvenxa.github.io`,
  conservando `Norvenxa/norvenxa` como repo de desarrollo. **Sin commits, sin
  push, sin despliegues, sin crear repos/secretos, sin tocar Cloudflare/DNS y
  sin instalar dependencias** (regla de AGENTS.md respetada; rama
  `redisenio-norvenxa` intacta sobre `0654f61` + cambios preexistentes).
  - **URL base**: `src/lib/site-url.ts` con `SITE_URL` condicional
    (`VITE_GITHUB_PAGES=true` → `https://norvenxa.github.io`; por defecto →
    Workers respaldo) y helper `pageUrl()` que añade barra final en modo GH;
    12 rutas migradas (48 usos). Verificado: **0 apariciones de
    `workers.dev` ni del host antiguo en `dist/client`**.
  - **Prerender (TanStack Start)**: `base:"/"`, 88 páginas (62 artículos +
    9 categorías + 6 rutas + home + índices + Sobre + 3 legales + `/buscar` +
    `/404`); filtro que excluye `/contacto`, `/sitemap.xml` y paths con
    `?`/`#` (el crawler no decodifica entidades HTML y se colgaba con OOM).
    Inventario final: **86 `index.html` + `404.html` + `.nojekyll`**, sin
    `/contacto`.
  - **404 (la parte más enrevesada)**: tras descartar ruta `/404` real y
    splat `/$` (ambas producían `Invariant failed` o React #418 al hidratar
    `404.html` en URLs desconocidas), se adoptó el **diseño sin ruta**: la
    404 es `notFoundComponent` de `__root.tsx` (`src/components/not-found.tsx`)
    con `head()` condicional por `match.globalNotFound`, y `vite.config.ts`
    pide `pages: [{ path: "/404" }]` para que exista
    `dist/client/404/index.html` (copiado a `404.html` por el script SEO).
    Cualquier URL inexistente resuelve en el navegador como `globalNotFound`
    sobre `__root__` (mismo estado que el HTML prerenderizado) → hidratación
    exacta. El prerenderizador exige respuesta `ok` y `/404` responde 404:
    shim en `src/router.tsx` que, solo con `TSS_PRERENDERING=true`, cambia el
    status a 200 tras `load()` (dev y Workers no definen la variable → 404
    real intacto).
  - **Script SEO** (`scripts/generate-github-pages-seo.mjs`): base
    `https://norvenxa.github.io`, sitemap **84 URLs** (62+9+6+7; excluye
    `/buscar`, `/contacto`, `/404`), `robots.txt` alineado, `404.html` y
    `.nojekyll`. Workflow `.github/workflows/deploy-pages.yml` reescrito:
    solo `workflow_dispatch`, `npm ci` sin fallback, acciones versionadas,
    publica `dist/client` con `NORVENXA_PAGES_TOKEN` en
    `Norvenxa/norvenxa.github.io`, con verificación de artefacto.
  - **Verificación local completa**:
    - `npm run build` (modo GH) exit 0, tsc exit 0, eslint sin errores nuevos
      (solo CRLF/preexistentes ya conocidos).
    - Tests HTTP **54/54 OK** (`gh-http-tests.mjs` contra servidor con
      semántica GH Pages en :8090): 301 con barra, 404 con identidad, sitemap
      84, recursos, `.nojekyll`, canonicals `github.io` con barra final.
    - Revisión visual CDP **OK** (home 15/15 imágenes tras scroll por
      `loading="lazy"`, artículo/categoría/ruta con canonical y JSON-LD,
      `/buscar/` funcional con `?q=`, navegación SPA sin recarga) y **0
      errores de consola reales** — solo queda el log de red 404 del propio
      documento al visitar una URL inexistente, que es el comportamiento
      correcto (GitHub Pages responde igual).
    - Diagnóstico del 404 con build de desarrollo (`build:dev`): confirmado
      que el `Invariant failed` venía de `hydrate()` en modo SPA y el #418 del
      head desalineado; ambos eliminados con el diseño final.
  - **AdSense**: NO se ha introducido nada (ver decisión §3.21).
  - **Caveat para el informe**: Workers y GH Pages conviven → contenido
    duplicado entre hosts hasta decidir el canónico (decisión §3.19).
  - **Entorno**: Chrome headless (9222) y servidor de pruebas (8090)
    activos; scripts de verificación fuera del repo (`gh-server.mjs`,
    `gh-http-tests.mjs`, `gh-visual.mjs`, `gh-debug404.mjs`, `gh-diff404.mjs`).
  - **Pendiente (requiere autorización expresa)**: crear
    `Norvenxa/norvenxa.github.io`, configurar `NORVENXA_PAGES_TOKEN`, ejecutar
    el workflow manual y revisar el sitio publicado; decisión sobre el host
    canónico; AdSense cuando se autorice.

- **2026-12-23 (sesión T — FASE GH: fix conflicto de dependencias zod para
  npm ci en GitHub Actions)**: se identificó que `@tanstack/zod-adapter@1.167.0`
  exige `zod ^3.23.8` pero el proyecto usa `zod ^4.4.3`, bloqueando `npm ci`
  con ERESOLVE.
  - **Commit `b277ce6`** en `redisenio-norvenxa`, 4 ficheros, push a
    `origin/redisenio-norvenxa` (upstream configurado).
  - **Cambios**:
    - Eliminada `@tanstack/zod-adapter` de `package.json` y
      `package-lock.json`.
    - `src/routes/buscar.tsx`: `zodValidator`/`fallback` migrados a Zod 4
      nativo (`validateSearch: (search) => searchSchema.parse(search)`,
      `.default()` en lugar de `fallback()`).
    - `src/components/not-found.tsx`: `<Link to="/buscar">` añade
      `search={{ q: "", tag: "", page: 1 }}`.
  - **Verificaciones**: `npm ci --no-audit --no-fund` exit 0 (466 packages);
    `tsc --noEmit` exit 0; `npm run build` exit 0; build GH Pages con
    `VITE_GITHUB_PAGES=true` verde (88 páginas prerenderizadas, incluido
    `/404`); script SEO: sitemap 84 URLs, `404.html`, `.nojekyll`;
    inventario: 86 `index.html` + `404.html` + `.nojekyll`, sin `/contacto`;
    `git diff --check` sin errores reales; sin secretos ni credenciales
    expuestos.
  - **Workflow activado**: el push a `redisenio-norvenxa` activa GitHub Actions
    (trigger `push: branches: [redisenio-norvenxa]`), que debería construir y
    publicar en `Norvenxa/norvenxa.github.io` rama `gh-pages`.

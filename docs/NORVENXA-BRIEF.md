# NORVENXA — Brief de proyecto (memoria permanente)

> **Documento de referencia.** Toda decisión estratégica, editorial o técnica
> sobre la reconstrucción de NORVENXA queda documentada aquí. Léelo completo
> antes de retomar el trabajo. El estado de avance concreto vive en
> `docs/NORVENXA-PROGRESS.md`.

Última revisión: 2026-11-01 · Rama de trabajo: `redisenio-norvenxa`

---

## 1. Visión del proyecto

NORVENXA es una **plataforma educativa de informática y tecnología en español,
dirigida a personas principiantes**. No es un blog ni un medio de noticias: es
una **biblioteca de conocimiento tecnológico** organizada, navegable y
confiable, donde cualquiera puede empezar desde cero, entender cómo funciona la
informática, descubrir las profesiones del sector y comprender las tecnologías
modernas (la IA como pilar principal).

**Filosofía del proyecto:**

> «Entiende la tecnología desde cero. Aprende, descubre y construye tu futuro
> digital»

Tono: profesionalidad, claridad, rigor, conocimiento. Sin humo. Explicar los
términos técnicos la primera vez que aparecen, usar ejemplos cotidianos y
comparaciones comprensibles, y nunca dar por supuesto conocimiento previo.

---

## 2. Reglas de seguridad y de trabajo

Estas reglas están vigentes y se respetan SIEMPRE:

1. Rama de trabajo exclusiva: **`redisenio-norvenxa`** (creada desde
   `github-pages-test` @ `0654f61`).
2. **Trabajo exclusivamente en local.** No ejecutar despliegues, no hacer
   `push`, no hacer commits (la aprobación de commit es siempre del usuario).
3. La web de producción en Cloudflare
   (`https://norvenxa.norvenxa.workers.dev`) **permanece intacta como
   respaldo** hasta que el usuario apruebe la nueva versión.
4. No eliminar ni modificar el Worker de producción, la cuenta de Cloudflare ni
   sus configuraciones.
5. No modificar ni eliminar `.github/workflows/deploy-pages.yml`.
6. No comprar dominios ni contratar servicios. No tocar contraseñas, tokens ni
   credenciales.
7. No reescribir el historial de git (restricción del bloque Lovable de
   `AGENTS.md`).
8. Cuarentena de producción: nunca debe aparecer el host antiguo
   `norvenxa-norvenxa.norvenxa.workers.dev` en el código final. Está detrás de
   Cloudflare Access (no público).

### Cómo se trabaja

- Por **lotes de 3 a 5 artículos** (FASE C), con revisión de extensión y calidad
  de cada uno antes de marcarlo terminado.
- Al terminar cada lote: **actualizar `docs/NORVENXA-PROGRESS.md`** con los
  artículos completados, sus palabras reales y las decisiones tomadas.
- Antes de retomar trabajo: **leer estos dos documentos** y el estado de git.
- No marcar un artículo como terminado hasta comprobar su contenido y
  extensión (recuento real de palabras ≥ 800).
- Si se agotan límites técnicos o de contexto: dejar el estado exacto reflejado
  en `docs/NORVENXA-PROGRESS.md` para retomar sin pérdida.

---

## 3. Taxonomía: las 9 categorías

Estructura definitiva de la biblioteca. No forzar un artículo dentro de una
categoría a la que no corresponde.

| # | Categoría | Slug | Alcance |
|---|---|---|---|
| 1 | Inteligencia Artificial | `inteligencia-artificial` | Fundamentos, ML/deep learning, LLM, ChatGPT y asistentes, generación de imágenes/vídeo/audio, agentes, automatización, RAG y MCP, modelos abiertos y ejecución local, IA para programar, hardware para IA, privacidad/seguridad/limitaciones, herramientas modernas |
| 2 | Programación | `programacion` | Lenguajes, desarrollo web, APIs, bases de datos, frameworks, Git/GitHub, programación asistida por IA |
| 3 | Ciberseguridad | `ciberseguridad` | Seguridad, malware, ransomware, phishing, cifrado, redes seguras, hacking ético, pentesting, protección digital |
| 4 | Redes y servidores | `redes-y-servidores` | Internet, IP, DNS, routers, switches, servidores, VPN, cloud, hosting, CDN, arquitectura de redes |
| 5 | Hardware | `hardware` | CPU, GPU, RAM, almacenamiento, placas base, componentes, montaje, hardware para IA |
| 6 | Informática básica | `informatica-basica` | Conceptos fundamentales desde cero: ordenadores, SO, archivos, software, hardware y vocabulario esencial |
| 7 | Profesiones Tech | `profesiones-tech` | Qué hace cada profesional, qué conocimientos necesita, cómo es su día a día, estudios y cómo empezar: técnico de sistemas, admin de sistemas, técnico de redes, analista de ciberseguridad, pentester, ingeniero cloud, desarrollador, DevOps, ingeniero de IA, analista de datos |
| 8 | Tecnología emergente | `tecnologia-emergente` | Computación cuántica, robótica, VR/AR, IoT, nuevas redes, automatización, nuevas arquitecturas |
| 9 | Vida digital | `vida-digital` | Herramientas digitales, navegadores, dispositivos, privacidad, productividad, seguridad cotidiana, tecnología de uso diario |

Nota: como el sitio no estaba indexado (canonical en producción roto), el
cambio de URLs de categoría no requiere 301. Los 57 slugs de artículo **no
cambian**: se conservan todos.

---

## 4. Modelo editorial del artículo

Fichero por artículo: `src/data/rewritten/<slug>.ts` que exporta un
`ArticleSeed` (ver `src/data/types.ts`). El ensamblador (`src/data/articles.ts`)
le da prioridad sobre el seed legado mientras se conserva la URL.

### Reglas obligatorias para los 57 artículos

> Nota (FASE E2, 2026-12-21): con los 5 artículos nuevos de «Informática básica»
> la biblioteca tiene **62 artículos**. Las reglas de esta sección les aplican
> igual, salvo «slugs siempre conservados» (que protege los URLs legados) y
> «reescritura completa» (los nuevos se escriben desde cero igualmente). Ficheros
> nuevos en `src/data/nuevos/`, registrados en `nuevos/index.ts`.

- **Reescritura completa desde cero**: no ampliaciones ni retoques del texto actual.
- **800–1.000 palabras reales de contenido** (objetivo de redacción: 850–950
  para dejar margen). No cuentan título, metadatos, menús, enlaces relacionados
  ni navegación. Sin párrafos de relleno.
- Explicar desde cero; definir cada término técnico la primera vez; ejemplos
  cotidianos; cómo funcionan realmente las tecnologías; aplicaciones reales;
  responder a las dudas típicas de principiantes; conclusión que resuma;
  recomendar artículos relacionados cuando aporte valor.
- Estructura adaptable (no idéntica en los 57): introducción → qué es y para qué
  sirve → cómo funciona → ejemplos prácticos → aplicaciones reales →
  ventajas/limitaciones/riesgos → preguntas frecuentes (como `###`) → conclusión.
- **Metadescripción específica por artículo** (120–155 caracteres, sin cortar
  a mitad de palabra).
- Slugs **siempre conservados**; cambio de slug solo por justificación concreta y con 301.
- No eliminar artículos sin justificación concreta (dark: fusiones posibles solo
  con 301 y justificación documentada).

### Bloques de contenido admitidos por el renderer

- `## ` → h2 · `### ` → h3 · `- ` → lista con viñetas · `N. ` → lista numerada
- texto normal → párrafo. Preguntas frecuentes: `### ¿Pregunta?` + párrafo respuesta.

### Criterios de rigor

- No inventar estadísticas, fuentes, experiencias personales, certificaciones
  ni salarios. No copiar de otras páginas. No presentar opiniones como hechos.
- Consultar documentación oficial cuando haga falta y enlazar fuentes fiables
  que aporten valor.
- Verificar herramientas, modelos de IA, precios, versiones y tecnologías
  actuales; la sección de IA debe reflejar el estado real de 2026.
- `date` / `updatedDate` del seed: **solo fechas reales y publicadas**. Si no
  puede verificarse, dejar vacío (la UI no muestra fecha). No inventar fechas
  retroactivas ni durante la edición local.
- Autores: sin autores ni biografías ficticias. Identificación editorial
  colectiva: `author: "NORVENXA"`.
- `readingMinutes` se **calcula** del recuento real de palabras
  (`src/lib/reading.ts`, 200 palabras/min).

### Prioridad inicial (lote 1 dirigido por el usuario)

1. `que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software`
2. `como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos`
3. `contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes`
4. `diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica`
5. `el-fin-de-las-contrasenas-passkeys-en-la-vida-real`
6. `ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna`
7. `como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos`
8. `como-escribir-codigo-legible-10-principios-que-si-importan`
9. `como-funciona-realmente-un-cdn-moderno`

Después, los 48 restantes por prioridad editorial (asignación en PROGRESS).
Ningún artículo se abandona por ser técnico: se reencuadra para principiantes.

---

## 5. Experiencia de usuario e identidad

- Conservar identidad visual, logotipo, imágenes útiles y elementos de marca.
- Página principal educativa y clara; categorías ordenadas; buscador funcional;
  artículos legibles; jerarquía visual; responsive; carga rápida.
- **Rutas de aprendizaje** (FASE B, implementada): página
  `/rutas-de-aprendizaje` + 6 rutas de detalle en
  `/rutas-de-aprendizaje/<slug>`: `aprender-informatica-desde-cero`,
  `introduccion-a-la-inteligencia-artificial`, `empezar-en-ciberseguridad`,
  `aprender-redes-y-servidores`, `empezar-en-programacion`,
  `descubrir-las-profesiones-tecnologicas`. Datos en `src/data/paths.ts`;
  solo slugs reales; los huecos se declaran en `missing` de cada ruta y se
  muestran como «previstos, aún no publicados».
- Referencia de organización: biblioteca muy navegable y completa, pero con
  diseño propio para principiantes (no copiar la interfaz de GitHub).

---

## 6. Reglas técnicas y SEO

### URLs y canonical

- Constante única **`SITE_URL`** en `src/lib/site-url.ts`, valor público previsto:
  `https://norvenxa.norvenxa.workers.dev`.
- Canonical **absoluto** en: home, artículos, categorías, sobre, contacto,
  buscar y las tres páginas legales. Debe coincidir con la URL pública servida.
- `/buscar`: canonical absoluto + `noindex, follow`.
- Prohibido que quede `norvenxa-norvenxa.norvenxa.workers.dev` en el código.

### Páginas legales

- Cada una (aviso legal, privacidad, cookies) con su propio `head()`: título,
  descripción y canonical.
- **No inventar** datos del titular, direcciones, emails ni información
  empresarial. Datos legales pendientes de que el usuario los facilite
  (apuntados en PROGRESS).

### Sitemap y robots.txt

- Dominio público correcto; incluir artículos, categorías válidas y las tres
  páginas legales; excluir `/buscar`.
- `lastmod` solo con fechas reales (`updatedDate`/`date` presentes). Nunca
  inventar fechas de modificación.

### Datos estructurados

- `Article` (con `mainEntityOfPage`, `dateModified` solo si hay fecha real,
  publisher `Organization` con logotipo real), `Organization`, `WebSite` (con
  `SearchAction` al buscador interno), `BreadcrumbList` en artículos y categorías.
- Sin personas ni perfiles ficticios. Datos estructurados coherentes con lo que
  existe en la página.

### Otros

- Corregir el separador duplicado («Norvenxa · ·») en artículos.
- Fechas solo si son reales; tiempo de lectura calculado, no maquillado.
- og:image en la home (URL absoluta a una imagen real).
- Footer con las **9** categorías (sin `slice`).
- Revisar enlaces internos y rutas; sin rutas rotas.

---

## 7. Despliegue (mundo tras la aprobación)

- Plataforma pública prevista: **Cloudflare Workers** (por ahora
  `*.workers.dev`; un S3/dominio propio es decisión futura del usuario).
- GitHub Pages **no** forma parte de la estrategia pública: el workflow queda
  intacto pero sin uso (no está conectado a `main`). Recordar que el build
  local con `VITE_GITHUB_PAGES=true` produce canonicals a
  `norvenxa.github.io/norvenxa`, inexistente hoy.
- El Worker antiguo `norvenxa-norvenxa…` está tras Cloudflare Access y con
  `noindex`: no es espejo público ni debe llegar a serlo.

## 8. Monetización futura (Google AdSense) — requisitos identificados, en pausa

No insertar anuncios, no solicitar AdSense, no pagos, no CMP ni servicios sin
revisión del usuario. Requisitos identificados para el futuro:

- Contenido de calidad (los 57 reescritos, 800–1.000 palabras).
- Páginas legales completas (con datos reales del titular).
- Dominio propio (por decidir).
- Consentimiento de cookies compatible con el EEE (CMP a revisar juntos).
- Contacto funcional y datos reales.
- Experiencia de usuario adecuada.

La monetización nunca debe perjudicar la experiencia educativa.

---

## 9. Arquitectura de datos vigente

- `src/data/types.ts` — `Category`, `ArticleSeed`, `Article` (modelo documentado).
- `src/data/categories.ts` — las 9 categorías.
- `src/data/seeds-legacy.ts` — **fichero legado**: copia íntegra de los 57 seeds
  originales (commit 0654f61). Solo expone `LEGACY_SEEDS`. No editar sus
  contenidos; sus fechas fabricadas se ignoran.
- `src/data/covers.ts` — pool de portadas Unsplash + `coverFor()`.
- `src/data/rewritten/<slug>.ts` — reescrituras completas (la carpeta marca el
  progreso); `src/data/rewritten/index.ts` agrega el registro.
- `src/data/articles.ts` — ensamblador: legacy + remap de categorías +
  override de reescrituras; `countWords`/`readingMinutes`/`toMetaDescription`
  desde `src/lib/reading.ts`; guardas de slugs duplicados y categorías válidas.
- Mapeo de categorías (legacy → nueva) y excepciones por slug: ver
  `SLUG_CATEGORY_REMAP` en `articles.ts`.

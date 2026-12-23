// Ensamblaje de la biblioteca NORVENXA.
//
// 1. Los 57 artículos heredan título, contenido y slug de `seeds-legacy.ts`.
//    El slug se recalcula con la MISMA función que la web original, de modo
//    que ninguna URL cambia.
// 2. El mapa de categorías traslada cada artículo a la nueva taxonomía educativa.
// 3. Cuando un artículo está reescrito en `rewritten/`, prevalece esa versión:
//    mismo slug, contenido educativo nuevo (800–1.000 palabras).
// 4. Los artículos NUEVOS (que no existían en el legado) se añaden al final
//    desde `nuevos/index.ts` (FASE E): conservan el orden del resto y no
//    alteran los 57 slugs existentes.
//
// Fechas: los seeds legados llevaban fechas fabricadas; por eso NO se copian.
// Solo se publicará una fecha cuando exista una publicación/actualización real.

import { LEGACY_SEEDS } from "./seeds-legacy";
import { REWRITTEN } from "./rewritten";
import { NUEVOS_SEEDS } from "./nuevos";
import { CATEGORIES, getCategory } from "./categories";
import { coverFor, poolKeyForCategory } from "./covers";
import { countWords, estimateReadingMinutes, toMetaDescription } from "../lib/reading";
import type { Article, ArticleSeed } from "./types";

type LegacySeed = {
  title: string;
  category: string;
  tags: string[];
  intro: string;
  points: [string, string][];
  conclusion: string;
};

// Normalizador idéntico al original para conservar el 100% de las slugs.
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

// Categoría antigua (por nombre) → categoría nueva (por slug).
const OLD_CATEGORY_MAP: Record<string, string> = {
  "Inteligencia Artificial": "inteligencia-artificial",
  Ciberseguridad: "ciberseguridad",
  Desarrollo: "programacion",
  Cloud: "redes-y-servidores",
  Hardware: "hardware",
  Gadgets: "vida-digital",
  Blockchain: "tecnologia-emergente",
  "Ciencia y Futuro": "tecnologia-emergente",
};

// Excepciones: artículos cuya categoría educativa final no coincide con la
// masiva de su taxonomía antigua. Una vez reescrito, el seed lleva su categoría.
const SLUG_CATEGORY_REMAP: Record<string, string> = {
  "seo-en-la-era-de-la-ia-que-cambia-y-que-sigue-igual": "profesiones-tech",
  "observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan": "profesiones-tech",
  "devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final": "profesiones-tech",
  "diseno-de-sistemas-como-prepararse-para-una-entrevista-tecnica-senior": "profesiones-tech",
  "el-sdk-que-cambio-mi-productividad-por-que-merece-la-pena-pagar-herramientas": "vida-digital",
  "el-backend-perfecto-para-un-side-project-en-2026": "programacion",
  "automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy": "inteligencia-artificial",
  "realidad-mixta-apple-vision-quest-y-la-promesa-aun-por-cumplir": "tecnologia-emergente",
  "5g-6g-y-la-red-del-futuro-que-llega-y-cuando": "redes-y-servidores",
  "green-it-como-hacer-que-tu-app-consuma-menos-y-contamine-menos": "tecnologia-emergente",
  "el-renacer-del-correo-electronico-fastmail-hey-y-la-vuelta-a-lo-simple": "vida-digital",
};

const AUTHOR = "NORVENXA";

function resolveCategory(
  slug: string,
  oldCategoryName: string,
  newSlugFromSeed: string | undefined,
): string {
  const resolved =
    newSlugFromSeed ??
    SLUG_CATEGORY_REMAP[slug] ??
    OLD_CATEGORY_MAP[oldCategoryName] ??
    "informatica-basica";
  if (!getCategory(resolved)) {
    console.warn(`[articles] categoría desconocida para "${slug}" → "${resolved}"`);
    return "informatica-basica";
  }
  return resolved;
}

function contentFromLegacy(s: LegacySeed): string[] {
  const blocks: string[] = [s.intro];
  for (const [h, p] of s.points) {
    blocks.push(`## ${h}`, p);
  }
  blocks.push("## Conclusión", s.conclusion);
  return blocks;
}

/** Convierte un seed legado en artículo (sin fecha, sin autor ficticio). */
function fromLegacy(s: LegacySeed): Article {
  const slug = slugify(s.title);
  const seed = REWRITTEN[slug];
  if (seed) return fromSeed(seed, slug);

  const content = contentFromLegacy(s);
  const categorySlug = resolveCategory(slug, s.category, undefined);
  const category = getCategory(categorySlug)?.name ?? categorySlug;
  return {
    slug,
    title: s.title,
    description: toMetaDescription(s.intro),
    categorySlug,
    category,
    author: AUTHOR,
    tags: s.tags,
    cover: coverFor(undefined, poolKeyForCategory(categorySlug), s.title),
    content,
    wordCount: countWords(content),
    readingMinutes: estimateReadingMinutes(content),
    rewritten: false,
  };
}

/** Convierte un seed reescrito en artículo final. El slug siempre se respeta. */
function fromSeed(seed: ArticleSeed, slug: string): Article {
  const categorySlug = resolveCategory(slug, "", seed.categorySlug);
  const category = getCategory(categorySlug)?.name ?? categorySlug;
  return {
    ...seed,
    slug,
    categorySlug,
    category,
    cover: coverFor(seed.cover, poolKeyForCategory(categorySlug), seed.title),
    author: AUTHOR,
    wordCount: countWords(seed.content),
    readingMinutes: estimateReadingMinutes(seed.content),
    rewritten: true,
  };
}

/**
 * Convierte un seed nuevo (no legado) en artículo final. El slug del seed se
 * respeta literalmente: son URLs creadas en FASE E, ajenas al `slugify` legado.
 * Su contenido ya está en el formato educativo nuevo, igual que las
 * reescrituras, pero NO entran en el registro `REWRITTEN` (que cuenta las 57
 * reescrituras de artículos heredados).
 */
function fromNew(seed: ArticleSeed): Article {
  const categorySlug = resolveCategory(seed.slug, "", seed.categorySlug);
  const category = getCategory(categorySlug)?.name ?? categorySlug;
  return {
    ...seed,
    slug: seed.slug,
    categorySlug,
    category,
    cover: coverFor(seed.cover, poolKeyForCategory(categorySlug), seed.title),
    author: AUTHOR,
    wordCount: countWords(seed.content),
    readingMinutes: estimateReadingMinutes(seed.content),
    rewritten: true,
  };
}

// Primero los 57 heredados (el orden no cambia: `ARTICLES[0]` sigue siendo el
// artículo destacado de la portada); después los artículos nuevos.
export const ARTICLES: Article[] = [...LEGACY_SEEDS.map(fromLegacy), ...NUEVOS_SEEDS.map(fromNew)];

// Guardas de consistencia (avisos en consola; no rompen el build).
const slugs = new Set<string>();
for (const a of ARTICLES) {
  if (slugs.has(a.slug)) console.warn(`[articles] slug duplicado: ${a.slug}`);
  slugs.add(a.slug);
}
const knownCategories = new Set(CATEGORIES.map((c) => c.slug));
for (const a of ARTICLES) {
  if (!knownCategories.has(a.categorySlug)) {
    console.warn(`[articles] categoría no definida: ${a.slug} → ${a.categorySlug}`);
  }
}

// Guardas de enlaces internos inline: `articulo:` y `categoria:` deben apuntar
// a contenido que existe (si no, el renderizador lo degrada a texto plano; aquí
// se avisa para corregir la fuente).
const INTERNAL_LINK_RE = /\[([^\]]+)\]\(((?:articulo|categoria):[a-z0-9-]+)\)/g;
for (const a of ARTICLES) {
  const text = a.content.join("\n");
  for (const m of text.matchAll(INTERNAL_LINK_RE)) {
    const [, , target] = m;
    const scheme = target.split(":")[0] as "articulo" | "categoria";
    const slug = target.slice(scheme.length + 1);
    const ok = scheme === "articulo" ? getArticle(slug) !== undefined : knownCategories.has(slug);
    if (!ok) console.warn(`[articles] enlace interno roto en "${a.slug}": ${target}`);
  }
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function byCategory(categorySlug: string): Article[] {
  return ARTICLES.filter((a) => a.categorySlug === categorySlug);
}

/** Relacionados: misma categoría primero; se completa por solape de etiquetas. */
export function getRelated(slug: string, limit = 3): Article[] {
  const current = getArticle(slug);
  if (!current) return [];
  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== slug && a.categorySlug === current.categorySlug,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const seen = new Set(sameCategory.map((a) => a.slug));
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));
  const extra = ARTICLES.filter((a) => {
    if (a.slug === slug || seen.has(a.slug)) return false;
    return a.tags.some((t) => currentTags.has(t.toLowerCase()));
  });
  return [...sameCategory, ...extra].slice(0, limit);
}

export { CATEGORIES };

// Tipos re-exportados para los consumidores de la capa de datos.
export type { Article, ArticleSeed } from "./types";

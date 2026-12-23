import type { ArticleSeed } from "../types";
import { queEsUnOrdenador } from "./que-es-un-ordenador-y-como-funciona";
import { sistemaOperativo } from "./que-es-un-sistema-operativo";
import { archivosCarpetas } from "./archivos-carpetas-y-extensiones";
import { hardwareSoftware } from "./hardware-y-software-diferencias";
import { bitsYBytes } from "./bits-y-bytes-como-funciona-la-informacion-digital";

/**
 * Artículos NUEVOS de la biblioteca NORVENXA (FASE E, 2026-12-21).
 *
 * A diferencia de `src/data/rewritten/` (que sustituye seeds legados
 * manteniendo la URL), estos artículos no existían en `seeds-legacy.ts`:
 * se añaden al final de `ARTICLES` desde `src/data/articles.ts`. El
 * ensamblador les aplica las mismas guardas (categoría válida, sin slugs
 * duplicados, sin enlaces internos rotos) que al resto.
 *
 * Reglas editoriales iguales que en FASE C: 800–1.000 palabras visibles,
 * metadescription de 120–155 caracteres, sin fechas ni autores inventados,
 * bloques admitidos por el renderizador (## / ### / - / N. / párrafo).
 */
export const NUEVOS_SEEDS: ArticleSeed[] = [
  queEsUnOrdenador(),
  sistemaOperativo(),
  archivosCarpetas(),
  hardwareSoftware(),
  bitsYBytes(),
];

export const NUEVOS_COUNT = NUEVOS_SEEDS.length;

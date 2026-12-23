// Utilidades de lectura honestas: el tiempo se calcula a partir de las palabras
// reales del contenido del artículo, no a partir de un número ajustado a mano.

const WORD_RE = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;
const WORDS_PER_MINUTE = 200; // velocidad media de lectura en español

export function countWords(content: readonly string[]): number {
  return content
    .join("\n")
    .replace(/^#{2,3}\s+/gm, "")
    .replace(/^[-•]\s+/gm, "")
    .match(WORD_RE)?.length ?? 0;
}

export function estimateReadingMinutes(content: readonly string[]): number {
  const minutes = Math.round(countWords(content) / WORDS_PER_MINUTE);
  return Math.max(1, minutes);
}

/** Trunca una descripción a un tamaño seguro para la meta description. */
export function toMetaDescription(description: string, max = 155): string {
  const trimmed = description.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1).trimEnd()}…`;
}

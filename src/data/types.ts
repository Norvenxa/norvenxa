// Modelo de datos de la biblioteca NORVENXA.
//
// Reglas editoriales:
// - `date` y `updatedDate` SOLO se rellenan con fechas reales publicadas.
//   Si no hay una fecha verificada, el campo queda vacío y la UI no muestra fecha.
// - `author` es siempre "NORVENXA": identificación editorial colectiva.
//   No se atribuyen autores ni biografías ficticias.

export type Category = {
  name: string;
  slug: string;
  description: string;
};

export type ArticleSeed = {
  slug: string;
  title: string;
  /** Metadescripción pensada para buscadores (120–155 caracteres aprox). */
  description: string;
  categorySlug: string;
  tags: string[];
  /** Portada absoluta. Si falta, se asigna del pool por categoría. */
  cover?: string;
  /** Solo fechas reales verificadas (ISO 8601). Vacío = no mostrar. */
  date?: string;
  updatedDate?: string;
  /**
   * Bloques de contenido:
   * - "## " → h2, "### " → h3
   * - "- " → elemento de lista (se agrupan en <ul>)
   * - "N. " → elemento de lista numerada
   * - texto normal → párrafo
   */
  content: string[];
};

export type Article = ArticleSeed & {
  category: string;
  author: string;
  wordCount: number;
  readingMinutes: number;
  /** true cuando el artículo ya ha sido reescrito con el enfoque educativo nuevo. */
  rewritten: boolean;
};

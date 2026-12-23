import type { Category } from "./types";

// Taxonomía educativa de la biblioteca NORVENXA (9 categorías).
// Las URLs de categoría cambian respecto a la taxonomía antigua; no requiere
// 301 porque el sitio no estaba indexado (canonical en producción roto).
// Si algún día se indexa la taxonomía antigua, revisar migraciones antes de borrar rutas.
export const CATEGORIES: Category[] = [
  {
    name: "Inteligencia Artificial",
    slug: "inteligencia-artificial",
    description:
      "Cómo funciona la IA: modelos de lenguaje, agentes, generación de imágenes, herramientas prácticas y sus límites reales, explicados desde cero.",
  },
  {
    name: "Programación",
    slug: "programacion",
    description:
      "Lenguajes, lógica, frameworks, APIs, bases de datos y buenas prácticas para empezar a programar sin perderte.",
  },
  {
    name: "Ciberseguridad",
    slug: "ciberseguridad",
    description:
      "Amenazas reales y defensas cotidianas: contraseñas, malware, cifrado, phishing y cómo proteger tus datos paso a paso.",
  },
  {
    name: "Redes y servidores",
    slug: "redes-y-servidores",
    description:
      "Cómo funciona Internet: IP, DNS, routers, servidores, VPN, cloud y CDN, explicados con ejemplos de la vida diaria.",
  },
  {
    name: "Hardware",
    slug: "hardware",
    description:
      "Qué hay dentro de un ordenador: CPU, GPU, RAM, almacenamiento y cómo elegir piezas con criterio.",
  },
  {
    name: "Informática básica",
    slug: "informatica-basica",
    description:
      "Fundamentos para personas que parten de cero: sistemas, archivos, software y el vocabulario esencial de la informática.",
  },
  {
    name: "Profesiones Tech",
    slug: "profesiones-tech",
    description:
      "Qué hace realmente cada profesional del sector, qué necesita saber y cómo iniciar tu camino desde cero.",
  },
  {
    name: "Tecnología emergente",
    slug: "tecnologia-emergente",
    description:
      "Computación cuántica, robótica, IoT y demás tecnologías que están llegando: qué es real y qué es marketing.",
  },
  {
    name: "Vida digital",
    slug: "vida-digital",
    description:
      "Dispositivos, navegadores, privacidad y productividad: hacer un mejor uso de la tecnología en tu día a día.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

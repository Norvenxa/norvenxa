import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Distingue explícitamente la guía oficial de
 * Google (consultada 2026-11-28) de las hipótesis del sector. No promete
 * posicionamiento ni inventa factores de ranking.
 */
export const seoIA = (): ArticleSeed => ({
  slug: "seo-en-la-era-de-la-ia-que-cambia-y-que-sigue-igual",
  title: "SEO en la era de la IA: qué cambia y qué sigue igual",
  description:
    "Cómo funcionan el rastreo, la indexación y el posicionamiento, qué cambia con la IA generativa y qué dice Google frente a las hipótesis del sector.",
  categorySlug: "profesiones-tech",
  tags: ["SEO", "Inteligencia artificial", "Buscadores"],
  content: [
    // --- intro ---
    "El SEO cambió de forma de hablar, no de fondo. Durante años consistió en aparecer en una lista de enlaces azules; hoy muchas respuestas se generan con IA. Eso asusta a algunas webs pequeñas, pero la base sigue siendo la misma: contenido útil, rastreable y bien estructurado. Este artículo separa lo que Google confirma de lo que solo es una hipótesis del sector.",
    // --- qué es ---
    "## Qué es el SEO",
    "SEO (search engine optimization) es el conjunto de prácticas para que una página sea encontrada y comprendida por los buscadores. No consiste en engañar al algoritmo, sino en facilitar que el contenido correcto llegue a la persona correcta. Incluye contenido, técnica, experiencia de usuario y reputación.",
    // --- buscador ---
    "## Rastreo, indexación y posicionamiento",
    "Un buscador hace tres cosas. Primero, rastrea: un programa llamado crawler descubre URLs siguiendo enlaces y las descarga. Después, indexa: analiza el contenido, lo guarda y lo asocia a temas. Por último, ordena: cuando alguien busca, calcula qué páginas responden mejor. Cada fase tiene reglas: un robots.txt puede bloquear el rastreo, una página con errores puede no indexarse y el orden depende de muchos factores que no se publican completos.",
    // --- cambia ---
    "## Qué cambia con la IA generativa",
    "Los motores generativos añaden una capa: en lugar de mostrar solo enlaces, redactan una respuesta y citan fuentes. Eso reduce clics en algunas consultas y aumenta la importancia de ser citado. Pero no sustituye al buscador clásico: sigue habiendo rastreo, índice y selección de fuentes. La diferencia es que el usuario puede obtener el resumen sin visitar la página.",
    // --- oficial ---
    "## Lo que Google dice oficialmente",
    "Google mantiene una guía sobre funciones de IA. En ella afirma que no hay requisitos adicionales para aparecer en AI Overviews o AI Mode, ni optimizaciones especiales. La página debe estar indexada y ser elegible para mostrarse como fragmento. No hacen falta archivos «AI text» ni un schema especial. También aclara que Google-Extended controla el uso del contenido para entrenamiento y grounding en otros sistemas de Google, no la presencia en Search.",
    // --- igual ---
    "## Lo que sigue igual",
    "Siguen aplicando los fundamentos: contenido original y útil, títulos claros, enlaces internos coherentes, buena velocidad, diseño móvil y datos estructurados cuando aportan contexto. Un artículo que responde bien a una pregunta real tiene más probabilidad de ser citado que uno escrito para rellenar palabras clave. La experiencia de la persona que lee no es un adorno.",
    // --- hipótesis ---
    "## Lo que es hipótesis o tendencia",
    "Hay prácticas que el sector discute sin confirmación oficial. Publicar un archivo llms.txt es una propuesta de la industria, no un estándar de Google. Marcar el contenido como «generado por IA» no es un requisito. Y no existe una fórmula pública para «optimizar para ChatGPT». Trata estas ideas como experimentos, no como verdades.",
    // --- estructurar ---
    "## Cómo estructurar un artículo",
    "Un texto legible tiene una introducción que plantea el problema, secciones con subtítulos descriptivos, ejemplos y una conclusión. Usa listas cuando enumeras pasos y párrafos cortos cuando explicas. Incluye preguntas frecuentes solo si responden dudas reales. Los enlaces internos deben llevar a contenido relacionado, no a cualquier página. Y el título debe describir el contenido sin prometer más de lo que hay.",
    // --- técnico ---
    "## SEO técnico, metadatos y datos estructurados",
    "El SEO técnico cuida lo que el lector no ve. Un canonical correcto evita duplicados; un sitemap ayuda a descubrir URLs; los metadatos describen la página en los resultados; los datos estructurados, como Article o FAQPage, ayudan a entender el contenido. Nada de eso garantiza posiciones, pero los errores sí pueden impedir que una página se indexe bien. Un CDN y una buena caché también influyen en la experiencia.",
    // --- pequeñas ---
    "## Qué puede hacer una web pequeña",
    "Una web pequeña puede competir en nichos concretos. Le conviene especializarse, responder preguntas con profundidad y mantener una estructura clara. No necesita imitar a los grandes medios: necesita ser la mejor respuesta para un tema acotado. Antes de escribir, comprueba si la pregunta ya está respondida en tu web; si lo está, mejora esa página en lugar de crear otra. La constancia y la actualización honesta valen más que los trucos.",
    // --- errores ---
    "## Errores frecuentes",
    "- Publicar por publicar, sin responder a una pregunta concreta.",
    "- Copiar textos de otros sin aportar nada nuevo.",
    "- Llenar los metadatos de palabras clave repetidas.",
    "- Cambiar URLs sin redirecciones ni canonical.",
    "- Prometer en el título algo que el artículo no desarrolla.",
    // --- faq ---
    "### ¿Tengo que escribir para la IA?",
    "Escribe para personas y para que una máquina pueda entender el texto: títulos claros, estructura lógica y respuestas directas. Eso sirve tanto a un lector como a un buscador.",
    "### ¿Los datos estructurados mejoran el posicionamiento?",
    "No hay garantía. Ayudan a que el buscador entienda el contenido y pueden habilitar presentaciones enriquecidas, pero no sustituyen a un buen contenido.",
    "### ¿Desaparecerán los clics?",
    "Algunas consultas se resolverán sin visita. Otras seguirán necesitando profundidad, comparación o confianza en una fuente concreta. La clave es ser esa fuente.",
    // --- conclusión ---
    "## En conclusión",
    "La IA cambia la interfaz, no las reglas básicas: contenido útil, técnica limpia y honestidad. Desconfía de quien prometa posiciones garantizadas. Para ampliar: [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno), [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software) y [cómo escribir código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan).",
  ],
});

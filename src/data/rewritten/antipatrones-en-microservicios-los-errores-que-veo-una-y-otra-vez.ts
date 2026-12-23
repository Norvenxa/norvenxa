import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Se evita el «yo» del título original: los errores
 * se presentan como patrones conocidos, no como experiencias inventadas.
 * Sin estadísticas ni estudios no verificables.
 */
export const antipatronesMicroservicios = (): ArticleSeed => ({
  slug: "antipatrones-en-microservicios-los-errores-que-veo-una-y-otra-vez",
  title: "Antipatrones en microservicios: los errores que se repiten una y otra vez",
  description:
    "Qué es un microservicio, qué antipatrones aparecen al descomponer un sistema y cómo evitar el monolito distribuido, la base compartida y los reintentos.",
  categorySlug: "programacion",
  tags: ["Microservicios", "Arquitectura", "Backend"],
  content: [
    // --- intro ---
    "Los microservicios prometen equipos autónomos y despliegues pequeños. También multiplican las formas de equivocarse. Muchos de los problemas que aparecen en producción no son fallos exóticos: son patrones que se repiten porque parecen una buena idea al principio. Este artículo recorre los más comunes y explica cómo detectarlos.",
    // --- qué es ---
    "## Qué es un microservicio y qué es un antipatrón",
    "Un microservicio es un servicio pequeño con una responsabilidad concreta que se despliega de forma independiente y se comunica por red. Un antipatrón es una solución que parece razonable pero produce más coste que beneficio. No todo servicio pequeño es un microservicio, y no todo monolito es un error. La arquitectura empieza por el problema, no por la moda.",
    // --- distribuido ---
    "## El monolito distribuido",
    "Es el antipatrón más caro: el sistema está partido en servicios, pero todos se despliegan juntos, comparten una base de datos y se llaman en cadena para completar una operación. Tienes la complejidad de lo distribuido sin la autonomía que lo justificaba. Si un cambio obliga a desplegar cinco servicios a la vez, probablemente tienes un monolito con más pasos de red.",
    // --- base ---
    "## La base de datos compartida",
    "Cuando varios servicios escriben en las mismas tablas, los cambios de esquema se vuelven negociaciones y un servicio puede romper a otro sin avisar. La alternativa no es copiar datos sin criterio, sino asignar una fuente de verdad por dominio y exponer operaciones, no tablas. Compartir base puede ser una etapa de transición, pero conviene tener un plan para salir de ella.",
    // --- chatty ---
    "## Comunicación excesiva entre servicios",
    "Un servicio que necesita veinte llamadas para pintar una pantalla multiplica la latencia y los puntos de fallo. A veces se arregla con una API más gruesa, con caché o con una lectura agregada. Otras veces la frontera está mal puesta: si dos servicios se consultan constantemente, quizá deberían ser uno. La red no es gratis y cada salto añade incertidumbre.",
    // --- cadenas ---
    "## Cadenas síncronas y fallos en cascada",
    "Si A llama a B, B a C y C a D, la disponibilidad se multiplica hacia abajo: basta un eslabón lento para arrastrar todo. Las colas, los timeouts y los modos degradados existen para romper esa cadena. También ayuda preguntarse qué parte de la respuesta es imprescindible y qué parte puede llegar después. No todo tiene que ser síncrono.",
    // --- reintentos ---
    "## Reintentos sin freno",
    "Un reintento automático parece inocente, pero si todos los clientes reintentan a la vez durante una caída, el servicio recibe más carga justo cuando está peor. Hacen falta backoff exponencial, jitter, límites y un circuito que deje de insistir. Y las operaciones deben ser idempotentes: repetir un cobro no puede cobrar dos veces.",
    // --- prematuro ---
    "## Descomponer antes de tiempo",
    "Pasar de un monolito a diez servicios sin necesidad añade despliegues, observabilidad, redes y guardias. La descomposición tiene sentido cuando hay equipos que necesitan autonomía o partes con escalado muy distinto. Si el equipo es pequeño y el dominio aún no está claro, un monolito modular suele ser más barato y más fácil de cambiar. La pregunta útil es qué parte necesita cambiar a distinto ritmo, no cuántos servicios puede tener el dibujo.",
    // --- observabilidad ---
    "## La observabilidad como ocurrencia tardía",
    "En un sistema distribuido, un error puede atravesar cinco servicios. Sin trazas, métricas y logs correlacionados, investigar una incidencia se convierte en arqueología. La observabilidad se diseña con el sistema, no se añade cuando falla. Un identificador de petición que viaja de extremo a extremo ahorra horas de dudas.",
    // --- propiedad ---
    "## Propiedad difusa y versionado",
    "Si nadie es dueño de un servicio, nadie lo actualiza ni responde cuando falla. Si además cada consumidor espera una versión distinta de la API, el cambio se bloquea. Los equipos necesitan propiedad clara y una política de versiones: compatibilidad hacia atrás, contratos explícitos y un plan para retirar lo viejo.",
    // --- evitar ---
    "## Cómo evitarlos",
    "- Empieza por el dominio y por el tamaño del equipo, no por la tecnología.",
    "- Define una fuente de verdad por dato y evita tablas compartidas.",
    "- Prefiere APIs gruesas y asíncronas cuando la latencia no sea crítica.",
    "- Pon timeouts, reintentos con backoff e idempotencia desde el primer día.",
    "- Instrumenta con trazas y un identificador de petición común.",
    "- Asigna un dueño y un contrato a cada servicio.",
    // --- faq ---
    "### ¿Los microservicios son siempre mejores que un monolito?",
    "No. Son una opción para problemas de organización y escala concretos. Para muchos equipos, un monolito bien modular es más sencillo y más barato.",
    "### ¿Cómo sé si tengo un monolito distribuido?",
    "Si los servicios comparten base de datos, se despliegan juntos o necesitan llamadas en cadena para una operación, tienes señales claras.",
    "### ¿Merece la pena migrar todo de golpe?",
    "Casi nunca. Es más seguro extraer una parte concreta, medir el resultado y decidir el siguiente paso con datos.",
    // --- conclusión ---
    "## En conclusión",
    "Los microservicios no fallan por la tecnología, sino por decisiones de frontera, propiedad y comunicación. Detecta los antipatrones pronto y no tengas miedo de simplificar. Para seguir: [diseño de sistemas](articulo:diseno-de-sistemas-como-prepararse-para-una-entrevista-tecnica-senior), [observabilidad](articulo:observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan) y [Kubernetes para una startup](articulo:kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup).",
  ],
});

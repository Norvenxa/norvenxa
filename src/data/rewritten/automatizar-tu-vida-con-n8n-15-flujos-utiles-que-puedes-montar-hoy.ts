import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota (2026-11-11): la licencia de n8n se describe con precisión (fair-code,
 * no open source estricto); el título conserva «15 flujos» y el contenido
 * entrega 15 flujos reales.
 */
export const automatizarN8n = (): ArticleSeed => ({
  slug: "automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy",
  title: "Automatizar tu vida con n8n: 15 flujos útiles que puedes montar hoy",
  description:
    "Qué es n8n, cómo funcionan los workflows con nodos y triggers, cómo entra la IA en tus automatizaciones y 15 flujos reales que puedes montar hoy, explicado para principiantes.",
  categorySlug: "inteligencia-artificial",
  tags: ["n8n", "Automatización", "IA"],
  content: [
    // --- introducción ---
    "Cada semana repites tareas que un programa podría hacer por ti: copiar datos de un correo a una hoja de cálculo, mover archivos, avisar de un cambio en una web. La automatización no es solo para empresas: es una habilidad personal que devuelve horas. n8n es hoy una de las más populares para montarla, y esta guía explica qué es, cómo se piensa y 15 flujos concretos que puedes construir hoy.",
    // --- conceptos ---
    "## Workflows, nodos y triggers: el vocabulario mínimo",
    "n8n trabaja con flujos de trabajo (workflows): cadenas de pasos que se ejecutan de forma automática. Cada paso es un nodo, una pieza con una función concreta: recibir un correo, leer una hoja de cálculo, llamar a una IA, enviar un mensaje. Los nodos se conectan visualmente en un lienzo y el flujo se ve y se entiende sin escribir código.",
    "Todo flujo arranca por un trigger (disparador): el evento que lo pone en marcha. Puede ser temporal (cada mañana a las ocho), la llegada de un correo, un webhook (una petición externa) o un cambio en una aplicación. Lo demás son acciones en cadena: cada nodo recibe el resultado del anterior y puede transformarlo o pasarlo al siguiente. Con esto basta para leer los ejemplos de abajo.",
    // --- 15 flujos ---
    "## 15 flujos que puedes montar hoy",
    "1. Correo ordenado: cada correo con factura adjunta se guarda en tu nube y añade una fila a la hoja de gastos.",
    "2. Agendado automático: la IA extrae fecha y hora de un correo de confirmación y crea el evento en tu calendario.",
    "3. Resumen matinal: a las 8, tus tareas pendientes en tu mensajería.",
    "4. Vigilante de precios: consulta una web cada hora y avisa solo si el precio baja de tu umbral.",
    "5. Guardián de webs: avisa si una página cambia (plazos, notas, disponibilidad).",
    "6. Boletín personal: te envía el domingo los enlaces guardados en la semana, ordenados por tema.",
    "7. Clasificador de formularios: cada envío de tu web se etiqueta por tema y se reparte al buzón que toca.",
    "8. Copia de seguridad ligera: cada noche, tus archivos nuevos de una carpeta van a otra ubicación.",
    "9. Publicación cruzada: un mismo anuncio se publica en varias redes a la hora que elijas.",
    "10. Aviso de cumpleaños: consulta una hoja de contactos y recuerda un día antes para escribir el mensaje.",
    "11. Registro de tiempo: cada vez que abres una tarea en tu gestor, añade la entrada en tu hoja de control semanal.",
    "12. Reporte de finanzas: agrupa los movimientos del mes, los categoriza con IA y entrega un informe en tu correo.",
    "13. Asistente de contenidos: convierte un artículo tuyo en un hilo para redes con ayuda de IA.",
    "14. Recordatorio de seguimiento: si un correo importante queda sin respuesta en tres días, avisa para volver a escribir.",
    "15. Datos a tu IA: cada nota que guardas en una app se añade a tu base de documentos para consultarla después con RAG.",
    // --- IA ---
    "## Cómo entra la IA en tus automatizaciones",
    "La novedad de los últimos años es que un nodo puede ser un agente de IA: un paso que recibe texto, lo interpreta y decide o redacta. Ejemplos vistos arriba: extraer datos de un correo, clasificar por tema, resumir, redactar. Se configura el nodo con el modelo e instrucciones («si es una factura, extrae importe y fecha») y el flujo usa esa salida como cualquier otro dato.",
    "Ojo con dos cosas: la salida de una IA es texto y puede fallar, así que en flujos importantes conviene un nodo de comprobación después; y si tu flujo necesita que la IA consulte tus documentos o tus herramientas, existen protocolos pensados para conectar asistentes con datos externos, tratados en las guías de MCP y de RAG.",
    // --- cloud/autohosting ---
    "## ¿En la nube o autoalojado?",
    "n8n ofrece una versión cloud de pago, la vía rápida: sin configuración y con actualizaciones incluidas. También puedes autoalojarlo en tu propia máquina o servidor con Docker, sin coste de licencia para uso interno; su código es visible y modificable, aunque su licencia es de tipo fair-code, no una open source estricta: permite autoalojamiento y uso interno, pero no montar un negocio que lo revenda como servicio. Autoalojar gana en control y precio, a cambio de mantener el servicio al día; en la guía de autohosting hay más servicios que puedes traer a casa.",
    // --- errores ---
    "## Errores típicos al empezar",
    "- Automatizar un proceso que aún no dominas a mano: acláralo primero.",
    "- Flujos sin control de errores: si un correo llega raro, el flujo entero se detiene; añade pasos que avisen cuando algo falla.",
    "- Empezar por el flujo más complejo: los tres primeros deberían ser de dos o tres nodos, para aprender el movimiento.",
    "- Dejar credenciales a la vista: n8n gestiona accesos de aplicaciones; configúralos en su gestor y no en el flujo.",
    // --- FAQ ---
    "### ¿Necesito saber programar para usar n8n?",
    "Para la mayoría de los flujos, no: se construyen conectando nodos en el lienzo. El código ayuda solo en transformaciones finas; puedes montar utilidades reales el primer día.",
    "### ¿n8n es gratis?",
    "El software se puede autoalojar sin pagar licencia para uso interno; la versión cloud es de pago. Costes reales: el servidor si lo autoalojas y las cuotas de las APIs que uses.",
    "### ¿Qué diferencia hay con Zapier y similares?",
    "n8n permite autoalojamiento y flujos con ramas y bucles complejos; las plataformas gestionadas priorizan el cero mantenimiento. La elección depende de cuánto control quieres y cuánto mantenimiento aceptas.",
    // --- conclusión ---
    "## En conclusión",
    "Una automatización no es más que un disparador seguido de una cadena de nodos que hacen el trabajo por ti, y n8n es una forma accesible y flexible de montarlas: con lienzo visual para los flujos, IA integrada en un nodo y la opción de autoalojar o usar la nube. Empieza por un flujo de dos nodos, dale control de errores y repite. Para seguir construyendo: [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software), [cómo MCP conecta asistentes con herramientas](articulo:servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia), [cómo RAG da memoria a una IA](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia) y [más servicios para autoalojar](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres).",
  ],
});

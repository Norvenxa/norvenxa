import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * El título original nombraba generaciones concretas (GPT-5, Claude 4,
 * Gemini 2); se conserva el slug, pero el artículo es una guía atemporal.
 * No se afirman versiones, precios ni capacidades vigentes: solo se describen
 * familias y conceptos verificables. Datos contrastados (2026-11-28) con
 * documentación de OpenAI, Anthropic y Google, sin cifras propias.
 */
export const modelosLLM = (): ArticleSeed => ({
  slug: "gpt-5-claude-4-y-gemini-2-comparativa-practica-de-los-mejores-llms",
  title: "GPT, Claude y Gemini: cómo elegir un modelo de lenguaje sin mitos",
  description:
    "Qué es un LLM, cómo se entrena, qué son los tokens y el contexto, y cómo elegir entre modelos abiertos y cerrados según tu tarea y tus datos.",
  categorySlug: "inteligencia-artificial",
  tags: ["LLM", "Inteligencia artificial", "Modelos"],
  content: [
    // --- intro ---
    "Cada pocos meses aparece un modelo nuevo y la comparativa que ayer era válida deja de serlo. Los nombres del título original son solo una fotografía del momento. Por eso aquí no encontrarás un ranking eterno, sino una guía para elegir un modelo de lenguaje según tu tarea, tu presupuesto y tus datos.",
    // --- qué es ---
    "## Qué es un modelo de lenguaje",
    "Un modelo de lenguaje, o LLM (large language model), es un programa entrenado para predecir el siguiente fragmento de texto, llamado token, a partir de un contexto. No guarda una base de datos de respuestas: aprende patrones estadísticos de grandes colecciones de texto y los usa para continuar una conversación, resumir o escribir código. Esa mecánica explica sus aciertos y sus fallos: puede sonar seguro y equivocarse.",
    // --- entrenamiento ---
    "## Cómo se entrena y cómo responde",
    "El entrenamiento tiene varias fases. Primero, el preentrenamiento: el modelo lee enormes cantidades de texto y ajusta millones o billones de parámetros para predecir tokens. Después, el ajuste fino y el aprendizaje por refuerzo con retroalimentación humana, o RLHF, le enseña a seguir instrucciones y responder con un formato útil. La inferencia, el uso real, es más barata que entrenar, pero sigue consumiendo GPU y energía.",
    // --- tokens ---
    "## Tokens, contexto y ventana",
    "Un token es la unidad mínima que procesa el modelo: puede ser una palabra, parte de una palabra o un signo. En español, un token ronda dos tercios de una palabra, aunque depende del tokenizador. La ventana de contexto es la cantidad máxima de tokens que el modelo puede tener en cuenta a la vez: incluye tu instrucción, los documentos adjuntos y la respuesta. Si se llena, el modelo pierde de vista lo primero o corta la salida.",
    // --- abiertos ---
    "## Modelos cerrados y modelos abiertos",
    "Un modelo cerrado se usa a través de una API o una aplicación, sin acceso a los pesos. Un modelo abierto publica sus pesos con alguna licencia, lo que permite descargarlo, ejecutarlo en tu hardware y ajustarlo. «Abierto» no siempre significa «libre»: la licencia puede poner condiciones. Los abiertos dan control y privacidad, pero exigen infraestructura; los cerrados suelen ofrecer más comodidad y capacidades punteras.",
    // --- razonamiento ---
    "## Razonamiento y multimodalidad",
    "Algunos modelos generan una respuesta interna más larga antes de contestar; se conocen como modelos de razonamiento. Eso puede mejorar el razonamiento lógico o matemático, a cambio de más latencia y coste. La multimodalidad significa que el modelo acepta varios tipos de entrada, como texto, imágenes o audio. No todos los modelos de una familia son multimodales ni razonan igual: hay que mirar la ficha concreta.",
    // --- ejes ---
    "## Velocidad, calidad, coste y capacidad",
    "Cuatro ejes compiten entre sí. La latencia es el tiempo hasta la primera respuesta; el rendimiento, cuántos tokens por segundo produce. La calidad depende de la tarea: un modelo excelente escribiendo puede ser mediocre clasificando. El coste se mide por token de entrada y de salida. La capacidad incluye contexto, herramientas, multimodalidad y límites de uso. No existe el mejor modelo en los cuatro ejes a la vez.",
    // --- evaluar ---
    "## Cómo evaluar un modelo para tu tarea",
    "Los benchmarks públicos orientan, pero no son un veredicto: pueden estar contaminados o no parecerse a tu problema. La evaluación útil es la tuya. Reúne entre 30 y 100 ejemplos reales, define una rúbrica y compara respuestas a ciegas. Mide aciertos, errores graves, formato, latencia y coste, y prueba casos límite. Un modelo que falla poco en tu dominio vale más que uno que gana una tabla general.",
    // --- pequeños ---
    "## Modelos pequeños o grandes",
    "Un modelo pequeño puede ejecutarse en un portátil o en una sola GPU, responde rápido y cuesta menos. Es buena opción para clasificar, extraer datos, resumir textos cortos o filtrar antes de llamar a un modelo mayor. Uno grande tiene más conocimiento y mejor razonamiento, pero es más caro y lento. La arquitectura habitual es en cascada: el pequeño resuelve lo fácil y el grande solo lo difícil.",
    // --- privacidad ---
    "## Privacidad y ejecución local",
    "Si envías datos a una API, salen de tu infraestructura. Antes de elegir, revisa si el proveedor entrena con tus datos, cuánto los conserva y qué regiones usa. Para datos sensibles, puedes ejecutar un modelo abierto en local con herramientas como llama.cpp u Ollama. La contrapartida es menor calidad, más mantenimiento y hardware. La privacidad no es solo el modelo: también importan los registros y el cifrado.",
    // --- elegir ---
    "## Cómo elegir, en la práctica",
    "- Define la tarea y el criterio de éxito antes de mirar modelos.",
    "- Prueba dos o tres candidatos con tus propios datos.",
    "- Empieza por el modelo más pequeño que cumpla.",
    "- Mide latencia y coste por petición, no solo por token.",
    "- Comprueba el contexto real que necesitas, no el máximo del folleto.",
    "- Revisa licencia, privacidad y retención de datos.",
    "- Prevé una salida: no acoples el código a un proveedor.",
    "- Vuelve a evaluar cuando cambie el modelo o el precio.",
    // --- familias ---
    "## GPT, Claude y Gemini: qué mirar sin mitos",
    "OpenAI (GPT), Anthropic (Claude) y Google (Gemini) ofrecen modelos por API y productos de chat, con distintas familias y tamaños. Los tres han añadido multimodalidad, uso de herramientas y contextos amplios en algunos modelos, pero capacidades y precios cambian con cada versión. No des por hecho que el más caro es el mejor: consulta la documentación vigente y prueba.",
    // --- FAQ ---
    "### ¿Cuál es el mejor modelo?",
    "No hay uno universal. Depende de la tarea, los datos, el presupuesto y la latencia aceptable. La respuesta correcta es la que sale de tu evaluación.",
    "### ¿Puedo usar un modelo abierto en mi portátil?",
    "Sí, con modelos pequeños y cuantizados. Para tamaños grandes necesitarás una GPU con suficiente memoria o aceptar respuestas más lentas.",
    "### ¿Los modelos razonan como personas?",
    "No. Generan pasos intermedios que pueden mejorar el resultado, pero no tienen intenciones ni comprensión humana. Conviene verificar sus conclusiones.",
    // --- conclusión ---
    "## En conclusión",
    "Elegir un LLM es un problema de ingeniería, no de fe. Entiende tokens, contexto y coste; prueba con datos reales; protege la privacidad y evita atarte a un nombre. Los modelos cambiarán; el método para evaluarlos, no. Para seguir: [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software), [RAG explicado](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia) y [prompt injection](articulo:prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia).",
  ],
});

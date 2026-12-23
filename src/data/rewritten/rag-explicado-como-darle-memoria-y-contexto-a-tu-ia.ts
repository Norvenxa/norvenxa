import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota (2026-11-11): no se reutiliza el «80%» del legado (dato no verificable).
 */
export const ragExplicado = (): ArticleSeed => ({
  slug: "rag-explicado-como-darle-memoria-y-contexto-a-tu-ia",
  title: "RAG explicado: cómo darle memoria y contexto a tu IA",
  description:
    "Qué es RAG, qué son los embeddings y cómo funciona una búsqueda vectorial: la técnica que permite a una IA responder con tus propios documentos, explicada desde cero.",
  categorySlug: "inteligencia-artificial",
  tags: ["RAG", "Embeddings", "IA"],
  content: [
    // --- introducción ---
    "Pregúntale a un asistente de IA «¿cuál es la política de vacaciones de mi empresa?» y probablemente invente una respuesta convincente y falsa. No es culpa suya: nunca vio tus documentos. RAG (Retrieval Augmented Generation, generación aumentada por recuperación) es la técnica que lo arregla: antes de responder, la IA consulta información externa y responde apoyándose en ella. Esta guía explica cómo funciona, desde cero.",
    // --- el problema ---
    "## El problema: un modelo que no sabe lo que tú sabes",
    "Un modelo de lenguaje aprende de los textos con los que se entrenó, que son datos públicos anteriores a su fecha de creación. Tu manual de empleados, tus notas o los correos de tu equipo no están ahí. Tienes tres formas de dárselos: entrenar un modelo propio (carísimo y lento), ajustar el modelo con tus datos (técnicamente exigente y no olvidará lo aprendido de forma fiable) o pegarle los documentos en la conversación (funciona con dos páginas, se desmorona con diez mil).",
    "RAG es la cuarta vía: guardar tus documentos en un lugar buscable y, en cada pregunta, buscar los fragmentos relevantes y pasárselos al modelo como contexto. El modelo no aprende nada nuevo: solo lee los apuntes que le pones delante, igual que una persona bien preparada consulta el manual antes de contestar.",
    // --- embeddings ---
    "## Qué es un embedding, en sencillo",
    "La pieza clave es el embedding: una lista de números (un vector) que representa el significado de un texto. Un modelo especializado convierte cualquier fragmento en tal lista; lo importante es que textos con significado parecido acaban con números parecidos, aunque no compartan palabras. «El coche se averió» y «el vehículo no arrancó» quedarán cerca; «receta de tarta de manzana», lejos.",
    "Esto arregla el fallo clásico de las búsquedas por palabra exacta: si buscas «coche averiado», un documento que dice «vehículo no arrancó» nunca aparece. Con embeddings, la búsqueda es por significado, no por letras. A esto se le llama búsqueda semántica.",
    // --- paso a paso ---
    "## Cómo funciona RAG, paso a paso",
    "1. Trocear. Cada documento (PDF, página web, base de datos) se divide en fragmentos pequeños: unos párrafos cada uno. Un documento entero es demasiado grande para pasarlo al modelo; un fragmento es lo justo.",
    "2. Convertir. Cada fragmento pasa por el modelo de embeddings y se guarda como su vector de números.",
    "3. Indexar. Los vectores se almacenan en una base de datos especializada que sabe encontrar, entre millones, los más parecidos a uno dado.",
    "4. Recuperar. Llega la pregunta del usuario: se convierte en un embedding con el mismo modelo y se buscan los fragmentos más cercanos por significado.",
    "5. Generar. Se monta un mensaje para el modelo de lenguaje con la pregunta más los fragmentos recuperados, y se le indica que responda usando esa información. La respuesta sale apoyada en tus documentos, y suele poder citar de cuál salió cada dato.",
    "El truco, como ves, es modesto: RAG no hace que la IA sea más lista; la abastece con los datos correctos en el momento correcto.",
    // --- calidad ---
    "## Por qué la calidad depende de cómo troceas",
    "La mayoría de las decepciones con RAG no vienen del modelo, sino de la preparación. Fragmentos demasiado grandes diluyen la información: se recupera mucho material poco relevante que llena la ventana del modelo y lo distrae. Demasiado pequeños, y el fragmento no se entiende solo. Conviven otras decisiones: guardar metadatos (autor, fecha, sección) para filtrar, respetar títulos y encabezados al cortar, o eliminar duplicados.",
    "Y hay algo que conviene asumir: hay que evaluar. Prepara unas veinte preguntas con su respuesta correcta y comprueba si tu sistema las acierta. Sin esa lista, cada cambio es una corazonada.",
    // --- límites ---
    "## Límites que conviene conocer",
    "- Si el fragmento correcto no se recupera, la respuesta será mala: toda la cadena depende del primer eslabón.",
    "- El modelo puede ignorar el contexto y alucinar de todos modos; las instrucciones de «responde solo con lo dado» ayudan, pero no garantizan.",
    "- Preguntas que cruzan varios documentos o exigen razonamiento largo son más difíciles que las de buscar-un-dato.",
    "- Cuando el dato cambia, el índice debe actualizarse: los fragmentos guardados no se modifican solos.",
    // --- FAQ ---
    "### ¿RAG es lo mismo que entrenar una IA?",
    "No. Entrenar modifica los pesos del modelo; RAG no toca el modelo, solo le aporta documentos en el momento de la pregunta. Por eso se monta en días, se actualiza al instante y se deshace sin coste.",
    "### ¿Necesito una base de datos vectorial para empezar?",
    "No para probar: hay bibliotecas que guardan los vectores en memoria o en un fichero y bastan con cientos de documentos. La base vectorial brilla con volumen, filtros y servicio compartido.",
    "### ¿Qué es el reranking que aparece siempre en RAG?",
    "Un segundo filtro: un modelo especializado revisa los fragmentos recuperados y reordena cuáles importan de verdad, para pasar al modelo de lenguaje solo los mejores. Suele mejorar la respuesta sin cambiar de modelo.",
    // --- conclusión ---
    "## En conclusión",
    "RAG responde a una pregunta muy práctica: ¿cómo hago que una IA conteste con información que no tiene? La respuesta: trocea tus documentos, conviértelos en embeddings, guárdalos en una base que busque por significado y pásale al modelo los fragmentos relevantes con cada pregunta. Es simple de prototipar y exige rigor para dominar: la preparación de los datos y la evaluación importan más que el modelo elegido. Para seguir: [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software) y por qué RAG es su memoria, [cómo las bases de datos vectoriales guardan estos vectores](articulo:bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia), [cómo MCP conecta asistentes con herramientas](articulo:servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia) y cómo pasar todo esto a producción en [la guía de MLOps](articulo:mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento).",
  ],
});

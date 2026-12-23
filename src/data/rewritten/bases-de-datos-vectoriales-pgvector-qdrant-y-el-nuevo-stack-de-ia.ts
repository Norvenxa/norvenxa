import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const basesVectoriales = (): ArticleSeed => ({
  slug: "bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia",
  title: "Bases de datos vectoriales: pgvector, Qdrant y el nuevo stack de IA",
  description:
    "Qué son los embeddings y las bases de datos vectoriales, cómo funciona la búsqueda semántica y cuándo conviene pgvector, Qdrant u otras alternativas, explicado desde cero.",
  categorySlug: "inteligencia-artificial",
  tags: ["Vector DB", "Embeddings", "RAG"],
  content: [
    // --- introducción ---
    "Las aplicaciones de IA modernas necesitan responder a una pregunta nueva: de todos los textos que tengo, ¿cuáles se parecen a este por significado? Las bases de datos tradicionales no saben contestarla, y por eso nació una familia especializada. Esta guía explica qué es un embedding, cómo funciona la búsqueda por similitud y cuándo conviene cada opción del mercado, desde cero.",
    // --- embeddings ---
    "## Qué es un embedding y por qué hay que guardarlos",
    "Un embedding es una lista de números que representa el significado de un texto. Un modelo especializado (hay muchos, públicos y gratuitos) lee una frase y devuelve, por ejemplo, 384 o 1.536 números. Lo valioso es la propiedad que emerge: textos con significado parecido producen números parecidos, aunque no compartan ni una palabra. «Coche averiado» y «vehículo que no arranca» quedarán casi gemelos; «tarta de manzana», en otra zona.",
    "Y no solo texto: también imágenes, audio y productos se representan como vectores, lo que permite buscar «productos parecidos a esta foto». Cuando tu aplicación genera millones de estos vectores —documentos troceados, catálogos, historiales— hace falta un sitio que los guarde y, sobre todo, que los busque rápido. Ahí entra la base de datos vectorial.",
    // --- qué hace distinta ---
    "## Qué hace distinta a una base de datos vectorial",
    "Una base de datos normal guarda filas y las encuentra por coincidencia exacta o por rango: este identificador, esta fecha. Una vectorial responde otra pregunta: ¿cuáles de mis millones de vectores están más cerca de este? La cercanía se mide con una operación matemática simple (la similitud coseno, que compara el ángulo entre dos listas de números).",
    "El reto es la velocidad: comparar una pregunta contra millones de vectores, uno a uno, tardaría demasiado. Por eso usan índices aproximados, estructuras que agrupan los vectores y exploran primero las zonas prometedoras; el resultado no examina absolutamente todo, pero llega en milisegundos y acierta casi siempre. Además, suelen ofrecer filtros por metadatos (solo documentos de este autor, solo productos de esta categoría) combinados con la similitud, y muchas soportan búsqueda híbrida: mezclar la similitud vectorial con la búsqueda clásica por palabras clave, que sigue siendo mejor para nombres propios y códigos exactos.",
    // --- pgvector ---
    "## pgvector: extender lo que ya tienes",
    "pgvector es una extensión de PostgreSQL, la base de datos relacional de referencia, que añade un tipo de dato vectorial, índices aproximados y operadores de similitud. Su atractivo es de sentido común: si tu aplicación ya usa PostgreSQL —y probablemente lo hará, es una elección sólida—, no añades una pieza nueva al sistema; instalas la extensión y sigues con tu operador, tus copias de seguridad y tus herramientas.",
    "Para volúmenes hasta decenas o cientos de millones de vectores, con filtros y consultas que se mezclan con tus datos relacionales, es la opción pragmática. A cambio, convive con tu base de datos productiva: las consultas pesadas de similitud comparten máquina con tu negocio, y hay que vigilar memoria y rendimiento.",
    // --- especializadas ---
    "## Qdrant y las especializadas",
    "En el otro lado están los motores nacidos exclusivamente para vectores, open source en su mayoría: Qdrant, Weaviate y Milvus, y opciones gestionadas como Pinecone, que se paga por uso y evita operar nada. Su foco son los grandes volúmenes (miles de millones de vectores), la administración del índice, las réplicas y las funciones de filtrado más avanzadas.",
    "Una variable económica que conviene conocer: el vector es pequeño, pero el índice que lo hace buscable ocupa mucha memoria. De ahí la importancia de la cuantización (comprimir los números del vector con pérdida mínima de precisión) y de elegir dimensiones de embedding razonables, que reducen factura sin perder calidad notable. No hay motor perfecto para todo: el acierto depende de tu volumen, tu presupuesto y de cuánta infraestructura quieres operar.",
    // --- elegir ---
    "## Cómo elegir, en la práctica",
    "- Ya usas PostgreSQL y tus datos van a millones de vectores: pgvector, sin dudarlo.",
    "- Millones o miles de millones, búsquedas muy filtradas, equipo que puede operar el servicio: Qdrant, Weaviate o Milvus.",
    "- Sin ganas de operar nada y volumen que crece: Pinecone u otro servicio gestionado.",
    "- Primer prototipo, pocos documentos: ni base vectorial; una biblioteca en memoria basta y se cambia después sin drama.",
    "Y una regla de oro: el motor importa menos que la calidad de los embeddings y del troceado de los documentos. Cambiar de base de datos no arregla una indexación mala.",
    // --- FAQ ---
    "### ¿Una base de datos vectorial reemplaza a la relacional?",
    "No: complementan. La relacional guarda tus datos de negocio con integridad y transacciones; la vectorial añade la búsqueda por significado. Muchos sistemas usan ambas, cada una para lo suyo.",
    "### ¿Qué significa que el índice sea «aproximado»?",
    "Que no garantiza encontrar el vecino exactamente más cercano entre millones, pero llega casi siempre al mismo grupo de resultados en una fracción del tiempo. Es el equilibrio que hace viable la búsqueda a gran escala.",
    "### ¿Necesito una base vectorial para hacer RAG?",
    "No obligatoriamente: para cientos de documentos basta una biblioteca en memoria. La base vectorial brilla con volumen real, filtros por metadatos y varios servicios compartiendo el índice.",
    // --- conclusión ---
    "## En conclusión",
    "Una base de datos vectorial guarda representaciones numéricas del significado y encuentra, entre millones, las más parecidas a tu consulta: es el músculo que sostiene la búsqueda semántica y las aplicaciones de IA que responden con tus datos. El camino pragmático empieza casi siempre en pgvector, extiende lo que ya tienes; los motores especializados y los servicios gestionados entran con el volumen. Elige por volumen, presupuesto y piezas que quieras operar, y recuerda que el motor pesa menos que la calidad de tus embeddings. Para seguir: [cómo funciona RAG de principio a fin](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia), [SQLite vs PostgreSQL, la elección de base de datos clásica](articulo:sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos), [cómo llevar modelos de IA a producción](articulo:mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento) y [los datos sintéticos como fuente alternativa](articulo:datos-sinteticos-entrenar-ia-sin-tocar-datos-personales).",
  ],
});

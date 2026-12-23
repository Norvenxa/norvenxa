import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const mlopsProduccion = (): ArticleSeed => ({
  slug: "mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento",
  title: "MLOps: cómo llevar modelos de IA a producción sin morir en el intento",
  description:
    "Qué significa entrenar un modelo, cómo se diferencia de la inferencia, qué es MLOps y cómo una empresa pasa del experimento al producto real, explicado desde cero.",
  categorySlug: "inteligencia-artificial",
  tags: ["MLOps", "Producción", "Infraestructura"],
  content: [
    // --- introducción ---
    "Hay una distancia enorme entre «tengo un modelo que funciona en mi portátil» y «mi aplicación lo usa cada día con usuarios reales». Esa distancia hunde muchos proyectos de IA: no por falta de talento, sino por falta de oficio operativo. MLOps es ese oficio. Esta guía explica, desde cero, qué hay entre el experimento y el producto.",
    // --- entrenar ---
    "## Entrenar un modelo: qué ocurre de verdad",
    "Cuando alguien entrena un modelo, no escribe reglas: le muestra ejemplos. El programa ajusta miles o millones de parámetros internos (los pesos) hasta que, dados los datos de entrada, la salida se parece a la deseada. Con ejemplos suficientes, el modelo aprende patrones que nadie programó a mano: reconocer una foto de gato, estimar la probabilidad de que un pago sea fraudulento, resumir un texto.",
    "El proceso consume datos, cálculo y tiempo, y termina con un artefacto concreto: el modelo, un fichero de pesos que puede guardarse, copiarse y cargarse. Todo lo demás —reproducirlo, servirlo, vigilarlo— es el terreno donde entra MLOps.",
    // --- entrenamiento/inferencia ---
    "## Entrenamiento e inferencia: dos fases muy distintas",
    "Entrenar es el aprendizaje: costoso, lento, hecho una vez (o cada cierto tiempo) en máquinas potentes. Inferencia es usarlo: cargar el modelo entrenado y pedirle respuestas sobre casos nuevos, algo rápido y barato que puede ocurrir millones de veces al día.",
    "La confusión entre ambas fases causa malentendidos caros: un modelo ágil en la demo puede necesitar otra arquitectura para responder igual con mil usuarios simultáneos. Entrenar una vez; servir, siempre.",
    // --- producción ---
    "## Qué significa poner un modelo en producción",
    "Producción, en software, significa que algo trabaja para usuarios reales: si falla, hay consecuencias. Para un modelo, no basta con tener el fichero: hace falta un servicio que lo cargue y atienda peticiones, un entorno donde vive y se actualiza, copias de seguridad de lo que importa y una forma fiable de saber cómo se comporta.",
    "Y hay un requisito propio de la IA: la reproducibilidad. Si el modelo de marzo era mejor que el de abril, ¿se pueden reconstruir ambos? Solo si datos, código y versión del modelo se guardan juntos y con etiquetas. El clásico «funcionaba en mi notebook» es el síntoma de un proyecto sin esta disciplina.",
    // --- mlops ---
    "## Qué es MLOps y qué problemas resuelve",
    "MLOps (machine learning operations) aplica al ciclo de vida de un modelo las prácticas que DevOps consolidó para el software: automatización de despliegues, control de versiones, pruebas, monitorización. La diferencia es el material: además del código, hay que versionar datos y modelos, y los cambios de comportamiento no siempre aparecen como un error visible.",
    "Los problemas que resuelve son reconocibles: modelos imposibles de reproducir, despliegues manuales frágiles, degradaciones silenciosas que nadie detecta y equipos que reinventan el mismo camino en cada proyecto.",
    // --- pasos ---
    "## Del experimento al producto: el recorrido completo",
    "1. Preparar los datos. Definir de dónde salen, limpiarlos y documentar cómo se transforman: los datos mandan en la calidad final.",
    "2. Entrenar y evaluar. Probar configuraciones y medir con métricas definidas antes de entrenar, sobre datos que el modelo no ha visto.",
    "3. Registrar versiones. Guardar juntas la versión de datos, la de código y el modelo resultante, con sus métricas.",
    "4. Empaquetar y servir. Poner el modelo tras una API que la aplicación consulta, normalmente en contenedores para que el entorno sea idéntico en pruebas y producción.",
    "5. Desplegar con control. Automatizar el paso a producción y poder revertir a la versión anterior si la nueva se comporta mal.",
    "6. Monitorizar y reentrenar. Vigilar el rendimiento con datos reales y programar cuándo toca reentrenar con datos frescos.",
    "El orden importa: saltarse el paso 3 es lo que vuelve irreproducible todo lo demás.",
    // --- monitorización ---
    "## El enemigo silencioso: el drift",
    "Un modelo no se rompe como un programa: se desgasta. El drift es el desajuste progresivo entre el mundo que el modelo aprendió y el mundo real: cambian los hábitos de los clientes, los precios, la estacionalidad, la forma de escribir. El servicio sigue funcionando, pero sus respuestas empeoran sin que salte ninguna alarma técnica.",
    "Por eso la monitorización de un modelo vigila cosas distintas: distribución de las entradas (¿llegan datos que ya no se parecen a los de entrenamiento?), calidad de las salidas (¿cae la tasa de acierto?), y métricas de negocio que el modelo debe mover. Cuando se detecta, la respuesta no es parchear código: es reentrenar con datos recientes y repetir el ciclo controlado.",
    // --- herramientas ---
    "## Herramientas habituales, sin dogmas",
    "El ecosistema es amplio y conviene conocerlo por funciones: registro de experimentos y modelos (MLflow, Weights & Biases), versionado de datos (DVC), automatización de flujos de entrenamiento (plataformas cloud de ML u orquestadores genéricos), y despliegue con contenedores. Nada obliga a usarlo todo: mejor tres herramientas bien entendidas que diez mal integradas. La elección depende del tamaño del equipo y de si los datos pueden salir de la organización.",
    // --- FAQ ---
    "### ¿MLOps es solo para empresas grandes?",
    "La disciplina lo es para cualquiera que quiera un modelo fiable; el nivel de herramienta no. Un equipo de dos con control de versiones, un registro de experimentos y monitorización básica ya hace MLOps.",
    "### ¿Necesito saber programar para trabajar en MLOps?",
    "Sí, una base: Python es el idioma común. No es un rol solo de «infraestructura», ni solo de «datos»: es el puente.",
    "### ¿Un LLM necesita MLOps también?",
    "Cuando se integra en una aplicación real, sí: necesita servicio, monitorización, versiones y proceso de actualización. El problema no desaparece porque el modelo sea de otro.",
    // --- conclusión ---
    "## En conclusión",
    "Entrenar un modelo es enseñar a un programa con ejemplos; servirlo es mantener un servicio vivo que responde a usuarios reales, y la segunda parte es la que decide si el proyecto de IA aporta algo o muere en la demo. MLOps organiza ese recorrido: versionar datos, código y modelo; automatizar entrenamiento y despliegue; vigilar el drift; reentrenar con método. Es DevOps aplicado al material peculiar del aprendizaje automático. Para profundizar: [cómo funciona RAG](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia), [las bases de datos vectoriales del stack de IA](articulo:bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia), [los datos sintéticos como material de entrenamiento](articulo:datos-sinteticos-entrenar-ia-sin-tocar-datos-personales) y [los contenedores que empaquetan el despliegue](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes).",
  ],
});

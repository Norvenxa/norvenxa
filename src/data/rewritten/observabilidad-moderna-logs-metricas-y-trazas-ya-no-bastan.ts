import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Artículo educativo sobre observabilidad y
 * presentación de la profesión SRE. Sin cifras inventadas: los porcentajes
 * de disponibilidad son conversiones aritméticas estándar y se presentan
 * como aproximaciones. Herramientas citadas como ejemplos, no como ranking.
 */
export const observabilidad = (): ArticleSeed => ({
  slug: "observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan",
  title: "Observabilidad moderna: logs, métricas y trazas (y qué viene después)",
  description:
    "Qué es la observabilidad, en qué se diferencian logs, métricas y trazas, qué son SLI, SLO y SLA y cómo se investiga una incidencia. Introducción a SRE.",
  categorySlug: "profesiones-tech",
  tags: ["Observabilidad", "SRE", "DevOps"],
  content: [
    // --- intro ---
    "Cuando una web falla, la pregunta no es solo «¿está encendida?», sino «¿por qué, desde cuándo y a quién afecta?». Responder eso con rapidez es el trabajo de la observabilidad, una disciplina que combina datos, herramientas y personas. Este artículo explica sus piezas y presenta una de las profesiones con más demanda: el ingeniero de fiabilidad, o SRE.",
    // --- definición ---
    "## Qué es la observabilidad",
    "Observabilidad es la capacidad de entender el estado interno de un sistema a partir de sus señales externas. Un sistema es observable si, ante un problema nuevo, puedes formular preguntas y responderlas sin desplegar código adicional. No es una herramienta concreta: es una propiedad del sistema y una práctica de equipo. Se apoya en tres tipos de datos —logs, métricas y trazas— que se complementan.",
    // --- pilares ---
    "## Logs, métricas y trazas",
    "Un log es un registro de un evento con marca de tiempo: «el usuario 42 no pudo pagar». Sirve para el detalle y el contexto, pero genera mucho volumen. Una métrica es un número agregado en el tiempo: peticiones por segundo, uso de CPU, latencia. Es barata de almacenar y perfecta para alertas. Una traza sigue una petición completa por todos los servicios que toca, con la duración de cada tramo, y sirve para localizar dónde se pierde el tiempo. Juntas responden qué pasó, cuánto y dónde.",
    // --- monitorización ---
    "## Monitorizar no es observar",
    "Monitorizar es vigilar indicadores conocidos y avisar cuando cruzan un umbral. Es necesario, pero no basta: solo detecta fallos que ya imaginabas. La observabilidad añade la capacidad de investigar lo imprevisto. Un equipo maduro no discute «logs o métricas»: usa los tres pilares y decide cuál conviene en cada caso.",
    // --- latencia ---
    "## Latencia y disponibilidad",
    "La latencia es el tiempo que tarda una petición en responderse. Se mide con percentiles: el p50 es la mediana; el p95 y el p99 muestran la cola lenta que sufren algunos usuarios. Un promedio puede ocultar que el 1 % espera diez veces más. La disponibilidad es la proporción de tiempo en que el servicio responde correctamente. Un 99,9 % equivale a unos 43 minutos de caída al mes; cada nueve adicional reduce ese margen drásticamente.",
    // --- qué medir ---
    "## Qué medir primero",
    "No hace falta instrumentarlo todo el primer día. Una guía útil son las cuatro señales doradas: latencia, tráfico, errores y saturación. La latencia mide cuánto tarda el servicio; el tráfico, cuánta demanda recibe; los errores, qué proporción de peticiones falla; la saturación, cuánto se acerca un recurso a su límite. Con esas cuatro respuestas se detecta la mayoría de los problemas reales sin ahogar al equipo en paneles.",
    // --- slo ---
    "## SLI, SLO y SLA",
    "Un SLI, o indicador de nivel de servicio, es la medida: porcentaje de peticiones con éxito o latencia por debajo de un umbral. Un SLO, u objetivo, es la meta interna: «99,9 % de peticiones correctas en 30 días». Un SLA, o acuerdo, es el contrato con el cliente, con consecuencias si se incumple. El error budget es la diferencia entre el SLO y el 100 %: si gastas poco, puedes arriesgar más cambios; si lo agotas, priorizas estabilidad.",
    // --- incidencia ---
    "## Cómo se investiga una incidencia",
    "Primero se detecta, idealmente con una alerta ligada a un SLO. Después se mitiga: revertir un despliegue, aislar una zona o activar un modo degradado. Solo entonces se busca la causa raíz. Una traza muestra el servicio lento; las métricas, cuándo empezó; los logs, el error concreto. Se documenta en una línea de tiempo y se cierra con un postmortem sin culpa, centrado en el sistema y en acciones concretas.",
    // --- herramientas ---
    "## Herramientas habituales",
    "OpenTelemetry es el estándar abierto para generar y exportar señales. Prometheus recoge métricas; Grafana las visualiza; Jaeger y Tempo almacenan trazas; Loki y Elasticsearch, logs; Sentry se centra en errores de aplicación. Hay plataformas comerciales que lo integran todo. La herramienta importa menos que la convención: nombres claros, etiquetas consistentes y retención razonable.",
    // --- sre ---
    "## Qué hace un SRE",
    "Un Site Reliability Engineer aplica ingeniería de software a la operación. Define SLO, automatiza tareas repetitivas (toil), planifica capacidad, participa en guardias y mejora la respuesta a incidentes. No es «el que reinicia servidores»: su objetivo es que el sistema sea fiable y el trabajo sostenible. Colabora con desarrollo desde el diseño, no solo cuando algo falla.",
    // --- empezar ---
    "## Cómo empezar en SRE",
    "- Aprende Linux, redes y HTTP por dentro, no solo por encima.",
    "- Practica con un servicio pequeño y añádele métricas y logs.",
    "- Escribe tu primer SLO y calcula su error budget.",
    "- Automatiza una tarea repetitiva con un script versionado.",
    "- Simula un incidente y redacta el postmortem.",
    "- Lee incidentes públicos de empresas y estudia sus decisiones.",
    // --- faq ---
    "### ¿Hacen falta herramientas caras para empezar?",
    "No. Un servicio pequeño con OpenTelemetry, Prometheus y Grafana en local ya enseña los conceptos. La dificultad está en las preguntas, no en el precio.",
    "### ¿Observabilidad y monitorización son lo mismo?",
    "No. La monitorización comprueba lo que ya conoces; la observabilidad permite investigar lo que no habías previsto.",
    "### ¿SRE es lo mismo que DevOps?",
    "Se solapan. DevOps es una cultura de colaboración y automatización; SRE es una implementación concreta con SLO, guardias y presupuesto de error.",
    // --- conclusión ---
    "## En conclusión",
    "Observar bien es hacer mejores preguntas. Empieza por un SLO honesto, instrumenta con estándares y trata cada incidente como aprendizaje. Para ampliar: [DevSecOps y seguridad en el pipeline](articulo:devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final), [Kubernetes para una startup](articulo:kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup) y [tests que sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun).",
  ],
});

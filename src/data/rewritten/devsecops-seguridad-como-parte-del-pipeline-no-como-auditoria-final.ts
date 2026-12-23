import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Enfoque profesional: útil para descubrir esta especialización.
 */
export const devsecops = (): ArticleSeed => ({
  slug: "devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final",
  title: "DevSecOps: seguridad como parte del pipeline, no como auditoría final",
  description:
    "Qué es DevSecOps, por qué la seguridad al final no funciona, cómo se integra en el ciclo de desarrollo y qué necesitas aprender para dedicarte a ello, explicado desde cero.",
  categorySlug: "profesiones-tech",
  tags: ["DevSecOps", "CI/CD", "Carrera"],
  content: [
    // --- introducción ---
    "En muchos proyectos, la seguridad llega al final: un equipo aparte revisa el producto terminado, encuentra problemas y pide cambios cuando ya hay prisa por publicar. El resultado es conocido: hallazgos ignorados por el calendario, parches a destiempo y tensión entre equipos. DevSecOps propone lo contrario: que la seguridad esté dentro del proceso de desarrollo desde el primer día, automatizada y sin dramas. Esta guía explica qué es, cómo funciona y cómo es la especialidad profesional.",
    // --- devops ---
    "## Primero DevOps, luego DevSecOps",
    "Para entender el nombre hay que explicar el de dentro. DevOps es la práctica de unir desarrollo (Dev) y operaciones (Ops): los que escriben el software y los que lo mantienen vivo comparten responsabilidades, herramientas y automatización. Su instrumento visible es el pipeline de CI/CD: una cadena automatizada que, con cada cambio de código, ejecuta pruebas, empaqueta la aplicación y la despliega. Menos pasos manuales, más rapidez y menos errores de transcripción.",
    "DevSecOps añade la letra de Security en medio, con una idea sencilla: si todo lo demás del ciclo está automatizado, la seguridad también debe estarlo. No como una puerta al final, sino como comprobaciones integradas en esa misma cadena.",
    // --- al final no ---
    "## Por qué revisar solo al final no funciona",
    "Detectar una vulnerabilidad en producción es lo más caro: hay que decidir si se parchea ya, convivir con ella o interrumpir el lanzamiento. Detectar el mismo problema el día que se escribió el código cuesta minutos: el cambio es pequeño, el contexto está fresco y nadie está a punto de publicar.",
    "Además, la auditoría final genera dinámicas perversas: el equipo de seguridad se convierte en el que dice «no», las revisiones se adelgazan por presión y los hallazgos que no bloquean la fecha se quedan en una lista que nadie mira. La seguridad como filtro final encuentra menos de lo que un pipeline integrado previene.",
    // --- integración ---
    "## Cómo se integra en el ciclo de desarrollo",
    "- Al escribir: análisis estático del código (SAST, herramientas que leen el código y buscan patrones peligrosos sin ejecutarlo), revisión por pares con ojo de seguridad, y escáneres de secretos que evitan que una clave de API acabe subida al repositorio.",
    "- Al construir: análisis de dependencias (SCA), que comprueba las bibliotecas de terceros contra bases de vulnerabilidades públicas, porque hoy la mayoría del código de una aplicación no lo escribe quien la despliega. También el análisis de la infraestructura definida como código, que detecta configuraciones inseguras (un almacenamiento público, permisos demasiado anchos) antes de aplicarlas.",
    "- Al desplegar y vivir: pruebas de seguridad automatizadas contra el entorno, escaneo de las imágenes que se publican y monitorización que alimenta el ciclo con lo que ocurre en real.",
    "El efecto de conjunto: cuando un problema entra, hay varias capas que pueden atraparlo en minutos, con informe automático y sin reuniones extraordinarias.",
    // --- cultura ---
    "## La parte que no se automatiza: la cultura",
    "La herramienta sin cultura da lo mismo que la auditoría final con otro nombre. La cultura DevSecOps trata la seguridad como responsabilidad compartida: no un equipo aparte que bloquea, sino personas que aportan capacidad al resto —plantillas seguras, comprobaciones automáticas, respuestas rápidas— para que cualquiera pueda «decir sí con seguridad». Los hallazgos dejan de ser un boletín de culpa y pasan a ser una cola de trabajo como otra, priorizada por el riesgo real.",
    "Y se mide, porque sin métricas no hay mejora: tiempo medio hasta parchear una vulnerabilidad, cobertura de los escaneos, volumen de hallazgos por severidad y, sobre todo, la tendencia en el tiempo.",
    // --- carrera ---
    "## Qué necesitas aprender para dedicarte a esto",
    "Es una especialidad con base técnica doble. Del lado del desarrollo: leer y escribir código (Python, JavaScript o el del ecosistema que elijas), entender cómo funcionan las aplicaciones web y sus vulnerabilidades típicas, y usar git con soltura. Del lado de operaciones: contenedores, pipelines de CI/CD y nube, porque los hallazgos más graves hoy viven a menudo en la configuración, no en el código. Y del lado de la seguridad: cómo funcionan los fallos conocidos, cómo se explotan en un entorno de pruebas y cómo se corrigen, así como el uso de las herramientas del oficio (los tipos de escáneres y qué encuentra cada uno, las bases de vulnerabilidades públicas, la gestión de dependencias).",
    "El perfil no tiene que ser un experto en todo a la vez: suele crecer desde el desarrollo o desde las operaciones, y su valor está en el puente. Aprender bien las bases de programación y de sistemas antes de las herramientas ahorra años: los escáneres se aprenden en semanas; el juicio para saber si un hallazgo importa, en años.",
    // --- FAQ ---
    "### ¿DevSecOps reemplaza a los equipos de ciberseguridad?",
    "No: se complementan. DevSecOps lleva la prevención al ciclo de desarrollo; siguen siendo necesarias la respuesta ante incidentes, la seguridad de las personas, la arquitectura de red y el cumplimiento normativo. Es una frontera distinta del mismo campo.",
    "### ¿Todo se puede automatizar?",
    "Una parte grande sí, y conviene automatizarla: dependencias, secretos, configuraciones. Otra exige criterio humano: el diseño del sistema, el riesgo aceptable y lo que los escáneres no saben interpretar.",
    "### ¿Por dónde empiezo si vengo del desarrollo?",
    "Por lo inmediato: aprende a leer los resultados de un análisis de dependencias de tu propio proyecto, sube las dependencias al día y prueba a explotar y corregir un fallo típico en una aplicación de práctica. El camino natural es dominar primero lo que ya tocas cada día.",
    // --- conclusión ---
    "## En conclusión",
    "DevSecOps integra la seguridad en la cadena automatizada de desarrollo: análisis del código y de las dependencias con cada cambio, secretos vigilados, configuraciones comprobadas antes de desplegar y una cultura donde la seguridad es responsabilidad compartida, medida y preventiva, no una auditoría final que estorba. Para quien viene del desarrollo o de las operaciones, es una de las especializaciones con más demanda y un punto de partida claro: dominar primero lo que ya haces. Para seguir: [los tests que sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun), [los principios del código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan), [el modelo de verificación continua de Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta) y [lo que el cifrado protege de verdad](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no).",
  ],
});

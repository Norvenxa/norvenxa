// Rutas de aprendizaje de NORVENXA (FASE B).
//
// Reglas documentadas en docs/NORVENXA-BRIEF.md y PROGRESS §5:
// - Solo se enlazan slugs REALES de la biblioteca (62 artículos: los 57
//   heredados y los 5 nuevos de FASE E).
//   `resolveStep()` filtra en runtime cualquier slug que no exista y avisa por
//   consola, para que una errata nunca genere un enlace roto.
// - Los huecos editoriales se declaran en `missing` y se muestran como
//   «previstos, aún no publicados» en la página de la ruta: nunca como enlaces.
// - Una reescritura puede reordenar pasos, pero mientras tanto el orden sigue
//   una progresión lógica de lo básico a lo avanzado dentro de lo disponible.

import { getArticle, type Article } from "./articles";

export interface PathStep {
  /** Slug real de un artículo existente. */
  slug: string;
  /** Por qué este paso va aquí, en lenguaje para principiantes. */
  why: string;
}

export interface LearningPath {
  /** Slug de la propia ruta (URL: /rutas-de-aprendizaje/<slug>). */
  slug: string;
  title: string;
  /** Frase corta para tarjetas y cabeceras. */
  tagline: string;
  description: string;
  /** Clave de icono (el componente lo mapea a lucide-react). */
  icon: "laptop" | "brain" | "shield" | "network" | "code" | "briefcase";
  /** Pasos principales, en orden de estudio. */
  steps: PathStep[];
  /** Lecturas de profundización opcionales (fuera del orden guiado). */
  optional?: PathStep[];
  /** Contenido previsto para esta ruta que AÚN no existe en la biblioteca. */
  missing: string[];
}

interface PathContext {
  path: LearningPath;
  /** Posición del artículo dentro de `steps` (0-based). */
  index: number;
  /** Siguiente paso de la ruta, si lo hay. */
  next?: PathStep;
}

const PATHS: LearningPath[] = [
  {
    slug: "aprender-informatica-desde-cero",
    title: "Aprende informática desde cero",
    tagline: "Entiende de qué está hecho tu ordenador y cómo funciona de verdad.",
    description:
      "Un recorrido para entender el ordenador que usas cada día: qué componentes tiene, cómo elige tu sistema operativo y tus navegadores, y qué más puedes hacer con él. Empieza por lo que ya tocas a diario y termina pudiendo montar tu propio servidor en casa.",
    icon: "laptop",
    steps: [
      {
        slug: "que-es-un-ordenador-y-como-funciona",
        why: "El punto de partida: qué es un ordenador, cómo recibe y procesa la información y qué papel tienen el procesador, la RAM y el almacenamiento.",
      },
      {
        slug: "que-es-un-sistema-operativo",
        why: "Antes de tocar nada, entiende la capa que gestiona procesos, memoria, archivos y dispositivos: sin ella, los programas no podrían funcionar.",
      },
      {
        slug: "archivos-carpetas-y-extensiones",
        why: "El día a día de cualquier equipo: dónde está lo que guardas, qué significan las extensiones y cómo mover archivos sin sustos.",
      },
      {
        slug: "apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil",
        why: "La mejor forma de entender de qué va un ordenador es mirar cómo se elige uno: qué papel juegan la CPU, la memoria y los chips especializados.",
      },
      {
        slug: "el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente",
        why: "Descubre qué diferencia hay entre memoria RAM y almacenamiento, y por qué los SSD cambiaron la velocidad de tu equipo.",
      },
      {
        slug: "el-estado-del-ecosistema-linux-en-el-escritorio",
        why: "Los sistemas operativos vistos en primera persona: qué es Linux, qué ofrece frente a Windows o macOS y cuándo conviene empezar con él.",
      },
      {
        slug: "el-futuro-de-los-navegadores-arc-zen-y-la-vuelta-al-usuario",
        why: "El navegador es tu ventana principal a internet. Aquí entenderás qué hace realmente y por qué hay tanto movimiento en esta categoría.",
      },
      {
        slug: "servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer",
        why: "Con lo aprendido ya puedes entender cómo un ordenador pequeño se convierte en un servidor: límites reales y usos que puedes montar en casa.",
      },
      {
        slug: "el-fin-de-las-contrasenas-passkeys-en-la-vida-real",
        why: "Cierra el recorrido aprendiendo a cuidar tu vida digital: cómo se está sustituyendo la contraseña en la práctica.",
      },
    ],
    missing: [
      "¿Qué es una aplicación y cómo se ejecuta en tu equipo?",
      "¿Qué es internet? Guía absolutamente básica",
      "¿Qué son la nube y los servicios online?",
    ],
  },
  {
    slug: "introduccion-a-la-inteligencia-artificial",
    title: "Introducción a la inteligencia artificial",
    tagline: "De qué hablamos cuando hablamos de IA, y cómo usarla con criterio.",
    description:
      "Ponte al día con la IA de hoy, sin humo: qué son los grandes modelos, qué pueden hacer los agentes, cómo se les da memoria y contexto, y qué riesgos reales hay. Termina automatizando cosas útiles en tu día a día.",
    icon: "brain",
    steps: [
      {
        slug: "gpt-5-claude-4-y-gemini-2-comparativa-practica-de-los-mejores-llms",
        why: "El punto de partida: entender qué hacen los grandes modelos de lenguaje y cómo se diferencian unos de otros en la práctica.",
      },
      {
        slug: "que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software",
        why: "El salto conceptual de la década: cuando la IA no solo responde, sino que ejecuta tareas de varios pasos.",
      },
      {
        slug: "rag-explicado-como-darle-memoria-y-contexto-a-tu-ia",
        why: "Cómo se conectan los modelos con información actual o propia para dejar de inventar: la técnica que sostiene los asistentes serios.",
      },
      {
        slug: "servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia",
        why: "El estándar emergente que permite a un asistente usar herramientas reales: entenderlo desde ahora explica hacia dónde va el software.",
      },
      {
        slug: "automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy",
        why: "Manos a la obra: flujos de automatización que combinan IA con servicios que ya usas, sin necesidad de programar.",
      },
      {
        slug: "prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia",
        why: "Nada inteligente se usa a ciegas: aprende los riesgos reales de los asistentes y cómo proteger tu información.",
      },
    ],
    optional: [
      {
        slug: "bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia",
        why: "La infraestructura que hay detrás de la búsqueda semántica y el RAG, para cuando quieras ir un paso más allá.",
      },
      {
        slug: "datos-sinteticos-entrenar-ia-sin-tocar-datos-personales",
        why: "Cómo se entrena de forma responsable usando datos generados en vez de datos reales.",
      },
      {
        slug: "mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento",
        why: "Qué cambia entre juguetear con un modelo y mantenerlo funcionando en producción.",
      },
    ],
    missing: [
      "¿Qué es la inteligencia artificial? Una guía desde cero",
      "¿Qué es el aprendizaje automático (machine learning)?",
      "Cómo hacer buenas preguntas a un asistente de IA (primeros prompts)",
      "IA generativa: imágenes, audio y vídeo explicados para principiantes",
      "Corre un modelo de IA abierto en tu propio ordenador",
    ],
  },
  {
    slug: "empezar-en-ciberseguridad",
    title: "Empieza en ciberseguridad",
    tagline: "Protege lo tuyo hoy y entiende los ataques de mañana.",
    description:
      "La seguridad menos empresarial y más cotidiana: qué sustituye a las contraseñas, cómo funciona el cifrado de verdad, qué es exactamente un ransomware y qué hace que una red sea segura. Con ejemplos reales y una ruta concreta para seguir profundizando.",
    icon: "shield",
    steps: [
      {
        slug: "el-fin-de-las-contrasenas-passkeys-en-la-vida-real",
        why: "El cambio de hábito número uno: qué son las passkeys, por qué las usan las grandes plataformas y cómo empezar a usarlas tú.",
      },
      {
        slug: "cifrado-extremo-a-extremo-que-protege-y-que-no",
        why: "El concepto que sostiene toda la seguridad digital: qué significa «cifrado de extremo a extremo» y en qué situaciones promete más de lo que da.",
      },
      {
        slug: "ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna",
        why: "El ataque que más daño provoca a hogares y empresas, explicado con sus síntomas y con una defensa que sí depende de ti.",
      },
      {
        slug: "zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta",
        why: "El principio que gobierna la seguridad de redes moderna: por qué «estar dentro» ya no implica «poder confiar».",
      },
      {
        slug: "prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia",
        why: "La seguridad de los asistentes de IA: el tipo de ataque que más crece y que muy poca gente sabe identificar.",
      },
      {
        slug: "coches-conectados-la-nueva-frontera-de-la-ciberseguridad",
        why: "Un escenario real y sorprendente que muestra hasta dónde llega la seguridad digital actual.",
      },
    ],
    optional: [
      {
        slug: "devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final",
        why: "Cómo se integra la seguridad en el desarrollo de software profesional: un buen puente hacia el sector.",
      },
    ],
    missing: [
      "¿Qué es el malware? Virus, troyanos y spyware para principiantes",
      "¿Qué es el phishing y cómo detectar un mensaje engañoso?",
      "Contraseñas de verdad: gestores, 2FA y passkeys sin sustos",
      "¿Qué es el hacking ético y en qué se distingue del delito?",
      "Cómo empezar a estudiar ciberseguridad desde cero",
    ],
  },
  {
    slug: "aprender-redes-y-servidores",
    title: "Aprende redes y servidores",
    tagline: "Cómo llega una web a tu navegador — y cómo se monta todo lo demás.",
    description:
      "El viaje invisible de la información: cómo una página sale de un servidor y llega a tu pantalla, por qué acercarla al usuario lo cambia todo y qué papeles juegan los contenedores y el cloud. Termina montando tu propio homelab como proyecto fin de carrera.",
    icon: "network",
    steps: [
      {
        slug: "como-funciona-realmente-un-cdn-moderno",
        why: "El mejor primer paso: entender cómo se ve hoy una web a escala mundial y qué es una caché de contenido.",
      },
      {
        slug: "edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario",
        why: "La extensión natural de la anterior: qué significa que el código se ejecute cerca del usuario y qué gana tu visita.",
      },
      {
        slug: "contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes",
        why: "Los contenedores son el embalaje estándar del software de servidor: aquí verás qué contienen y por qué se usan.",
      },
      {
        slug: "kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup",
        why: "Cómo se gestionan contenedores según crece un servicio: el papel de Kubernetes y cuándo lo usarías.",
      },
      {
        slug: "como-montar-un-homelab-en-2026-sin-arruinarte",
        why: "La práctica final: montar tu propio laboratorio de servidores en casa, con un presupuesto real y expectativas reales.",
      },
      {
        slug: "autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres",
        why: "Qué servicios puedes llevar a tu homelab de verdad y qué cosas conviene dejar en la nube.",
      },
    ],
    optional: [
      {
        slug: "servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer",
        why: "La puerta de entrada más pequeña: qué puede (y qué no) hacer una Raspberry Pi como servidor.",
      },
      {
        slug: "5g-6g-y-la-red-del-futuro-que-llega-y-cuando",
        why: "Las redes móviles que conectarán todo esto de cara al futuro, explicadas sin marketing.",
      },
    ],
    missing: [
      "¿Qué es internet y cómo funciona? (explicado desde cero)",
      "Direcciones IP y DNS explicados con un ejemplo cotidiano",
      "¿Qué es un servidor y dónde viven realmente las webs?",
      "Tu casa conectada: router, WiFi y puertos básicos",
      "¿Qué es la nube (cloud)? Guía sin siglas",
    ],
  },
  {
    slug: "empezar-en-programacion",
    title: "Empieza en programación",
    tagline: "Principios que importan antes de elegir lenguaje, framework o trabajo.",
    description:
      "Una ruta que evita empezar por la sintaxis: primero los principios que hacen legible un código, después cómo se elige cada herramienta con criterio, cómo se prueban los programas y cómo se termina un proyecto real completo.",
    icon: "code",
    steps: [
      {
        slug: "como-escribir-codigo-legible-10-principios-que-si-importan",
        why: "El arte que convierte código en una carrera larga: nombres, funciones y hábitos que todos agradecerán (empezando por ti).",
      },
      {
        slug: "typescript-vs-javascript-en-2026-tiene-sentido-volver-atras",
        why: "Lenguajes vistos con criterio: qué aporta TypeScript sobre JavaScript y cómo lo piensan los equipos reales.",
      },
      {
        slug: "como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos",
        why: "Frameworks: qué resuelven de verdad y qué preguntas hay que hacerse antes de enamorarse de uno.",
      },
      {
        slug: "diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica",
        why: "Cómo se comunican los programas entre sí: la pieza que conecta tu código con el resto del mundo.",
      },
      {
        slug: "tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun",
        why: "Probar que tu código funciona: qué tests son rentables desde el primer día y cuáles son ruido.",
      },
      {
        slug: "el-backend-perfecto-para-un-side-project-en-2026",
        why: "Proyecto final: juntar todo en un proyecto personal real y terminar, que es lo más difícil.",
      },
    ],
    optional: [
      {
        slug: "contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes",
        why: "Cómo se sirven las aplicaciones ya escritas: un puente natural hacia redes y servidores.",
      },
      {
        slug: "sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos",
        why: "Bases de datos sin drama: cuándo lo simple es una decisión profesional, no un parche.",
      },
      {
        slug: "como-mantener-sano-un-monorepo-grande",
        why: "El código que crece con profesionales: cómo se organiza y se mantiene sin caos.",
      },
    ],
    missing: [
      "¿Qué significa programar? Tu primera mirada honesta",
      "Tu primer programa: qué instalar y de dónde partir",
      "Git y GitHub paso a paso para principiantes",
      "Cómo estructurar tu primer proyecto (y no abandonarlo)",
      "Errores de programación que todos cometemos al empezar",
    ],
  },
  {
    slug: "descubrir-las-profesiones-tecnologicas",
    title: "Descubre las profesiones tecnológicas",
    tagline: "Qué hace cada perfil, cómo trabaja y por qué puede encajar contigo.",
    description:
      "Las profesiones tech contadas desde el trabajo real: qué hace a diario un equipo de plataforma, cómo vive la seguridad un equipo de producto, qué se pide en una entrevista técnica y qué nichos (SEO, IA, datos) hay detrás de cada crisis de talento.",
    icon: "briefcase",
    steps: [
      {
        slug: "seo-en-la-era-de-la-ia-que-cambia-y-que-sigue-igual",
        why: "Un nicho profesional en plena transformación: qué ha cambiado en SEO con la IA y qué sigue sosteniendo la profesión.",
      },
      {
        slug: "observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan",
        why: "El día a día de quien mantiene sistemas vivos (SRE/DevOps/observabilidad): cómo ven la tecnología quienes la operan.",
      },
      {
        slug: "devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final",
        why: "La seguridad como profesión integrada: papel de quien protege mientras el software se construye.",
      },
      {
        slug: "diseno-de-sistemas-como-prepararse-para-una-entrevista-tecnica-senior",
        why: "Cómo se evalúa en un proceso técnico: qué preguntas esconden las entrevistas de diseño de sistemas.",
      },
      {
        slug: "mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento",
        why: "La profesión más joven del sector: qué significa un rol de ingeniería de IA en un equipo real.",
      },
    ],
    optional: [
      {
        slug: "kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup",
        why: "La herramienta que más piden a perfiles de DevOps e ingeniería cloud, contada con honestidad.",
      },
      {
        slug: "zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta",
        why: "Concepto clave si te interesa el camino de analista o arquitecto de seguridad.",
      },
      {
        slug: "bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia",
        why: "Parte del nuevo toolset que aparece en vacantes de IA y datos.",
      },
    ],
    missing: [
      "Guía de rol: ¿qué hace un técnico de sistemas y cómo empezar?",
      "Guía de rol: administrador de sistemas, qué es y qué se le pide",
      "Guía de rol: el camino hacia analista de ciberseguridad",
      "Guía de rol: pentester, el trabajo de engañar sistemas con permiso",
      "Guía de rol: ingeniero de nube (cloud engineer) para principiantes",
      "Guía de rol: DevOps más allá del curro llamado automático",
      "Guía de rol: desarrollador web, las mismas preguntas que te harán",
      "Guía de rol: analista de datos, qué hace y qué herramientas usa",
    ],
  },
];

// --- Resolución en runtime (guardas: nunca enlazar algo que no existe) ---

/** Pasos de una ruta que apuntan a artículos existentes (con aviso si sobran). */
function resolveStep(p: LearningPath, s: PathStep): PathStep | null {
  if (getArticle(s.slug)) return s;
  console.warn(`[paths] la ruta "${p.slug}" referencia un slug inexistente: "${s.slug}"`);
  return null;
}

function resolvedPath(p: LearningPath): LearningPath {
  return {
    ...p,
    steps: p.steps.map((s) => resolveStep(p, s)).filter((s): s is PathStep => s !== null),
    optional: p.optional?.map((s) => resolveStep(p, s)).filter((s): s is PathStep => s !== null),
  };
}

export const LEARNING_PATHS: LearningPath[] = PATHS.map(resolvedPath);

export function getPath(slug: string): LearningPath | undefined {
  return LEARNING_PATHS.find((p) => p.slug === slug);
}

/** Artículos resueltos de los pasos principales (para contadores y tiempo). */
export function stepsAsArticles(p: LearningPath): Article[] {
  return p.steps.map((s) => getArticle(s.slug)).filter((a): a is Article => Boolean(a));
}

export function optionalAsArticles(p: LearningPath): Article[] {
  return (p.optional ?? []).map((s) => getArticle(s.slug)).filter((a): a is Article => Boolean(a));
}

/** Rutas que incluyen un artículo, con su posición y el paso siguiente. */
export function pathContextFor(slug: string): PathContext | undefined {
  for (const p of LEARNING_PATHS) {
    const index = p.steps.findIndex((s) => s.slug === slug);
    if (index === -1) continue;
    return { path: p, index, next: p.steps[index + 1] };
  }
  return undefined;
}

/** Nº de pasos reales y minutos totales de lectura (para tarjetas). */
export function pathStats(p: LearningPath): { steps: number; minutes: number } {
  const steps = stepsAsArticles(p);
  const optional = optionalAsArticles(p);
  const minutes = [...steps, ...optional].reduce((acc, a) => acc + a.readingMinutes, 0);
  return { steps: steps.length, minutes };
}

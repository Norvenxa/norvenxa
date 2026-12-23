import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const backendSideProject = (): ArticleSeed => ({
  slug: "el-backend-perfecto-para-un-side-project-en-2026",
  title: "El backend perfecto para un side project en 2026",
  description:
    "Qué es un backend y qué necesita un proyecto pequeño: cómo habla con el frontend, el papel de las APIs, la base de datos, la autenticación y el alojamiento, con una arquitectura razonable y sus alternativas.",
  categorySlug: "programacion",
  tags: ["Backend", "Side project", "Arquitectura"],
  content: [
    // --- introducción ---
    "Un side project tiene una medida que no aparece en ninguna comparativa de tecnologías: el tiempo entre «tengo una idea» y «la gente la puede usar». Optimizar por esa medida cambia todas las decisiones: lo que vale para un equipo de diez puede ser una trampa para una sola persona. Esta guía explica desde cero qué necesita el lado servidor de un proyecto pequeño y cómo elegir sin litigios.",
    // --- qué es backend ---
    "## Qué es un backend, exactamente",
    "Una aplicación web tiene dos mitades. El frontend es lo que se ejecuta en el navegador del visitante: la interfaz, los botones, lo que ve. El backend es la parte que vive en un servidor: guarda los datos, aplica las reglas y decide qué puede hacer cada usuario. Cuando pulsas «comprar», el frontend muestra el botón; el backend comprueba el stock, registra el pedido y cobra.",
    "La razón de esa separación es la confianza: el código del frontend está en manos de cualquiera, así que ninguna comprobación importante puede vivir solo ahí. Las contraseñas, los precios reales y los permisos viven en el backend.",
    // --- comunicación ---
    "## Cómo se comunica con el frontend: las APIs",
    "Los dos lados hablan por HTTP, el protocolo de la web. El frontend hace peticiones («dame los artículos de este usuario», «crea este pedido») y el backend responde con datos, normalmente en formato JSON (un texto estructurado que ambos entienden). El conjunto de esas peticiones y respuestas se llama API: el contrato entre las dos mitades.",
    "El estilo más común sigue siendo REST, con una dirección por recurso y verbos de lectura, creación o borrado; hay alternativas como GraphQL, gRPC o tRPC. La elección depende de quién consume la API y cómo evoluciona el proyecto; está comparada en detalle en la guía de diseño de APIs.",
    // --- piezas ---
    "## Las cuatro piezas que necesitarás",
    "1. Base de datos. Donde viven los datos cuando el servidor se reinicia. Para empezar basta una sencilla: la elección SQLite/PostgreSQL está explicada en su guía.",
    "2. Autenticación. Saber quién es cada usuario. Hacerlo a mano (contraseñas, sesiones, restablecimientos) es aparentemente fácil y en realidad difícil de hacer seguro: la recomendación habitual es delegarlo a un proveedor de identidad, que ofrece registro con cuentas de Google o Apple, doble factor y enlaces mágicos ya montados.",
    "3. Alojamiento. Para un proyecto pequeño, la plataforma que ya uses para el frontend suele ofrecer también funciones o rutas de servidor: un solo proveedor, un solo despliegue.",
    "4. Pagos y correo (según el proyecto). Si cobras, un servicio de pagos; si envías correos (validación de cuentas, avisos), uno de correo transaccional. Ambos se conectan con poco código.",
    // --- arquitectura ---
    "## Una arquitectura razonable para empezar",
    "Reunido lo anterior, el cuadro típico que llega a producción esta semana tiene esta forma:",
    "- Un framework fullstack (Next, Nuxt, SvelteKit, TanStack Start…): frontend y backend en el mismo proyecto y lenguaje; menos piezas que coordinar. La elección está tratada en su guía.",
    "- Una base de datos gestionada, o un fichero SQLite bien respaldado: que alguien más haga las copias.",
    "- Autenticación de terceros: horas en lugar de semanas, y seguridad probada.",
    "- Despliegue automático: haces push a git y el servidor se actualiza solo. Nada más complejo para un proyecto de una persona.",
    "Esta arquitectura no es «la definitiva»: es la que reduce al mínimo el trabajo de operación, el verdadero enemigo del side project.",
    // --- alternativas ---
    "## Alternativas modernas, sin dogma",
    "- Plataformas que combinan base de datos, autenticación y alojamiento en un panel: excelentes para probar una idea rápido, con el matiz de que te casarás con su forma de trabajar.",
    "- SQLite en producción: para una web en un solo servidor es una opción seria y con menos movimiento; tiene su guía.",
    "- Funciones en el borde (serverless/edge): pagas por uso y escalan solas; contrapunto: límites de tiempo y conexiones a bases de datos menos directas.",
    "- Backend por fases: lanzar solo con frontend y ficheros, y añadir servidor cuando aparezca la primera función que lo necesite. Legítimo y muy común.",
    "Ninguna es «la solución perfecta»: son compensaciones entre control, coste y tiempo.",
    // --- errores ---
    "## Errores típicos del primer backend",
    "- Montar microservicios para una aplicación de una persona: reparte el trabajo en muchos servidores que deben hablar entre sí; tiene sentido en equipos grandes, no aquí.",
    "- Construir la autenticación a mano por orgullo: es la pieza donde un descuido cuesta más caro.",
    "- Optimizar antes de tener usuarios: índices, cachés y réplicas se añaden cuando hay medidas que lo pidan.",
    "- Saltarse los tests: un proyecto pequeño sin pruebas se vuelve intocable en semanas.",
    // --- FAQ ---
    "### ¿Puedo hacer un proyecto sin backend?",
    "Sí: si los datos son públicos y no hay cuentas ni escrituras de usuarios, una web estática vive solo con frontend. La línea la cruza el primer dato que dependa del usuario o deba guardarse en el servidor.",
    "### ¿Fullstack o frontend y backend separados?",
    "Para empezar, fullstack: un solo proyecto, un solo lenguaje, un despliegue. Separarlos tiene sentido cuando hay varios clientes del mismo API (web, móvil) o equipos distintos por lado.",
    "### ¿Y si mi proyecto crece?",
    "La arquitectura de arriba escala más lejos de lo que parece: cambiar de SQLite a PostgreSQL, mover la base de datos a otro servicio o repartir funciones son caminos que no obligan a reescribir todo. Crece cuando los números lo pidan.",
    // --- conclusión ---
    "## En conclusión",
    "El backend es la mitad de confianza de tu aplicación: guarda los datos, aplica las reglas y habla con el frontend a través de una API. Para un side project, la arquitectura sensata minimiza operación: framework fullstack, datos gestionados, autenticación de terceros y despliegue automático, con alternativas cada una con su compensación. El mejor backend no es el que impresiona: es el que te deja lanzar esta semana y crecer después. Para construirlo con orden: [elegir framework frontend](articulo:como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos), [TypeScript vs JavaScript](articulo:typescript-vs-javascript-en-2026-tiene-sentido-volver-atras) para el lenguaje, [SQLite vs PostgreSQL](articulo:sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos) para los datos y [los tests que sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun) para dormir tranquilo.",
  ],
});

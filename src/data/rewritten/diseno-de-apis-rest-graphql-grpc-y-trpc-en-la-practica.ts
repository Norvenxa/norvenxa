import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const apis = (): ArticleSeed => ({
  slug: "diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica",
  title: "Diseño de APIs: REST, GraphQL, gRPC y tRPC en la práctica",
  description:
    "Qué es una API y cómo elegir entre REST, GraphQL, gRPC y tRPC: ventajas y límites de cada estilo con ejemplos sencillos y criterios de decisión.",
  categorySlug: "programacion",
  tags: ["APIs", "Backend", "Arquitectura"],
  content: [
    // --- introducción ---
    "Toda app que ves en tu móvil vive de datos que no están en tu dispositivo: los guarda un servidor y tu app los pide, edita o borra. Los acuerdos que permiten ese intercambio se llaman APIs, y hoy hay cuatro formas dominantes de diseñarlas: REST, GraphQL, gRPC y tRPC. Esta guía explica qué es cada una, qué problema resuelve mejor y cómo elegir sin dramas.",
    // --- qué es una API ---
    "## Qué es una API, en concreto",
    "API son las siglas en inglés de «interfaz de programación de aplicaciones». Una interfaz es un contrato: define qué se puede pedir y qué se puede esperar como respuesta, sin exponer cómo está hecho por dentro. Es como la ventanilla de un banco: no entras en la caja fuerte; pides en la ventanilla y recibes lo que las reglas permiten.",
    "Un ejemplo cotidiano: cuando una app del tiempo muestra la temperatura, no tiene sensores en tu ciudad. Pide los datos al servidor y recibe un paquete organizado. Ese diálogo es la API.",
    // --- REST ---
    "## REST: el estándar que todo el mundo entiende",
    "REST es un estilo de diseño: cada elemento importante tiene su dirección en la web y se usa el vocabulario de HTTP, con verbos como GET (leer), POST (crear), PUT (actualizar) y DELETE (borrar). Una API REST de un blog puede parecerse a:",
    "- GET /articulos/7 → devuelve el artículo 7.",
    "- POST /articulos → crea un artículo nuevo.",
    "- DELETE /articulos/7 → borra el artículo 7.",
    "REST lleva dos décadas funcionando y es la opción por defecto para APIs públicas: es sencillo de probar con cualquier navegador, fácil de cachear y abundante en bibliotecas y documentación. Si dudas, empieza por REST.",
    // --- GraphQL ---
    "## GraphQL: el cliente pide exactamente lo que necesita",
    "En REST, un navegador pide direcciones y recibe respuestas completas; si la respuesta trae de más, se descarta. GraphQL propone lo contrario: hay una sola dirección y el cliente describe la estructura exacta que quiere («de este artículo, el título, la fecha y el nombre del autor»), y exactamente eso es lo que recibe.",
    "Encaja bien cuando el cliente combina datos de varios sitios a la vez, o cuando muchos equipos distintos usan la misma API y cada uno necesita piezas distintas; es el caso típico de apps móviles en redes lentas.",
    "El precio existe: el servidor se complica más para proteger el rendimiento de cada consulta, y el cacheo no es directo como en REST. No lo elijas por moda.",
    // --- gRPC ---
    "## gRPC: eficiencia y contratos estrictos entre servicios",
    "gRPC es una tecnología creada por Google para que programas se comuniquen entre sí a gran velocidad. Su idea central: primero se define el contrato — qué datos se envían y qué se devuelve — en un fichero de definición independiente del lenguaje, llamado protobuf, y después ese contrato genera código listo para usarse en muchos lenguajes.",
    "El envío va comprimido en un formato binario, más ligero y rápido que el texto. Pero está pensado para el tráfico entre servidores, no para el navegador directo, que necesita intermediarios que traduzcan ese formato.",
    // --- tRPC ---
    "## tRPC: cuando tu frontend y tu backend hablan el mismo idioma",
    "tRPC es la opción más joven de las cuatro y es muy específica: vale si tu cliente y tu servidor están escritos en TypeScript. En ese caso, el propio sistema de tipos conecta los dos lados: escribes una llamada en el navegador y el editor te avisa de qué parámetros espera y qué devuelve, sin fichero de contrato aparte ni regeneración de código.",
    "El límite es obvio: si tu API tiene que servirse a clientes en otros lenguajes o a terceros que no usan tu código, tRPC deja de cubrirte. Es una opción de equipo pequeño y stack unificado, no un estándar abierto.",
    // --- cómo elegir ---
    "## Cómo elegir: empieza por quién consume",
    "La pregunta no es «¿cuál es más moderno?», sino «¿quién va a consumir esta API y con qué necesidades?»:",
    "- API pública o de terceros: REST, universal, cacheable y documentada hasta el cansancio.",
    "- Clientes variados que combinan muchos datos de muchas fuentes: GraphQL, sabiendo asumir su coste.",
    "- Servicios internos que se hablan entre sí con requisitos de rendimiento: gRPC.",
    "- Equipo único en TypeScript, frontend y backend juntos: tRPC.",
    "En empresas es normal que convivan varios: REST hacia el exterior y gRPC dentro, por ejemplo. Elegir no es una decisión vitalicia, pero cambiar de estilo cuando miles de clientes dependen de la API sí es doloroso; por eso los cambios serios se publican en versiones (v1, v2…) hasta que la transición es segura.",
    // --- errores ---
    "## Errores típicos al diseñar una API",
    "- Exponer el modelo de base de datos tal cual: el contrato debe responder a quien consume, no a cómo guardas los datos.",
    "- Elegir por moda: GraphQL «porque se llevó el año pasado» añade complejidad que una app pequeña no necesita.",
    "- Trucar los códigos de estado: responder siempre 200 rompe herramientas y cacheado; un 404 significa «no existe», un 401 «no estás autenticado».",
    "- Cambiar la API sin avisar: la primera rotura hacia clientes externos es la que cuesta la confianza.",
    // --- FAQ ---
    "### ¿Puedo mezclar varios estilos en un mismo producto?",
    "Sí, y es normal: cada estilo se adapta a consumidores distintos. La clave es no duplicar sin necesidad: cada interfaz adicional es otro mantenimiento.",
    "### ¿Necesito versionar mi API desde el primer día?",
    "No al empezar un proyecto interno; sí antes de que dependan clientes externos: planifica cómo anunciarás los cambios y cuánto mantendrás la versión antigua.",
    "### ¿REST está anticuado?",
    "No: es el estilo más usado, con más herramientas y documentación, y su simplicidad es una ventaja técnica.",
    // --- conclusión ---
    "## En conclusión",
    "Una API es un contrato, y los cuatro estilos son formas distintas de redactarlo: REST con direcciones y verbos, GraphQL pidiendo lo justo, gRPC a máxima velocidad y tRPC uniendo TypeScript de punta a punta. Elige mirando a los consumidores, no a las modas. Para seguir, lee cómo se prepara el servidor de un proyecto nuevo en [el backend perfecto para un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026), qué base de datos gana en la práctica en [SQLite en producción](articulo:sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos) y cómo verificar que todo funciona en [tests que sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun).",
  ],
});

import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Hechos usados: MCP anunciado por Anthropic a finales de 2024 y adoptado
 * después por otras empresas del sector (documentación pública del proyecto).
 */
export const servidoresMcp = (): ArticleSeed => ({
  slug: "servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia",
  title: "Servidores MCP: la nueva forma de dar herramientas a la IA",
  description:
    "Qué es Model Context Protocol, cómo conecta asistentes de IA con herramientas y aplicaciones, qué son sus clientes y servidores y por qué la seguridad lo es todo, explicado desde cero.",
  categorySlug: "inteligencia-artificial",
  tags: ["MCP", "Agentes", "IA"],
  content: [
    // --- introducción ---
    "Un asistente de IA puede escribir, resumir y explicarlo casi todo. Pero hasta hace poco no podía hacer algo muy básico: consultar tu calendario, crear una tarea o leer un fichero de tu equipo, porque cada fabricante conectaba sus herramientas a su manera. MCP (Model Context Protocol) es el intento de poner orden: un lenguaje común entre los asistentes y las aplicaciones donde vive la información. Esta guía explica qué es, cómo funciona y qué precauciones exige.",
    // --- qué es ---
    "## Qué es MCP, en una frase",
    "Es un estándar abierto, anunciado por Anthropic a finales de 2024, que define cómo un asistente de IA se conecta con herramientas y fuentes de datos externas. La comparación que mejor lo resume: MCP es a las IA lo que el USB es a los periféricos. Antes, cada impresora traía su cable y su programa; con el USB, cualquier aparato se enchufa a cualquier ordenador. Con MCP, un servidor que expone «tus tareas» funciona igual con cualquier asistente compatible, sin integraciones especiales.",
    "La idea caló rápido: tras su lanzamiento, otros actores del sector (entre ellos OpenAI y Google) sumaron compatibilidad en sus productos, y hoy existen cientos de servidores MCP para aplicaciones corrientes: GitHub, Slack, bases de datos, sistemas de ficheros.",
    // --- cliente/servidor ---
    "## Cómo funciona: clientes y servidores",
    "El nombre puede confundir, así que vamos con el mapa de piezas. El asistente (un chat de escritorio, un editor de código con IA, una app que construyas tú) actúa de cliente MCP: es quien busca capacidades. Un servidor MCP es un programita que una aplicación o un desarrollador ofrece y que expone, de forma ordenada, qué se puede hacer: listar incidencias, crear un evento, consultar una tabla.",
    "Cuando conectas un servidor a tu asistente, este pregunta qué ofrece, y esas herramientas se vuelven visibles para el modelo: ahora sabe que existe «crear tarea» y puede usarla si la conversación lo pide. La app, el asistente y el servidor se comunican por mensajes estandarizados; da igual que los dos lados sean de empresas distintas. Y lo importante: un servidor puede ser oficial (lo publica la propia aplicación) o comunitario (lo publicó cualquiera), con la diferencia de confianza que eso implica.",
    // --- ejemplo ---
    "## Un ejemplo de principio a fin",
    "Imagina que trabajas con un asistente de código y conectas el servidor MCP de tu sistema de incidencias. Le escribes: «mira las incidencias asignadas a mí y prepara una rama por cada una». El asistente consulta el servidor, recibe la lista, elige una y usa la herramienta de crear rama de otro servidor (el de tu repositorio). Tú no has abierto ninguna app: has hablado con el asistente y él ha tirado de las herramientas conectadas. Eso, en pequeño, es la promesa de los agentes de IA: poco a poco, trabajar por encargo.",
    // --- aporta ---
    "## Qué aporta frente a las integraciones a mano",
    "Sin un estándar, cada aplicación que quieres conectar exige su propia integración: si tu asistente debe hablar con diez servicios, son diez conexiones programadas a medida, cada una con su autenticación y sus particularidades. Con un protocolo común, el que integra deja de ser cada pareja de productos y pasa a ser cada producto una vez: el asistente que habla MCP puede usar cualquier servidor MCP, y la aplicación que ofrece un servidor MCP alcanza a todos los asistentes compatibles. Es la diferencia entre tejer redes punto a punto y tener un enchufe normalizado.",
    // --- seguridad ---
    "## Seguridad: la parte que de verdad importa",
    "Dar herramientas a un modelo es darle llaves. Las precauciones esenciales: primero, saber qué expone cada servidor que conectas; uno comunitario de dudosa procedencia puede exponer más de lo que dice. Segundo, permisos mínimos: si el asistente solo necesita leer incidencias, no le des permiso para borrarlas. Tercero, credenciales en el servidor, nunca en el modelo: el asistente no debería manejar tus contraseñas. Y cuarto, la trampa más sutil: el contenido que el servidor devuelve es texto que el modelo lee, y un atacante puede haber escondido instrucciones maliciosas dentro (la llamada inyección de prompt, que merece guía propia). Autorizar, limitar y revisar cada llamada no es burocracia: es la diferencia entre un agente útil y un problema.",
    // --- FAQ ---
    "### ¿MCP es un producto de Anthropic?",
    "No: es un estándar abierto que Anthropic publicó, con especificación y utilidades disponibles para que cualquiera implemente clientes y servidores. Su valor depende de que lo adopte el ecosistema, y por eso la compatibilidad de otros fabricantes importa tanto.",
    "### ¿Necesito saber programar para usar servidores MCP?",
    "Para usarlos, no: los asistentes de escritorio más habituales permiten añadir servidores desde su configuración, como quien instala una extensión. Para crear tu propio servidor, sí hace falta programar, aunque existen plantillas y utilidades que lo simplifican.",
    "### ¿Sirve MCP también para automatizaciones por lotes?",
    "MCP está pensado para conversaciones asistidas en tiempo real. Para cadenas de tareas que se ejecutan solas con horarios y condiciones, encaja mejor una herramienta de automatización de flujos.",
    // --- conclusión ---
    "## En conclusión",
    "MCP resuelve un problema de fontanería sin glamour: cómo conectar asistentes de IA con las aplicaciones donde vive el trabajo real, sin tejer una integración distinta por cada pareja de productos. Funciona con una división sencilla: el asistente actúa de cliente, las aplicaciones ofrecen servidores con sus herramientas, y un protocolo común los entiende todos. Su condición de estándar abierto explica su extensión; su punto frágil es la seguridad, que exige permisos mínimos y desconfianza razonable ante servidores desconocidos. Para continuar: [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software), [cómo RAG les da memoria](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia), [la inyección de prompt explicada](articulo:prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia) y [el diseño de APIs que MCP simplifica](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica).",
  ],
});

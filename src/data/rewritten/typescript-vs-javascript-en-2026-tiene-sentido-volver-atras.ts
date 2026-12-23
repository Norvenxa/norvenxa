import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const typescriptVsJavascript = (): ArticleSeed => ({
  slug: "typescript-vs-javascript-en-2026-tiene-sentido-volver-atras",
  title: "TypeScript vs JavaScript en 2026: ¿tiene sentido volver atrás?",
  description:
    "Qué es JavaScript, qué añade TypeScript, cómo funcionan los tipos y cuándo conviene cada uno: una guía desde cero, sin dar nada por sabido.",
  categorySlug: "programacion",
  tags: ["TypeScript", "JavaScript", "Herramientas"],
  content: [
    // --- introducción ---
    "Si has mirado cualquier oferta de trabajo de programación web, habrás visto los dos nombres: JavaScript y TypeScript. Se parecen, conviven en los mismos proyectos y provocan discusiones eternas. Esta guía explica desde cero qué es cada uno y qué son los tipos, y responde la pregunta del título: en 2026, ¿tiene sentido escribir JavaScript puro?",
    // --- javascript ---
    "## Qué es JavaScript, en sencillo",
    "JavaScript es el lenguaje que entienden los navegadores. Cuando pulsas un botón en una web y algo ocurre sin recargar la página (un menú que se abre, un producto que entra en el carrito), detrás está JavaScript: es el único lenguaje que los navegadores ejecutan de forma nativa. Nació en 1995 para pequeñas animaciones y acabó siendo el idioma común de la web, también en servidores (gracias a Node.js) y en apps de escritorio y móvil.",
    "Su fuerza es su inmediatez: escribes, guardas, recargas y funciona. Su talón de Aquiles en proyectos grandes es la poca vigilancia: muchos errores solo aparecen cuando el programa ya está en manos del usuario.",
    // --- typescript ---
    "## Qué añade TypeScript",
    "TypeScript no compite con JavaScript: es JavaScript con una capa de ayuda añadida por Microsoft —anotaciones extra que describen qué clase de datos usa cada parte del código—. Una herramienta (el compilador) las revisa antes de ejecutar y las elimina para dejar JavaScript normal; los navegadores no saben leer TypeScript.",
    "Un ejemplo para entenderlo. Imagina una función que suma al precio los gastos de envío. En JavaScript:",
    "- Le pasas 100 (un número) y 5 de envío: devuelve 105. Perfecto.",
    "- Pero si por error el precio llega como texto («100»), JavaScript no se queja: «100» + 5 da «1005», porque el símbolo de más, con textos, une en lugar de sumar.",
    "El mismo código en TypeScript declara «el precio es un número»: el compilador se detiene antes de ejecutar nada y señala la línea del error.",
    // --- tipos ---
    "## Qué son los tipos y por qué ayudan",
    "Un tipo es una descripción de la forma de los datos: «esto es un número», «esto es un pedido con fecha y total». Tiene tres usos diarios. Primero, detecta errores antes de ejecutar: los fallos tontos (pasar argumentos al revés, escribir mal una propiedad) se ven al escribir, no en producción. Segundo, permite cambiar el código sin miedo: al renombrar una propiedad, el compilador señala todos los sitios que la usan. Tercero, es documentación viva: los tipos de una función te dicen cómo usarla.",
    "En equipos se nota más: los tipos son el acuerdo escrito de qué puede recibir cada función. Por eso en proyectos de producto TypeScript es hoy la norma.",
    // --- coste ---
    "## El coste que hay que reconocer",
    "Sería deshonesto presentarlo como gratis. Los tipos añaden un paso de compilación, algo de configuración y errores propios del sistema de tipos: mensajes a veces crípticos y una curva inicial para quien viene de JavaScript. En un script de veinte líneas, el aparato pesa más que el beneficio. Con los años el coste baja (las herramientas modernas lo traen de serie), pero existe.",
    // --- jsdoc ---
    "## La tercera vía: JavaScript con JSDoc",
    "Entre JavaScript sin ayuda y TypeScript completo hay un punto medio: los comentarios de tipo, llamados JSDoc. Son anotaciones escritas en forma de comentario —texto que el programa ignora y los editores leen—, así que el fichero sigue siendo JavaScript y no hace falta compilar nada. Un editor moderno ofrece con ellos el mismo chequeo de errores y autocompletado.",
    "Encaja en ficheros sueltos y librerías pequeñas donde no quieres un paso de compilación. A escala grande es más verboso, pero demuestra que la pregunta no es «¿tipos sí o no?», sino «¿de qué forma los quiero?».",
    // --- compilador nativo ---
    "## El compilador nativo: lo que cambió en 2026",
    "Durante una década, el reproche principal a TypeScript fue la lentitud en proyectos enormes: su compilador, escrito en JavaScript, tardaba minutos en cientos de miles de líneas. Microsoft lo ha reescrito en Go, un lenguaje compilado, con ganancias de tiempo muy visibles. La revisión pasa de pausa a casi instantánea, y el argumento «TypeScript me hace perder tiempo» pierde fuerza. Ojo: es una mejora de herramienta, no de lenguaje; el resultado sigue siendo JavaScript.",
    // --- cuándo cada uno ---
    "## Cuándo conviene cada uno",
    "- Estás aprendiendo a programar: empieza con JavaScript unas semanas, para entender el lenguaje sin capa extra; añade tipos cuando el código empiece a crecer.",
    "- Proyecto personal pequeño o script puntual: JavaScript, o JSDoc si quieres el chequeo sin compilar.",
    "- Librería pequeña publicada: JSDoc es razonable; TypeScript es lo habitual porque quien la usa agradece los tipos.",
    "- Producto con equipo o proyecto que va a crecer: TypeScript; el ahorro en errores y en entendimiento mutuo lo justifica.",
    "La migración tampoco es una decisión de una noche: TypeScript acepta JavaScript tal cual, así que se pasa de JS a TS poco a poco, fichero a fichero. Por eso «volver atrás» rara vez es necesario: se ajusta la dosis según el proyecto.",
    // --- FAQ ---
    "### ¿TypeScript es otro lenguaje de programación?",
    "Es más exacto pensarlo como un superconjunto de JavaScript con revisión: la sintaxis es la misma; lo añadido son las anotaciones, que se eliminan al compilar. Si sabes JavaScript, ya sabes el 90% de TypeScript.",
    "### ¿Los navegadores ejecutan TypeScript?",
    "No, nunca directamente: se convierte a JavaScript antes, en la máquina de quien desarrolla o en el servidor, no en el navegador del visitante.",
    "### ¿Los tipos evitan todos los errores?",
    "No: evitan los errores de «forma de los datos», que son muy frecuentes. Los de lógica —un impuesto al 21% cuando debía ser al 10%— los detectan los tests, que complementan a los tipos en lugar de sustituirlos.",
    // --- conclusión ---
    "## En conclusión",
    "JavaScript es el lenguaje que la web entiende; TypeScript es ese lenguaje con una revisión de tipos que detecta errores antes de ejecutar. En 2026 la elección no es un estandarte sino una dosis: JavaScript o JSDoc para lo mínimo, TypeScript para lo que va a crecer, y compiladores nativos que han quitado casi todo el coste de velocidad. Para continuar: [un framework frontend](articulo:como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos), [los principios del código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan) y [el backend para un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026).",
  ],
});

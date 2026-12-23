import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const frameworkFrontend = (): ArticleSeed => ({
  slug: "como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos",
  title: "Cómo elegir framework frontend sin arrepentirte en dos años",
  description:
    "Qué es un framework frontend, qué resuelve y en qué se diferencian React, Vue y Svelte: criterios prácticos para elegir el primero sin fanatismos.",
  categorySlug: "programacion",
  tags: ["Frontend", "React", "Frameworks"],
  content: [
    // --- introducción ---
    "A quien empieza en el frontend le espera una decisión que parece definitiva: elegir el framework con el que construir interfaces. La conversación pública no ayuda: guerras de marcas y versiones nuevas cada pocos meses. Esta guía baja esa ansiedad: explica qué es un framework, qué resuelve, en qué se diferencian React, Vue y Svelte, y cómo elegir sin arrepentirte.",
    // --- qué es ---
    "## Qué es un framework y por qué existe",
    "Un framework es un esqueleto de software: piezas ya hechas y reglas sobre cómo encajarlas, sobre las que construyes tu aplicación. La diferencia con una biblioteca (código que llamas cuando quieres) es que el framework llama al tuyo: él marca la estructura y tú rellenas los huecos.",
    "¿Por qué existe? Porque una interfaz web moderna es más compleja de lo que parece: hay que actualizar la página cuando cambian los datos, saber qué pieza depende de qué y repetirlo entre pantallas. Sin framework, cada equipo lo resuelve a su manera, con soluciones parecidas pero incompatibles. Un framework estandariza las soluciones comunes para que te centres en tu aplicación.",
    // --- qué resuelve ---
    "## Qué resuelve de verdad (y qué no)",    "Las tres piezas que todos los frameworks modernos te regalan:",
    "- Componentes: trozos de interfaz reutilizables (una tarjeta de producto, un menú) con su apariencia y su comportamiento juntos. Se escriben una vez y se usan en cualquier pantalla.",
    "- Estado: una manera clara de guardar los datos que cambian (el carrito, si un menú está abierto) y de que la pantalla se actualice sola.",
    "- Comunidad y herramientas: documentación, tutoriales y respuestas en foros; la pieza que más tiempo ahorra.",
    "Lo que no resuelve: las decisiones de arquitectura grandes (cómo estructurar el proyecto, cómo pedir datos al servidor) siguen siendo tuyas, y un framework mal usado también produce código ilegible. Cada uno tiene además su propio vocabulario: cambiar de framework significa reaprender.",
    // --- los tres ---
    "## React, Vue y Svelte: diferencias que importan",
    "Los tres resuelven lo mismo con piezas parecidas. La diferencia está en el enfoque:",
    "- React es, en rigor, una biblioteca: te da el modelo de componentes y la gestión del estado, y alrededor se montan herramientas adicionales. Es el más extendido con diferencia: ecosistema enorme, ofertas de trabajo abundantes y soluciones ya hechas para casi todo. Su forma de mezclar HTML y lógica en el mismo fichero choca al principio y se vuelve natural en días.",    "- Vue es un framework completo con diseño más guiado: separa la estructura, la lógica y el estilo dentro de cada componente, y su documentación es un referente de claridad. Es una elección cómoda para quien empieza.",
    "- Svelte lleva el enfoque al extremo opuesto: gran parte del trabajo lo hace un compilador que convierte tus componentes en JavaScript mínimo. El resultado suele ser ligero y su sintaxis, muy directa; su ecosistema es más pequeño.",
    "¿Y los demás? Solid, Astro, Angular, Qwik… todos son válidos con matices. Para empezar no hace falta compararlos: los tres anteriores cubren la gran mayoría de los casos reales.",
    // --- meta-frameworks ---
    "## Meta-frameworks: la capa que aparece enseguida",
    "En cuanto tu web necesita rutas, datos del servidor o buen posicionamiento SEO, aparece la segunda capa: los meta-frameworks (Next para React, Nuxt para Vue, SvelteKit para Svelte). No compiten con tu framework: son su forma práctica de usarlo en una web real. Aprende primero el framework base una o dos semanas y salta después al meta-framework correspondiente.",
    // --- cómo elegir ---
    "## Cómo elegir para empezar: cuatro preguntas",
    "1. ¿Qué hay a tu alrededor? Si buscas trabajo, mira ofertas reales: React domina el mercado, Vue tiene peso en Europa y en el mundo hispano, Svelte brilla en nichos.",
    "2. ¿Qué material de aprendizaje te convence? Empieza con el tutorial oficial de cada uno: la claridad de la documentación pesa más que cualquier benchmark.",
    "3. ¿Qué proyecto quieres construir? Aprende construyendo algo que te apetezca tener (una lista de tareas, una web de recetas): así el aprendizaje va pegado a un objetivo real.",
    "4. ¿Cuánta comunidad hay? Cuando te atasques, necesitarás que tu error ya le haya pasado a alguien.",
    "Recomendación honesta para quien no tiene criterio todavía: empieza por React o Vue. No porque sean «mejores», sino porque su tamaño de comunidad hace que ningún problema te deje solo. Svelte puede llegar después.",
    // --- errores ---
    "## Errores típicos al elegir",
    "- Elegir por las noticias: el framework del mes apenas cambia lo que aprenderás el primer año: componentes, estado y peticiones de datos.",
    "- Empezar por el meta-framework: Next o Nuxt son estupendos, pero esconder los conceptos base hace frágil el aprendizaje.",
    "- Cambiar de framework en cuanto aparece uno nuevo: migrar una aplicación real cuesta semanas, y merece la pena solo si el actual no cubre una necesidad concreta.",
    "- Confundir el medio con la meta: el objetivo no es «saber React», sino construir interfaces que la gente use.",
    // --- FAQ ---
    "### ¿Se puede hacer una web sin framework?",
    "Sí: para una web estática sencilla basta HTML, CSS y un poco de JavaScript. Los frameworks ganan sentido cuando la interfaz reacciona a datos que cambian con frecuencia. Y hay un camino intermedio: componentes servidos desde el servidor, explicados en [la guía de React Server Components](articulo:react-server-components-que-son-y-cuando-usarlos).",
    "### ¿Y si me equivoco de framework?",
    "El coste es menor de lo que parece: los conceptos (componentes, estado, ciclo de vida) se transfieren entre frameworks; cambia la sintaxis y las herramientas. Tu primer framework no es una sentencia, es una puerta de entrada.",
    "### ¿Importa TypeScript aquí?",
    "Mucho, pero en segundo plano: los tres funcionan con JavaScript normal y con TypeScript. Aprende primero el framework y añade tipos cuando el código crece; para decidir el momento ayuda [la comparativa TypeScript vs JavaScript](articulo:typescript-vs-javascript-en-2026-tiene-sentido-volver-atras).",
    // --- conclusión ---
    "## En conclusión",
    "Un framework resuelve los problemas repetitivos de una interfaz (componentes, estado, herramientas) para que tu esfuerzo vaya a la aplicación. React, Vue y Svelte lo hacen con enfoques distintos: el ecosistema gigante de React, el camino guiado de Vue y el compilador de Svelte. Elige mirando tu entorno, la documentación y el proyecto que quieras construir, y no temes equivocarte: los conceptos viajan contigo. Para seguir, encajan [cómo escribir código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan) y [qué tests sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun).",
  ],
});

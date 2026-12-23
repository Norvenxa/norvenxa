import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados con react.dev (2026-11-22): los Server Components se
 * renderizan antes del bundling en un entorno separado, pueden ejecutarse en
 * build o por petición, no llevan directiva propia y no admiten useState. Se
 * distinguen explícitamente de SSR y de los componentes de cliente.
 */
export const reactServerComponents = (): ArticleSeed => ({
  slug: "react-server-components-que-son-y-cuando-usarlos",
  title: "React Server Components: qué son y cuándo usarlos",
  description:
    "Qué es React, qué es un componente, en qué se diferencian los de servidor y de cliente, cómo llegan los datos y cuándo conviene cada tipo.",
  categorySlug: "programacion",
  tags: ["React", "Frontend", "Arquitectura"],
  content: [
    // --- intro ---
    "React Server Components suena a cambio profundo, y lo es: cambia dónde se ejecuta parte del código. Para entenderlo hacen falta cuatro ideas —React, frontend, backend y componente— y una distinción que casi nadie explica: no son lo mismo que el renderizado en servidor de siempre.",
    // --- react ---
    "## Qué es React",
    "React es una biblioteca de JavaScript para construir interfaces de usuario. Su idea central es describir la pantalla como una función de los datos: si el estado cambia, React calcula qué parte de la interfaz debe actualizarse. Nació en Facebook en 2013 y hoy es una de las bases del frontend moderno; su versión 19 consolidó los Server Components.",
    // --- frontend/backend ---
    "## Frontend y backend, sin misterio",
    "El frontend se ejecuta en el navegador: es lo que ves y tocas. El backend se ejecuta en un servidor: bases de datos, permisos y lógica que no debe estar en manos del usuario. En una aplicación clásica, el navegador pide datos a una API, los recibe en JSON y los convierte en pantalla.",
    // --- componente ---
    "## Qué es un componente",
    "Un componente es una función que devuelve una descripción de la interfaz escrita en JSX, una mezcla de HTML y JavaScript. Recibe datos de entrada, las props, y puede guardar estado propio, como el texto de un formulario. Se combinan como piezas de Lego: un componente puede contener otros.",
    // --- servidor/cliente ---
    "## Componentes de servidor y de cliente",
    "Un componente de servidor se renderiza antes de empaquetar la aplicación, en un entorno separado del navegador y del servidor de SSR. Puede ejecutarse al construir el sitio o en cada petición, y su código nunca se envía al usuario. El de cliente se marca con use client, se incluye en el paquete y puede usar estado, efectos y eventos como un clic.",
    // --- dónde ---
    "## Dónde se ejecuta cada uno",
    "El componente de servidor vive en el servidor o en el proceso de build: allí puede leer una base de datos, usar una clave secreta o importar una biblioteca pesada. El de cliente vive en el navegador y su código viaja hasta allí. Un componente de servidor puede renderizar componentes de cliente, pero uno de cliente no puede importar uno de servidor: se le pasan como hijos o props ya renderizadas.",
    // --- datos ---
    "## Cómo llegan los datos al navegador",
    "El empaquetador combina los datos obtenidos, la salida renderizada de los componentes de servidor y las referencias a los de cliente. El navegador recibe esa mezcla en un flujo serializado, no el código del servidor. Los componentes de cliente se hidratan después para responder a clics y teclado. El usuario ve antes el contenido y descarga menos JavaScript.",
    // --- aporta ---
    "## Qué aportan los Server Components",
    "- Menos JavaScript en el navegador: las bibliotecas pesadas se quedan en el servidor.",
    "- Acceso directo a datos: no hace falta crear una API solo para pintar la primera pantalla.",
    "- Menos cascadas: el servidor resuelve varias consultas antes de responder.",
    "- Secretos a salvo: claves y consultas no viajan al usuario.",
    "- Componentes asíncronos: se puede esperar una consulta dentro del propio componente.",
    // --- no es ssr ---
    "## Server Components no es SSR",
    "El SSR clásico genera HTML a partir de componentes de cliente para que la primera pintura sea rápida; después el navegador descarga el mismo código y lo hidrata. Los Server Components son otra cosa: un tipo de componente cuyo código jamás se envía al cliente. Lo normal es combinarlos: se renderizan los de servidor y el resultado puede enviarse como HTML con SSR. Tampoco son Server Actions: use server identifica funciones, no componentes.",
    // --- actions/frameworks ---
    "## Server Actions y frameworks",
    "Una Server Action es una función que se ejecuta en el servidor y puede invocarse desde el cliente, útil para formularios o para modificar datos sin escribir una API aparte. Se marca con use server. Para usar Server Components hace falta un empaquetador o framework que los implemente, como el App Router de Next.js; no basta con instalar React. La documentación advierte de que las API internas de estas herramientas aún pueden cambiar entre versiones menores.",
    // --- ejemplo ---
    "## Un ejemplo conceptual",
    "Imagina una ficha de producto. El componente de servidor consulta el catálogo, obtiene nombre y precio y los pinta. Dentro coloca un componente de cliente, el botón de añadir al carrito, que necesita estado y un evento de clic. El servidor no envía la consulta: solo el texto renderizado y el código del botón.",
    // --- ventajas/límites ---
    "## Ventajas y limitaciones",
    "- Ventaja: primera carga más ligera y datos resueltos antes de llegar al navegador.",
    "- Ventaja: menos capas de API para el contenido inicial.",
    "- Límite: exige un framework y un modelo mental nuevo; no se activa en cualquier proyecto.",
    "- Límite: los props que cruzan la frontera deben ser serializables.",
    "- Límite: el ecosistema aún se adapta y depurar dos entornos complica el día a día.",
    // --- errores ---
    "## Errores habituales",
    "- Marcar como cliente una página entera y arrastrar todo el árbol.",
    "- Intentar usar useState o un evento dentro de un componente de servidor.",
    "- Importar un componente de servidor desde uno de cliente, en lugar de pasarlo como hijo.",
    "- Confundir Server Components con SSR y esperar que el código se hidrate.",
    "- Pasar funciones o instancias de clase entre ambos mundos.",
    // --- cuándo ---
    "## Cuándo usar cada uno",
    "Usa servidor para leer datos, mostrar contenido, proteger secretos y cargar bibliotecas grandes. Usa cliente para formularios, botones, menús, animaciones y todo lo que dependa del navegador. Cuanto más abajo esté la interactividad, menos código se descarga. No conviertas en cliente lo que solo pinta datos.",
    // --- FAQ ---
    "### ¿Puedo usar Server Components sin Next.js?",
    "Sí, si tu empaquetador o framework los implementa. React documenta la API, pero la integración práctica depende de herramientas que aún están estabilizando sus interfaces.",
    "### ¿Sustituyen a las API?",
    "Para el contenido inicial, muchas veces sí. Para operaciones que otros clientes consumen, una API sigue teniendo sentido.",
    // --- conclusión ---
    "## En conclusión",
    "Los Server Components mueven al servidor el código que no necesita el navegador y dejan en el cliente la interacción. No son SSR ni componentes normales: son una pieza nueva que exige entender la frontera entre entornos. Para seguir: [cómo elegir un framework frontend](articulo:como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos), [cómo diseñar una API](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica) y [TypeScript frente a JavaScript](articulo:typescript-vs-javascript-en-2026-tiene-sentido-volver-atras).",
  ],
});

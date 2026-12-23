import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const edgeComputing = (): ArticleSeed => ({
  slug: "edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario",
  title: "Edge computing: por qué tu backend debería vivir cerca del usuario",
  description:
    "Qué es el edge computing, en qué se diferencia de la nube y del CDN, por qué importa la latencia, qué se ejecuta en el borde y cuáles son sus límites, explicado desde cero.",
  categorySlug: "redes-y-servidores",
  tags: ["Edge", "Latencia", "Arquitectura"],
  content: [
    // --- introducción ---
    "Cuando tu aplicación tarda un momento más de la cuenta en responder, el culpable no suele ser el código: es la distancia. Cada petición viaja físicamente por cables hasta un servidor que puede estar a miles de kilómetros, y esa ida y vuelta paga peaje en cada clic. El edge computing ataca justo ese problema: llevar parte del cálculo hasta cerca del usuario. Esta guía explica qué es, en qué se diferencia de la nube y cuándo merece la pena.",
    // --- latencia ---
    "## El peaje invisible: la latencia",
    "La latencia es el tiempo que tarda un dato en ir de un punto a otro. La luz no va más rápido, así que cada kilómetro de fibra añade microsegundos; los saltos por routers y equipos añaden los suyos; y las peticiones rara vez viajan solas. Aislada, una petición lenta es imperceptible; multiplicada por las decenas de llamadas que hace una página moderna, o encadenada en una acción crítica (un pago, un juego en línea, un vehículo), se nota y puede costar ventas.",
    "La geografía es la clave: por mucho que optimices código, no aceleras la velocidad de la luz. Si el problema es la distancia, la solución es acortar la distancia.",
    // --- qué es edge ---
    "## Qué es el edge computing",
    "Edge computing (computación en el borde) consiste en ejecutar parte del software en puntos de presencia repartidos geográficamente, cerca de los usuarios, en lugar de concentrarlo todo en unos pocos centros de datos. El «borde» es el confín de la red, el punto más cercano al usuario.",
    "Un nodo de borde es una pequeña instalación (una esquina de un centro de datos regional, o incluso servidores dentro de una fábrica o tienda) que puede recibir peticiones y responder por sí mismo. La idea no es nueva: los CDN la popularizaron repartiendo ficheros por el mundo; el edge moderno añade la capacidad de ejecutar código en esos mismos puntos.",
    // --- edge vs cloud vs CDN ---
    "## Edge, nube y CDN: tres cosas distintas",
    "Conviene no mezclarlas. La nube es computación centralizada: tus servidores viven en unos pocos centros de datos grandes, con potencia casi ilimitada, pero lejos de mucha gente. El CDN reparte contenido estático a puntos cercanos; es rápido, pero solo sirve ficheros. El edge va un paso más allá: ejecuta lógica de programación en el borde, con limitaciones, y por eso se describe como «la nube con muchas mini-sedes».",
    "En la práctica no compiten: una aplicación real puede usar edge para lo que exige respuesta inmediata, nube para el cálculo pesado y CDN para lo estático.",
    // --- qué se ejecuta ---
    "## Qué se ejecuta de verdad en el borde",
    "Las plataformas de edge permiten hoy cosas como: autenticar peticiones (¿es válido este token?) sin ir a la nube; limitar el ritmo (rate limiting) por cuenta; personalizar respuestas (idioma, variante de página, geolocalización); reescribir o redimensionar imágenes al vuelo; y servir APIs ligeras completas. En algunos casos, el backend entero de una aplicación mediana puede vivir en el borde.",
    "Lo que no conviene llevar al borde es el cálculo pesado o con estado complejo: entrenar modelos, grandes bases de datos transaccionales, trabajos por lotes. Esos siguen cómodos en la nube.",
    // --- reto del dato ---
    "## El reto del dato: el eslabón incómodo",
    "Ejecutar código cerca del usuario es la parte fácil; el problema serio son los datos. Si tu base de datos vive en un único centro de datos, cada lectura desde el borde vuelve a cruzar el mundo, y la latencia regresa por la puerta de atrás. Las respuestas habituales son tres: cachear en el borde lo que se lee mucho; usar réplicas de lectura repartidas, sincronizadas desde el original; o emplear bases de datos pensadas para el borde, que renuncian a la consistencia inmediata a cambio de velocidad. Cada opción tiene renuncias.",
    // --- usos ---
    "## Dónde ya está funcionando",
    "- Juegos en línea y streaming: servidores regionales para que el reflejo no compita contra la luz.",
    "- Comercio y contenidos: páginas de producto y personalización servidas desde el borde.",
    "- Industria y IoT: procesar lecturas de sensores en la propia planta, sin enviar todo a la nube.",
    "- Vehículos: decisiones que no pueden esperar a un servidor lejano.",
    "Y un caso cotidiano: cuando una web carga al instante, muy probablemente respondió un servidor a pocas decenas de kilómetros, no la nube central de la empresa.",
    // --- ventajas/límites ---
    "## Ventajas, límites y costes",
    "A favor: menos latencia, menos carga sobre la nube central y mejor tolerancia a picos regionales. En contra: entornos más restringidos (menos memoria, menos CPU por petición, no todo el software corre allí), precios que crecen rápido si no se controla el volumen, y la dificultad real de razonar sobre datos repartidos. Depurar un problema en decenas de puntos de presencia también es más incómodo que en un único servidor.",
    // --- FAQ ---
    "### ¿El edge reemplaza al backend?",
    "No lo reemplaza: lo reorganiza. Parte de la lógica (autenticación, personalización, respuestas rápidas) puede vivir en el borde, mientras el núcleo del negocio, los datos y los procesos pesados siguen en la nube o en servidores propios.",
    "### ¿Necesito edge para mi proyecto pequeño?",
    "Probablemente no al principio. Si tus usuarios están en un país y tu servidor en otro, un CDN bien configurado ya resuelve buena parte del problema. El edge completo entra cuando la latencia es crítica para el negocio o el público está muy repartido.",
    "### ¿Es lo mismo que una CDN?",
    "Un CDN mueve ficheros; el edge mueve cómputo. Muchos proveedores de CDN han evolucionado hacia plataformas de edge, pero la diferencia conceptual es esa: servir contenido frente a ejecutar lógica.",
    // --- conclusión ---
    "## En conclusión",
    "El edge computing lleva el código hasta cerca del usuario porque la latencia es, al final, una cuestión de distancia: ni el mejor código acelera la luz. No compite con la nube ni con el CDN; los complementa, y su reto de fondo es el dato, que no se reparte tan fácil como el código. Para la mayoría de proyectos el camino es incremental: primero un CDN, después servicios de borde donde la latencia importe. Para seguir: [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno), [el backend para un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026), [SQLite en producción](articulo:sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos) y [el 5G y el 6G](articulo:5g-6g-y-la-red-del-futuro-que-llega-y-cuando).",
  ],
});

import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const cdnModerno = (): ArticleSeed => ({
  slug: "como-funciona-realmente-un-cdn-moderno",
  title: "Cómo funciona realmente un CDN moderno",
  description:
    "Qué es una CDN, cómo funcionan sus servidores distribuidos, qué papel juegan las cachés y cómo llega el contenido al visitante: ventajas, límites y ejemplos sencillos.",
  categorySlug: "redes-y-servidores",
  tags: ["CDN", "Rendimiento", "Redes"],
  content: [
    // --- introducción ---
    "Cuando abres una página web, sus imágenes, vídeos y hojas de estilo viajan desde algún servidor del mundo hasta tu pantalla. Si ese servidor está lejos, todo tarda más. Una CDN (Content Delivery Network, «red de entrega de contenido») existe para acortar ese viaje: reparte copias del contenido en servidores cerca de los visitantes.",
    // --- el problema ---
    "## El problema: la distancia y la física",
    "Los datos viajan por fibra a una velocidad enorme, pero no infinita: unos 200.000 kilómetros por segundo dentro del vidrio. Un visitante en Buenos Aires y un servidor en Ámsterdam están a 11.000 kilómetros: solo el trayecto de ida y vuelta cuesta milisegundos… y una página moderna hace decenas de peticiones. Además, la señal no va en línea recta: pasa por cables submarinos y puntos de intercambio, y cada salto suma. El resultado se nota: páginas que cargan en medio segundo cerca del servidor tardan varios segundos al otro lado del mundo, y los visitantes abandonan las webs lentas.",
    // --- qué es ---
    "## Qué es una CDN",
    "Una CDN es un conjunto de servidores iguales repartidos por muchas ciudades, todos listos para responder con el mismo contenido. A cada punto se le llama «PoP» (Point of Presence). La web vive en un servidor origen, pero el visitante habla con el PoP más cercano, que le sirve las copias guardadas.",
    "Un ejemplo cotidiano: una cadena de supermercados no envía a cada cliente a la fábrica central; hay tiendas en cada barrio, y la fábrica solo repone. Una CDN es eso mismo: tiendas de contenido repartidas por internet, con un almacén central que las repone.",
    // --- la caché ---
    "## La caché: la idea que lo sostiene",
    "Una caché es una copia guardada en un sitio rápido. Ya usas muchas a diario: el navegador guarda las imágenes de las páginas que visitas para no volver a pedirlas. En una CDN, cada PoP guarda copias del origen: la primera vez que alguien de Buenos Aires pide una foto, el PoP la pide al origen, la entrega y la guarda; las siguientes se sirven desde la copia local, sin cruzar el océano.",
    "Lo importante es cuánto vive cada copia. Eso se indica con cabeceras de caché («esta imagen no cambia en un año», «este dato de stock caduca en un minuto»). El equilibrio es delicado: una copia que vive demasiado sirve contenido viejo; una que caduca enseguida vuelve a obligar al viaje largo. Muchos CDN además «precalientan» sus PoP con lo que prevén que se pedirá.",
    // --- viaje de una petición ---
    "## El viaje de una petición, paso a paso",
    "Sigamos a un visitante de Buenos Aires que abre una web con CDN:",
    "1. Su navegador pregunta la dirección de la web al sistema de nombres de dominio (el «DNS»), que responde con la del PoP más cercano, no con la del origen.",
    "2. El navegador pide la página a ese PoP, que comprueba si tiene copia válida de cada pieza en su caché.",
    "3. Si la tiene, la entrega en milisegundos, sin salir de la región. Si no la tiene o caducó, la pide al origen, la guarda y la entrega: la siguiente persona de Buenos Aires ya la recibirá desde allí.",
    "4. Lo que no se puede cachear —un dato personal, el resultado de una búsqueda— viaja igual hasta el origen, aunque las conexiones entre PoP y origen suelen ser más rápidas que las de un visitante suelto.",
    // --- qué se sirve ---
    "## Qué se sirve desde un CDN (y qué no)",
    "El contenido estático es el terreno natural: imágenes, vídeos, hojas de estilo, ficheros de programa, descargas. No cambia por visitante, así que una copia vale para todos. El dinámico —tu carrito, tu panel— depende de quién pregunta y no se cachea igual.",
    "Aun así, los CDN modernos ayudan también ahí: aceleran la conexión con el origen y pueden cachear respuestas dinámicas unos segundos con reglas específicas; algunos ejecutan código en el propio PoP, la idea detrás del [edge computing](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario).",
    // --- ventajas ---
    "## Ventajas reales para una web",
    "- Velocidad percibida: las piezas pesadas llegan desde la ciudad del visitante; la página parece instantánea en cualquier parte del mundo.",
    "- Menos carga en el origen: la mayoría de peticiones nunca llega a tu servidor; menos ancho de banda y picos mejor aguantados.",
    "- Más disponibilidad: si un PoP falla, atiende otro, y el CDN absorbe parte de los ataques de denegación de servicio antes de que lleguen al origen.",
    "- Mejor posicionamiento: los buscadores valoran la velocidad, sobre todo en móvil.",
    // --- límites ---
    "## Limitaciones que conviene conocer",
    "- No sustituye al backend: si tu base de datos está en un único sitio, las operaciones dinámicas siguen dependiendo de la distancia.",
    "- Contenido personalizado gana poco: lo que cambia por usuario apenas se cachea.",
    "- Configuración y depuración propias: reglas de caché mal puestas sirven contenido viejo, y depurar dónde está cada copia añade complejidad.",
    "- Coste según consumo: para webs pequeñas con visitantes locales puede no compensar; con público global o ficheros pesados, casi siempre sale a cuenta.",
    // --- FAQ ---
    "### ¿Un CDN y un hosting son lo mismo?",
    "No. El hosting guarda tu web en un sitio; el CDN distribuye copias de partes de esa web para acercarlas al visitante. Se usan juntos: el origen sirve la verdad, el CDN la acerca. Incluso un servidor casero puede servirse a través de uno.",
    "### ¿Todo el tráfico pasa por el CDN?",
    "Solo el que quieras: se configura qué rutas o tipos de fichero pasan por la red y cuáles van directos al origen. Muchas webs cachean solo imágenes y ficheros estáticos.",
    "### ¿Un CDN mejora el SEO por sí solo?",
    "Ayuda, no basta: mejora la velocidad, que es un factor, pero el posicionamiento depende de mucho más —contenido, estructura, experiencia—.",
    // --- conclusión ---
    "## En conclusión",
    "Un CDN moderno es un sistema de tiendas de contenido: copias del material que no cambia, repartidas por el mundo y gobernadas por reglas de caché. Para el visitante, la página llega antes; para tu servidor, menos trabajo. Su límite es claro: no mueve tu lógica ni tus datos. Para seguir, encajan [la idea de computar cerca del usuario](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario), [la red del futuro: 5G y 6G](articulo:5g-6g-y-la-red-del-futuro-que-llega-y-cuando) y [montar un homelab](articulo:como-montar-un-homelab-en-2026-sin-arruinarte).",
  ],
});

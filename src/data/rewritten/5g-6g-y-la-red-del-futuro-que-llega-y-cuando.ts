import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: el 6G se describe como investigación y estandarización (3GPP,
 * primeras redes comerciales esperadas alrededor de 2030), nunca como
 * tecnología comercial actual. Sin cifras no verificables.
 */
export const redMovil5g6g = (): ArticleSeed => ({
  slug: "5g-6g-y-la-red-del-futuro-que-llega-y-cuando",
  title: "5G, 6G y la red del futuro: qué llega y cuándo",
  description:
    "Cómo funciona una red móvil, qué cambia con el 5G, qué son las bandas de frecuencia, qué usos tiene hoy y qué se investiga de verdad en el 6G, explicado desde cero.",
  categorySlug: "redes-y-servidores",
  tags: ["5G", "6G", "Conectividad"],
  content: [
    // --- introducción ---
    "Cada pocos años, la telefonía móvil cambia de número y de promesa. Con el 5G nos prometieron coches que se conducen solos y cirugías a distancia; con el 6G ya se habla de internet táctil y hologramas. Entre el marketing y la realidad hay una explicación técnica que conviene conocer: qué puede hacer cada red, qué limita su despliegue y qué parte del futuro ya está aquí. Esta guía lo desmonta.",
    // --- cómo funciona ---
    "## Cómo funciona una red móvil",
    "Una red móvil divide el territorio en celdas, cada una servida por una estación base: la antena que ves en los tejados. Tu móvil no se comunica «con internet», sino con la antena más cercana; esa antena conecta con la red del operador, y esta con el resto del mundo. El recurso escaso es el espectro: las operadoras compran porciones de frecuencias (bandas) al Estado, porque dos señales en la misma frecuencia en el mismo sitio se estorban. Cada generación (4G, 5G) es en el fondo un acuerdo internacional, elaborado en el consorcio 3GPP, sobre cómo usar ese espectro mejor que la anterior.",
    // --- 4G vs 5G ---
    "## Qué cambia con el 5G respecto al 4G",
    "El 5G no es solo «más velocidad». Sus mejoras reales son tres: más capacidad (el espectro que usa permite atender a muchos más dispositivos en zonas densas, donde el 4G se satura), menos latencia (el tiempo de ida y vuelta baja de forma notable respecto al 4G, lo que importa en tiempo real) y más flexibilidad en cómo se asigna el espectro a cada tipo de servicio. La velocidad pico que se cita en las noticias es la de laboratorio; la experimentada en la calle depende de la banda que use tu teléfono y de lo cargada que esté la antena.",
    // --- bandas ---
    "## Las bandas: el truco y el compromiso",
    "El 5G se reparte en tres familias de frecuencias con una disyuntiva física en el fondo: a más frecuencia, más datos por segundo, pero menos alcance y peor resistencia a los obstáculos. Las bandas bajas cubren mucho con poca velocidad, y son las que dan cobertura amplia; las intermedias (la «capa de rendimiento» en la mayoría de países) equilibran alcance y velocidad; y las ondas milimétricas, altísimas en frecuencia, ofrecen velocidades enormes con celdas tan pequeñas que requieren antenas por bloque, y que hoy se concentran en estadios, centros urbanos y fábricas. Por eso hay ciudades donde el 5G brilla y carreteras donde tu móvil dice 5G pero rinde como 4G: la portada del mapa importa tanto como la tecnología.",
    // --- usos actuales ---
    "## Para qué se usa hoy de verdad",
    "- Móviles: más capacidad en sitios llenos y menores tiempos de respuesta; el beneficio que casi nadie percibe por nombre.",
    "- FWA (acceso fijo inalámbrico): internet de casa por la red móvil, una solución real donde no llega la fibra, con antenas de exterior para recibir la señal.",
    "- Industria y logística: redes privadas en fábricas y puertos, donde la baja latencia y el control del espectro permiten automatizar procesos.",
    "- Vehículos conectados y ciudades: telemetría, gestión de tráfico y servicios que ya explicamos en la guía de coches conectados.",
    "Las promesas grandes (cirugía remota, conducción autónoma dependiente de la red) siguen en fase piloto: la red es un ingrediente, no la solución completa.",
    // --- 6G ---
    "## El 6G: qué se investiga y qué no es todavía",
    "Aquí hay que ser precisos. El 6G no es una tecnología comercial: está en fase de investigación y de primeras definiciones normativas. El 3GPP, el organismo que estandariza las redes móviles, ha arrancado el trabajo de estudio para las primeras especificaciones 6G, y las redes comerciales se prevén para alrededor de 2030, con despliegue gradual después. Lo que se investiga: espectros aún más altos, integración más profunda con inteligencia artificial en la propia gestión de la red, y nuevas formas de combinar comunicación y detección del entorno (que la red «sienta» lo que pasa alrededor). Todo eso son objetivos de investigación, no características comprables: cualquier producto que hoy se anuncie como 6G es marketing.",
    // --- límites ---
    "## Los límites que nadie resuelve con un número",
    "Las redes móviles chocan contra tres fronteras que el marketing rara vez menciona. La infraestructura: cada antena cuesta dinero, permisos y electricidad, y el 5G con ondas milimétricas exige una densidad de antenas que hace el despliegue lento y caro fuera de las urbes. La brecha: cobertura no es servicio; hay zonas donde la señal existe pero la calidad no alcanza. Y el coste: usar más espectro y más antenas tiene que pagarse con tarifas o con eficiencia, y ese equilibrio económico decide el ritmo real del despliegue, no los comunicados.",
    // --- FAQ ---
    "### ¿Necesito un móvil 5G ya?",
    "Si tu móvil funciona bien, no hay prisa: el 4G seguirá funcionando durante años. Cambia de teléfono por el 5G cuando renueves, y comprueba que soporte las bandas intermedias de tu país, que es donde el 5G real tiene sentido.",
    "### ¿El 5G es peligroso para la salud?",
    "Los organismos internacionales de seguridad radiológica mantienen que las frecuencias que usa el 5G son no ionizantes y que las exposiciones habituales están muy por debajo de los límites establecidos. Es un tema vigilado con estudios continuos; no hay base científica para el alarmismo.",
    "### ¿Cuándo será normal el 6G?",
    "Con toda probabilidad, en la década de 2030: primeras especificaciones en camino, redes comerciales alrededor de 2030 y adopción masiva después. Hasta entonces, es investigación.",
    // --- conclusión ---
    "## En conclusión",
    "Una red móvil es un mosaico de celdas que comparten espectro comprado, y cada generación acuerda usarlo mejor: el 5G aporta capacidad, menos latencia y bandas con distintas disyuntivas de alcance. Sus usos reales hoy son la capacidad en zonas densas, el acceso fijo inalámbrico y las redes privadas industriales; el 6G es todavía investigación y estandarización, con redes comerciales esperadas hacia 2030. La red del futuro llega, pero al ritmo de las antenas, los permisos y la economía. Para seguir: [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno), [por qué computar cerca del usuario importa](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario) y [la ciberseguridad de los coches conectados](articulo:coches-conectados-la-nueva-frontera-de-la-ciberseguridad).",
  ],
});

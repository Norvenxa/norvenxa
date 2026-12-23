import type { ArticleSeed } from "../types";

/**
 * Artículo nuevo (FASE E, 2026-12-21), categoría «Informática básica».
 * Guía introductoria del sistema operativo; complementa (no repite) el
 * artículo de Linux de escritorio, que trata una distribución concreta.
 */
export const sistemaOperativo = (): ArticleSeed => ({
  slug: "que-es-un-sistema-operativo",
  title: "¿Qué es un sistema operativo? Guía para principiantes",
  description:
    "Qué es un sistema operativo y cómo gestiona procesos, memoria, archivos y dispositivos, con las diferencias entre Windows, Linux y macOS.",
  categorySlug: "informatica-basica",
  tags: ["Sistemas operativos", "Informática básica", "Conceptos"],
  cover:
    "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=1200&h=675&q=70&fm=webp",
  content: [
    "Cuando enciendes un ordenador, lo primero que aparece no es tu navegador ni tu juego favorito: es una capa de software que prepara el equipo para que todo lo demás funcione. Esa capa es el sistema operativo: casi nunca la miras de frente, pero decide tu experiencia, desde qué programa abre los enlaces hasta si un archivo se puede modificar.",
    "## Qué es un sistema operativo",
    "El sistema operativo (SO) es el programa principal de un dispositivo: se carga primero, gestiona los recursos y ofrece un escenario estable sobre el que se instalan y ejecutan el resto de las aplicaciones. En Windows hablamos de «Windows» como si fuera un programa, pero en realidad es un conjunto enorme: el núcleo que toca el hardware, la interfaz donde haces clic, el explorador de archivos y los servicios que arrancan en segundo plano.",
    "Sin sistema operativo, un ordenador solo mostraría una pantalla de comandos esperando órdenes escritas a mano. El SO traduce entre dos mundos que no hablan el mismo idioma: tus programas y los circuitos.",
    "## Por qué es necesario",
    "Imagina un programa de texto que tuviera que saber qué impresora tienes, cómo repartir la memoria entre ventanas y cómo acceder al disco: sería inviable, habría un programa para cada combinación de hardware. El sistema operativo resuelve eso centralizando el trabajo: las aplicaciones le piden guardar, imprimir o conectarse, y él se ocupa de hablar con el equipo. Por eso, antes de instalar cualquier software, conviene saber [qué es el hardware con el que se va a encontrar](articulo:hardware-y-software-diferencias).",
    "## Qué hace por dentro: cuatro gestiones",
    "### Procesos",
    "Un proceso es un programa en marcha. El SO decide cuántos corren a la vez, cuánto tiempo usan el procesador y cuándo pausarlos, para que puedas tener abiertos el navegador, la música y una hoja de cálculo sin que nada se caiga. Si un proceso se descontrola, el sistema lo termina; de ahí que a veces una aplicación «deje de responder».",
    "### Memoria",
    "La RAM es limitada, y el SO la reparte con cuentagotas: cada programa recibe su espacio y lo que sobra, lo libera al cerrar. También puede usar parte del disco como memoria de apoyo cuando la RAM se llena, aunque a velocidad muchísimo menor.",
    "### Archivos y carpetas",
    "El SO organiza la información en unidades, carpetas y archivos, y controla quién puede leer o escribir cada cosa. Ese tema merece su propia guía: [archivos, carpetas y extensiones](articulo:archivos-carpetas-y-extensiones) explican el día a día de esta gestión.",
    "### Dispositivos",
    "Teclado, tarjeta gráfica, wifi, impresora: cada pieza necesita un controlador, un pequeño programa que el SO carga para hablar con ella. Cuando un dispositivo falla «desde que actualizaste», casi siempre es el controlador o el propio SO el que entra en conflicto.",
    "## Interfaz gráfica y línea de comandos",
    "La interfaz gráfica es lo que ves y tocas: ventanas, iconos, menús. Está pensada para explorar sin memorizar nada. La línea de comandos es un texto donde escribes órdenes concretas; parece más dura, pero es más rápida para tareas repetitivas y deja constancia exacta de lo que se hace. La mayoría de los sistemas ofrecen ambas, y no son mundos enfrentados: los profesionales usan la terminal para automatizar y la gráfica para todo lo demás. En el artículo de [Linux de escritorio](articulo:el-estado-del-ecosistema-linux-en-el-escritorio) verás cómo conviven en la práctica.",
    "## Windows, Linux y macOS",
    "- Windows: el más instalado en ordenadores de sobremesa y portátiles; gana en compatibilidad con juegos y software de oficina, y por venir preinstalado en la mayoría de equipos.",
    "- macOS: exclusivo de los ordenadores Apple; se integra con el resto de sus dispositivos y destaca por su acabado y estabilidad, con un catálogo de hardware cerrado.",
    "- Linux: de código abierto, gratuito y enormemente variable: hay distribuciones para servidores, para programar o para escritorios cotidianos. Requiere algo más de curiosidad, y a cambio te deja ver y tocar casi todo.",
    "Ninguno es «el mejor» en abstracto: depende de lo que necesites, del software con el que trabajes y de cuánto quieras investigar.",
    "## El sistema operativo de tu móvil y otros dispositivos",
    "Los teléfonos usan Android e iOS; los relojes y altavoces inteligentes sistemas embebidos más pequeños; los routers, cámaras y electrodomésticos llevan también uno, aunque apenas lo veas. Incluso los coches modernos encienden un sistema operativo al arrancar. La idea es siempre la misma: una capa que gestione el hardware y ejecute aplicaciones, con una interfaz adaptada a cada pantalla.",
    "### ¿Puedo cambiar el sistema operativo de mi ordenador?",
    "Sí, en muchos equipos se puede instalar otro —lo más habitual es pasar de Windows a alguna distribución de Linux—, pero antes conviene comprobar compatibilidad con tus programas y hacer copias de seguridad. No es un paso para el primer día, y no hace falta: el sistema con el que viene tu equipo suele ser suficiente.",
    "### ¿Es seguro el sistema operativo por sí solo?",
    "Ningún sistema es inmune, pero todos los actuales incluyen cortafuegos, control de permisos y actualizaciones de seguridad. Mantenerlo actualizado y descargar programas de fuentes oficiales son las dos medidas que más rinden.",
    "### ¿Por qué se reinicia solo mi equipo?",
    "Los reinicios suelen deberse a actualizaciones pendientes, controladores conflictivos o fallos de hardware. Si el patrón se repite, el registro de errores del propio sistema es el primer sitio donde mirar.",
    "## Conceptos básicos, resumidos",
    "- Núcleo: la parte del sistema que se comunica directamente con el hardware.",
    "- Proceso: un programa en marcha, con el tiempo de procesador y la memoria que ocupa.",
    "- Controlador: el programa que permite al sistema hablar con un dispositivo concreto.",
    "- Permisos: qué usuarios o programas pueden leer o modificar cada archivo.",
    "## En conclusión",
    "El sistema operativo es el intermediario indispensable entre el hardware y todo lo que usas: reparte procesos, memoria, archivos y dispositivos, y te ofrece la interfaz —gráfica o de comandos— para manejarlo. Windows, macOS y Linux son tres maneras de resolver lo mismo, y el mismo principio aparece en tu móvil, tu reloj o tu router. Para seguir, vuelve al principio con [qué es un ordenador](articulo:que-es-un-ordenador-y-como-funciona) o explora [Informática básica](categoria:informatica-basica).",
  ],
});

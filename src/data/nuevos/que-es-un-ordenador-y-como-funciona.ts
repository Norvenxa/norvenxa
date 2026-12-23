import type { ArticleSeed } from "../types";

/**
 * Artículo nuevo (FASE E, 2026-12-21), categoría «Informática básica».
 * No sustituye a ningún seed legado: se añade al ensamblador desde
 * `src/data/nuevos/index.ts`. Enfoque introductorio, sin jerga previa.
 */
export const queEsUnOrdenador = (): ArticleSeed => ({
  slug: "que-es-un-ordenador-y-como-funciona",
  title: "¿Qué es un ordenador y cómo funciona?",
  description:
    "Qué es un ordenador, cómo recibe y procesa la información y qué papel desempeñan el procesador, la memoria RAM y el almacenamiento, sin jerga técnica.",
  categorySlug: "informatica-basica",
  tags: ["Informática básica", "Hardware", "Conceptos"],
  cover:
    "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&h=675&q=70&fm=webp",
  content: [
    "Un ordenador parece una caja que hace cosas misteriosas, pero su idea es tan simple como la de una cocina: recibe ingredientes, los prepara según una receta y te devuelve un plato. La diferencia es que los ingredientes son información y la receta es un programa. Entender ese ciclo —entrar, procesar, guardar, salir— es el mejor punto de partida para no usar la tecnología a ciegas.",
    "## Qué es un ordenador",
    "Un ordenador es una máquina electrónica capaz de recibir información, seguirla mediante instrucciones y devolver el resultado. Esas instrucciones están guardadas también en el propio equipo: un programa no es magia, es una lista de pasos que la máquina ejecuta tal cual, muy deprisa y sin olvidarse de ninguno. Por eso se dice que un ordenador no entiende nada: repite operaciones con precisión milimétrica, y de esa repetición sale todo lo que hacemos con él.",
    "La palabra «ordenador» viene del verbo ordenar: ordena números y datos. Aunque hoy sirva para escribir o ver películas, por dentro sigue haciendo lo mismo: sumar, comparar y mover números.",
    "## Para qué sirve",
    "Sirve para casi cualquier tarea que se pueda describir con reglas. En un banco calcula intereses; en una cocina digitaliza recetas; en un coche controla inyección y frenada; en un hospital monitoriza pacientes. En casa lo usamos para escribir, comunicarnos o estudiar, pero también hay ordenadores dentro de la tele, el lavavajillas y el reloj: son más pequeños y hacen una sola cosa, pero funcionan con los mismos principios.",
    "## Cómo recibe y procesa la información",
    "El proceso tiene tres fases que se repiten sin parar:",
    "1. Entrada: llegan datos desde fuera —lo que escribes en el teclado, lo que capta el micrófono, lo que envía una web.",
    "2. Procesamiento: el equipo transforma esos datos siguiendo las instrucciones del programa que estés usando.",
    "3. Salida: el resultado vuelve hacia ti —en la pantalla, en los altavoces o guardado para más tarde.",
    "Mientras lees estas líneas, el ciclo se repite decenas de veces por segundo: el navegador pide la página, la procesa y la dibuja. Si algo se queda corto en cualquiera de las tres fases, lo notas al momento: pantalla en blanco, sonido entrecortado o una respuesta tardía.",
    "### El procesador: trabaja rápido, no piensa",
    "El procesador (CPU) es el que ejecuta las instrucciones. Recibe órdenes sencillas —mover un número, comparar dos valores, saltar a otro paso— y las hace a una velocidad enorme. La cifra de GHz indica cuántos ciclos por segundo es capaz de dar, pero no lo explica todo: importa también cuántas instrucciones resuelve por ciclo y para qué tipo de tareas. Un procesador no es un cerebro: no razona ni decide; aplica reglas. Esa distinción conviene tenerla clara antes de hablar de inteligencia artificial.",
    "## RAM y almacenamiento: dos formas de recordar",
    "La memoria RAM es la mesa de trabajo: guarda lo que el procesador está usando ahora mismo —el texto que escribes, la web abierta, el juego en marcha— y se borra al apagar el equipo. Su ventaja es la velocidad; su límite, que no recuerda nada cuando cortas la corriente.",
    "El almacenamiento (SSD o disco duro) es el armario: más lento que la RAM, pero mantiene tus archivos, el sistema operativo y los programas aunque apagues todo. Si la RAM es donde trabajas, el almacenamiento es donde guardas. Un ordenador necesita las dos: sin RAM no puede procesar con fluidez y sin almacenamiento no arranca ni conserva nada. Si quieres profundizar en esa diferencia, en NORVENXA lo explicamos en [el futuro del almacenamiento](articulo:el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente).",
    "## Entrada, procesamiento, almacenamiento y salida",
    "Para no perderse, conviene distinguir las cuatro piezas por lo que hacen:",
    "- Entrada: teclado, ratón, micrófono, cámara, sensor o red. Todo lo que entra.",
    "- Procesamiento: el procesador (y la GPU cuando hay gráficos) transforma la información.",
    "- Almacenamiento: SSD, disco o memoria extraíble. Dónde se queda la información.",
    "- Salida: pantalla, altavoces, impresora. Todo lo que sale.",
    "Un mismo dispositivo puede jugar varios papeles: el micrófono del portátil es entrada y sus altavoces son salida; la nube es almacenamiento que está en otro ordenador. Pensar en el recorrido de la información sirve para diagnosticar casi cualquier problema cotidiano.",
    "## No todos los ordenadores son iguales",
    "El sobremesa es potente, ampliable y fijo sobre una mesa; el portátil integra todo en un cuerpo ligero con batería, a cambio de menos margen para mejorarlo. Más allá hay formas para cada necesidad: teléfonos y tabletas, que son ordenadores de bolsillo; servidores, ordenadores dedicados a atender a muchos a la vez; y placas pequeñas como la Raspberry Pi, ideales para aprender. Todos comparten el mismo esquema de entrada, procesamiento, almacenamiento y salida; cambia la potencia, el tamaño y para qué están pensados.",
    "### ¿Y el móvil es un ordenador?",
    "Sí: procesador, memoria, almacenamiento y sistema operativo, igual que un portátil, con la interfaz adaptada a una pantalla táctil. Por eso mismo conviene cuidarlo: los mismos principios de archivos y seguridad que aplicas en el escritorio también valen allí.",
    "### ¿Se puede usar un ordenador sin saber programar?",
    "Por supuesto. Usar un ordenador consiste en dar instrucciones a programas que otros han escrito; programar es escribir esas instrucciones. Con entender qué es un [sistema operativo](articulo:que-es-un-sistema-operativo) y cómo se organizan los archivos, tienes para el día a día.",
    "### ¿Por qué se llena la memoria RAM y todo se ralentiza?",
    "Cuando la RAM se queda sin espacio, el sistema usa parte del almacenamiento como mesa de trabajo improvisada, y eso es mucho más lento. Cerrar programas que no usas o añadir más RAM —si tu equipo lo permite— suele ser la solución.",
    "## En conclusión",
    "Un ordenador recibe información, la procesa siguiendo instrucciones, la guarda y la devuelve: ese ciclo, repetido a gran velocidad, explica todo lo que hace. El procesador manda, la RAM sostiene el trabajo del momento y el almacenamiento conserva el resto. Con esa base ya puedes mirar cualquier dispositivo —un portátil, un móvil o una placa— y entender de qué está hecho. Sigue en [Informática básica](categoria:informatica-basica) con [qué es un sistema operativo](articulo:que-es-un-sistema-operativo) y [la diferencia entre hardware y software](articulo:hardware-y-software-diferencias).",
  ],
});

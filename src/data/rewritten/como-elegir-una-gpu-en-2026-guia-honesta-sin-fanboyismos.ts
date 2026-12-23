import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const gpu2026 = (): ArticleSeed => ({
  slug: "como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos",
  title: "Cómo elegir una GPU en 2026: guía honesta, sin fanboyismos",
  description:
    "Cómo elegir una tarjeta gráfica sin caer en marcas ni mitos: qué mirar (VRAM, consumo, drivers), qué papel juega en la IA local y errores típicos.",
  categorySlug: "hardware",
  tags: ["GPU", "Gaming", "IA"],
  content: [
    "Elegir una GPU (una tarjeta gráfica) es una de esas compras donde el marketing hace más ruido que la información útil. Hay nombres llamativos, ediciones especiales y guerras de marca en todos los foros. Esta guía intenta lo contrario: poco drama y un método ordenado en cuatro pasos.",
    // --- qué hace una GPU ---
    "## Primero: qué hace realmente una GPU",
    "Tu ordenador tiene un procesador generalista (la CPU) y, en muchos equipos, además una GPU: un chip especializado en hacer muchísimos cálculos simples al mismo tiempo. La CPU resuelve bien lo variado y lo que debe ir paso a paso. La GPU brilla cuando el problema se puede repartir en miles de trozos idénticos e independientes.",
    "Eso ocurre al pintar los píxeles de un videojuego, al aplicar efectos en un vídeo y, cada vez más, al ejecutar modelos de IA, cuyo cálculo es una enorme colección de multiplicaciones independientes.",
    "Si solo navegas, ves vídeo y escribes correos, probablemente no necesites tarjeta dedicada: los gráficos integrados en la CPU moderna cubren ese uso sin dificultad.",
    // --- definir el uso ---
    "## Empieza por el uso, no por la marca",
    "El error más común es empezar por el nombre del modelo. Invierte el orden: primero decide qué vas a hacer con ella. Los usos típicos tienen requisitos muy distintos:",
    "- Jugar: manda la resolución (los píxeles que la tarjeta repinta cada segundo) y la calidad gráfica del juego. A mayor resolución, más trabajo.",
    "- Editar vídeo o renderizar 3D: cada programa aprovecha la GPU a su manera. Busca pruebas de tu herramienta concreta.",
    "- Ejecutar modelos de IA en tu propio equipo: pesan la memoria de la tarjeta y qué soporte de software ofrece cada marca.",
    "- Ofimática y navegación: los gráficos integrados en la propia CPU bastan. No compres tarjeta dedicada solo por miedo a quedarte corto.",
    // --- características ---
    "## Qué mirar con lupa",
    "Definido el uso, estas son las características que de verdad cambian la experiencia:",
    "- Memoria de la tarjeta (VRAM): es la memoria «de trabajo» de la GPU: guarda las texturas del juego o las piezas del modelo de IA. Cuando se acaba, parte del trabajo pasa a la RAM, más lenta. En tareas exigentes suele ser el primer límite.",
    "- Rendimiento en tu caso: los benchmarks sintéticos — pruebas con puntuaciones globales — sirven de primer vistazo, pero la cifra que decide es el rendimiento en tu caso concreto. Busca comparativas independientes de lo que planeas hacer.",
    "- Consumo y calor: las tarjetas más potentes consumen más y despiden más calor. Comprueba que tu fuente soporta el consumo del modelo elegido y que tu caja ventila bien.",
    "- Drivers y soporte: el driver es el software que conecta el sistema con la tarjeta, y mejora con actualizaciones. Infórmate de cómo se porta la marca en tu escenario, sobre todo si tus programas concretos trabajan mejor con unas marcas que con otras.",
    "- Compatibilidad física: mide tu caja, la ranura y los conectores de la fuente. Buena parte de los disgustos tras comprar son físicos, no de rendimiento.",
    // --- IA local ---
    "## GPU e IA en local: aquí la VRAM manda",
    "Si te interesa ejecutar modelos de IA en tu ordenador, ten presente esta idea: el modelo se carga en la memoria de la GPU. Si no cabe entero, el software lo reparte entre la GPU y la RAM, y el rendimiento baja de forma notable.",
    "Por eso dos tarjetas parecidas en juegos se comportan de manera muy distinta en IA si su memoria disponible es diferente. El consejo práctico: antes de comprar, decide qué quieres ejecutar exactamente y mira los requisitos que publican sus desarrolladores.",
    // --- marcas ---
    "## Sin fanboyismos: qué comparar de verdad",
    "En el mercado hay varias marcas con gamas distintas; las líneas más conocidas se llaman GeForce y Radeon, y en los últimos años se sumó una tercera opción, la marca Arc. Ninguna es «la mejor» para todo: el equilibrio entre precio, rendimiento y software cambia por generación y por caso de uso.",
    "La pregunta útil no es «¿qué marca gana?», sino «¿cuál me da el rendimiento que necesito, con la memoria que necesito y el consumo que tolero, al mejor precio de hoy, en los programas que uso yo?». Se responde con comparativas serias y con tu propia lista de requisitos, no con tribus.",
    // --- errores ---
    "## Errores típicos al comprar",
    "- Comprar «pensando en el futuro»: si tu equipo no cubre tu uso actual, esperar un año no lo arregla.",
    "- Fiarte de un solo número: no existe una métrica única que resuma una GPU. Mira casos completos parecidos al tuyo.",
    "- Olvidar el consumo: una tarjeta que la fuente no soporta, o que sobrecalienta el equipo, rendirá menos en casa que en la revisión.",
    "- Descuidar el resto del equipo: una GPU potente junto a una CPU o una memoria modestas deja parte de la tarjeta sin aprovechar.",
    // --- FAQ ---
    "### ¿Una GPU sirve solo para jugar?",
    "No. Jugar es el uso más visible, pero una GPU también acelera la edición de vídeo, el renderizado 3D y la ejecución de modelos de IA. Si tu uso real son la web y el correo, los gráficos integrados son una elección suficiente y más económica.",
    "### ¿De cuánta VRAM necesito?",
    "Depende del objetivo. En juegos lo determinan la resolución y las texturas. En IA, el tamaño del modelo que quieras ejecutar. La mejor referencia son los requisitos oficiales del juego o de la herramienta: fija tu caso primero y después piensa en la memoria.",
    "### ¿Conviene esperar a las rebajas o a un lanzamiento?",
    "El momento perfecto es imposible de acertar. Lo que sí se puede planear es la necesidad: si tu equipo actual ya cumple, no hay compra urgente. Y si no cumple, recuerda que los días de equipo lento también son un coste.",
    // --- conclusión ---
    "## En conclusión",
    "Comprar una GPU sin fanboyismos es, sobre todo, un orden mental: empieza por tu uso, mira el rendimiento real de tu caso, elige memoria con margen y comprueba que tu equipo puede alimentarla y alojarla. Para seguir aprendiendo sobre hardware, encajan dos lecturas: [la nueva era del portátil diseñado para IA](articulo:apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil) y [el futuro del almacenamiento](articulo:el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente).",
  ],
});

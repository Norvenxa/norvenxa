import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos verificados con fuentes oficiales (2026-11-20): Vision Pro con chip M5,
 * 23 millones de píxeles, R1 y batería externa de hasta 2,5 h; Quest 3S y
 * Quest 3 son autónomos e inalámbricos. No se citan precios.
 */
export const realidadMixta = (): ArticleSeed => ({
  slug: "realidad-mixta-apple-vision-quest-y-la-promesa-aun-por-cumplir",
  title: "Realidad mixta: Apple Vision, Quest y la promesa aún por cumplir",
  description:
    "Qué son la realidad virtual, aumentada y mixta, cómo funcionan cámaras, sensores y pantallas, qué usos reales tienen hoy y qué límites siguen teniendo los cascos, explicado desde cero.",
  categorySlug: "tecnologia-emergente",
  tags: ["Realidad virtual", "Realidad aumentada", "Wearables"],
  content: [
    // --- intro ---
    "La realidad virtual prometía cambiar nuestra forma de trabajar y divertirnos. Ha cambiado algunas cosas concretas mientras otras siguen esperando. Apple Vision Pro y Meta Quest son los nombres que más suenan, pero no son la misma máquina ni el mismo público. Aquí separamos lo que hacen hoy de lo que se promete para mañana.",
    // --- definiciones ---
    "## VR, AR y MR: tres siglas que conviene distinguir",
    "La realidad virtual (VR) sustituye lo que ves por un entorno generado: te pones el casco y el mundo real desaparece. La aumentada (AR) superpone información digital sobre lo que tienes delante, como una etiqueta sobre un producto. La mixta (MR) combina ambas: lo real y lo virtual conviven, se tapan entre sí y reaccionan a la luz y a la geometría de la habitación.",
    "La diferencia se entiende con un ejemplo. En VR, una mesa virtual flota en el vacío. En AR, aparece sobre tu mesa real, pero no interactúa con ella. En MR, se apoya en el suelo, queda oculta detrás del sofá y proyecta una sombra coherente con la lámpara. Para esa ilusión hacen falta cámaras, sensores y cálculo.",
    // --- hardware ---
    "## Cámaras, sensores y pantallas",
    "Un casco muestra dos imágenes, una por ojo, ligeramente distintas. El cerebro las fusiona y percibe profundidad. Para que funcione, las pantallas necesitan alta resolución y baja latencia: si la imagen llega tarde, aparece el mareo. Vision Pro usa pantallas micro-OLED con 23 millones de píxeles, según Apple, y un chip R1 que procesa la entrada de cámaras y sensores para reducir el retardo.",
    "Las cámaras exteriores capturan el entorno y lo devuelven a las pantallas: eso es el passthrough. Los sensores inerciales miden giros y aceleraciones; las cámaras infrarrojas ayudan a detectar profundidad y seguir las manos; los micrófonos captan el ambiente. En Vision Pro, LEDs y cámaras infrarrojas proyectan patrones sobre los ojos para saber a qué miras.",
    // --- tracking ---
    "## Seguimiento espacial y reconocimiento del entorno",
    "El seguimiento espacial es la capacidad de saber dónde está el casco y cómo se mueve respecto al mundo. Se apoya en SLAM: mientras las cámaras ven el entorno, el sistema detecta puntos característicos, calcula su posición y construye un mapa. Así coloca objetos virtuales que se quedan quietos aunque te muevas, y reconoce paredes y muebles para que no los atraviesen.",
    "El seguimiento de manos permite interactuar sin mandos: el sistema detecta articulaciones y gestos y los traduce en toques, arrastres y selecciones. En Vision Pro se combina con la mirada: miras un elemento y juntas los dedos para confirmarlo. Quest usa mandos con seguimiento y también reconocimiento de manos. Cuanto mejor es el tracking, menos instrucciones necesitas y más natural resulta todo.",
    // --- aplicaciones ---
    "## Para qué se usan de verdad",
    "- Juegos y entretenimiento: es el uso más maduro, con títulos que aprovechan el espacio y el movimiento.",
    "- Cine y vídeo: una pantalla enorme en cualquier habitación, con modo viaje para el avión o el tren.",
    "- Formación: practicar un procedimiento sin riesgo, repetible y medible.",
    "- Diseño y prototipado: revisar un modelo 3D a escala real y colaborar sobre él.",
    "- Productividad: pantallas virtuales junto al portátil, reuniones con avatares y pizarras compartidas.",
    "- Salud y rehabilitación: ejercicios guiados y exposición controlada, siempre con supervisión profesional.",
    // --- límites ---
    "## Los límites que siguen ahí",
    "El primero es la comodidad: un casco pesa, calienta y presiona la cara, y el cuello lo nota. El segundo es la autonomía: Vision Pro declara hasta 2,5 horas de uso general, y Quest 3S y Quest 3 rondan las 2,5 y 2,2 horas, según Meta. El tercero es el precio, de gama alta. El cuarto es el contenido: hay joyas, pero no la abundancia de una consola o un móvil.",
    "A eso se suman cuestiones menos técnicas: muchas personas se marean con el movimiento, el uso prolongado cansa la vista y aislarse con el casco en una casa compartida no siempre es práctico. La promesa del metaverso, entendida como un mundo social permanente, ha avanzado mucho más despacio que el marketing. Los usos que funcionan son más concretos: jugar, ver cine, entrenar y prototipar.",
    // --- vision/quest ---
    "## Vision Pro y Quest: qué son realmente",
    "Apple Vision Pro es un ordenador espacial: lleva el chip M5, ejecuta visionOS y está pensado para integrar aplicaciones del ecosistema Apple, ver contenido y trabajar con una Mac virtual. Su punto fuerte es la calidad de imagen, el seguimiento de ojos y manos y la integración con el resto de dispositivos; su punto débil, el precio y el peso. No es una consola ni un sustituto completo de un monitor.",
    "Meta Quest 3 y Quest 3S son cascos autónomos e inalámbricos, orientados sobre todo a juegos y entretenimiento, con passthrough en color para mezclar el mundo real con el virtual. No necesitan un PC, aunque pueden conectarse a uno para jugar a títulos de Steam. Su fuerte es la relación entre precio, catálogo y libertad de movimiento; su límite, la potencia y la calidad óptica frente a un equipo profesional.",
    // --- comprar ---
    "## ¿Merece la pena comprar uno?",
    "Depende de para qué. Si juegas, ves cine o entrenas de forma guiada, Quest es una puerta de entrada razonable. Si trabajas con modelos 3D, necesitas pantallas grandes o vives en el ecosistema Apple, Vision Pro puede tener sentido, siempre tras probarlo. Si lo compras por curiosidad, acabará en un cajón.",
    // --- FAQ ---
    "### ¿Puedo usar Vision Pro con gafas?",
    "Apple ofrece insertos ópticos con receta compatible que se acoplan magnéticamente; no todas las recetas están admitidas.",
    "### ¿Quest necesita un ordenador?",
    "No. Quest 3 y Quest 3S funcionan solos; el PC solo hace falta para transmitir juegos de Steam.",
    // --- conclusión ---
    "## En conclusión",
    "VR, AR y MR describen formas distintas de mezclar lo digital con lo real. La tecnología ya funciona: hay pantallas nítidas, seguimiento preciso y aplicaciones útiles. Lo que falta no es hardware, sino comodidad, precio y contenido que justifique pasarse horas con un casco puesto. Para seguir: [por qué el procesamiento ocurre cerca del usuario](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario), [qué hace una GPU y por qué importa](articulo:como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos) y [qué aporta una red 5G o 6G](articulo:5g-6g-y-la-red-del-futuro-que-llega-y-cuando).",
  ],
});

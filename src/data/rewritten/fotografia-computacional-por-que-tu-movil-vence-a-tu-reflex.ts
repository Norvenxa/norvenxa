import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: no se afirma que el móvil supere siempre a una réflex; se explican
 * diferencias por uso y condiciones. Menciona C2PA (estándar público).
 */
export const fotografiaComputacional = (): ArticleSeed => ({
  slug: "fotografia-computacional-por-que-tu-movil-vence-a-tu-reflex",
  title: "Fotografía computacional: por qué tu móvil vence a tu réflex",
  description:
    "Qué es la fotografía computacional, cómo combina varias imágenes, qué papel juega la IA en el modo retrato o el zoom y en qué casos un móvil supera a una cámara tradicional, explicado desde cero.",
  categorySlug: "vida-digital",
  tags: ["Fotografía", "Móviles", "IA"],
  content: [
    // --- intro ---
    "Píxel por píxel, el sensor de un móvil sigue siendo más pequeño que el de una cámara con objetivos intercambiables. Y aun así, en muchas situaciones la foto del bolsillo sale mejor: más brillante de noche, con el cielo y la sombra a la vez, sin trípode. La explicación no está en el hardware, sino en el software. Se llama fotografía computacional, y esta guía explica cómo funciona y dónde están sus límites.",
    // --- qué es ---
    "## Qué es la fotografía computacional",
    "La fotografía tradicional captura una escena en una sola exposición: la luz entra, impresiona el sensor y se guarda una imagen. La computacional hace lo mismo, pero trata la imagen como datos: captura varias veces, mide, alinea y combina, y aplica procesamiento para corregir lo que el hardware no puede. El resultado no es «una foto con filtro», sino una imagen construida a partir de varias capturas y de información que el procesador añade.",
    // --- sensor ---
    "## Qué hace el sensor",
    "El sensor convierte luz en señal eléctrica: cada uno de sus píxeles acumula una carga proporcional a los fotones que recibe. Su tamaño importa: píxeles grandes capturan más luz y generan menos ruido, y por eso un sensor grande rinde mejor con poca luz. El móvil compensa esa desventaja física con cantidad y con cálculo: más tomas, más procesamiento y, en muchos modelos, varios sensores a la vez.",
    // --- combinar ---
    "## Cómo se combinan varias fotografías",
    "Al pulsar el disparador, el móvil suele tomar una ráfaga en pocas décimas de segundo. El software la alinea —compensando el temblor de la mano— y combina los fotogramas: promedia los que coinciden para reducir ruido, elige los mejor expuestos en cada zona y descarta los que salieron movidos. Esa es la base de casi todo lo demás, del HDR al modo nocturno.",
    // --- hdr ---
    "## HDR y fotografía nocturna",
    "El ojo humano ve detalle en una escena con sol y sombra a la vez; un sensor, no tanto. El HDR resuelve el problema tomando varias exposiciones —una para las luces, otra para las sombras— y fusionándolas. El modo nocturno lleva la idea al extremo: muchas capturas largas y cortas combinadas para iluminar sin quemar. El resultado impresiona, aunque a veces delata el proceso: halos alrededor de objetos brillantes, colores planos o texturas que parecen pintadas.",
    // --- ia ---
    "## El papel de la inteligencia artificial",
    "La IA entra en varias capas: reconoce la escena (cielo, comida, documento, mascota) y ajusta el procesado; reduce ruido estimando qué debería haber ahí; mejora detalles con modelos entrenados; y en algunos modos, directamente genera píxeles que no estaban en la escena. Esa última parte es la más polémica: cuando el software «inventa» detalle, la foto deja de ser un registro y pasa a ser una interpretación. Por eso surgen estándares de procedencia como C2PA, que marcan si una imagen fue generada o editada.",
    // --- retrato ---
    "## Modo retrato y zoom digital",
    "El modo retrato simula el desenfoque de fondo de un objetivo luminoso. Para eso necesita saber qué está cerca y qué lejos: usa un segundo sensor, un sensor de profundidad o directamente IA, y desenfoca por software. Funciona muy bien en retratos sencillos y falla en los bordes difíciles —pelo, gafas, ramas—, donde recorta mal. El zoom digital, por su parte, recorta y amplía: no añade información real, solo interpola píxeles; se nota al ampliar. El zoom óptico (periscopio o lente adicional) es otra cosa: ese sí captura detalle de verdad.",
    // --- ventajas ---
    "## Dónde gana el móvil y dónde no",
    "El móvil gana en comodidad, en resultados inmediatos y en escenas cotidianas: calle, viajes, comida, retratos con luz difícil. Su procesado hace el trabajo de revelado que antes exigía un ordenador. Una cámara tradicional gana cuando importa el control: profundidad de campo real, ópticas intercambiables, archivos con más margen de edición, deportes con obturador rápido o escenas que el software no sabe interpretar. En condiciones difíciles, la diferencia física —el tamaño del sensor— sigue mandando.",
    // --- calidad ---
    "## Qué determina de verdad la calidad",
    "- La luz y su dirección: ninguna cámara inventa una buena hora dorada.",
    "- La óptica y el tamaño del sensor: más superficie, menos ruido.",
    "- La estabilidad y el momento: el pulso y el instante pesan más que la ficha técnica.",
    "- El procesado y la edición: el revelado forma parte de la foto, en el móvil y en el ordenador.",
    "- La mirada: composición y criterio. Un móvil bien usado hace fotos mejores que una cámara profesional mal usada.",
    "La tecnología cambia el punto de partida, no sustituye al fotógrafo.",
    // --- FAQ ---
    "### ¿Entonces mi móvil siempre gana?",
    "No. Gana en muchas situaciones cotidianas gracias al procesado, y pierde en otras donde el hardware físico importa: poca luz extrema, sujetos en movimiento rápido, control creativo o ampliaciones grandes.",
    "### ¿El modo retrato es falso?",
    "El desenfoque es sintético, pero la foto es real: se captura la escena y se simula la profundidad. Es una edición automática, y conviene saberlo para no esperar el mismo resultado que un objetivo real.",
    "### ¿La IA mejora la foto o la inventa?",
    "Depende del grado: reducir ruido o equilibrar luces es mejora; añadir detalle que no existía es invención. Los estándares de procedencia ayudan a distinguirlo.",
    // --- conclusión ---
    "## En conclusión",
    "La fotografía computacional convierte varias capturas y mucho procesado en una imagen mejor de lo que el pequeño sensor del móvil podría dar por sí solo: HDR, modo nocturno, retrato y reducción de ruido son sus logros. También tiene costes: desenfoques sintéticos, detalles inventados y límites físicos que el software disimula, no elimina. El móvil gana en la calle; la cámara, cuando el control es el objetivo. Para seguir: [cómo elegir una GPU para procesar imágenes](articulo:como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos), [por qué el procesamiento local importa](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario) y [dónde guardar tus fotos con control](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres).",
  ],
});

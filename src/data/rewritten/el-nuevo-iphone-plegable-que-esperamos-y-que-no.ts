import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Verificado con la página oficial de Apple (2026-11-20): iPhone Duo es el
 * primer iPhone plegable, con pantalla interior de 7,6", marco y cubierta de
 * bisagra de titanio de grado 5 e IP68. No se citan precios ni cifras no
 * publicadas por el fabricante.
 */
export const iphonePlegable = (): ArticleSeed => ({
  slug: "el-nuevo-iphone-plegable-que-esperamos-y-que-no",
  title: "El nuevo iPhone plegable: qué esperamos y qué no",
  description:
    "Cómo funcionan las pantallas plegables, la bisagra y los formatos libro y concha, qué aporta el iPhone Duo y qué límites reales tienen los móviles plegables, explicado desde cero.",
  categorySlug: "vida-digital",
  tags: ["iPhone", "Plegables", "Móviles"],
  content: [
    // --- intro ---
    "Durante años, el iPhone plegable fue un rumor que reaparecía cada temporada. En 2026 dejó de serlo: Apple presentó el iPhone Duo, su primer plegable, con pantalla interior de 7,6 pulgadas. Aquí explicamos cómo funciona la tecnología y qué se puede esperar de ella, sin ocultar sus límites.",
    // --- oled flexible ---
    "## Cómo se pliega una pantalla",
    "Una pantalla OLED se compone de píxeles que emiten su propia luz, sin retroiluminación. En un móvil normal se depositan sobre vidrio rígido; en un plegable, sobre un sustrato flexible, normalmente poliimida, recubierto de capas ultradelgadas que protegen el panel y permiten doblarlo miles de veces.",
    "Al cerrar el dispositivo, la cara exterior del panel se comprime y la interior se estira. Cuanto más cerrado es el pliegue, más tensión soporta el material. De ahí nace la arruga visible en el centro, esa línea suave que se aprecia con luz rasante. Los fabricantes la disimulan con un pliegue en forma de gota, que reparte la curva en un espacio mayor, pero no la eliminan del todo.",
    // --- bisagra ---
    "## La bisagra, la pieza que lo sostiene todo",
    "La bisagra une las dos mitades y reparte la curvatura de la pantalla. No es una simple charnela: lleva levas, muelles y engranajes que mantienen el móvil abierto en ángulos intermedios y acompañan el cierre sin pinzar el panel. Su holgura debe ser mínima para no dañar la pantalla, pero suficiente para que el polvo no la bloquee.",
    "En el iPhone Duo, Apple emplea un marco y una cubierta de bisagra de titanio de grado 5, y declara resistencia al agua y al polvo IP68. Esa cifra indica que el teléfono está diseñado para sobrevivir a salpicaduras y a la inmersión en condiciones de laboratorio, no a un uso acuático continuado ni a la arena de la playa.",
    // --- formatos ---
    "## Formato libro y formato concha",
    "Un plegable tipo libro se abre como una novela: cerrado es un móvil y abierto, casi una tableta. El iPhone Duo y los Galaxy Z Fold son ejemplos. Un plegable tipo concha se dobla en horizontal, como los antiguos teléfonos de tapa, y ocupa la mitad cuando está cerrado; los Galaxy Z Flip y Motorola Razr siguen esa idea. El primero prioriza la superficie de trabajo; el segundo, el bolsillo.",
    "La diferencia práctica está en el uso. El libro permite leer, ver vídeo y trabajar con dos aplicaciones a la vez. La concha devuelve la comodidad de un teléfono pequeño, pero su pantalla exterior suele quedarse corta para algo más que notificaciones y respuestas rápidas.",
    // --- ventajas ---
    "## Ventajas y desventajas",
    "- Ventaja: más superficie sin llevar una tableta encima, útil para leer, ver series y multitarea.",
    "- Ventaja: el móvil puede quedarse de pie, lo que facilita videollamadas y fotos sin trípode.",
    "- Desventaja: pesa más y abulta más que un móvil convencional, sobre todo cerrado.",
    "- Desventaja: la pantalla flexible es más delicada y su reparación, más cara.",
    "- Desventaja: el pliegue central se nota al mirar de lado y puede acumular marcas.",
    "- Desventaja: el precio de entrada sitúa estos equipos en la gama más alta.",
    // --- durabilidad ---
    "## Durabilidad, polvo, agua y reparaciones",
    "La pantalla de un plegable no es cristal: es blanda y puede marcar si se presiona con una uña. Conviene no cerrarla con arena o migas dentro, porque una partícula dura puede dañar el panel. El frío extremo también reduce la flexibilidad del material.",
    "El IP68 protege frente a polvo y agua, pero no convierte al móvil en sumergible permanente: la presión del agua, el vapor o una caída pueden superar el diseño. Y la reparación es la parte incómoda: sustituir la pantalla o la bisagra requiere piezas específicas y mano de obra especializada, con un coste alto. Antes de comprar, mira el precio del seguro y de la batería de repuesto.",
    // --- software ---
    "## Cómo se adapta el software",
    "Android lleva años preparándose para estos formatos: modo tableta, barra de tareas, aplicaciones que reorganizan sus paneles y continuidad entre la pantalla exterior y la interior. iOS 27 llega al Duo con Split View para usar dos apps a la vez, StandBy para dejar el móvil de pie y soporte para Apple Pencil por USB-C, según la documentación de Apple. La clave no es que la pantalla sea grande, sino que las aplicaciones sepan aprovecharla.",
    // --- para quién ---
    "## ¿Para quién merece la pena?",
    "Tiene sentido para quien lee mucho, revisa documentos, atiende varias conversaciones o dibuja, y quiere hacerlo sin cargar con una tableta. También para quien valora poder dejar el móvil apoyado y ver contenido. No es la mejor compra para quien busca el teléfono más ligero, el más barato o el más resistente a golpes, ni para quien cambia de móvil cada año.",
    // --- FAQ ---
    "### ¿Es el primer iPhone plegable?",
    "Sí. Apple no había lanzado un iPhone con pantalla flexible hasta el iPhone Duo, presentado en 2026. Otros fabricantes llevaban años vendiendo plegables, sobre todo con Android.",
    "### ¿Se nota la arruga?",
    "En mayor o menor grado, sí. Se aprecia sobre todo con fondo claro y luz rasante, y suele disimularse al mirar la pantalla de frente. La tecnología ha mejorado, pero ningún plegable comercial ha hecho desaparecer el pliegue por completo.",
    "### ¿Puedo usarlo como tableta?",
    "Esa es su principal ventaja. Al abrirlo ofrece una superficie cercana a una tableta pequeña, con multitarea y aplicaciones adaptadas. No sustituye a una tableta grande para trabajo pesado, pero cubre lectura, vídeo y productividad ligera.",
    "### ¿Merece la pena la primera generación?",
    "Depende de cuánto valores la pantalla grande y de tu tolerancia al precio y al peso. Si el móvil es solo para mensajes y llamadas, uno convencional es más práctico y duradero.",
    // --- conclusión ---
    "## En conclusión",
    "El móvil plegable ya no es una promesa: es una categoría real, y el iPhone Duo la lleva al ecosistema de Apple con pantalla de 7,6 pulgadas, titanio e IP68. La tecnología tiene ventajas claras de superficie y multitarea, y límites igual de claros de peso, precio, pliegue y reparación. Para seguir: [cómo la fotografía computacional aprovecha el hardware](articulo:fotografia-computacional-por-que-tu-movil-vence-a-tu-reflex), [qué aporta una NPU al móvil y al portátil](articulo:apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil) y [cómo elegir una GPU sin fanatismos](articulo:como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos).",
  ],
});

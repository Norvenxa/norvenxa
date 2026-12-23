import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados con la AIE, Global EV Outlook 2026 (20/05/2026):
 * las ventajas de las SSB aún no se han demostrado en aplicaciones reales;
 * semisólidas comerciales con polímero a 60-90 °C; all-SSB en prototipo;
 * Toyota 2028, BYD 2027/2030, Samsung plazos similares. Sin cifras propias.
 */
export const bateriasEstadoSolido = (): ArticleSeed => ({
  slug: "baterias-de-estado-solido-por-que-2026-puede-ser-el-ano-del-despegue",
  title: "Baterías de estado sólido: por qué 2026 puede ser el año del despegue",
  description:
    "Cómo funciona una batería de ion-litio, qué cambia con un electrolito sólido, qué mejoras promete y por qué aún no hay coches de gran serie con ella.",
  categorySlug: "tecnologia-emergente",
  tags: ["Baterías", "Vehículos eléctricos", "Energía"],
  content: [
    // --- intro ---
    "Cada pocos meses aparece un titular que anuncia la batería de estado sólido como la solución definitiva para el coche eléctrico. La tecnología es real y avanza, pero conviene distinguir tres cosas que se mezclan: una celda de laboratorio, una línea piloto y un coche que puedas comprar. Aquí explicamos qué cambia y qué falta.",
    "El título habla de 2026 porque es el año en que se multiplican las líneas piloto y los anuncios de producción, no porque vaya a haber una avalancha de coches asequibles con esta tecnología.",
    // --- ion-litio ---
    "## Cómo funciona una batería de ion-litio",
    "Una batería de ion-litio tiene cuatro piezas principales: cátodo, ánodo, electrolito y separador. El cátodo y el ánodo almacenan litio; el electrolito permite que los iones viajen entre ambos; el separador evita que se toquen y provoquen un cortocircuito. Al cargar, los iones se mueven hacia el ánodo; al descargar, vuelven al cátodo y liberan energía. El electrolito habitual es un líquido con sales de litio disueltas en disolventes orgánicos, que son inflamables.",
    // --- electrolito ---
    "## Qué es el electrolito",
    "El electrolito es el medio que transporta iones, no electrones. Debe conducir bien el litio, resistir voltajes altos y no reaccionar con los electrodos. En una batería convencional es líquido o gel; en una de estado sólido es un material sólido, como un polímero, un óxido o un sulfuro. Ese cambio parece menor, pero afecta a la seguridad, la energía y la fábrica.",
    // --- del líquido al sólido ---
    "## Del electrolito líquido al sólido",
    "Un electrolito sólido puede reducir el riesgo de fuga e incendio y permitir un ánodo de litio metálico, que guarda más energía por peso que el grafito. También podría soportar más voltaje y cargar más rápido. Pero no basta con cambiar una pieza: la interfaz entre el sólido y los electrodos es frágil, aparecen resistencias y microfisuras, y el litio puede formar dendritas que atraviesan el electrolito y cortocircuitan la celda.",
    // --- mejoras ---
    "## Qué mejoras se buscan",
    "- Más densidad energética: más kilómetros con el mismo peso o volumen.",
    "- Más seguridad: menos materiales inflamables.",
    "- Carga más rápida, si el transporte de iones y la refrigeración lo permiten.",
    "- Más vida útil, si la interfaz se mantiene estable.",
    "- Menos dependencia de una refrigeración compleja, en teoría.",
    // --- prototipo ---
    "## Prototipo, línea piloto y producto comercial",
    "Una celda de laboratorio demuestra que una química funciona en pequeñas cantidades. Una línea piloto produce muestras para probar el proceso y la calidad. Un producto comercial exige fabricación repetible, costes competitivos, garantía, homologación y servicio. La AIE lo resume con claridad: las ventajas de las baterías de estado sólido aún no se han demostrado en aplicaciones reales. Ya existen baterías semisólidas comerciales con electrolito polimérico, pero funcionan a 60-90 °C, y las de estado sólido completo siguen en fase de prototipo.",
    // --- planes ---
    "## Qué dicen los planes de los fabricantes",
    "Los planes más citados son fechas objetivo, no productos en concesionario. Toyota ha anunciado su primer vehículo con batería de estado sólido para 2028; BYD planea vender su primer coche con esta tecnología en 2027 y fabricarla en masa desde 2030; Samsung SDI maneja plazos parecidos. En 2025, QuantumScape probó una batería en una motocicleta y Factorial anunció una prueba de más de 1.000 kilómetros de autonomía. Son avances verificables, pero no equivalen a un coche asequible en cualquier taller.",
    // --- problemas ---
    "## Los problemas que quedan por resolver",
    "Fabricar a escala es distinto de fabricar bien. Hay que controlar la humedad, la presión y la limpieza; los sulfuros reaccionan con el aire y generan gas; el apilado de celdas necesita presión mecánica; el rendimiento en frío puede caer; y el coste por kilovatio hora sigue siendo alto. La carga rápida añade otro reto: genera calor y exige una gestión térmica que no siempre cabe en el espacio disponible. Además, una batería nueva obliga a rediseñar el pack, la refrigeración, los sistemas de seguridad y la cadena de reciclaje.",
    // --- aplicaciones ---
    "## Aplicaciones más allá del coche",
    "El coche es el escaparate, pero no el único uso. Los dispositivos pequeños, los marcapasos, los drones y el almacenamiento estacionario pueden adoptar antes una química más cara. En electrónica de consumo, el espacio y el peso importan, y el volumen de producción permite aprender antes.",
    // --- FAQ ---
    "### ¿Puedo comprar ya un coche con batería de estado sólido?",
    "Salvo casos muy concretos de series limitadas o semisólidas, no. La mayoría de los anuncios son prototipos, muestras o planes de producción.",
    "### ¿Serán más seguras?",
    "El diseño promete menos materiales inflamables, pero la seguridad depende también de la celda completa, el pack y la gestión térmica. No es una garantía automática.",
    "### ¿Merece la pena esperar para comprar un coche eléctrico?",
    "No necesariamente. Las baterías de ion-litio actuales cubren la mayoría de trayectos y siguen bajando de precio. Esperar tiene sentido si tu uso exige mucha autonomía o carga muy rápida y puedes asumir el coste de los primeros modelos.",
    // --- conclusión ---
    "## En conclusión",
    "La batería de estado sólido es una línea de investigación seria con planes concretos, no una revolución disponible. Si llega a gran escala, probablemente lo hará primero en modelos premium y después en el resto. Para seguir: [el futuro del almacenamiento](articulo:el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente), [el estado real de los coches autónomos](articulo:el-estado-real-de-los-coches-autonomos) y [cómo elegir un portátil](articulo:apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil).",
  ],
});

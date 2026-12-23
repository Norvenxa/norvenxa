import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: se distingue tecnología comercial de desarrollo experimental.
 * SSD de 100 TB: Nimbus Data ExaDrive DC100 (2018, SATA, datacenter), no
 * producto de consumo. Memoria persistente: Optane discontinuado (2022);
 * CXL y memorias emergentes en desarrollo.
 */
export const almacenamientoFuturo = (): ArticleSeed => ({
  slug: "el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente",
  title: "El futuro del almacenamiento: SSDs de 100 TB y memoria persistente",
  description:
    "Cómo funcionan un HDD y un SSD, qué diferencia hay entre SATA y NVMe, qué es la NAND y qué tecnologías de almacenamiento son reales hoy y cuáles siguen en desarrollo, explicado desde cero.",
  categorySlug: "hardware",
  tags: ["SSD", "Almacenamiento", "Hardware"],
  content: [
    // --- intro ---
    "El almacenamiento es la parte del ordenador que recuerda cosas cuando lo apagas, y durante décadas avanzó despacio: discos que giraban y capacidades que crecían poco a poco. La memoria flash cambió el ritmo y trajo titulares sobre SSD de 100 TB y memorias que no pierden datos al apagarse. Aquí separamos lo que ya existe de lo que todavía es laboratorio.",
    // --- qué es ---
    "## Qué es el almacenamiento digital",
    "Almacenar es guardar información de forma que siga ahí después de apagar el equipo: fotos, documentos, sistemas operativos, bases de datos. Se mide en bytes y sus múltiplos (gigabytes, terabytes), y se distingue de la memoria RAM en una idea clave: la RAM es rápida pero volátil, se borra al apagar; el almacenamiento es más lento pero persistente.",
    // --- hdd ---
    "## Cómo funciona un HDD",
    "Un disco duro (HDD) guarda los datos magnéticamente en platos que giran y los lee con un cabezal que se mueve por encima. Es mecánico: tiene partes móviles, hace ruido, tarda en posicionarse y es sensible a golpes. A cambio, ofrece mucha capacidad por poco dinero y sigue siendo imbatible para archivos grandes que se leen poco. Su punto débil es el acceso aleatorio: mover el cabezal cuesta tiempo.",
    // --- ssd ---
    "## Cómo funciona un SSD",
    "Un SSD (unidad de estado sólido) guarda los datos en chips de memoria flash NAND, sin partes móviles. Por eso es silencioso, resistente a golpes y muchísimo más rápido en accesos aleatorios: no hay que esperar a que nada se mueva. Su desventaja histórica fue el precio por gigabyte, que ha ido bajando, y un detalle que conviene entender: cada celda de memoria se desgasta tras un número limitado de escrituras, aunque en un uso normal ese límite llega muy lejos.",
    // --- sata/nvme ---
    "## SATA y NVMe: dos formas de conectar el SSD",
    "SATA es la interfaz clásica de los discos: un cable y un protocolo pensados para HDD, que el SSD aprovecha solo en parte. NVMe es una interfaz diseñada para flash, que conecta la unidad directamente al bus PCI Express y permite muchas más operaciones en paralelo. En la práctica, un NVMe es varias veces más rápido que un SATA en las tareas que más se notan (arrancar, abrir programas, cargar proyectos), y esa diferencia se percibe más en equipos modernos que en un uso básico.",
    // --- nand ---
    "## NAND y memorias flash",
    "La NAND es la tecnología que guarda bits en celdas. Cada celda puede almacenar uno o varios bits: SLC guarda uno (más rápida y duradera), TLC tres y QLC cuatro. Cuantos más bits por celda, más capacidad por chip y menor coste, pero también menos resistencia y velocidad de escritura. De ahí que los discos de gran capacidad para lectura intensiva usen celdas de muchos bits, y los de escritura profesional, celdas más conservadoras.",
    // --- velocidad/precio ---
    "## El triángulo: velocidad, capacidad y precio",
    "Ningún disco gana en las tres. Los HDD ofrecen capacidad barata con velocidad baja; los SSD SATA, un equilibrio; los NVMe, la máxima velocidad con mayor coste. La resistencia depende del tipo de celda y del uso: escribir bases de datos o grabar vídeo sin parar desgasta más que guardar fotos. Elegir es decidir qué importa en cada caso.",
    // --- ram ---
    "## Almacenamiento y RAM: no son lo mismo",
    "La RAM es memoria de trabajo: el procesador la usa para tener a mano lo que está usando ahora, y se borra al apagar. El almacenamiento es el armario: conserva todo cuando no hay corriente. Un error común es comprar un disco rápido esperando que acelere como más RAM: son cosas distintas, y la RAM sigue siendo la que evita que el equipo se arrastre.",
    // --- persistente ---
    "## Qué significa «memoria persistente»",
    "«Persistente» describe la memoria que no pierde su contenido al cortar la corriente, como el almacenamiento. El término «memoria persistente» se usa además para una familia de tecnologías que buscan un hueco intermedio: más rápida que un SSD y más barata que la RAM, accesible directamente por el procesador. Intel comercializó Optane con esa idea y la abandonó en 2022; hoy la investigación sigue por otras vías, como el estándar CXL y memorias emergentes, pero no es tecnología de consumo.",
    // --- 100 TB ---
    "## Los SSD de 100 TB: reales, pero no para tu escritorio",
    "Sí han existido: Nimbus Data presentó en 2018 un SSD SATA de 100 TB (ExaDrive DC100), orientado a centros de datos, con precio y formato fuera del alcance doméstico. La tendencia real es otra: capacidades altas con celdas QLC en formatos de servidor, y unidades de consumo que hoy llegan a varios terabytes. Los anuncios de capacidades mayores suelen ser prototipos o planes: conviene leer si el producto se vende o se presenta.",
    // --- elegir ---
    "## Cómo elegir un disco",
    "- Uso: sistema y programas piden NVMe; archivo y copias, HDD o SSD SATA.",
    "- Capacidad: deja margen; un disco casi lleno pierde rendimiento.",
    "- Resistencia: para escritura intensiva, mira las especificaciones de escritura total del fabricante.",
    "- Copias: ningún disco es una copia de seguridad; la regla 3-2-1 sigue siendo la que los salva.",
    // --- FAQ ---
    "### ¿Un SSD se estropea si se llena mucho?",
    "No se estropea por llenarse, pero pierde rendimiento y margen para gestionar escrituras. Conviene mantener espacio libre y vigilar la salud de la unidad con las herramientas del sistema.",
    "### ¿Merece la pena un NVMe para todo?",
    "Para sistema, programas y proyectos, sí se nota. Para almacenar películas o copias, un disco más lento y barato hace el mismo trabajo.",
    "### ¿La memoria persistente reemplazará a la RAM?",
    "Hoy no: son tecnologías distintas con precios y velocidades distintas. La investigación busca acercarlas, pero ningún producto de consumo las ha sustituido todavía.",
    // --- conclusión ---
    "## En conclusión",
    "HDD y SSD resuelven el mismo problema con estrategias opuestas: platos giratorios frente a celdas de memoria. NVMe acelera la flash, la NAND explica su desgaste y el precio reparte el triángulo entre velocidad, capacidad y coste. Los SSD de 100 TB existen en el nicho de centros de datos, y la memoria persistente sigue siendo terreno de investigación. Para seguir: [cómo montar un homelab y elegir discos](articulo:como-montar-un-homelab-en-2026-sin-arruinarte), [los límites de almacenamiento de una Raspberry Pi](articulo:servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer) y [por qué SQLite se apoya en el disco](articulo:sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos).",
  ],
});

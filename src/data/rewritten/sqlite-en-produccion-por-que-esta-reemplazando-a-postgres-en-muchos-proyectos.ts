import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota editorial (2026-11-11): el título se conserva por la URL, pero el
 * contenido NO afirma que SQLite «reemplace» a PostgreSQL: son tecnologías
 * con arquitecturas y escenarios distintos.
 */
export const sqliteProduccion = (): ArticleSeed => ({
  slug: "sqlite-en-produccion-por-que-esta-reemplazando-a-postgres-en-muchos-proyectos",
  title: "SQLite en producción: por qué está reemplazando a Postgres en muchos proyectos",
  description:
    "Qué es una base de datos y en qué se diferencian SQLite y PostgreSQL: dos arquitecturas, sus ventajas, sus límites y cómo elegir según tu proyecto, sin modas.",
  categorySlug: "programacion",
  tags: ["SQLite", "PostgreSQL", "Bases de datos"],
  content: [
    // --- introducción ---
    "Casi toda aplicación que uses guarda datos en algún sitio: tus contactos, los pedidos, los comentarios de un blog. Ese «algún sitio» suele ser una base de datos, y hay dos formas muy distintas de construirla. SQLite y PostgreSQL son las dos más famosas del software, y durante años se pensó que una era «de juguete» y otra «de verdad». Esta guía explica qué hace cada una, sin modas ni banderas.",
    // --- qué es una bd ---
    "## Qué es una base de datos, en concreto",
    "Una base de datos es un programa especializado en guardar información y encontrarla rápido. La forma más común organiza los datos en tablas: cada tabla tiene columnas (nombre, precio, fecha) y filas (cada registro: «pedido nº 42, 23,90 euros, ayer»). Se consulta con un lenguaje llamado SQL: pides frases como «dame los pedidos de este cliente ordenados por fecha» y el programa los busca de forma eficiente, incluso entre millones de filas.",
    "Un ejemplo cotidiano: la agenda del móvil no es un fichero de texto que se busca línea a línea; es una base de datos que indexa los contactos para que la búsqueda sea instantánea.",
    // --- dos arquitecturas ---
    "## Dos arquitecturas: un fichero o un servidor",
    "SQLite es una base de datos embebida: una biblioteca que vive dentro de tu propia aplicación y guarda todo en un único fichero. No hay servidor, ni red, ni usuarios que configurar: tu programa abre el fichero, lee y escribe. Es el modelo de la agenda del móvil o del navegador.",
    "PostgreSQL es una base de datos cliente-servidor: un programa aparte (el servidor) que funciona continuamente en una máquina, escucha por la red y atiende a muchos clientes a la vez. Cada conexión se autentica, hay permisos por rol, y la administración (copias, réplicas, monitorización) es una disciplina en sí misma. Es el modelo de las grandes aplicaciones web: miles de usuarios escriben a la vez contra un servicio central.",
    // --- sqlite detalle ---
    "## SQLite: el motor embebido que no era de juguete",
    "SQLite nació a comienzos de los 2000 y hoy es, según su propio proyecto, el motor de base de datos más desplegado del mundo: está en los móviles, en los navegadores (guarda tu historial y las cookies) y en infinidad de programas de escritorio. Su equipo lo somete a pruebas automatizadas enormes, más extensas que el propio código del motor, y su formato de fichero está documentado y estable desde hace años.",
    "Su rendimiento en lectura es sobresaliente por la arquitectura: al no haber red, leer un dato es acceder a un fichero local. Para una web de tamaño moderado servida desde una sola máquina puede ser más rápido que muchas opciones «de servidor». En los últimos años, además, han aparecido herramientas para replicar SQLite en varias ubicaciones (LiteFS, Turso…).",
    "Su límite es simétrico: por diseño, solo una escritura al fichero cada vez. Si decenas de procesos de máquinas distintas escriben a la vez, el cuello de botella se nota; en una sola máquina con escrituras moderadas, rara vez importa.",
    // --- postgres detalle ---
    "## PostgreSQL: el servidor para el trabajo en red",
    "PostgreSQL lleva más de treinta años de desarrollo abierto y es un referente de fiabilidad. Sus puntos fuertes nacen de ser un servidor: atiende escrituras concurrentes de muchísimos clientes, gestiona permisos por usuario y por tabla, hace réplicas (copias en caliente en otras máquinas) y ofrece extensiones especializadas, desde búsquedas de texto hasta datos geográficos o vectoriales.",
    "El precio es operar un servicio: máquina o contenedor propio, actualizaciones, copias planificadas, vigilancia del rendimiento. Por eso existen versiones gestionadas, que otro opera por ti a cambio de una cuota.",
    // --- ventajas/límites ---
    "## Ventajas y límites, frente a frente",
    "- Simplicidad: SQLite gana. Un fichero y una biblioteca; sin usuarios, red ni mantenimiento.",
    "- Escrituras concurrentes de muchos clientes: PostgreSQL gana; SQLite serializa las escrituras por diseño.",
    "- Latencia de lectura local: SQLite gana: no hay red.",
    "- Datos compartidos entre varios servicios: PostgreSQL; el servidor es el punto de encuentro, y con SQLite cada copia del fichero es un mundo aparte.",
    "- Copias de seguridad: ambas bien, de forma distinta: en SQLite basta copiar el fichero con su función de copia segura; en PostgreSQL, el sistema de respaldo y réplicas.",
    // --- casos de uso ---
    "## Qué escenarios encajan con cada uno",
    "- SQLite: apps móviles y de escritorio, navegadores, webs personales o de tamaño medio en una máquina, prototipos y sistemas «local-first» que funcionan sin conexión.",
    "- PostgreSQL: tiendas y redes sociales con escrituras constantes de usuarios repartidos, datos que comparten muchos servicios, y consultas complejas sobre millones de filas.",
    "Y hay proyectos que combinan: PostgreSQL como base central y SQLite en cada cliente para funcionar sin red.",
    // --- FAQ ---
    "### ¿SQLite vale para producción o solo para prototipos?",
    "Vale para producción en su escenario: apps que usan sus datos en local, o webs servidas desde una máquina con escrituras moderadas. No lo es para un sistema con decenas de servidores escribiendo a la vez: ahí encaja PostgreSQL.",
    "### ¿El título dice «reemplazando»: es verdad?",
    "Merece matiz. Lo que ha cambiado es la percepción: SQLite pasó de «para juguetes» a adoptarse con confianza donde antes se ponía un servidor por inercia. Pero no reemplaza a PostgreSQL: son arquitecturas distintas para necesidades distintas.",
    "### ¿Puedo empezar con una y cambiar después?",
    "Sí, con matices: el lenguaje de consultas (SQL) es en lo esencial el mismo, así que la lógica viaja bien. Lo que cambia es la conexión: de «abrir fichero» a «conectarse a un servidor», revisando detalles del dialecto. Cuesta menos que reescribir la aplicación, pero no es gratis.",
    // --- conclusión ---
    "## En conclusión",
    "Una base de datos guarda información en tablas y la encuentra rápido con SQL; la gran bifurcación es si ese trabajo lo hace una biblioteca junto a tu programa (SQLite) o un servicio aparte con muchos clientes (PostgreSQL). Ninguna «reemplaza» a la otra: una domina el mundo local y embebido, la otra el trabajo concurrente en red. Elige mirando a dónde van tus escrituras y quién comparte los datos. Para seguir: [las APIs que hablan con tu base de datos](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica), [el backend para un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026) y, si quieres el dato más cerca del usuario, [edge computing](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario).",
  ],
});

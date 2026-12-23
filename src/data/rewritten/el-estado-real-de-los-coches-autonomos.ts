import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados con la AIE, Global EV Outlook 2026 (20/05/2026):
 * robotaxis de nivel 4 en más de 20 ciudades, flota de 8.000 vehículos,
 * mitad de coches nuevos con nivel 2 en 2025, Drive Pilot hasta 95 km/h y
 * retirada del nivel 3 en la actualización de 2026. Sin fechas inventadas.
 */
export const cochesAutonomos = (): ArticleSeed => ({
  slug: "el-estado-real-de-los-coches-autonomos",
  title: "El estado real de los coches autónomos",
  description:
    "Qué niveles de autonomía existen, cómo percibe el coche su entorno, qué robotaxis funcionan hoy y por qué la conducción totalmente autónoma sigue lejos.",
  categorySlug: "tecnologia-emergente",
  tags: ["Coches autónomos", "Inteligencia artificial", "Movilidad"],
  content: [
    // --- intro ---
    "Durante años, la promesa fue que el coche nos llevaría solo mientras dormíamos. Hoy hay robotaxis sin conductor circulando comercialmente en más de veinte ciudades, y a la vez la mayoría de los coches nuevos solo ofrecen asistencia. Ambas cosas son ciertas: el coche autónomo existe en nichos concretos y sigue lejos de ser universal.",
    // --- qué significa ---
    "## Qué significa que un coche sea autónomo",
    "Un vehículo autónomo es un sistema que percibe su entorno, decide cómo actuar y ejecuta la maniobra sin que una persona conduzca de forma continua. No basta con que acelere o frene solo: la clave es quién asume la tarea de conducir y durante cuánto tiempo. Por eso la industria usa niveles, no eslóganes.",
    // --- sensores ---
    "## Sensores: cámaras, radar y LiDAR",
    "Las cámaras aportan color, textura y lectura de señales, pero sufren con la oscuridad o el sol directo. El radar mide distancia y velocidad con ondas de radio y funciona bien con lluvia o niebla, aunque resuelve peor los detalles. El LiDAR, o detección por luz y distancia, emite láseres y construye una nube de puntos en tres dimensiones; es muy preciso, pero más caro. Un coche autónomo combina varios sensores porque ninguno es infalible.",
    // --- interpretación ---
    "## Cómo interpreta el entorno",
    "Los datos se fusionan en una representación del entorno: carriles, bordillos, peatones, ciclistas, otros vehículos y obstáculos. Un modelo de inteligencia artificial detecta objetos y predice trayectorias; otro planifica una ruta que cumpla las normas y evite peligros. Después, el control envía órdenes al volante, el acelerador y los frenos. Todo ocurre en milisegundos y debe fallar de forma segura cuando algo no encaja.",
    // --- niveles ---
    "## Los niveles de autonomía, de 0 a 5",
    "La norma SAE J3016 clasifica la autonomía en seis niveles:",
    "- Nivel 0: sin automatización; la persona hace todo.",
    "- Nivel 1: una ayuda puntual, como el control de crucero o el mantenimiento de carril.",
    "- Nivel 2: el sistema controla dirección y velocidad a la vez, pero el conductor supervisa y debe estar listo para intervenir.",
    "- Nivel 3: el sistema conduce en condiciones definidas y la responsabilidad pasa al fabricante mientras está activo; la persona debe responder si se le pide.",
    "- Nivel 4: el vehículo conduce solo dentro de un área y unas condiciones concretas, sin necesidad de conductor.",
    "- Nivel 5: autonomía total, en cualquier lugar y condición.",
    // --- asistencia ---
    "## Asistencia no es autonomía",
    "Un nivel 2 no es un coche autónomo, aunque el volante se mueva solo. El conductor sigue siendo responsable de vigilar la vía. Muchos fabricantes ofrecen sistemas de este tipo, algunos con nombres comerciales que sugieren más de lo que hacen. La diferencia práctica es quién responde si algo sale mal y si la persona puede dejar de mirar la carretera.",
    // --- qué funciona ---
    "## Qué funciona hoy: robotaxis y camiones",
    "El nivel 4 comercial existe sobre todo en robotaxis. Según la AIE, en 2025 la flota mundial superó los 8.000 vehículos y operaba en unas 20 ciudades, concentrada en Estados Unidos y China, con Waymo, Baidu, WeRide y Pony.AI como operadores destacados. Los servicios funcionan en áreas geográficas limitadas, con mapas detallados y centros de control. También hay camiones autónomos en rutas comerciales en Estados Unidos y China, sobre todo en trayectos entre centros logísticos.",
    // --- nivel 3 ---
    "## Nivel 3: el caso más incómodo",
    "Mercedes-Benz lanzó Drive Pilot en 2021 y llegó a permitir conducir sin mirar la vía a hasta 95 km/h en partes de Alemania y Estados Unidos, avisando con diez segundos de antelación para retomar el control. En 2026 la marca dejó de ofrecerlo en su última actualización y BMW habría tomado una decisión parecida. La razón es práctica: exige redundancias caras, regulación distinta en cada país y un traspaso de responsabilidad difícil de gestionar. En China, en cambio, se concedieron los primeros permisos de nivel 3 en 2025.",
    // --- seguridad ---
    "## Seguridad y responsabilidad",
    "La seguridad se mide en incidentes por kilómetro y en la capacidad de detectar situaciones raras. Los datos públicos son incompletos y cada empresa los presenta a su manera. En lo legal, el nivel 3 desplaza la responsabilidad al fabricante mientras el sistema está activo; en el nivel 4, al operador del servicio. Aun así, las normas varían y los seguros todavía se adaptan caso por caso.",
    // --- dificultad ---
    "## Por qué la ciudad es tan difícil",
    "Conducir en una ciudad no es solo seguir un carril. Hay obras, peatones que dudan, bicicletas que aparecen, semáforos averiados, policías que dirigen el tráfico y calles sin marcas. La lluvia, la nieve o el deslumbramiento degradan los sensores. Un sistema puede funcionar miles de kilómetros y fallar en una esquina concreta. Esa cola larga de casos extraños es la razón por la que la autonomía total no tiene fecha.",
    // --- FAQ ---
    "### ¿Puedo comprar un coche que conduzca solo?",
    "Puedes comprar coches con nivel 2 y algunos con nivel 3 en mercados concretos. Un vehículo de nivel 4 para uso particular es todavía excepcional; la mayoría de los nivel 4 son flotas de taxi.",
    "### ¿Los robotaxis son más seguros?",
    "Los operadores publican datos que sugieren menos accidentes graves que la media humana, pero las comparaciones son difíciles: circulan en zonas acotadas, a velocidades moderadas y con mantenimiento intensivo.",
    // --- conclusión ---
    "## En conclusión",
    "El coche autónomo ya funciona donde el problema está acotado: una ciudad, un aeropuerto, una ruta de camiones. Fuera de ahí, la conducción sigue siendo una tarea compartida entre personas y sistemas. Para seguir: [coches conectados y ciberseguridad](articulo:coches-conectados-la-nueva-frontera-de-la-ciberseguridad), [qué es el edge computing](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario) y [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software).",
  ],
});

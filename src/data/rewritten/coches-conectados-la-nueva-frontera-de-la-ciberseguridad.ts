import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: ejemplos educativos, sin instrucciones para comprometer vehículos.
 * Se menciona el reglamento UNECE R155 (referencia pública verificable).
 */
export const cochesConectados = (): ArticleSeed => ({
  slug: "coches-conectados-la-nueva-frontera-de-la-ciberseguridad",
  title: "Coches conectados: la nueva frontera de la ciberseguridad",
  description:
    "Qué significa que un coche esté conectado, cómo se comunica, qué riesgos de ciberseguridad existen, qué son las actualizaciones OTA y cómo proteger tu vehículo y sus cuentas, explicado desde cero.",
  categorySlug: "ciberseguridad",
  tags: ["Automoción", "IoT", "Privacidad"],
  content: [
    // --- introducción ---
    "Un coche de los últimos años es uno de los ordenadores más complejos que llegarás a tener: decenas de equipos informáticos, millones de líneas de código y una conexión a internet permanente. Esa combinación trae comodidad (mapas vivos, aperturas remotas, parches automáticos) y una superficie de riesgo nueva. Esta guía explica, en serio y sin alarmismo, cómo funciona esa conectividad y cómo cuidarla.",
    // --- qué significa conectado ---
    "## Qué significa que un coche esté conectado",
    "Bajo la carrocería no hay un ordenador, sino muchos. Cada función importante la gobierna una pequeña unidad electrónica (una ECU): motor, frenos, airbags, puertas, clima, infoentretenimiento. Un coche moderno puede llevar decenas de ellas, hablando entre sí por buses de datos internos.",
    "A eso se suma el módulo de conexión: una tarjeta de datos integrada que mantiene el coche en línea, con o sin tu móvil. Es lo que permite que la app del fabricante abra las puertas a distancia, que el mapa muestre tráfico en tiempo real o que la marca sepa cuándo toca una revisión. La conexión ya no es un extra, es la base de buena parte de la experiencia.",
    // --- cómo se comunica ---
    "## Cómo se comunica con el exterior",
    "- Con tu app de fabricante: cerrar y abrir, localizar, precalentar o ver el nivel de batería. Cada petición pasa por los servidores de la marca.",
    "- Con la marca: diagnósticos, avisos y datos de uso van a sus sistemas, para mantenimiento y, a veces, para otros usos.",
    "- Con el mundo: navegación con tráfico en vivo, actualizaciones de mapas, cargadores eléctricos y asistentes de voz.",
    "- Con tu entorno: Bluetooth con el móvil, Wi-Fi en casa y, en muchos modelos, redes con otros vehículos o con la infraestructura.",
    "Cada una de esas puertas es funcional, y cada una es también un punto que hay que diseñar, vigilar y mantener seguro.",
    // --- OTA ---
    "## Las actualizaciones OTA: parches que llegan rodando",
    "OTA (over-the-air) es la actualización a distancia: el coche descarga e instala mejoras de software como lo hace tu móvil. Es, en general, una buena noticia: un fallo descubierto hoy puede corregirse esta misma semana en toda la flota, sin pasar por el taller.",
    "El matiz es el doble filo: un canal sólido (firmware firmado y verificado antes de instalar) es de las mejores defensas posibles; uno débil sería un canal oficial para meter código en el coche. Por eso las reglas internacionales para fabricantes (el reglamento UNECE R155) exigen gestión de ciberseguridad y procesos de actualización acreditados: no es burocracia, es lo que separa un parche de una vía de entrada.",
    // --- riesgos ---
    "## Los riesgos, explicados con educación",
    "La superficie de ataque va de lo inofensivo a lo grave. Suave: abrir puertas ajenas vía app, falsificar el estado de la batería, saturar servicios. Grave: comprometer el infoentretenimiento y desde él tocar buses internos; explotar la API del fabricante para controlar vehículos a distancia; o envenenar una actualización. Los investigadores han demostrado escenarios de este tipo en laboratorio, y esa investigación obliga al sector a endurecer sus sistemas.",
    "Las consecuencias reales: bloqueos de servicio, vehículos temporalmente inmovilizados, filtraciones de datos y, en el peor caso, manipulación de funciones de confort. Ante un problema así, el propio canal OTA es la mejor respuesta del fabricante.",
    // --- privacidad ---
    "## Privacidad: lo que el coche sabe de ti",
    "El coche conectado registra más de lo que la mayoría imagina: rutas y horarios, velocidad, localizaciones habituales (casa, trabajo), pautas de uso, llamadas sincronizadas y, según el modelo, grabaciones de cámaras. Ese dato viaja a los servidores del fabricante, donde convive con políticas de conservación que conviene leer.",
    "Antes de aceptar términos, tres preguntas: qué se guarda, cuánto tiempo y con quién se comparte. Y al vender o devolver el coche, desconecta tu cuenta y borra tus datos, como harías con un móvil.",
    // --- proteger ---
    "## Cómo proteger tu coche y tus cuentas",
    "- Activa la autenticación en dos pasos en la app del fabricante: la cuenta es la llave remota del coche; merece la protección del correo.",
    "- Instala las actualizaciones OTA cuando lleguen; suelen incluir correcciones de seguridad.",
    "- Revisa qué permisos y qué vinculación tiene tu móvil con el coche, y elimina los que no uses.",
    "- Desconfía de adaptadores enchufables de terceros que prometen funciones extra: añaden otro ordenador al sistema.",
    "- Al revender, desvincula la cuenta y restablece los ajustes de usuario.",
    "Ninguna medida elimina el riesgo, pero todas lo reducen donde más importa: en la cuenta y en el software.",
    // --- FAQ ---
    "### ¿Pueden hackear mi coche mientras conduzco?",
    "Los escenarios demostrados en laboratorio existen y son la razón de la regulación actual. La explotación en la calle requiere condiciones difíciles. La mejor postura es práctica: actualizaciones al día, cuenta protegida y software oficial.",
    "### ¿El coche conectado me espía?",
    "Recoge datos, y más de lo que parece, pero «recoger» y «escuchar conversaciones» son cosas distintas. La parte que sí puedes controlar son los permisos que aceptas, los datos que sincronizas desde el móvil y la política del fabricante, que conviene leer.",
    "### ¿Comprar un coche sin conexión es más seguro?",
    "Menos superficie de ataque, sí, y también menos defensas: sin OTA, los parches dependen del taller y del tiempo. Para la mayoría de usuarios, un coche conectado bien gestionado resulta más defendible que uno desconectado abandonado.",
    // --- conclusión ---
    "## En conclusión",
    "Un coche conectado es una red de ordenadores con ruedas que habla con tu app, con el fabricante y con el mundo, y esa conversación es a la vez comodidad y superficie de ataque. Las actualizaciones OTA son la mejor arma del fabricante si su canal es sólido, la privacidad exige leer qué datos viaja y, del lado del usuario, las palancas son las de siempre: cuenta con dos pasos, software al día y desvincular lo que no usas. El coche merece, como mínimo, la higiene digital que ya aplicas al móvil. Para seguir: [las passkeys y las cuentas](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real), [cómo prepararse contra ransomware](articulo:ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna), [la verificación continua de Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta) y [lo que el cifrado protege y qué no](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no).",
  ],
});

import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota de verificación: no existe una Raspberry Pi 6 anunciada oficialmente
 * al escribir esta guía; el modelo tope de la gama es la Raspberry Pi 5, que
 * se usa como referencia. El título conserva «Pi 6» por el slug original.
 */
export const raspberryPi = (): ArticleSeed => ({
  slug: "servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer",
  title: "Servidores caseros con Raspberry Pi 6: lo que puedes y no puedes hacer",
  description:
    "Qué es una Raspberry Pi, cómo funciona un ordenador de placa única, qué puede hacer como servidor doméstico y qué límites reales tiene, con la Raspberry Pi 5 como referencia oficial.",
  categorySlug: "hardware",
  tags: ["Raspberry Pi", "Homelab", "SBC"],
  content: [
    // --- intro + aclaración ---
    "La Raspberry Pi es el ordenador más famoso del mundo por una razón sencilla: cuesta poco, cabe en la palma de la mano y enseña más que muchos cursos. Su nombre ha generado rumores sobre una «Pi 6» que conviene aclarar antes de seguir: al escribir esta guía, Raspberry Pi no ha anunciado oficialmente ese modelo, y el tope de la gama es la Raspberry Pi 5. Este artículo usa esa placa como referencia y explica qué puede y qué no puede hacer como servidor casero.",
    // --- qué es ---
    "## Qué es una Raspberry Pi",
    "Una Raspberry Pi es un ordenador de placa única (SBC, single-board computer): todos los componentes esenciales —procesador, memoria, conectores— viven en una sola placa del tamaño de una tarjeta. No trae pantalla, teclado ni carcasa: los eliges tú. Nació con fines educativos y acabó siendo la puerta de entrada al hardware y al autohosting para millones de personas.",
    // --- cómo funciona ---
    "## Cómo funciona por dentro",
    "El corazón es un SoC, un chip que integra en una sola pieza la CPU, la GPU y los controladores; la memoria RAM se comparte entre ambos, como en un móvil. En la Pi 5, la CPU es un procesador ARM de cuatro núcleos, disponible con distintas cantidades de memoria según el modelo. El sistema operativo vive en una tarjeta microSD (o en un SSD conectado), y la placa ofrece puertos USB, Ethernet, Wi-Fi y Bluetooth, además de los pines GPIO: conectores que permiten leer sensores y activar componentes electrónicos, el puente entre el software y el mundo físico. Esa combinación —ordenador completo más electrónica accesible— es lo que la hace única.",
    // --- diferencias ---
    "## Raspberry Pi frente a un ordenador convencional",
    "Un PC convencional usa arquitectura x86, tiene más potencia, más memoria y componentes actualizables; una Pi usa ARM, consume poco y cabe en cualquier sitio, pero no se amplía por dentro como un PC. La diferencia práctica: la Pi no compite en rendimiento bruto, compite en eficiencia, tamaño y precio. Para tareas ligeras y continuas es excelente; para trabajo pesado, no.",
    // --- sistemas ---
    "## Sistemas operativos compatibles",
    "El oficial es Raspberry Pi OS, una distribución Linux adaptada a la placa y la opción recomendada para empezar. También funcionan otras distribuciones de Linux para ARM, y existen proyectos específicos para convertirla en servidor multimedia, centro de domótica o equipo de escritorio. Windows no es una opción práctica en esta gama: el ecosistema es Linux.",
    // --- proyectos ---
    "## Proyectos para principiantes",
    "- Un bloqueador de publicidad para toda la red de casa.",
    "- Una VPN propia para acceder a tu red desde fuera.",
    "- Un servidor de domótica que controle luces y sensores.",
    "- Una nube de ficheros ligera o un servidor de fotos con pocos usuarios.",
    "- Un panel de control o un pequeño servidor web de prácticas.",
    "- Proyectos de electrónica: sensores de temperatura, riego automático, cámaras.",
    // --- servidor ---
    "## Cómo usarla como servidor doméstico",
    "El patrón es siempre el mismo: instalar el sistema en un soporte fiable, conectarla por cable al router, darle una dirección fija y ejecutar los servicios con contenedores. Su bajo consumo la hace ideal para estar encendida las 24 horas. Lo importante es elegir bien el problema: servicios ligeros y constantes, no cargas pesadas. Y como cualquier servidor, necesita actualizaciones y copias: su tamaño no la exime de mantenimiento.",
    // --- límites ---
    "## Los límites que conviene conocer",
    "La Pi se queda corta en varios escenarios concretos: transcodificar vídeo 4K en tiempo real, ejecutar bases de datos grandes con muchas escrituras, entrenar o servir modelos de IA medianos, o atender a muchos usuarios simultáneos. También hay un límite físico: la microSD no está pensada para escrituras continuas y se degrada; para uso de servidor, conviene arrancar desde un SSD conectado por USB o mediante una placa adaptadora. Y la refrigeración importa: bajo carga sostenida, la placa necesita disipación para no bajar de velocidad.",
    // --- accesorios ---
    "## Qué accesorios necesitas",
    "- Fuente de alimentación adecuada al modelo: una insuficiente provoca reinicios y problemas difíciles de diagnosticar.",
    "- Carcasa, preferiblemente con espacio para refrigeración.",
    "- microSD de calidad para empezar, o mejor un SSD con su adaptador para uso continuo.",
    "- Disipador o ventilador si la carga va a ser sostenida.",
    "- Cable Ethernet, que da estabilidad frente al Wi-Fi.",
    // --- FAQ ---
    "### ¿Existe la Raspberry Pi 6?",
    "No hay un modelo con ese nombre anunciado oficialmente. Si ves especificaciones de una «Pi 6» en un vídeo o un foro, trátalas como rumor hasta que la fundación las publique. La referencia actual es la Raspberry Pi 5.",
    "### ¿Puede sustituir a mi PC?",
    "Para navegar, escribir y tareas ligeras, con paciencia; para trabajo pesado, edición o juegos, no. Como servidor doméstico es donde brilla.",
    "### ¿Cuánto consume?",
    "Menos que un ordenador convencional, y ese es su gran argumento para estar siempre encendida; el consumo exacto depende del modelo, los accesorios y la carga, así que conviene consultar la documentación oficial de la placa concreta.",
    "### ¿Qué modelo compro para empezar?",
    "La Raspberry Pi 5 con una cantidad de memoria acorde al uso: la versión básica sirve para aprender y para servicios ligeros, y conviene subir si vas a ejecutar varios servicios o un servidor de fotos. Antes de comprar, compara la documentación oficial y el precio con un mini PC de segunda mano: para algunos usos, el mini PC da más por lo mismo.",
    // --- conclusión ---
    "## En conclusión",
    "La Raspberry Pi es un ordenador completo en una placa: ARM, bajo consumo y GPIO para electrónica. Como servidor casero es excelente para servicios ligeros y constantes; se queda corta en vídeo 4K, bases de datos grandes e IA. Y sobre la Pi 6, la respuesta honesta es que hoy no existe oficialmente: la Pi 5 es la referencia. Para seguir: [cómo montar un homelab](articulo:como-montar-un-homelab-en-2026-sin-arruinarte), [el autohosting y sus servicios](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres) y [qué son los contenedores](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes).",
  ],
});

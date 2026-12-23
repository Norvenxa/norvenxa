import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: sin cifras de consumo ni precios inventados; presupuestos planteados
 * como rangos cualitativos.
 */
export const homelab = (): ArticleSeed => ({
  slug: "como-montar-un-homelab-en-2026-sin-arruinarte",
  title: "Cómo montar un homelab en 2026 sin arruinarte",
  description:
    "Qué es un homelab, para qué sirve, qué hardware necesitas para empezar con distintos presupuestos, cómo usar virtualización y Docker y cómo montar tus primeros servicios con seguridad.",
  categorySlug: "redes-y-servidores",
  tags: ["Homelab", "Autohosting", "Servidores"],
  content: [
    // --- introducción ---
    "Un homelab es un laboratorio informático montado en casa: una o varias máquinas para aprender, experimentar y alojar tus propios servicios. La imagen de servidores caros asusta, pero el punto de partida es humilde: un equipo que ya tienes o un mini PC barato bastan. Esta guía explica cómo empezar por presupuestos y qué proyectos tienen sentido.",
    // --- qué es y para qué ---
    "## Qué es un homelab y para qué sirve",
    "Un homelab no es un producto: es una práctica con tres frutos que se refuerzan. Aprender: tocar redes, sistemas, contenedores y copias con tus manos, sin miedo a romper nada importante. Alojar: tener tu propia nube de ficheros, fotos o contraseñas. Y experimentar: probar una herramienta nueva antes de llevarla a producción, porque aquí el peor resultado es reinstalar.",
    // --- hardware ---
    "## Qué hardware necesitas para empezar",
    "Hay tres caminos según el presupuesto. El más barato es reutilizar un portátil viejo o un PC que ya no usas: cuesta cero y enseña lo mismo. El intermedio es un mini PC de bajo consumo, silencioso y suficiente para media docena de servicios; es la opción más habitual. El superior es un equipo dedicado con varios discos, para almacenar fotos y copias con holgura. Antes de comprar, calcula el consumo eléctrico: el servidor estará encendido las 24 horas y la factura forma parte del coste.",
    // --- ordenador vs servidor vs mini pc ---
    "## Ordenador, servidor y mini PC: no es lo mismo",
    "Un ordenador normal está pensado para una persona delante de una pantalla; un servidor, para atender peticiones de muchas personas sin pantalla, con componentes elegidos por fiabilidad y refrigeración continua. Un mini PC es un ordenador pequeño y eficiente que puede hacer de servidor doméstico sin serlo de fábrica. La diferencia práctica: no necesitas una máquina de sala de servidores, sino un equipo estable, con buen disco y pocas piezas que se estropeen.",
    // --- so y virtualización ---
    "## Sistemas operativos y virtualización",
    "La base habitual es Linux: libre, ligero y lo que usan los servidores de verdad. Encima hay dos formas de organizar servicios. Las máquinas virtuales (VM) simulan ordenadores completos, con su sistema operativo y su aislamiento; permiten probar Windows o configuraciones raras sin mezclar nada, y los hipervisores como Proxmox están pensados para eso. Los contenedores comparten el sistema del anfitrión y empaquetan solo la aplicación: más ligeros, arrancan en segundos, con menos aislamiento. Regla práctica: VM para probar sistemas, contenedores para ejecutar servicios.",
    // --- docker ---
    "## Docker: la forma estándar de instalar servicios",
    "Docker empaqueta cada servicio con sus dependencias en una imagen: instalarlo es descargar y arrancar; actualizarlo, descargar la nueva versión. Con un fichero de configuración (docker compose) describes varios servicios a la vez —aplicación, base de datos, proxy— y los levantas juntos. Por eso casi todos los proyectos de autohosting publican instrucciones con Docker: reduce el «funciona en mi máquina» a cero.",
    // --- servicios ---
    "## Cómo montar tus propios servicios",
    "El orden sensato es de dentro hacia fuera: primero el sistema base actualizado, después un servicio sencillo para comprobar que funciona, luego el almacenamiento y, por último, el acceso remoto. Los proyectos habituales son una nube de ficheros, una biblioteca de fotos, un servidor multimedia, un gestor de contraseñas o una herramienta de automatización. Empieza por uno: montar cinco el primer fin de semana es la forma más rápida de dejar cuatro a medias.",
    // --- red y backups ---
    "## Redes, almacenamiento y copias",
    "En red, conecta el equipo al router por cable y dale una dirección fija dentro de la red local; para acceder desde fuera, la vía segura es una VPN, no abrir puertos. En almacenamiento, separa el sistema de los datos: si el disco del sistema se corrompe, reinstalas sin perder tus fotos. Y las copias deciden si el proyecto es un hobby o una infraestructura: la regla 3-2-1 —tres copias, en dos soportes, una fuera de casa— se aplica igual aquí que en una empresa.",
    // --- seguridad ---
    "## Seguridad y acceso remoto",
    "Tres normas evitan casi todos los sustos: actualizar con frecuencia, no exponer servicios directamente a internet y proteger el acceso remoto con autenticación fuerte. Con una VPN tipo WireGuard, o un servicio que la configure por ti, tu móvil entra en la red de casa como si estuviera en el salón, sin abrir nada al exterior. Y trata los paneles de administración como lo que son: la llave de todo.",
    // --- proyectos ---
    "## Proyectos para empezar",
    "- Un panel de control con contenedores para ver el estado de la máquina.",
    "- Un servidor de ficheros o de fotos para toda la casa.",
    "- Un bloqueador de publicidad a nivel de red, que se nota en todos los dispositivos.",
    "- Una VPN propia para acceder a casa desde fuera.",
    "- Un servidor multimedia para la televisión del salón.",
    "Cada uno enseña una pieza distinta: contenedores, red, almacenamiento, acceso remoto.",
    // --- FAQ ---
    "### ¿Cuánto cuesta empezar?",
    "Puede costar cero si reutilizas un equipo; un mini PC de bajo consumo y un disco añaden un gasto moderado, y un equipo con varios discos lo sube. El coste invisible es la electricidad de tenerlo encendido siempre.",
    "### ¿Necesito saber Linux de antemano?",
    "No, pero ayuda. Con una distribución amigable y Docker, el primer servicio se monta copiando instrucciones; el aprendizaje llega al resolver problemas, que es justo lo que buscas aquí.",
    "### ¿Es peligroso tenerlo conectado a internet?",
    "Con el acceso remoto por VPN y los servicios sin exponer, el riesgo es el de cualquier equipo doméstico bien mantenido. Lo peligroso es abrir puertos por comodidad y olvidarse de actualizar.",
    // --- conclusión ---
    "## En conclusión",
    "Un homelab es un laboratorio para aprender y un sitio donde alojar tus servicios con control: empieza con lo que tienes, elige Linux y contenedores, separa sistema y datos y aplica copias 3-2-1 desde el primer día. El presupuesto importa menos que la constancia. Para seguir: [el autohosting y sus servicios](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres), [qué son los contenedores](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes), [los límites de una Raspberry Pi como servidor](articulo:servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer) y [cómo protegerte del ransomware](articulo:ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna).",
  ],
});

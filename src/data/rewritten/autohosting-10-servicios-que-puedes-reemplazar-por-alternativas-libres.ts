import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: servicios reales con licencias descritas con cuidado (Nextcloud AGPL,
 * n8n fair-code —no open source estricto—). Sin cifras de consumo inventadas.
 */
export const autohosting = (): ArticleSeed => ({
  slug: "autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres",
  title: "Autohosting: 10 servicios que puedes reemplazar por alternativas libres",
  description:
    "Qué es el autohosting, qué hardware y software necesitas para alojar tus propios servicios en casa, alternativas libres a servicios comerciales y qué riesgos tiene, explicado desde cero.",
  categorySlug: "redes-y-servidores",
  tags: ["Autohosting", "Open source", "Homelab"],
  content: [
    // --- introducción ---
    "Fotos en la nube de turno, notas en un servicio de suscripción, contraseñas en una caja negra ajena: la vida digital alquila cada rincón a una empresa distinta. Existe otra forma, el autohosting: alojar esos servicios tú mismo, en tu casa y con software libre. No es para todo el mundo, pero devuelve control y enseña muchísimo. Esta guía explica cómo funciona y qué puede reemplazarse con criterio.",
    // --- qué significa ---
    "## Qué significa alojar tus propios servicios",
    "Un servicio web normal funciona con dos partes: el programa (el software) y las máquinas donde corre (la infraestructura). El autohosting separa esa pareja: tú instalas el software —casi siempre libre y gratuito— en tu propia máquina. El programa es del mismo tipo que usan las empresas grandes; cambia quién la posee y dónde vive.",
    "Un servidor doméstico no es nada exótico: una computadora conectada a tu router que queda encendida para atender peticiones. Puede ser un viejo portátil, un mini PC discreto o una placa del tamaño de una tarjeta.",
    // --- tres modelos ---
    "## Hosting tradicional, cloud y autohosting",
    "El hosting tradicional es alquilar espacio en servidores de otra persona; la nube es lo mismo con más flexibilidad y factura por uso; el autohosting es tener la máquina en tu salón. Cada modelo cambia quién responde cuando algo falla: en la nube, el proveedor; en casa, tú. Ese cambio es a la vez la mayor ventaja (control total) y el mayor coste real (el mantenimiento es trabajo tuyo).",
    // --- kit básico ---
    "## El kit básico para empezar",
    "- Hardware: un mini PC de bajo consumo o una placa tipo Raspberry Pi bastan para media docena de servicios; para fotos y vídeos conviene un disco de tamaño respetable y, si los datos importan, dos.",
    "- Sistema operativo: una distribución Linux sencilla, o sistemas dedicados con tienda de aplicaciones que instalan servicios con un clic.",
    "- Docker: empaqueta cada servicio con todo lo que necesita, de modo que instalar o actualizar un programa sea bajar una imagen, no pelearte con dependencias. Es el estándar de esta escena.",
    "- Acceso remoto seguro: la regla de oro es no abrir puertos del router. La vía habitual es una VPN que conecte tu móvil o portátil con la red de casa como si estuvieras allí; WireGuard es el protocolo moderno, y servicios como Tailscale lo configuran casi solo.",
    "- Copias de seguridad: obligatorias. La estrategia clásica 3-2-1 guarda tres copias, en dos soportes distintos, con una fuera de casa.",
    // --- servicios ---
    "## Servicios reales que puedes sustituir",
    "- Almacenamiento: Nextcloud (licencia AGPL, software libre) reemplaza a Google Drive con ficheros, calendario y contactos.",
    "- Fotos: Immich, proyecto de código abierto en pleno auge, ofrece una biblioteca de fotos con apps móviles.",
    "- Multimedia: Jellyfin sirve tus películas y series a los televisores y móviles de casa, sin suscripciones.",
    "- Contraseñas: Bitwarden es un gestor de código abierto; Vaultwarden es una implementación ligera de su servidor para autoalojar, compatible con las apps oficiales.",
    "- Domótica: Home Assistant integra luces, sensores y cámaras de decenas de marcas; el servicio con más comunidad de la lista.",
    "- DNS con filtrado: Pi-hole bloquea publicidad y rastreo para toda la red de tu casa.",
    "- Automatización: n8n conecta servicios y automatiza flujos; ojo con su licencia: es fair-code, gratuito para uso interno pero con condiciones que no lo hacen open source estricto.",
    "Ninguno exige pagar licencia para uso personal; todos se instalan con Docker.",
    // --- seguridad/mantenimiento ---
    "## Seguridad, actualizaciones y copias",
    "Un servicio casero es un ordenador tuyo expuesto a la red, y eso exige tres hábitos: actualizar con regularidad (las imágenes de Docker se actualizan con un par de comandos, y un servicio desactualizado es la puerta de entrada típica), no exponer nada a internet salvo por el túnel VPN y proteger las cuentas con contraseñas únicas y dos pasos, porque la cuenta de acceso remoto es la llave del castillo.",
    "Y las copias, de nuevo: los discos se mueren, el ransomware llega también a las redes domésticas y una migración fallida borra datos. Si tus fotos solo existen en el servidor del salón, no tienes fotos.",
    // --- consumo/costes ---
    "## Consumo y costes: la letra pequeña",
    "El hardware de entrada es barato: un mini PC o una placa compacta cuestan menos que unos meses de varias suscripciones juntas. El coste que se olvida es el eléctrico, porque el servidor está encendido las 24 horas; conviene elegir piezas de bajo consumo (los equipos modernos con procesadores eficientes trabajan con unos pocos vatios) y hacer las cuentas con tu tarifa real antes de comprar.",
    // --- ventajas ---
    "## Ventajas y desventajas, sin propaganda",
    "A favor: control de tus datos (saben de ti lo que tú decidas), sin límites de plan ni cierres sorpresa, y un aprendizaje real de sistemas. En contra: el mantenimiento es tuyo, un corte de luz o de internet te deja sin servicios y no hay equipo de guardia resolviendo incidencias a las tres de la madrugada. El punto de equilibrio: reemplazar lo que usas a diario y te importa, y dejar en la nube lo crítico o lo que exige alta disponibilidad.",
    // --- FAQ ---
    "### ¿Es difícil de mantener?",
    "La instalación es hoy la parte fácil; el mantenimiento diario es revisar actualizaciones y vigilar el disco. Quien ya usa un ordenador con soltura puede empezar con un servicio sencillo (Pi-hole o Jellyfin) y crecer.",
    "### ¿Puedo acceder desde fuera de casa?",
    "Sí, y de forma segura con la VPN: conectas tu móvil a la red de casa por el túnel y todo funciona como si estuvieras en el sofá. Abrir puertos del router directamente es lo que conviene evitar.",
    "### ¿Qué pasa si se rompe el servidor?",
    "Con copias 3-2-1, se restaura en otro equipo y sigues donde estabas; sin ellas, se pierde.",
    // --- conclusión ---
    "## En conclusión",
    "El autohosting convierte una máquina doméstica en tus propios servicios: ficheros con Nextcloud, fotos con Immich, multimedia con Jellyfin, contraseñas con Vaultwarden, domótica con Home Assistant. El kit es accesible —mini PC, Docker, VPN y copias 3-2-1—, y el precio real se paga en mantenimiento y constancia, no solo en euros. Para seguir: [automatizar tareas con n8n](articulo:automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy), [qué son los contenedores](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes), [montar un homelab sin arruinarte](articulo:como-montar-un-homelab-en-2026-sin-arruinarte) y [protegerse contra ransomware](articulo:ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna).",
  ],
});

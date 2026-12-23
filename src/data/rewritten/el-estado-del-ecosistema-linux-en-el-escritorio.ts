import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Sin cuotas de mercado ni cifras no verificadas.
 * Se describen distribuciones y tecnologías como opciones, no como ranking.
 */
export const linuxEscritorio = (): ArticleSeed => ({
  slug: "el-estado-del-ecosistema-linux-en-el-escritorio",
  title: "El estado del ecosistema Linux en el escritorio",
  description:
    "Qué es una distribución Linux, cómo funcionan GNOME, KDE, Wayland, Flatpak y Proton, y en qué casos Linux de escritorio es hoy una opción real.",
  categorySlug: "programacion",
  tags: ["Linux", "Escritorio", "Software libre"],
  content: [
    // --- intro ---
    "Linux dejó de ser un sistema para servidores y entusiastas. Hoy hay portátiles que lo traen de fábrica, consolas portátiles que lo usan y una comunidad que mantiene escritorios cada vez más pulidos. Pero sigue teniendo aristas. Este artículo explica cómo está el ecosistema sin prometer que sea para todo el mundo.",
    // --- qué es ---
    "## Kernel, distribución y escritorio",
    "Linux es, en sentido estricto, un kernel: el núcleo que gestiona hardware, memoria y procesos. Una distribución empaqueta ese kernel con herramientas, un gestor de paquetes y un entorno de escritorio. El escritorio es la capa visual: ventanas, paneles y ajustes. Por eso «Linux» no es un producto único, sino una familia de sistemas con piezas intercambiables.",
    // --- escritorios ---
    "## GNOME, KDE y otros escritorios",
    "GNOME apuesta por una interfaz sencilla y consistente; KDE Plasma, por la personalización y el parecido con Windows. Linux Mint mantiene Cinnamon, cómodo para quien viene de Windows. También existen XFCE y LXQt, más ligeros, y gestores de ventanas para usuarios avanzados. La elección del escritorio cambia más la experiencia diaria que la distribución en sí.",
    // --- distros ---
    "## Distribuciones para cada perfil",
    "Ubuntu y Linux Mint son opciones habituales para empezar, con instaladores sencillos y mucha documentación. Fedora suele adelantar tecnologías y ofrece una experiencia limpia. Debian prioriza estabilidad y software libre. Arch Linux es de actualización continua y exige más mantenimiento. No hay una «mejor»: hay una que encaja con tu tolerancia al cambio y tu hardware.",
    // --- paquetes ---
    "## Deb, rpm, Flatpak y Snap",
    "Cada familia usa su formato: Debian y Ubuntu, paquetes .deb; Fedora y openSUSE, .rpm. Además, Flatpak y Snap empaquetan aplicaciones con sus dependencias y se actualizan aparte del sistema. Eso facilita instalar versiones recientes, a cambio de más espacio y, a veces, de integración imperfecta. Los gestores gráficos han mejorado mucho, pero la terminal sigue siendo útil.",
    // --- wayland ---
    "## Wayland reemplaza poco a poco a X11",
    "X11 es el sistema gráfico histórico; Wayland es su reemplazo moderno, con mejor aislamiento entre aplicaciones y gestión de pantallas. GNOME y KDE Plasma lo usan por defecto en versiones recientes. La transición no es total: algunas aplicaciones antiguas o utilidades de captura aún dependen de X11. En la mayoría de equipos modernos, Wayland ya funciona bien.",
    // --- hardware ---
    "## Hardware y controladores",
    "El soporte ha mejorado, pero no es uniforme. Los portátiles con hardware muy reciente pueden necesitar un kernel más nuevo. Las tarjetas NVIDIA funcionan con controladores propietarios, aunque el panorama cambia con los años. Wi-Fi, Bluetooth y lectores de huellas dependen del modelo. Antes de comprar, conviene buscar experiencias con ese equipo concreto, no con la marca en general.",
    // --- juegos ---
    "## Juegos y programas de Windows",
    "Steam Deck y SteamOS popularizaron jugar en Linux. Proton, basado en Wine, traduce llamadas de Windows y ejecuta muchos juegos sin cambios; no todos, sobre todo los que usan anticheat. Para aplicaciones de Windows, Wine y máquinas virtuales ayudan, pero Adobe, Microsoft Office y algunos programas profesionales siguen sin versión nativa. Las versiones web cubren parte del hueco.",
    // --- software ---
    "## El software del día a día",
    "Navegadores, editores de texto, suites de oficina, clientes de correo y herramientas de desarrollo tienen alternativas maduras. LibreOffice, Firefox, Chromium, VS Code y GIMP funcionan sin drama. La dificultad aparece con programas de nicho, controladores de periféricos o flujos de trabajo muy atados a Windows. Conviene comprobar tus tres aplicaciones imprescindibles antes de migrar.",
    // --- terminal ---
    "## La terminal ya no es obligatoria",
    "Durante años, Linux se asoció a escribir comandos. Hoy se puede instalar software, actualizar el sistema y configurar la red desde ajustes gráficos. La terminal sigue siendo más rápida para tareas concretas y muchos tutoriales la usan, pero no es un requisito para el uso diario. Si alguien dice que sin terminal no hay Linux, está describiendo su forma de trabajar, no la del sistema.",
    // --- cuándo ---
    "## Cuándo tiene sentido y cuándo no",
    "Tiene sentido si valoras control, privacidad, hardware antiguo reutilizado o un entorno de desarrollo cómodo. No lo tiene si dependes de software exclusivo de Windows o macOS, de periféricos sin soporte o de un soporte corporativo concreto. Para muchos usuarios, Linux puede ser el sistema principal; para otros, una máquina virtual o un segundo equipo es la opción sensata. Probar en una máquina virtual o en un USB live es la forma más barata de saberlo.",
    // --- faq ---
    "### ¿Linux es difícil de instalar?",
    "Las distribuciones orientadas a principiantes tienen instaladores gráficos y detectan la mayoría del hardware. Aun así, conviene hacer copia de seguridad y probar en modo live antes.",
    "### ¿Puedo jugar a todo?",
    "No a todo. Proton funciona con una biblioteca amplia, pero los juegos con anticheat o soporte muy específico pueden fallar.",
    "### ¿Es más seguro que Windows?",
    "No es inmune. Tiene menos malware dirigido al escritorio, pero la seguridad depende de actualizar, usar permisos y no instalar software de cualquier sitio.",
    // --- conclusión ---
    "## En conclusión",
    "Linux de escritorio es hoy una opción real para muchos perfiles, con un ecosistema más maduro y algunas limitaciones claras. La clave es elegir la distribución y el escritorio según tu hardware y tus programas, no según una promesa. Para seguir: [cómo montar un homelab](articulo:como-montar-un-homelab-en-2026-sin-arruinarte), [Raspberry Pi como servidor](articulo:servidores-caseros-con-raspberry-pi-6-lo-que-puedes-y-no-puedes-hacer) y [autohosting](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres).",
  ],
});

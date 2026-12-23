import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const ransomware = (): ArticleSeed => ({
  slug: "ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna",
  title: "Ransomware en 2026: cómo protegerse sin gastar una fortuna",
  description:
    "Qué es el ransomware y cómo entra, la regla 3-2-1 de copias, MFA obligatorio, menos superficie de ataque y plan de respuesta: defensa sin presupuestos enormes.",
  categorySlug: "ciberseguridad",
  tags: ["Ransomware", "Copias de seguridad", "PYME"],
  content: [
    // --- introducción ---
    "El ransomware es el escenario más temido de la informática doméstica y de la pyme: un programa malicioso cifra tus archivos y pide un rescate por devolverlos. Los titulares hablan de multinacionales, pero los grupos atacantes no tienen filtro: cualquiera con datos que no puede permitirse perder es objetivo. La buena noticia es doble: la mayoría de los ataques siguen entrando por la misma puerta, y la defensa básica se puede pagar con disciplina más que con dinero.",
    // --- cómo entra ---
    "## Cómo entra, casi siempre",
    "El ransomware no adivina contraseñas a mano: llega por caminos que se conocen bien.",
    "- Correo engañoso: un adjunto o un enlace que instala el programa si caes. Sigue siendo el canal más frecuente y el que más se apoya en un descuido.",
    "- Credenciales robadas: un usuario y una contraseña filtrados o adivinados en otro sitio, reutilizados aquí. Si el servicio expuesto a internet no exige algo más que la contraseña, entra.",
    "- Servicios sin actualizar: un fallo conocido y corregido por el fabricante, pero presente en un sistema que no recibió la actualización. Se explota de forma automática.",
    "- Accesos remotos mal protegidos: un escritorio o un panel de administración abierto al mundo con una contraseña débil.",
    "Fíjate en el patrón: las cuatro puertas comparten la idea de fiarse de un único secreto o un solo punto. Quitar esa confianza única es, en la práctica, la mayor parte del trabajo defensivo.",
    // --- copias ---
    "## La regla que lo cambia todo: copias bien hechas",
    "Si tus datos importantes existen en más de un sitio, que te cifren un equipo es un fastidio, no una catástrofe. La regla clásica se resume en un eslogan: tres copias de cada dato, en al menos dos clases de soporte, y una de ellas fuera de casa (offsite), para sobrevivir al robo, al incendio o al propio ordenador.",
    "1. Copia local: el disco de trabajo, más un segundo destino (un disco externo, otra carpeta en otro equipo).",
    "2. Copia externa automática: en la nube o en otro edificio; que suceda sin depender de tu memoria.",
    "3. Copia aislada: un destino que no está siempre conectado ni con permisos de escritura permanentes. Es la diferencia entre «me comprometieron y restauré de ayer» y «perdí también las copias».",
    "Las copias aisladas existen precisamente porque el ransomware las busca: si las copias están siempre conectadas y con permiso de escritura, también ellas acaban cifradas.",
    // --- MFA ---
    "## MFA obligatorio en todo lo expuesto a internet",
    "La autenticación multifactor (MFA) añade una comprobación a la contraseña: un código de un solo uso en tu teléfono, una notificación que apruebas o una llave física. No es invencible, pero frena de raíz el ataque más frecuente: entrar con credenciales robadas. En los servicios que tocan el exterior — correo, acceso remoto, panel de administración — debería ser obligatorio, no aconsejable.",
    "La evolución natural de esta idea son las passkeys: identificarte con una clave criptográfica que vive en tu dispositivo, sin contraseña que robar. Si puedes, ve un paso más allá con [la guía de passkeys](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real).",
    // --- menos superficie ---
    "## Reducir la superficie de ataque",
    "Cada programa instalado, cada servicio activo y cada cuenta con más permisos de los necesarios es una puerta más. Hábitos que no cuestan dinero:",
    "- Actualizar de verdad: activa las actualizaciones automáticas del sistema y de los equipos de red. Es la medida más barata y la que tapa más agujeros.",
    "- Trabajar sin permisos de administrador en el día a día: si el ransomware actúa en tu sesión de usuario normal, se frena antes.",
    "- Separar lo importante: en una pyme, la contabilidad y los servidores en su propia red, aparte del resto del equipo.",
    "- Dar a cada persona el acceso mínimo que necesita: las cuentas de administrador se cierran cuando dejan de usarse.",
    // --- plan de respuesta ---
    "## El plan de respuesta: las primeras 24 horas",
    "Si te toca, lo que marca la diferencia no es la tecnología, sino tener decidido de antemano qué hacer:",
    "1. Desconecta de la red los equipos afectados (aíslalos), sin apagarlos de golpe: el corte eléctrico puede perder los últimos datos y las pistas.",
    "2. Protege las copias: verifica que las copias intactas están sanas y no las toques desde las máquinas infectadas.",
    "3. Avisa: al responsable de seguridad de tu empresa si existe, y a las autoridades competentes. En España, el organismo público de referencia es el INCIBE (Instituto Nacional de Ciberseguridad), que presta ayuda gratuita a incidentes.",
    "4. Restablece desde copias limpias en un equipo reconfigurado, no sobre el sistema infectado: el programa y sus acompañantes pueden seguir en la máquina.",
    "Pagar no garantiza nada: los organismos públicos lo desaconsejan porque no hay garantía de que se recuperen los datos y porque financia el siguiente ataque. Con copias sanas y un plan, pagar pierde incluso su sentido.",
    // --- FAQ ---
    "### ¿Solo afecta a pymes y empresas?",
    "No: los particulares también sufren variantes contra fotos, documentos o cuentas personales. La regla 3-2-1 y la copia aislada sirven igual, solo que hechas en casa.",
    "### ¿El antivirus basta?",
    "Ayuda, pero el ransomware moderno avanza por caminos que un antivirus no siempre ve: entra con credenciales legítimas y con herramientas del propio sistema. El antivirus es una capa, no el plan.",
    "### ¿La nube me salva sola?",
    "No del todo: si tu cuenta en la nube queda comprometida, lo que hay en ella también está en peligro. Por eso la nube es una capa, y la copia aislada es otra.",
    // --- conclusión ---
    "## En conclusión",
    "Protegerse del ransomware es más cuestión de disciplina que de presupuesto: copias en tres niveles con una aislada, MFA obligatorio en lo expuesto, equipos actualizados, permisos mínimos y un plan de respuesta escrito antes de necesitarlo. Para completar el cuadro de seguridad personal, encajan [la guía de passkeys](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real) y [zero trust sin jerga](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta).",
  ],
});

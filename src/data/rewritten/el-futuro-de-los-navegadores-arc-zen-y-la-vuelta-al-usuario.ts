import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Verificado con fuentes oficiales (2026-11-20): Arc deja de funcionar el
 * 22-12-2026 y su equipo continúa con Dia; Zen es un navegador libre basado
 * en Firefox/Gecko y sigue en beta. No se presentan funciones retiradas como
 * activas ni experimentos como definitivos.
 */
export const navegadoresArcZen = (): ArticleSeed => ({
  slug: "el-futuro-de-los-navegadores-arc-zen-y-la-vuelta-al-usuario",
  title: "El futuro de los navegadores: Arc, Zen y la vuelta al usuario",
  description:
    "Qué hace un navegador, qué son los motores Chromium, Gecko y WebKit, cómo funcionan pestañas, extensiones y cookies, y qué pasó con Arc y Zen, explicado para principiantes.",
  categorySlug: "vida-digital",
  tags: ["Navegadores", "Privacidad", "Productividad"],
  content: [
    // --- intro ---
    "El navegador es el programa que más usamos y el que menos miramos. La competencia pasó de la velocidad a la privacidad y, últimamente, a la productividad. Arc y Zen simbolizan esa última ola, aunque su suerte ha sido distinta. Aquí explicamos qué hace un navegador por dentro y qué valorar al elegir uno, sin confundir experimentos con productos terminados.",
    // --- qué hace ---
    "## Qué hace un navegador",
    "Cuando escribes una dirección, el navegador pide al sistema que traduzca el dominio a una dirección IP mediante DNS, abre una conexión con el servidor y solicita la página. Recibe HTML, CSS y JavaScript, y los convierte en algo que puedes ver y tocar: analiza el HTML para construir el árbol del documento, aplica los estilos, calcula la posición de cada elemento y pinta los píxeles. El motor de JavaScript ejecuta la lógica de la página. Todo ocurre en milisegundos, varias veces por segundo.",
    // --- motores ---
    "## Los motores de renderizado",
    "Un motor de renderizado es la pieza que interpreta el código web y lo dibuja. Hay tres familias principales. Chromium, con el motor Blink y el motor JavaScript V8, es la base de Chrome, Edge, Brave, Opera y Vivaldi. Gecko, con SpiderMonkey, es el corazón de Firefox y de sus derivados. WebKit, con JavaScriptCore, es el de Safari y el que Apple exige a todos los navegadores de su ecosistema, salvo las excepciones que la regulación europea ha abierto.",
    "La diferencia importa porque un sitio puede comportarse de forma distinta según el motor. Chromium domina el mercado, lo que empuja a los desarrolladores a probar primero ahí; Gecko y WebKit añaden variedad, y esa variedad es sana: si solo existiera un motor, una sola empresa decidiría cómo funciona la web.",
    // --- pestañas ---
    "## Pestañas, extensiones, perfiles y sincronización",
    "Las pestañas parecen simples, pero cada una consume memoria. Los navegadores aíslan sitios en procesos separados para que una página lenta no arrastre al resto, y suspenden las inactivas para ahorrar recursos. Las extensiones añaden funciones y permisos: una que lee todas tus páginas puede hacer mucho daño, así que instala pocas y de fuentes conocidas.",
    "Los perfiles separan cookies, historial y sesiones: uno para trabajo y otro para lo personal evita mezclar cuentas. La sincronización copia marcadores, contraseñas y pestañas entre dispositivos, con la comodidad de tenerlo todo y el riesgo de que la nube del fabricante se convierta en una copia más de tu vida digital.",
    // --- privacidad ---
    "## Privacidad, cookies y seguimiento",
    "Una cookie es un pequeño dato que un sitio guarda en tu navegador para recordar tu sesión o tus preferencias. Las cookies de primera parte suelen ser necesarias; las de tercera parte, de dominios publicitarios, sirven para seguirte entre webs. Los navegadores han ido bloqueando estas últimas, y los sitios responden con técnicas de huella digital: combinar características de tu equipo para reconocerte sin cookies.",
    "La ventana privada no te hace invisible: borra los datos locales al cerrar, pero tu proveedor de internet y los sitios siguen viendo tu IP. Los bloqueadores ayudan, aunque pueden romper páginas. La privacidad real combina configuración, extensiones de confianza y hábitos; no es un interruptor.",
    // --- arc/zen ---
    "## Arc, Zen y la vuelta al usuario",
    "Arc fue un navegador que propuso una interfaz distinta: pestañas verticales, espacios de trabajo y una barra lateral que sustituía la barra tradicional. Tuvo influencia, pero su historia ya tiene fecha de cierre. The Browser Company dejó de crear cuentas nuevas en octubre de 2026 y ha anunciado que Arc dejará de funcionar en macOS y Windows el 22 de diciembre de 2026; su equipo continúa con Dia, un navegador nuevo que hereda perfiles, pestañas fijadas y grupos. Quien tenga Arc instalado debería exportar sus datos o migrar antes de esa fecha.",
    "Zen sigue otro camino. Es un navegador libre y de código abierto construido sobre Firefox, es decir, sobre Gecko, y se distribuye en fase beta. Toma ideas de la productividad: espacios de trabajo para separar proyectos, modo compacto para ganar pantalla, vista dividida para comparar dos páginas y Glance para saltar entre pestañas usadas. Su catálogo de mods permite cambiar la interfaz, pero conviene recordar que muchas funciones son experimentales y pueden cambiar entre versiones.",
    "Frente a ambos, las opciones consolidadas son Firefox, Safari, Chrome, Edge, Brave y Vivaldi. No hay ganador absoluto: unos priorizan compatibilidad, otros privacidad y otros organización. La lección es que la interfaz importa, pero un navegador vive de actualizaciones de seguridad constantes.",
    // --- elegir ---
    "## Qué debería valorar un principiante",
    "- Motor y compatibilidad: comprueba que tus sitios y extensiones funcionan.",
    "- Privacidad: bloqueo de rastreadores, cookies de terceros y claridad en sus políticas.",
    "- Recursos: cuánta memoria consume con muchas pestañas abiertas.",
    "- Sincronización: si quieres tus datos en varios dispositivos y dónde se guardan.",
    "- Extensiones: que existan las que usas y que pidan permisos razonables.",
    "- Proyecto vivo: actualizaciones frecuentes y un equipo con relevo claro.",
    // --- FAQ ---
    "### ¿Arc sigue disponible?",
    "Por ahora, sí, pero con fecha de cierre: dejará de funcionar el 22 de diciembre de 2026. No es buena opción para empezar hoy, salvo que quieras probarlo y migrar luego a Dia.",
    "### ¿Zen es tan estable como Firefox?",
    "No exactamente. Zen se basa en Firefox, pero se distribuye en beta y añade funciones propias que aún están madurando. Para uso diario con riesgo bajo, Firefox es más conservador; para experimentar, Zen es interesante.",
    "### ¿Qué navegador es más privado?",
    "Depende de la configuración y del modelo de negocio. Firefox, Brave, Safari y Vivaldi tienen defensas distintas; ninguno es privado por defecto en todos los frentes. Revisa qué se sincroniza y qué se envía al fabricante.",
    // --- conclusión ---
    "## En conclusión",
    "Un navegador es mucho más que una barra de direcciones: es un motor de renderizado, un ejecutor de JavaScript y una capa de privacidad. Chromium, Gecko y WebKit sostienen la web, y su diversidad importa. Arc demostró que la interfaz se puede repensar, pero su cierre recuerda que la continuidad es tan importante como la idea; Zen recoge el testigo desde el código abierto. Para seguir: [cómo escribir código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan), [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno) y [por qué el backend se acerca al usuario](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario).",
  ],
});

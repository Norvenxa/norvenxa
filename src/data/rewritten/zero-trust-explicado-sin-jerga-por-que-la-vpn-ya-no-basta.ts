import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota (2026-11-11): se matiza expresamente que las VPN siguen siendo útiles
 * dentro de una arquitectura más amplia (el título no lo niega).
 */
export const zeroTrust = (): ArticleSeed => ({
  slug: "zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta",
  title: "Zero Trust explicado sin jerga: por qué la VPN ya no basta",
  description:
    "Qué es Zero Trust, por qué nació, qué papel juegan la identidad, la verificación continua y el mínimo privilegio, y cómo encaja la VPN en todo esto, explicado desde cero.",
  categorySlug: "ciberseguridad",
  tags: ["Zero Trust", "Empresa", "Red"],
  content: [
    // --- introducción ---
    "Durante décadas, la seguridad informática de las empresas funcionó como un castillo: un muro exterior (el cortafuegos), una puerta con foso (la VPN para entrar desde casa) y, dentro, confianza total. Ese modelo encajaba cuando todo el trabajo ocurría en una oficina. Hoy los datos viven en la nube, los empleados trabajan desde cualquier sitio y un solo equipo comprometido dentro de la red puede moverse a placer. Zero Trust es la respuesta a ese mundo: esta guía lo explica sin jerga.",
    // --- el problema ---
    "## El problema del castillo: confiar por estar dentro",
    "El modelo clásico asigna confianza por ubicación: lo que viene de internet es sospechoso; lo que ya está dentro de la red, confiable. El fallo es evidente en cuanto una parte del interior queda comprometida: un portátil infectado, una contraseña robada a un empleado, un proveedor con acceso remoto. A partir de ahí, el atacante se mueve con comodidad, porque nada le vuelve a preguntar quién es.",
    "El teletrabajo y la nube remataron el modelo: la «frontera» dejó de tener sentido cuando las aplicaciones están repartidas y las personas también. Proteger el interior perdió valor cuando el interior ya no es un solo sitio.",
    // --- qué es ---
    "## Qué significa Zero Trust",
    "Zero Trust (confianza cero) es un principio de diseño, no un producto que se compra: nunca dar por confiable una petición por su origen. Cada acceso —al correo, a un fichero, a una aplicación interna— se verifica como si viniera directamente de internet, aunque proceda de dentro de la red propia. Verificar quién pide, con qué dispositivo, para qué recurso y en qué circunstancia; conceder solo lo mínimo, y por un tiempo limitado.",
    "Las palabras que la jerga usa y que conviene entender: autenticación (probar quién eres), autorización (decidir qué te está permitido) y verificación continua (recomprobar durante la sesión, no solo al entrar).",
    // --- identidad ---
    "## La identidad es el nuevo perímetro",
    "Si la red ya no protege, lo que protege es saber quién pide qué. Por eso Zero Trust se apoya en la identidad: un acceso central (SSO) donde una persona entra una vez con credenciales fuertes, la autenticación en dos pasos obligatoria (combina algo que sabes con algo que posees; las passkeys llevan la idea más lejos), y dispositivos que se comprueban antes de conceder nada. A partir de ahí, las políticas dicen quién puede entrar a cada aplicación, y cada aplicación solo acepta peticiones que pasen por esa puerta.",
    "La pieza nueva es el registro: cada intento deja rastro, y un acceso raro (país distinto, hora imposible, dispositivo desconocido) se cuestiona aunque venga con la contraseña correcta.",
    // --- principios ---
    "## Los tres principios, en la práctica",
    "1. Verificar siempre. Cada petición se autentica y autoriza; nada entra «porque ya estaba dentro».",
    "2. Mínimo privilegio. Cada persona y cada programa reciben solo los permisos que su trabajo exige, ni uno más. Si algo se compromete, el daño queda acotado.",
    "3. Asumir la brecha. Se diseña pensando en que algo ya está comprometido: la red se divide en compartimentos (segmentación), de modo que comprometer una pieza no da el mapa entero.",
    "Estos tres principios explican por qué Zero Trust es una arquitectura: reparte la confianza en mil puertas pequeñas en lugar de concentrarla en una grande.",
    // --- vpn ---
    "## ¿Y la VPN? Sigue siendo útil, con su matiz",
    "Cuidado con el malentendido del título. Una VPN crea un túnel cifrado entre tu dispositivo y la red de la empresa, y sigue siendo una herramienta valiosa: protege el tráfico, permite acceder a servicios internos y puede formar parte de una arquitectura Zero Trust como una de sus puertas. Lo que ya no alcanza es lo que la VPN sola promete: convertir a quien está dentro en alguien de confianza. Tras la conexión, el modelo antiguo deja de verificar; Zero Trust verifica sin descanso. Muchas organizaciones usan ambas cosas: el túnel para transportar y la verificación por identidad para decidir. La pregunta útil no es «¿VPN o Zero Trust?», sino «¿qué decide mi arquitectura tras conectarse?».",
    // --- empezar ---
    "## Cómo se empieza de verdad",
    "Nadie implementa Zero Trust de un día para otro, y el error típico es comprar una herramienta y colgarle la etiqueta. El camino realista: elegir las aplicaciones más críticas, ponerlas detrás del acceso central con MFA obligatorio, aplicar mínimo privilegio a sus usuarios, y extender gradualmente el resto. En equipos pequeños o personales, la versión doméstica es la misma idea: MFA en todo lo importante, contraseñas únicas en un gestor, separar cuentas por uso y desconfiar por defecto de los accesos que no reconozcas.",
    // --- FAQ ---
    "### ¿Zero Trust es un producto que se compra?",
    "No: es un principio de diseño. Los productos ayudan a aplicarlo (acceso central, verificación de dispositivos, segmentación), pero ninguna caja por sí sola «es» Zero Trust; sin políticas y verificación en cada acceso, es marketing.",
    "### ¿Es caro de implementar?",
    "El coste depende del punto de partida, y mucho ya existe en las organizaciones actuales: el acceso central con MFA es un paso enorme y está al alcance de casi cualquier empresa. Lo caro suele ser el remate fino: inventario de permisos y segmentación completa.",
    "### ¿Tiene sentido para una empresa pequeña?",
    "Sí, y más de lo que parece: una empresa de cinco personas con MFA, gestor de contraseñas y permisos ajustados ya aplica el núcleo del modelo. La escala cambia el tamaño de la implementación, no el principio.",
    // --- conclusión ---
    "## En conclusión",
    "Zero Trust sustituye la confianza por la verificación: cada acceso se prueba por identidad, dispositivo y contexto, con el mínimo privilegio posible y asumiendo que algo puede estar ya comprometido. No es un producto ni una moda, y no mata a la VPN: la convierte en una pieza más de una arquitectura que, a diferencia del castillo, no deja de preguntar quién eres nunca. Para seguir: [las passkeys y la autenticación fuerte](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real), [cómo prepararse contra ransomware](articulo:ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna), [la seguridad integrada en el desarrollo](articulo:devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final) y [lo que el cifrado protege de verdad](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no).",
  ],
});

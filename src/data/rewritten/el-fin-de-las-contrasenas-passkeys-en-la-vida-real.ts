import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const passkeys = (): ArticleSeed => ({
  slug: "el-fin-de-las-contrasenas-passkeys-en-la-vida-real",
  title: "El fin de las contraseñas: passkeys en la vida real",
  description:
    "Qué es una passkey, por qué sustituye a la contraseña, cómo se sincroniza entre dispositivos y cómo empezar a usarla hoy sin romper nada.",
  categorySlug: "ciberseguridad",
  tags: ["Passkeys", "Autenticación", "Ciberseguridad"],
  content: [
    // --- introducción ---
    "La contraseña es una idea antigua: un secreto que tú y el servicio compartís. El problema es que un secreto compartido se puede robar en los dos lados: se filtran bases de datos completas, se repite la misma contraseña en todo y el phishing (las webs falsas que la piden) sigue funcionando de maravilla. Las passkeys atacan ese problema en su raíz, y en los últimos años Google, Apple y Microsoft las han empujado hasta convertirlas en opción real para gente que no va a leer jamás un manual de seguridad.",
    // --- cómo funcionan ---
    "## Cómo funciona una passkey, en sencillo",
    "Una passkey es un par de claves criptográficas. Conviene explicar los dos lados: una clave privada, que vive solo en tu dispositivo y jamás sale de él, y una clave pública, que se entrega al servicio y que sí puede circular sin peligro. Cuando te identificas, el servicio manda un reto matemático, tu dispositivo lo firma con la clave privada y el servicio lo verifica con la pública. Ese es todo el truco: el servidor nunca almacena el secreto, así que una filtración de su base de datos no sirve para suplantarte.",
    "Y como la firma del reto exige tener la clave privada, un atacante que solo tiene una web falsa no puede robarla: las passkeys están atadas al dominio real del servicio, de modo que el truco del phishing (que pide tu contraseña en una web falsa) se apaga de raíz.",
    "Desbloquear la clave privada para usarla exige demostrar que eres tú, con la huella o el rostro, o con el PIN del dispositivo: es el mismo gesto que desbloquear tu móvil.",
    // --- sincronización ---
    "## Sincronización: cambiar de móvil ya no rompe nada",
    "El primer miedo razonable era: «pero si la clave vive en mi móvil, ¿qué pasa al cambiarlo?». Los llaveros de las plataformas (Google, Apple y Microsoft) sincronizan las passkeys cifradas entre tus dispositivos de marca. Compras un móvil nuevo, inicias sesión con tu cuenta, y tus passkeys están ahí. También funcionan en el ordenador: los navegadores modernos pueden pedir la passkey del móvil cercano sin más.",
    // --- límites reales ---
    "## Los límites que sí hay que entender",
    "- Recuperación: si pierdes todos tus dispositivos con sesión, recuperar la cuenta depende del plan de recuperación propio del servicio (correo alternativo, códigos de uso único…). Antes de borrar nada, asegúrate de tener una puerta de vuelta.",
    "- Familia y cuentas compartidas: la clave privada no se comparte, así que no se puede «pasar» una passkey como se pasa una contraseña. Para cuentas familiares, lo limpio es que cada persona tenga la suya.",    "- Servicios viejos: bancos y herramientas corporativas a veces no soportan passkeys todavía; ahí se mantiene la contraseña (a ser posible única) como respaldo.",
    "- Mezcla de ecosistemas: las passkeys se sincronizan dentro de su ecosistema; una creada en el llavero de Apple no aparece de forma automática en el de Google, aunque el servicio puede permitir crear una en cada llavero.",
    // --- migrar ---
    "## Cómo empezar, sin romper nada",
    "No hace falta un plan épico: ordénalo así.",
    "1. Empieza por tus cuentas más importantes: correo (el que restablece todo lo demás), banca y el gestor de contraseñas.",
    "2. Activa la passkey correspondiente y comprueba que funciona en todos tus dispositivos: móvil, ordenador y tablet.",
    "3. Mantén un método de recuperación válido: un correo secundario y códigos de uso único guardados en un lugar seguro.",
    "4. Solo cuando la passkey funcione en todo, borra la contraseña de ese servicio si la web lo permite; si no, déjala como respaldo y única (que no se repita en ningún otro sitio).",
    "El gestor de contraseñas sirve de red de seguridad mientras migras: guarda las contraseñas restantes y las passkeys que no estén en tu llavero de plataforma.",
    // --- FAQ ---
    "### ¿Es lo mismo que la autenticación de dos pasos?",
    "No exactamente. El doble factor añade una comprobación extra sobre la contraseña (un código, una notificación); la passkey sustituye a la contraseña directamente y no depende de un código que alguien pueda pedir en una web falsa. Puede haber ambos a la vez mientras un servicio se migra.",
    "### ¿Y si pierdo el móvil con las passkeys dentro?",
    "Sin llavero sincronizado, la clave privada puede perderse, pero tu cuenta no desaparece: entras por el método de recuperación del servicio y creas una passkey nueva desde el dispositivo que la sustituya. Por eso el método de recuperación válido es lo más importante.",
    "### ¿Funcionan igual en Google, Apple y Windows?",
    "El estándar es común (se llama FIDO2) y la experiencia es similar en todos: huella o rostro y listo. Lo que varía es el llavero de cada plataforma y su sincronización; los navegadores modernos suelen unir los cabos cuando los dispositivos están cerca.",
    "### ¿Sirven también para una empresa?",
    "Sí: encajan de lleno con el enfoque que no da nada por descontado, el llamado zero trust, y con políticas de acceso que revisan cada sesión. En equipos grandes el despliegue requiere organización, pero la base técnica es la misma.",
    // --- conclusión ---
    "## En conclusión",
    "Una passkey reemplaza la parte más frágil de la seguridad cotidiana: el secreto que alguien puede robar. La clave privada nunca sale del dispositivo, el servidor no guarda secretos que valgan para suplantar y el phishing pierde su gancho. En la práctica: empieza por el correo y la banca, sincroniza el llavero de tu plataforma y mantén un método de recuperación vigente. Para enmarcar esto en un plan de protección más amplio, encajan [el cifrado extremo a extremo](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no) y [zero trust sin jerga](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta).",
  ],
});

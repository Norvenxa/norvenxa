import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: no se promete protección absoluta; se explican metadatos, backups y
 * dispositivos comprometidos.
 */
export const cifradoE2E = (): ArticleSeed => ({
  slug: "cifrado-extremo-a-extremo-que-protege-y-que-no",
  title: "Cifrado extremo a extremo: qué protege y qué no",
  description:
    "Qué es el cifrado, simétrico y asimétrico, cómo funciona el cifrado extremo a extremo al enviar un mensaje y qué queda fuera de su protección: metadatos, copias y dispositivos, explicado desde cero.",
  categorySlug: "ciberseguridad",
  tags: ["E2EE", "Privacidad", "Mensajería"],
  content: [
    // --- introducción ---
    "«Cifrado extremo a extremo» aparece en el marketing de casi cualquier aplicación, como si fuera un certificado de invulnerabilidad. La realidad es más interesante: es una técnica concreta que protege algunas cosas muy bien y deja otras fuera. Esta guía explica qué es, cómo funciona cuando envías un mensaje y qué sigue siendo visible, sin promesas absolutas.",
    // --- qué es cifrado ---
    "## Qué es el cifrado, en sencillo",
    "Cifrar es transformar información en algo ilegible mediante una clave, de modo que solo quien tenga la clave correcta pueda devolverla a su forma original. Un mensaje cifrado se ve como un bloque de caracteres sin sentido; con la clave, la operación se invierte y reaparece el texto. La idea tiene siglos, pero la criptografía moderna le da una propiedad enorme: la seguridad no depende de ocultar el método, sino de proteger la clave, y las claves son tan largas que adivinarlas con la fuerza bruta es inviable.",
    // --- simétrico/asimétrico ---
    "## Dos familias: simétrico y asimétrico",
    "El cifrado simétrico usa la misma clave para cifrar y descifrar. Es rápido y eficiente, pero tiene un problema práctico: ¿cómo le entregas la clave a tu destinatario sin que alguien la intercepte? Si la envías por el mismo canal, ya no está segura.",
    "El cifrado asimétrico lo resuelve con una pareja de claves matemáticamente ligadas: una pública, que puedes repartir sin miedo (sirve para cifrar mensajes dirigidos a ti), y una privada, que guardas en secreto y es la única capaz de descifrarlos. La analogía clásica: un buzón con ranura. Cualquiera puede meter una carta por la ranura (tu clave pública); solo tú puedes abrir la puerta (tu clave privada). Lo elegante es que ni siquiera quien cifró puede descifrar después sin tu parte.",
    // --- qué pasa al enviar ---
    "## Qué ocurre cuando envías un mensaje extremo a extremo",
    "En las aplicaciones de mensajería con cifrado extremo a extremo (E2EE), el proceso al pulsar «enviar» es este: tu dispositivo cifra el mensaje usando información de la clave pública del destinatario; el mensaje viaja por los servidores del proveedor como un bloque ilegible; llega al dispositivo del receptor, donde su clave privada lo descifra. El mensaje no viaja nunca descifrado: toda la operación ocurre en los extremos, de ahí el nombre.",
    "La consecuencia es la importante: el proveedor del servicio transporta los mensajes, pero no puede leerlos. Los datos que tiene guardados son cifrados con claves que solo existen en los dispositivos de los participantes. Si alguien filtra los servidores, el atacante obtiene bloques ilegibles, no conversaciones.",
    // --- qué NO protege ---
    "## Qué queda fuera de su protección",
    "- Metadatos. El contenido es invisible; los datos sobre el contenido no: quién habla con quién, cuándo, con qué frecuencia y desde dónde. Esas pautas revelan mucho, a veces más que el mensaje, y el E2EE no las esconde.",
    "- Copias de seguridad. Si tu móvil respalda las conversaciones en la nube sin cifrarlas (o cifrándolas con las claves del servicio), esa copia es el punto débil: el E2EE de las conversaciones vivas no ampara a la copia.",
    "- El dispositivo. El cifrado protege el mensaje en el viaje; si el móvil está comprometido (software espía, pantalla compartida, hombro curioso), el mensaje se lee antes de cifrarse o después de descifrarse. Ningún cifrado salva de un extremo comprometido.",
    "- Lo que el destinatario haga. Quien recibe puede capturar la pantalla, copiar el texto o reenviar. El E2EE protege el canal, no la discreción de la otra parte.",
    // --- niveles ---
    "## En tránsito, en reposo y extremo a extremo",
    "Conviene distinguir tres niveles que el marketing mezcla. Cifrado en tránsito: los datos viajan cifrados entre tú y el servidor (es el candado de HTTPS); el servidor los lee para funcionar. Cifrado en reposo: el servidor guarda los datos cifrados, pero él tiene las claves, para poder operar. Extremo a extremo: solo los extremos tienen claves; el servidor nunca descifra. Muchas apps «cifradas» son la primera o la segunda; solo algunas son la tercera, y esa distinción es la que importa al elegir.",
    // --- FAQ ---
    "### ¿El cifrado extremo a extremo es absolutamente seguro?",
    "La criptografía que usan las aplicaciones serias es de lo mejor construido por la humanidad, y aun así las brechas reales casi siempre están alrededor del cifrado: dispositivos comprometidos, copias sin proteger, engaños a las personas. E2EE es imprescindible y no es suficiente.",
    "### ¿Qué son las claves de verificación que muestran algunas apps?",
    "Una comprobación opcional contra el hombre en el medio: comparar la huella de las claves con tu contacto por otro canal (presencialmente o a viva voz) confirma que nadie interpuso claves suyas entre vosotros.",
    "### ¿Si pierdo mi teléfono pierdo los mensajes?",
    "Depende de la aplicación: con E2EE estricto, las claves viven en tus dispositivos y sin copia segura los mensajes no se recuperan; algunas apps ofrecen copias de respaldo cifradas con una contraseña tuya. Es la disyuntiva entre máxima privacidad y máxima comodidad de recuperación.",
    // --- conclusión ---
    "## En conclusión",
    "El cifrado extremo a extremo cifra el mensaje en tu dispositivo y solo lo descifra en el del destinatario: el proveedor transporta sin leer, y un robo de servidores no expone conversaciones. Se apoya en claves públicas y privadas, y conviene saber lo que no cubre: los metadatos, las copias de seguridad mal hechas, los dispositivos comprometidos y la conducta del destinatario. Elige apps por su modelo real de cifrado, activa las copias cifradas si las usas y recuerda que protege el canal, no a las personas. Para seguir: [las passkeys y sus claves](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real), [cómo prepararse contra ransomware](articulo:ransomware-en-2026-como-protegerse-sin-gastar-una-fortuna), [los datos sintéticos como vía para no exponer datos reales](articulo:datos-sinteticos-entrenar-ia-sin-tocar-datos-personales) y [la verificación continua de Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta).",
  ],
});

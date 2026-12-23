import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Verificado con fuentes oficiales (2026-11-20): Fastmail (JMAP, alias,
 * Masked Email, dominio propio, residencia UE/EE. UU.), HEY (Screener,
 * Imbox, Paper Trail, Feed, calendario), Proton (cifrado integrado, Suiza).
 * No se presenta ningún proveedor como completamente privado o seguro.
 */
export const correoFastmail = (): ArticleSeed => ({
  slug: "el-renacer-del-correo-electronico-fastmail-hey-y-la-vuelta-a-lo-simple",
  title: "El renacer del correo electrónico: Fastmail, HEY y la vuelta a lo simple",
  description:
    "Cómo funciona el correo electrónico por dentro: SMTP, IMAP, cifrado en tránsito y de extremo a extremo, alias, dominio propio, MFA y qué ofrecen Fastmail, HEY y Proton, con sus límites.",
  categorySlug: "vida-digital",
  tags: ["Email", "Privacidad", "Productividad"],
  content: [
    // --- intro ---
    "El correo electrónico es una de las herramientas más antiguas de internet que seguimos usando a diario. Frente a la mensajería cerrada, tiene una virtud enorme: es un estándar abierto y cualquiera puede montar su propio servidor. Esa apertura explica el interés por Fastmail, HEY o Proton. Aquí explicamos cómo funciona, qué protege y qué no, y cómo elegir sin creer en la privacidad absoluta.",
    // --- smtp/imap ---
    "## Qué ocurre cuando envías un correo",
    "Escribes, pulsas enviar y el mensaje desaparece. Tu cliente lo entrega a un servidor de salida mediante SMTP (Simple Mail Transfer Protocol). Ese servidor consulta el registro MX del dominio del destinatario y se lo entrega con otra conversación SMTP. El servidor de entrada lo guarda en un buzón. Nunca hablas con la persona: hablas con su servidor.",
    "Para leerlo, el cliente usa IMAP, que sincroniza carpetas, leídos y enviados entre dispositivos, o JMAP, un protocolo más moderno impulsado por Fastmail. POP3 descarga los mensajes y suele borrarlos: sirve para una máquina, pero es incómodo con móvil y portátil. El webmail es una aplicación web encima de estas piezas.",
    // --- tránsito vs e2ee ---
    "## Cifrado en tránsito no es cifrado de extremo a extremo",
    "SMTP transporta el mensaje de servidor en servidor. Con TLS, cada tramo viaja cifrado y nadie lo lee en la red. Pero cada servidor lo descifra para reenviarlo y lo guarda en claro, o cifrado con claves que el proveedor controla. Eso es cifrado en tránsito: protege de miradas en la red, no del proveedor.",
    "El cifrado de extremo a extremo es otra cosa: solo el remitente y el destinatario tienen la clave, y ni el proveedor puede leer el contenido. En correo se consigue con PGP o S/MIME, y tiene fricción: gestionar claves, intercambiarlas y disponer de clientes compatibles. Además, los asuntos, las direcciones y las fechas siguen viajando visibles. Proton integra cifrado en su servicio, pero hacia otros proveedores depende del TLS del trayecto. Ningún proveedor puede garantizar cifrado extremo a extremo con cualquier destinatario.",
    // --- alias/dominio ---
    "## Alias, dominio propio y portabilidad",
    "Un alias es una dirección adicional que reenvía a tu buzón principal. Sirve para saber quién vendió tus datos y cortar el grifo sin cambiar de cuenta. Fastmail ofrece Masked Email y Proton tiene los suyos. Un dominio propio va más allá: tu dirección no depende del proveedor y, si te mudas, conservas la misma. A cambio, hay que configurar el DNS: MX, SPF, DKIM y DMARC.",
    // --- proteger ---
    "## Cómo proteger una cuenta de correo",
    "Tu correo es la llave de todo: desde él se restablecen las contraseñas de bancos, redes y tiendas. Tres medidas reducen el riesgo. La primera es la autenticación multifactor con una app de códigos o una llave física, mejor que un SMS. La segunda es usar passkeys cuando el proveedor las admita: resisten mejor el phishing. La tercera es guardar los códigos de recuperación fuera del correo y revisar las sesiones.",
    "El spam y el phishing merecen un párrafo aparte. Los filtros ayudan, y SPF, DKIM y DMARC verifican que un mensaje dice venir de quien dice. Pero el engaño suele ser humano: urgencia, una factura inesperada, un enlace con el dominio mal escrito, un remitente conocido cuya cuenta fue robada. Desconfía del tono apremiante y abre los servicios desde la app o escribiendo la dirección.",
    // --- proveedores ---
    "## Fastmail, HEY, Proton y el resto",
    "Fastmail es un proveedor australiano de pago, independiente y sin anuncios. Impulsa JMAP, ofrece alias y Masked Email, dominio propio, y permite elegir residencia de datos en la UE o en EE. UU. No aplica cifrado de extremo a extremo por defecto: su modelo es la confianza en un proveedor que cobra y no comercia con los datos.",
    "HEY, de 37signals, propone otro enfoque: en lugar de ordenar el desorden, rediseña el flujo. Su Screener decide quién puede entrar, el Imbox separa lo importante, Paper Trail guarda recibos y el Feed convierte boletines en una lectura relajada. Es de pago, opinionado y con calendario; insiste en que no hay rastreo publicitario ni extracción de datos. Tampoco es cifrado de extremo a extremo de forma general.",
    "Proton, con sede en Suiza, combina planes gratuitos y de pago, cifrado integrado y auditorías independientes. Gmail y Outlook, en cambio, son gratuitos o baratos, potentes y cómodos, pero su modelo se sostiene en publicidad o suscripciones y en el procesamiento de datos a gran escala. No son demonios ni ángeles: son negocios con incentivos distintos.",
    // --- límites ---
    "## Ningún proveedor es completamente privado",
    "No existe el correo completamente privado. Todos ven los metadatos: quién escribe a quién, cuándo y con qué asunto. El proveedor del destinatario ve el contenido aunque el tuyo no lo vea. Una orden judicial puede obligar a entregar datos. La privacidad se compra con dinero, configuración y hábitos, no con una etiqueta.",
    // --- elegir ---
    "## Cómo elegir un proveedor",
    "- ¿Estás dispuesto a pagar? Los servicios independientes viven de sus suscriptores, no de la publicidad.",
    "- ¿Necesitas dominio propio? Es lo que más te protege de quedarte atrapado.",
    "- ¿Buscas cifrado real o solo que no vendan tus datos? Son cosas distintas.",
    "- ¿Cómo migras? Comprueba que puedes importar años de correo y exportarlo después.",
    "- ¿Qué aplicaciones y soporte ofrece? Vas a usarlo todos los días durante años.",
    "- ¿Dónde están los servidores y qué leyes aplican? Importa si tu amenaza es institucional.",
    // --- FAQ ---
    "### ¿Puedo usar mi dominio con cualquier proveedor?",
    "Sí, si permite dominios propios y tienes acceso al DNS. Al mudarte, cambias los registros y conservas la dirección.",
    "### ¿El cifrado oculta los metadatos?",
    "No. Protege el contenido, pero el asunto, las direcciones y las fechas siguen visibles.",
    // --- conclusión ---
    "## En conclusión",
    "El correo no está muerto: es el sistema de comunicación más abierto que tenemos. Entender SMTP, IMAP y la diferencia entre tránsito y extremo a extremo permite elegir con criterio. Fastmail apuesta por estándares y dominio propio, HEY por un flujo distinto y Proton por el cifrado integrado; ninguno es invulnerable. Para seguir: [cómo funcionan las passkeys](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real), [qué es Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta), [qué protege el cifrado de extremo a extremo](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no) y [cómo alojar tus propios servicios](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres).",
  ],
});

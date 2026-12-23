import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Se separan usos reales (stablecoins, pagos,
 * tokenización) de promesas incumplidas. Sin precios, cifras de mercado ni
 * fechas inventadas. MiCA se cita como marco regulatorio europeo vigente.
 */
export const web3SinIlusiones = (): ArticleSeed => ({
  slug: "web3-sin-ilusiones-donde-sigue-vivo-y-donde-no",
  title: "Web3 sin ilusiones: dónde sigue vivo y dónde no",
  description:
    "Qué es Web3, qué papel tienen blockchain, wallets y contratos inteligentes, y en qué usos reales funciona hoy frente a las promesas que no se cumplieron.",
  categorySlug: "tecnologia-emergente",
  tags: ["Web3", "Blockchain", "Cripto"],
  content: [
    // --- intro ---
    "Pocas palabras han generado tantas expectativas como «Web3». Se presentó como una internet descentralizada que devolvería el control al usuario, y también como una burbuja de dinero fácil. La realidad es más aburrida y más útil: unas cuantas piezas funcionan, otras siguen en pañales y varias nunca llegaron. Este artículo separa unas de otras.",
    // --- qué es ---
    "## Qué significa Web3",
    "Web3 es una etiqueta para aplicaciones que apoyan parte de su funcionamiento en redes blockchain y en wallets controladas por el usuario. Una blockchain es un registro distribuido que guarda transacciones en bloques enlazados y las replica entre muchos nodos. Una wallet es un programa que gestiona claves criptográficas y firma operaciones. No es una versión nueva de internet: es un conjunto de tecnologías con sus propios límites.",
    // --- base ---
    "## La base: blockchain, wallets y contratos",
    "Una transacción se firma con la clave privada de la wallet y se propaga a la red. Los nodos la validan y la incluyen en un bloque. Los contratos inteligentes son programas que se ejecutan en la blockchain y aplican reglas sin intermediario. Su fuerza es la transparencia; su debilidad, que un error de código puede ser irreversible. Además, cada operación cuesta una comisión, la llamada gas, que varía con la congestión.",
    // --- vivo ---
    "## Dónde sigue vivo: stablecoins y pagos",
    "El uso más consolidado son las stablecoins, criptomonedas diseñadas para mantener un valor estable respecto a una moneda tradicional. Se usan para enviar dinero entre países, liquidar operaciones entre empresas y mantener saldo en exchanges. También funcionan redes de pago y rampas de entrada y salida a moneda fiat. Son útiles, pero trasladan riesgos: dependen de quien emite la moneda y de la solvencia de sus reservas.",
    // --- defi ---
    "## DeFi: qué funciona y qué no",
    "DeFi agrupa servicios financieros construidos con contratos: préstamos, intercambios y derivados. Funciona para quien acepta sus reglas: colateral, liquidaciones automáticas y riesgo de código. No sustituye a la banca para la mayoría de personas, porque exige conocimientos, tolerancia a la volatilidad y responsabilidad total sobre las claves. Los errores y los ataques a contratos han costado dinero real; conviene leer auditorías, no folletos.",
    // --- nft ---
    "## NFT y DAO: promesas y realidad",
    "Un NFT es un token que representa un elemento único en una blockchain. Sirvió para arte digital, entradas y membresías, pero también para especulación. Una DAO es una organización que toma decisiones mediante votos registrados on-chain. En la práctica, muchas DAO concentran el poder en pocos participantes y tienen poca actividad. Ambas ideas existen; ninguna ha reemplazado las formas tradicionales de organizarse.",
    // --- tokenización ---
    "## Tokenización de activos reales",
    "La tokenización representa activos del mundo físico o financiero, como bonos, fondos o inmuebles, mediante tokens. El interés es real: permite fraccionar, transferir y registrar de forma programable. El obstáculo no es solo técnico, sino legal: quién custodia el activo, qué derechos da el token y cómo se cumplen las normas del mercado. Es una línea prometedora, todavía con más proyectos piloto que productos masivos.",
    // --- no ---
    "## Dónde no ha llegado",
    "Web3 no reemplazó las redes sociales, ni el correo, ni las tiendas online. Tampoco resolvió la identidad digital de forma masiva. La mayoría de usuarios prefiere comodidad y recuperación de cuenta a custodiar claves. Además, la descentralización tiene costes: rendimiento limitado, comisiones y experiencia de uso complicada. Tampoco conviene confundir descentralización con ausencia de intermediarios: los exchanges, las wallets custodiadas y las pasarelas siguen siendo empresas con obligaciones. Ignorar esos costes es la forma más rápida de vender humo.",
    // --- regulación ---
    "## Regulación: el factor que lo cambia todo",
    "En la Unión Europea, el reglamento MiCA regula los criptoactivos y sus proveedores de servicios desde finales de 2024. Normas como esta obligan a identificar clientes, custodiar fondos y divulgar riesgos. La regulación no mata la tecnología: la hace más predecible para empresas y usuarios, y expulsa a los proyectos que solo vivían de la opacidad.",
    // --- mirar ---
    "## Cómo mirar una promesa Web3",
    "- Pregunta qué problema resuelve mejor que una base de datos normal.",
    "- Comprueba quién controla las claves y qué pasa si se pierden.",
    "- Revisa si el contrato está auditado y si puede modificarse.",
    "- Distingue usuario real, inversor y especulador.",
    "- Mira el coste por operación y quién lo paga.",
    "- Desconfía de rentabilidades garantizadas y de prisa por entrar.",
    // --- faq ---
    "### ¿Web3 es lo mismo que criptomonedas?",
    "No exactamente. Las criptomonedas son un uso de la blockchain; Web3 es la etiqueta más amplia para aplicaciones que usan wallets y contratos.",
    "### ¿Puedo usar Web3 sin saber programar?",
    "Sí, con wallets y aplicaciones ya hechas, pero necesitas entender claves, comisiones y riesgos antes de mover dinero.",
    "### ¿Va a desaparecer?",
    "No hay una respuesta seria. Algunas piezas, como stablecoins y tokenización regulada, tienen uso creciente; otras seguirán siendo nicho.",
    // --- conclusión ---
    "## En conclusión",
    "Web3 no es ni la revolución total ni una estafa completa: es un conjunto de herramientas con usos concretos y límites claros. La pregunta útil no es «¿es el futuro?», sino «¿qué mejora aquí y a qué coste?». Para seguir: [contratos inteligentes](articulo:contratos-inteligentes-donde-han-funcionado-de-verdad), [cifrado de extremo a extremo](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no) y [Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta).",
  ],
});

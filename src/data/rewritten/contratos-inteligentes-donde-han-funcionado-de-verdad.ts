import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados con ethereum.org (actualizado 2026-07-28): The Merge en
 * septiembre de 2022; CCRI estima ~0,0026 TWh/año y más del 99,988 % menos
 * electricidad. MiCA se aplica desde finales de 2024. Sin promesas de adopción.
 */
export const contratosInteligentes = (): ArticleSeed => ({
  slug: "contratos-inteligentes-donde-han-funcionado-de-verdad",
  title: "Contratos inteligentes: dónde han funcionado de verdad",
  description:
    "Qué es un contrato inteligente, cómo funciona Ethereum, qué usos reales existen en finanzas y logística, y qué riesgos y límites legales siguen pendientes.",
  categorySlug: "tecnologia-emergente",
  tags: ["Blockchain", "Contratos inteligentes", "Ethereum"],
  content: [
    // --- intro ---
    "Un contrato inteligente no es un contrato escrito por una máquina ni un documento con validez legal automática. Es un programa que se ejecuta en una blockchain y aplica reglas sin intervención humana. Esa definición más estrecha explica por qué algunos usos funcionan y otros siguen siendo promesas.",
    // --- qué es ---
    "## Qué es un contrato inteligente",
    "Un contrato inteligente es código desplegado en una blockchain que puede recibir transacciones, guardar estado y ejecutar operaciones cuando se cumple una condición. Por ejemplo, transferir un token si el pago llega a una dirección. No entiende el mundo: solo ejecuta lo que está escrito. Si la condición está mal definida, el contrato hará exactamente lo incorrecto, sin margen para la interpretación.",
    // --- blockchain ---
    "## Cómo funciona una blockchain",
    "Una blockchain es una base de datos replicada entre muchos nodos, organizada en bloques enlazados criptográficamente. Cada nodo guarda una copia y valida las nuevas transacciones según las reglas de la red. Para cambiar el historial habría que controlar la mayoría de la red, lo que resulta caro. Esa propiedad se llama resistencia a la manipulación, no inmortalidad: un error en el contrato sigue siendo un error.",
    // --- transacciones ---
    "## Ejecución automática, transacciones y comisiones",
    "En Ethereum, cada operación se paga con gas, una unidad que mide el trabajo computacional. El usuario envía una transacción con el gas máximo que acepta; si se queda corto, la transacción falla pero puede cobrarse parte del coste. Las comisiones varían con la demanda. Desde EIP-1559, parte de la tarifa base se quema, y las redes de capa 2 agrupan transacciones para reducir el coste por operación.",
    // --- crear ---
    "## Cómo se crean y se despliegan",
    "Un desarrollador escribe el contrato en un lenguaje como Solidity, lo compila a bytecode y lo despliega con una transacción. El despliegue tiene un coste y deja una dirección. A partir de ahí, cualquiera puede llamar a sus funciones públicas si el contrato lo permite. Antes de desplegar conviene probarlo en una red de prueba, revisar el código y, si maneja dinero, someterlo a una auditoría.",
    // --- ethereum ---
    "## Ethereum como ejemplo",
    "Ethereum es la plataforma más usada para contratos inteligentes. En septiembre de 2022 cambió su mecanismo de consenso de prueba de trabajo a prueba de participación, un evento conocido como The Merge. Según estimaciones de CCRI citadas por ethereum.org, su consumo eléctrico anual pasó a unos 0,0026 TWh, más de un 99,98 % menos. Eso no elimina el impacto de los nodos, pero cambia la escala.",
    // --- usos ---
    "## Usos que funcionan de verdad",
    "- Stablecoins: tokens respaldados por monedas o activos que se usan para pagos y transferencias internacionales.",
    "- Finanzas descentralizadas: préstamos, intercambios y mercados de liquidez que funcionan con contratos.",
    "- Tokenización de activos: representar fondos, bonos o participaciones en una blockchain, con reglas programables.",
    "- NFT: certificados de propiedad o pertenencia, útiles cuando la comunidad y los derechos están claros.",
    "- Pagos y cobros automáticos entre empresas, con menos intermediarios.",
    // --- oráculos ---
    "## Qué son los oráculos",
    "Un contrato no puede leer internet por sí solo. Un oráculo es un servicio que introduce datos externos, como un precio o una temperatura, en la blockchain. Chainlink es el ejemplo más conocido. El problema es la confianza: si el oráculo miente o se retrasa, el contrato ejecuta una decisión basada en datos falsos. Los oráculos descentralizados reducen el riesgo, no lo eliminan.",
    // --- errores ---
    "## Errores de código y vulnerabilidades",
    "El código es implacable. Un fallo de reentrada permitió en 2016 vaciar parte de The DAO y provocó la división de Ethereum en dos cadenas. Desde entonces se han repetido exploits por permisos mal puestos, precios manipulables y lógica incompleta. Las auditorías ayudan, pero no garantizan nada. Los contratos suelen ser inmutables: corregir un error puede exigir migrar fondos y convencer a los usuarios.",
    // --- límites ---
    "## Límites legales y técnicos",
    "Que un contrato se ejecute no significa que sea válido ante un tribunal. La ley interpreta intenciones, capacidad, consentimiento y normas imperativas; el código no. Además, la inmutabilidad choca con derechos como la supresión de datos personales. En la Unión Europea, el reglamento MiCA regula los criptoactivos desde finales de 2024, pero no resuelve por sí solo la responsabilidad civil de un contrato defectuoso. La solución habitual es combinar código y contrato legal.",
    // --- promesas ---
    "## Qué sigue siendo promesa",
    "La idea de sustituir notarios, registros y abogados por contratos automáticos suena bien y avanza despacio. La logística con trazabilidad completa, los seguros paramétricos y la identidad digital funcionan en pilotos, pero la adopción masiva es irregular. También hay promesas de gobernanza totalmente automatizada que chocan con la realidad de las personas y las normas.",
    // --- FAQ ---
    "### ¿Un contrato inteligente puede ejecutarse solo?",
    "Sí, cuando alguien envía una transacción que cumple la condición. No se ejecuta por iniciativa propia: necesita una llamada o un evento.",
    "### Si hay un error, ¿puedo recuperar el dinero?",
    "Depende del contrato y de la red. Si los fondos quedan bloqueados o se transfieren a una dirección ajena, recuperarlos puede ser imposible sin cooperación. Por eso se prueban y auditan antes.",
    // --- conclusión ---
    "## En conclusión",
    "Los contratos inteligentes funcionan donde las reglas son claras, los datos son fiables y el coste de un error es aceptable. Fuera de ahí, siguen necesitando abogados, auditores y buenos procesos. Para seguir: [qué es DevSecOps](articulo:devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final), [cifrado de extremo a extremo](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no) y [cómo diseñar una API](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica).",
  ],
});

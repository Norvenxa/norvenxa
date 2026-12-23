import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados (2026-11-27): NIST publicó FIPS 203 (ML-KEM),
 * FIPS 204 (ML-DSA) y FIPS 205 (SLH-DSA) el 2024-08-13. No se afirman
 * ventajas prácticas ni fechas de supremacía cuántica.
 */
export const computacionCuantica = (): ArticleSeed => ({
  slug: "computacion-cuantica-util-que-es-real-y-que-es-marketing",
  title: "Computación cuántica útil: qué es real y qué es marketing",
  description:
    "Qué es un cúbit, cómo funcionan la superposición y el entrelazamiento, qué puede resolver la computación cuántica y qué sigue siendo promesa.",
  categorySlug: "tecnologia-emergente",
  tags: ["Computación cuántica", "Criptografía", "Ciencia"],
  content: [
    // --- intro ---
    "La computación cuántica aparece en titulares como si fuera a resolverlo todo mañana. La realidad es más interesante y más lenta: existen ordenadores cuánticos reales, con resultados científicos serios, pero aún no sustituyen a un portátil ni resuelven los problemas del día a día. Aquí separamos lo demostrado de lo que sigue siendo promesa.",
    // --- qué es ---
    "## Qué es un ordenador cuántico",
    "Un ordenador convencional trabaja con bits, que valen 0 o 1. Un ordenador cuántico trabaja con cúbits, que pueden encontrarse en una combinación de 0 y 1 mientras no se miden. Esa diferencia no lo hace más rápido en todo: cambia el tipo de cálculo que puede plantear. Un procesador cuántico ataca ciertos problemas con un enfoque distinto; no ejecuta tu hoja de cálculo a mayor velocidad. La ventaja aparece cuando el problema se puede expresar como amplitudes e interferencias; si no, el cuántico pierde.",
    // --- cúbits ---
    "## Cúbits: la unidad básica",
    "Un cúbit es un sistema físico —un circuito superconductor, un ion atrapado, un átomo— cuyos estados cuánticos representan información. Al medirlo se obtiene 0 o 1, nunca ambos. Lo valioso ocurre antes: el estado cuántico guarda amplitudes, y los algoritmos manipulan esas amplitudes para que las respuestas correctas aparezcan con mayor probabilidad. Un cúbit no almacena dos números a la vez de forma mágica; almacena un estado que la medición convierte en un resultado.",
    // --- superposición ---
    "## Superposición y entrelazamiento",
    "La superposición es la capacidad de un sistema de estar en una combinación de estados. El entrelazamiento une dos o más cúbits: lo que le pasa a uno queda correlacionado con el otro de una forma que no tiene equivalente clásico. Juntos permiten construir interferencias: el algoritmo hace que unas posibilidades se refuercen y otras se cancelen. Esa interferencia, más que la simple superposición, es lo que puede dar ventaja.",
    // --- puertas ---
    "## Puertas cuánticas y circuitos",
    "Una puerta cuántica es una operación controlada sobre uno o varios cúbits, parecida a las puertas lógicas de un procesador clásico. Se combinan en circuitos. El problema es que cada operación introduce errores, y el estado cuántico se degrada por el ruido y la decoherencia, la pérdida de comportamiento cuántico por interacción con el entorno. Por eso muchos procesadores funcionan a temperaturas cercanas al cero absoluto y aun así necesitan corrección de errores.",
    // --- problemas ---
    "## Qué problemas intenta resolver",
    "Las aplicaciones más plausibles están en simular sistemas cuánticos: moléculas, materiales y reacciones químicas. Simular una molécula grande con un ordenador clásico es carísimo porque el número de estados crece muy rápido; un simulador cuántico, en teoría, encaja mejor. También se investiga en optimización, criptografía, muestreo y álgebra lineal. Las promesas de optimizar carteras o rutas logísticas existen, pero las ventajas demostradas son limitadas y dependen del problema. Un ejemplo típico es estudiar cómo se comporta un catalizador o un fármaco antes de fabricarlo; otro, entender materiales para baterías.",
    // --- criptografía ---
    "## Qué es el riesgo para la criptografía actual",
    "El algoritmo de Shor, si se ejecutara en un ordenador cuántico suficientemente grande y tolerante a fallos, rompería RSA y la criptografía de curva elíptica, que protegen buena parte de internet. Eso no ha ocurrido. Lo que sí es real es la respuesta: el NIST publicó en agosto de 2024 los primeros estándares de criptografía post-cuántica, FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) y FIPS 205 (SLH-DSA), diseñados para resistir ataques de ese tipo. Migrar sistemas lleva años, y por eso conviene planificarlo ya.",
    // --- por qué no sustituyen ---
    "## Por qué no sustituyen a los ordenadores normales",
    "Un ordenador cuántico no es bueno para todo. Leer y escribir datos, ejecutar un sistema operativo, servir una web o llevar la contabilidad son tareas que un procesador clásico hace mejor y más barato. Además, el cuántico tiene cuellos de botella: medir destruye el estado, los errores obligan a repetir y la corrección de errores exige muchos cúbits físicos por cada cúbit lógico. Escalar tampoco es solo añadir cúbits: hay que mantener la coherencia, conectar el procesador con la electrónica de control y enfriarlo. La imagen útil es la de un acelerador especializado, como una GPU, no la de un sustituto del ordenador personal.",
    // --- real vs marketing ---
    "## Qué es real y qué es marketing",
    "- Real: hay procesadores cuánticos accesibles por la nube y experimentos publicados con revisión científica.",
    "- Real: se ha demostrado corrección de errores a pequeña escala y se han batido récords de fidelidad.",
    "- Real: la criptografía post-cuántica ya es un estándar y hay que planificar la migración.",
    "- Promesa: resolver problemas industriales útiles a gran escala en pocos años.",
    "- Promesa: ventaja cuántica en negocios corrientes, sin una demostración reproducible.",
    "- Marketing: llamar «cuántico» a un producto que solo usa algoritmos clásicos o inspirados en física.",
    // --- FAQ ---
    "### ¿Un ordenador cuántico será más rápido que mi portátil?",
    "No en las tareas normales. Será más rápido solo en problemas concretos para los que exista un algoritmo cuántico con ventaja demostrada.",
    "### ¿Debo preocuparme por mi contraseña?",
    "Los ataques cuánticos prácticos contra la criptografía actual todavía no existen. La preocupación sensata es a largo plazo: los datos cifrados hoy podrían guardarse y descifrarse en el futuro.",
    "### ¿Cuándo habrá una máquina cuántica realmente útil?",
    "No hay una fecha fiable. Depende de reducir errores, encadenar más cúbits lógicos y demostrar ventajas en problemas reales. Los anuncios de calendario son planes, no resultados.",
    // --- conclusión ---
    "## En conclusión",
    "La computación cuántica es una tecnología real en fase de investigación, con aplicaciones prometedoras en ciencia y un impacto serio en criptografía. No reemplaza a los ordenadores clásicos: los complementa. Para seguir: [qué es Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta), [cifrado de extremo a extremo](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no) y [qué son los agentes de IA](articulo:que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software).",
  ],
});

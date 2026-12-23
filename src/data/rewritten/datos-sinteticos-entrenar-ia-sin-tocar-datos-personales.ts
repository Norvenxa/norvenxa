import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const datosSinteticos = (): ArticleSeed => ({
  slug: "datos-sinteticos-entrenar-ia-sin-tocar-datos-personales",
  title: "Datos sintéticos: entrenar IA sin tocar datos personales",
  description:
    "Qué son los datos sintéticos, cómo se generan, para qué sirven en inteligencia artificial y qué riesgos tienen de privacidad y calidad, explicado desde cero.",
  categorySlug: "inteligencia-artificial",
  tags: ["Datos", "Privacidad", "Entrenamiento"],
  content: [
    // --- introducción ---
    "Los datos son el combustible de la inteligencia artificial, pero los mejores datos suelen ser los más problemáticos: historiales médicos, movimientos bancarios, comportamientos de clientes. La regulación los protege, y por buena razón. Los datos sintéticos proponen una salida: generar información artificial que conserve los patrones de los datos reales sin contener registros de personas. Esta guía explica qué son, cómo se crean y qué hay que desconfiarles.",
    // --- qué son ---
    "## Qué son, exactamente",
    "Un dato sintético es información fabricada, no recogida del mundo real. Un ejemplo cotidiano: un formulario de prueba con nombres imposibles («Marta Ejemplo») y correos falsos es la versión manual y cutre. La versión seria aprende de los datos reales: un modelo estudia cómo son tus clientes reales (rango de edades, importes típicos, relaciones entre campos) y produce registros nuevos que nadie ha generado nunca, pero que se comportan como los auténticos: mismas medias, mismas proporciones, mismas rarezas.",
    "La clave está en el equilibrio: parecerse lo bastante a la realidad para que sirva, y diferir lo bastante para no exponer a nadie. Todo el debate de esta técnica vive en ese punto medio.",
    // --- cómo se generan ---
    "## Tres formas de generarlos",
    "1. Reglas y simulación. Se escribe un programa que fabrica los datos según lo que sabes de ellos: edades entre 18 y 90, importes con una distribución creíble, fechas coherentes. Es transparente y barato, ideal para pruebas de software, aunque captura poco las relaciones finas entre campos.",
    "2. Transformación de datos reales. Se toman registros reales y se les aplica cambios preservando la forma: permutar valores entre filas, redondear, añadir variaciones. Rápido, pero la privacidad depende del truco: una permutación mal hecha puede dejar deducir el original.",
    "3. Modelos generativos. Un modelo de aprendizaje automático entrena con los datos reales y luego genera registros nuevos de la misma distribución. Es la vía más poderosa y la de los productos especializados; el riesgo está en la memorización, de la que hablamos abajo.",
    // --- para qué ---
    "## Para qué sirven en la práctica",
    "- Probar software: los entornos de test con datos reales son un riesgo evitable; con sintéticos, un fallo no expone a nadie.",
    "- Entrenar y ajustar modelos de IA cuando los datos reales son sensibles, están bajo normativa o simplemente no hay suficientes.",
    "- Compartir y colaborar: entregar un conjunto de trabajo a un proveedor o publicar un ejemplo sin datos de clientes.",
    "- Equilibrar clases raras: si los casos de fraude son el 1% de tus ejemplos, se generan más para que el modelo los aprenda.",
    "- Demostraciones y formación: datos que se ven reales sin serlo.",
    // --- ventajas y límites ---
    "## Ventajas honestas y límites duros",
    "La ventaja principal es la privacidad de partida: si se hace bien, el conjunto sintético no contiene personas reales. Añade flexibilidad (generas todo el volumen que quieras, con las proporciones que decidas) y agilidad para proyectos donde el acceso a datos reales tarda meses en autorizarse.",
    "Los límites son serios. Primero, un principio incómodo: el modelo sintético solo sabe lo que le enseñaste; los patrones que no estaban en los reales no aparecerán, y las rarezas que faltan pueden ocultar problemas hasta producción. Segundo, los sesgos se heredan: si tus datos reales infrarrepresentan a un grupo, el sintético lo infrarrepresentará igual o peor. Tercero, la calidad hay que medirla: la práctica correcta es comparar el rendimiento de un modelo entrenado con sintéticos contra el rendimiento con reales, y decidir con números si el primero vale.",
    // --- riesgos ---
    "## El riesgo que hay que entender: sintético no es anónimo por defecto",
    "Aquí está el malentendido peligroso. Generar datos con un modelo no garantiza privacidad: si el modelo memoriza en exceso los datos de entrenamiento, puede regurgitar registros que son copias casi exactas de personas reales. Un conjunto sintético mal generado puede filtrar lo mismo que un conjunto real. Las mitigaciones existen (limitar lo que el modelo puede copiar, técnicas formales de privacidad, auditorías de similitud contra los originales), pero son trabajo explícito, no un efecto automático de usar la palabra «sintético».",
    "Por eso, antes de tratar un conjunto sintético como «no personal», conviene exigir evidencia: ¿qué proceso lo generó, qué verificación de privacidad se hizo, qué comparación de calidad lo respalda? Cuando el generador es una caja negra sin certificados, la prudencia es tratarlo como si siguiera conteniendo datos sensibles, y protegerlo igual.",
    // --- FAQ ---
    "### ¿Los datos sintéticos sirven para entrenar modelos de verdad?",
    "Sí, con verificación: hay modelos entrenados total o parcialmente con datos generados que funcionan bien. La clave es medir: si el modelo entrenado con sintéticos rinde cerca del entrenado con reales, valió la pena; si no, no.",
    "### ¿Sirven también para hacer tests de una aplicación?",
    "Es uno de sus mejores usos: parecen reales para probar filtros, validaciones e informes, y un fallo no expone información de clientes. Con reglas o modelos ligeros basta para este caso.",
    "### ¿Se pueden usar datos de IA para generar más datos de IA?",
    "Se usa, con advertencia: alimentar un modelo con su propia producción repetidamente puede degradar la calidad y amplificar errores. Es una técnica con utilidad puntual, no una fuente infinita.",
    // --- conclusión ---
    "## En conclusión",
    "Los datos sintéticos son información fabricada que imita los patrones de datos reales: se generan con reglas, transformaciones o modelos generativos, y sirven para probar software, entrenar IA, equilibrar clases raras y compartir trabajo sin exponer a clientes. No son magia ni son anónimos por defecto: heredan sesgos, capturan solo lo que se les enseñó y pueden filtrar si el generador memoriza. Úsalos con validación de privacidad y medición de utilidad, y tu proyecto gana una fuente de datos donde antes había un muro normativo. Para seguir: [cómo funciona RAG con tus propios documentos](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia), [las bases de datos vectoriales del nuevo stack](articulo:bases-de-datos-vectoriales-pgvector-qdrant-y-el-nuevo-stack-de-ia), [cómo llevar modelos a producción](articulo:mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento) y [el cifrado que protege lo que sí es personal](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no).",
  ],
});

import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: sin cifras de TOPS, autonomía ni comparativas de rendimiento.
 * Nomenclatura: «Snapdragon X2 Elite» es el nombre oficial de la familia
 * sucesora (el slug conserva «X Elite 2»). Apple M5 llegó a la gama en 2025.
 */
export const portatilesNPU = (): ArticleSeed => ({
  slug: "apple-m5-snapdragon-x-elite-2-y-amd-ryzen-ai-la-nueva-era-del-portatil",
  title: "Apple M5, Snapdragon X Elite 2 y AMD Ryzen AI: la nueva era del portátil",
  description:
    "Qué son la CPU, la GPU y la NPU, en qué se diferencian, cómo se ejecuta la IA en un portátil, qué aporta la NPU integrada y qué debe mirar un principiante al comprar, explicado desde cero.",
  categorySlug: "hardware",
  tags: ["CPU", "Portátiles", "NPU"],
  content: [
    // --- introducción ---
    "Los portátiles de los últimos años han cambiado por dentro más que por fuera: además de la CPU de siempre, llevan una GPU integrada y una tercera pieza llamada NPU, diseñada para inteligencia artificial. Los nombres Apple M5, Snapdragon X2 Elite y Ryzen AI resumen tres caminos hacia el mismo destino. Esta guía explica qué hace cada componente, qué significa tener IA en el portátil y qué mirar antes de comprar, sin coronar a ningún fabricante.",
    // --- cpu ---
    "## La CPU: el director de orquesta",
    "La CPU (unidad central de proceso) ejecuta las instrucciones de los programas. Tiene pocos núcleos comparados con otros componentes, pero muy rápidos y versátiles: atiende el sistema operativo, las aplicaciones, la lógica de los programas. Es buena en tareas secuenciales y variadas, y mala en hacer miles de operaciones idénticas a la vez.",
    // --- gpu ---
    "## La GPU: miles de obreros en paralelo",
    "La GPU (unidad de procesamiento gráfico) nació para dibujar píxeles, y resultó perfecta para cualquier trabajo que se pueda dividir en miles de operaciones iguales: gráficos, vídeo y, sobre todo, redes neuronales. Una GPU tiene cientos o miles de núcleos pequeños que trabajan a la vez; es la pieza que hace posible entrenar modelos de IA con rapidez. En un portátil suele venir integrada en el mismo chip que la CPU.",
    // --- npu ---
    "## La NPU: un especialista en IA",
    "La NPU (unidad de procesamiento neuronal) es un circuito dedicado a las operaciones matemáticas que usan las redes neuronales. No sirve para todo, pero hace esas operaciones con mucha eficiencia: menos energía y menos calor que la CPU o la GPU para la misma tarea. Su ventaja no es solo velocidad: al ser un especialista, permite que la IA funcione de forma continua sin fundir la batería, que es lo que hace posible cosas como transcribir mientras hablas o borrar fondos en tiempo real.",
    // --- diferencias ---
    "## Diferencias en una frase",
    "CPU: pocas unidades muy listas para todo. GPU: muchas unidades para cálculos masivos en paralelo. NPU: un circuito especializado en redes neuronales con bajo consumo. Un portátil moderno combina las tres y reparte el trabajo según la tarea: el sistema, en la CPU; los gráficos, en la GPU; la IA, preferentemente en la NPU.",
    // --- cómo corre la ia ---
    "## Cómo se ejecuta la IA en un ordenador",
    "Un modelo de IA se compone de millones de parámetros y de operaciones repetitivas. Para usarlo («inferencia»), el software carga los pesos en memoria y los multiplica por los datos de entrada. En la nube, eso ocurre en servidores con GPU enormes; en local, en tu portátil, con tres limitaciones: la memoria disponible (los modelos grandes no caben), la velocidad de cálculo y el calor que genera el esfuerzo continuo. La NPU mejora el tercer punto y, en parte, el segundo; no resuelve el primero: un modelo grande sigue necesitando más memoria de la que tiene un portátil.",
    // --- qué aportan ---
    "## Qué aportan las generaciones actuales",
    "Apple llegó antes con su familia M, que unifica CPU, GPU y memoria en un solo chip y es referencia en eficiencia; el M5 llegó a su gama en 2025. Qualcomm entró en los portátiles con la familia Snapdragon X, basada en arquitectura ARM y con autonomía como bandera; su sucesora, la Snapdragon X2 Elite (el slug de este artículo conserva el nombre popular «X Elite 2»), apunta en la misma dirección con más capacidad de IA local. AMD responde con la familia Ryzen AI, que combina núcleos x86 tradicionales con GPU y NPU integradas. No hay un ganador universal: cada arquitectura tiene ventajas de compatibilidad, eficiencia o rendimiento según el software que uses.",
    // --- local vs nube ---
    "## Local o en la nube: el compromiso",
    "Ejecutar IA en local da privacidad (los datos no salen del equipo), funciona sin conexión y no paga suscripción por uso. La nube da acceso a modelos mucho más grandes, siempre actualizados y sin calentar tu escritorio. Para tareas cotidianas —transcribir, resumir, corregir, buscar en fotos— lo local ya es útil; para modelos de frontera, la nube sigue mandando.",
    // --- comprar ---
    "## Qué mirar al comprar un portátil",
    "- Memoria: es el límite real para la IA local; ocho gigabytes se quedan cortos para casi todo, y dieciséis es el punto de partida razonable.",
    "- NPU: importa para funciones del sistema operativo y aplicaciones que la aprovechan; comprueba que el software que usas la soporta.",
    "- Compatibilidad: en portátiles ARM, verifica que tus programas profesionales funcionan; el ecosistema ha mejorado, pero no es universal.",
    "- Batería y refrigeración: la eficiencia del chip se nota más que la cifra de rendimiento en una hoja de especificaciones.",
    "- Teclado, pantalla y puertos: se usan todos los días y no se actualizan.",
    // --- FAQ ---
    "### ¿La NPU hace que mi portátil sea más rápido en todo?",
    "No. Acelera cargas de IA compatibles y con bajo consumo; para el resto del trabajo manda la CPU y, en gráficos, la GPU. Un portátil con buena NPU y poca memoria seguirá limitado por la memoria.",
    "### ¿Puedo usar IA local sin NPU?",
    "Sí: la CPU y la GPU también ejecutan modelos, más lentos o con más consumo. Herramientas como llama.cpp u Ollama permiten probarlo; la NPU añade eficiencia cuando el software la aprovecha.",
    "### ¿Windows en ARM ya es una opción segura?",
    "Ha madurado mucho, pero conviene comprobar las aplicaciones concretas que necesitas. Si tu programa principal es x86 y no tiene versión ARM, puede funcionar por emulación con menos rendimiento.",
    // --- conclusión ---
    "## En conclusión",
    "CPU, GPU y NPU reparten el trabajo de un portátil moderno: lógica general, cálculo masivo e IA eficiente. Las tres familias actuales —Apple M, Snapdragon X y Ryzen AI— compiten en eficiencia y capacidad local, y ninguna gana en todo. Al comprar, prioriza memoria, compatibilidad y batería por encima de la cifra de moda. Para seguir: [cómo elegir una GPU](articulo:como-elegir-una-gpu-en-2026-guia-honesta-sin-fanboyismos), [por qué computar cerca del usuario](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario) y [cómo se lleva un modelo a producción](articulo:mlops-como-llevar-modelos-de-ia-a-produccion-sin-morir-en-el-intento).",
  ],
});

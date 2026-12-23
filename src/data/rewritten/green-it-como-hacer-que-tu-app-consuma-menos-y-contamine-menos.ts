import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Cifras atribuidas a la AIE, Energy and AI (2025): 415 TWh y 1,5 % de la
 * electricidad mundial en 2024; unos 945 TWh en 2030. No se inventan
 * porcentajes de ahorro ni emisiones por aplicación.
 */
export const greenIT = (): ArticleSeed => ({
  slug: "green-it-como-hacer-que-tu-app-consuma-menos-y-contamine-menos",
  title: "Green IT: cómo hacer que tu app consuma menos y contamine menos",
  description:
    "Qué es el Green IT, cuánta energía consumen servidores y centros de datos, y qué decisiones de software reducen el consumo sin inventar cifras.",
  categorySlug: "tecnologia-emergente",
  tags: ["Green IT", "Sostenibilidad", "Rendimiento"],
  content: [
    // --- intro ---
    "Green IT no significa pintar de verde una web ni comprar créditos de carbono. Significa diseñar, construir y operar tecnología reduciendo el consumo de energía, los materiales y el agua, y alargando la vida de los equipos. La parte incómoda es que buena parte del impacto se decide antes de comprar hardware: en el código y en la arquitectura.",
    // --- qué es ---
    "## Qué es Green IT",
    "Green IT, o informática sostenible, es el conjunto de prácticas para reducir el impacto ambiental de la tecnología. Incluye eficiencia energética, diseño de software, compra de equipos, refrigeración, reutilización, reciclaje y medición. No es solo una cuestión de centros de datos: también afecta a móviles, portátiles, redes y a la forma en que los usuarios usan los servicios.",
    // --- dónde se consume ---
    "## Dónde se consume la energía",
    "La energía se reparte en tres grandes bloques. Los dispositivos de usuario consumen al fabricarlos y al usarlos; la red transporta datos; y los centros de datos ejecutan servidores, almacenamiento y refrigeración. En un servicio web, el consumo del servidor suele ser visible para la empresa, pero el del móvil o el router del usuario también cuenta. Una web pesada gasta batería y datos, aunque el servidor esté optimizado.",
    // --- por qué importa ---
    "## Por qué importa el software",
    "Según la Agencia Internacional de la Energía, los centros de datos consumieron alrededor de 415 TWh en 2024, un 1,5 % de la electricidad mundial, y su demanda podría superar los 945 TWh en 2030. Son cifras globales, no una acusación a tu aplicación. Pero muestran la dirección: cada consulta, cada imagen y cada proceso en segundo plano suma. La buena noticia es que el software puede reducir trabajo sin degradar la experiencia.",
    // --- consultas ---
    "## El coste invisible de una consulta",
    "Una consulta a una base de datos parece gratis porque ocurre en milisegundos. Pero consume CPU, memoria, disco y red, y a veces se repite miles de veces por usuario. Un bucle que consulta dentro de otro bucle puede multiplicar el trabajo sin que se note en una prueba con pocos datos. Medir consultas lentas, revisar índices y evitar repetir la misma petición son mejoras baratas.",
    // --- optimizar ---
    "## Cómo optimizar una aplicación",
    "- Cachea lo que no cambia: HTML, respuestas de API y resultados caros.",
    "- Comprime y sirve imágenes en el formato adecuado; no envíes una foto de 4.000 píxeles para una miniatura.",
    "- Usa paginación y campos concretos en lugar de traer tablas enteras.",
    "- Añade índices a las consultas que filtran y ordenan.",
    "- Evita trabajos en segundo plano que nadie usa.",
    "- Carga solo el JavaScript necesario y elimina dependencias muertas.",
    "- Sirve los archivos estáticos desde una CDN y activa la compresión.",
    "- Ajusta el tamaño de las instancias a la carga real, no al miedo.",
    "- Programa tareas pesadas en horas de menor demanda si el proveedor lo permite.",
    // --- nube ---
    "## Cloud computing y eficiencia",
    "La nube puede ser más eficiente que un servidor propio infrautilizado, porque comparte recursos entre muchos clientes. Pero también facilita dejar máquinas encendidas y servicios duplicados. Elegir una región cercana reduce latencia y a veces energía de red; apagar entornos de prueba por la noche es una medida simple. Algunos proveedores ofrecen métricas de carbono por región, útiles para decidir cuándo ejecutar trabajos flexibles.",
    // --- hardware ---
    "## Hardware, reutilización y reciclaje",
    "Fabricar un portátil o un servidor concentra mucha energía y materiales antes de usarlo. Por eso alargar la vida del equipo suele tener más efecto que cambiarlo por otro ligeramente más eficiente. Comprar equipos reparables, sustituir piezas, donar material que aún funciona y reciclar correctamente los residuos electrónicos son parte de Green IT, no un extra.",
    // --- huella ---
    "## Huella de carbono y consumo de agua",
    "La huella de carbono se mide en emisiones de CO₂ equivalente e incluye fabricación, uso y fin de vida. El agua importa porque muchas instalaciones se refrigeran con agua, y su consumo depende del clima y del diseño. No hay un número universal: un centro en un clima frío puede usar menos agua que uno en un clima cálido, y la refrigeración líquida cambia el cálculo. Lo correcto es medir el caso concreto.",
    // --- medidas ---
    "## Medidas prácticas para equipos y empresas",
    "- Mide antes de optimizar: tiempo de CPU, consultas, transferencia y memoria.",
    "- Define presupuestos de rendimiento y revisa las regresiones.",
    "- Comprueba el peso de la página en un móvil real, no solo en el portátil.",
    "- Apaga recursos que no se usan y elimina datos duplicados.",
    "- Documenta las decisiones para que la optimización no se pierda.",
    "- Incluye el consumo en las revisiones de arquitectura.",
    // --- ejemplo ---
    "## Un ejemplo concreto",
    "Una web de noticias que carga diez imágenes de 3 MB, tres fuentes y dos librerías de animación puede pesar más de 30 MB. Si convierte las imágenes a WebP, las redimensiona, carga solo las visibles y elimina una librería, el peso baja sin cambiar el contenido. Menos datos, menos CPU en el móvil y menos energía en la red.",
    // --- FAQ ---
    "### ¿Green IT es solo para grandes empresas?",
    "No. Una web personal puede reducir imágenes, cachear y evitar scripts innecesarios. La escala cambia el impacto, no el principio.",
    "### ¿La nube es siempre más sostenible?",
    "No necesariamente. Depende de la eficiencia del proveedor, la región, el uso real y la energía que alimenta la red. La nube facilita la eficiencia, pero no la garantiza.",
    // --- conclusión ---
    "## En conclusión",
    "Green IT empieza por medir y sigue por quitar trabajo innecesario. No hace falta inventar porcentajes: basta con comparar antes y después. Para seguir: [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno), [qué es el edge computing](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario) y [contenedores en 2026](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes).",
  ],
});

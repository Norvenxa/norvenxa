import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Artículo equilibrado: no afirma que el monorepo
 * sea siempre mejor. Herramientas citadas como ejemplos, sin cifras ni
 * comparativas inventadas.
 */
export const monorepoSano = (): ArticleSeed => ({
  slug: "como-mantener-sano-un-monorepo-grande",
  title: "Cómo mantener sano un monorepo grande (sin que se convierta en un caos)",
  description:
    "Qué es un monorepo, en qué se diferencia de un multirepo y de un monolito, qué ventajas y problemas tiene y cómo mantenerlo sano cuando el equipo crece.",
  categorySlug: "programacion",
  tags: ["Monorepo", "Git", "Arquitectura"],
  content: [
    // --- intro ---
    "Imagina que tu empresa tiene una web, una app móvil y una librería compartida. ¿Van en un repositorio o en tres? No hay una respuesta universal: depende del tamaño del equipo, de la frecuencia con que cambian las piezas y de las herramientas disponibles. Este artículo explica qué es un monorepo, qué gana y qué pierde, sin venderlo como solución mágica.",
    // --- definición ---
    "## Qué es un repositorio y qué es un monorepo",
    "Un repositorio es el lugar donde se guarda el código y su historial de cambios, normalmente con Git. Un monorepo es un único repositorio que contiene varios proyectos, paquetes o servicios. Un multirepo usa un repositorio por proyecto. Ninguno es mejor por definición: son formas de organizar el trabajo, y cada una impone sus propios costes.",
    // --- no monolito ---
    "## Monorepo no es monolito",
    "Un monolito es una aplicación con un único despliegue y un acoplamiento fuerte. Un monorepo puede contener muchos servicios independientes que se despliegan por separado. La confusión es habitual, pero son ejes distintos: uno habla de arquitectura; el otro, de organización del código. Puedes tener microservicios en un monorepo y un monolito repartido en varios repositorios.",
    // --- por qué ---
    "## Por qué se juntan proyectos",
    "Las empresas agrupan proyectos cuando comparten código, cuando los cambios cruzan fronteras con frecuencia o cuando quieren una sola versión de las dependencias. Si un cambio en la librería de botones afecta a tres productos, tenerlo todo junto permite actualizar y probar en un solo movimiento. También simplifica la búsqueda, la revisión y la coherencia de estilo.",
    // --- dependencias ---
    "## Dependencias y código compartido",
    "En un monorepo, los paquetes declaran dependencias internas: la web depende de la librería común, no de una copia publicada. Herramientas como pnpm Workspaces enlazan esos paquetes localmente, de modo que un cambio se ve al instante en quien lo consume. El riesgo es crear dependencias ocultas: si todo puede importar todo, la arquitectura se degrada. Las reglas de importación y la revisión de código lo evitan.",
    // --- ventajas ---
    "## Ventajas reales",
    "- Un solo historial y una sola revisión para cambios que afectan a varios proyectos.",
    "- Dependencias alineadas y una instalación reproducible.",
    "- Refactorizaciones globales más seguras y verificables.",
    "- Código compartido sin publicar versiones intermedias.",
    "- Búsqueda, navegación y documentación más sencillas.",
    // --- problemas ---
    "## Problemas que aparecen al crecer",
    "Al crecer aparecen costes. Clonar e instalar se vuelve lento; la integración continua compila más de lo necesario; un fallo en un paquete puede bloquear a todos. También crecen los permisos: no todos deberían poder tocar todo. La solución no es abandonar el monorepo, sino invertir en herramientas: gráfico de dependencias, construcción incremental, caché remota y propietarios por carpeta mediante CODEOWNERS.",
    // --- mantener ---
    "## Cómo mantenerlo sano en la práctica",
    "La salud de un monorepo se cultiva con hábitos concretos, no con una herramienta milagrosa.",
    "- Define fronteras: cada paquete declara qué exporta y qué puede importar.",
    "- Automatiza la construcción solo de lo afectado por cada cambio.",
    "- Comparte configuración de lint, formato y pruebas desde el principio.",
    "- Asigna propietarios por carpeta y revisa los cambios de las zonas críticas.",
    "- Mide el tiempo de instalación y de integración continua como un producto.",
    "- Documenta cómo añadir un paquete y cómo retirarlo sin romper a nadie.",
    // --- señales ---
    "## Señales de alerta",
    "Si la instalación tarda más que un café, si nadie sabe qué depende de qué o si un cambio menor obliga a ejecutar todo, el problema ya existe. Otras señales son los paquetes que importan archivos internos de otro, las pruebas que se desactivan para poder fusionar y la caché que nunca acierta. Detectarlas pronto es más barato que reconstruir el repositorio después.",
    // --- herramientas ---
    "## Herramientas habituales",
    "Bazel, Nx, Turborepo, Rush y pnpm Workspaces son opciones conocidas. Unas se centran en la construcción y la caché; otras, en la gestión de paquetes. La elección depende del lenguaje y del tamaño. Para un proyecto pequeño, un script y pnpm pueden bastar; para cientos de paquetes, hace falta algo más. La herramienta no sustituye a las reglas del equipo.",
    // --- cuándo ---
    "## Cuándo conviene y cuándo no",
    "Conviene cuando el código compartido es real, el equipo puede asumir la herramienta y los cambios cruzados son frecuentes. No conviene si los proyectos son independientes, si los equipos no se coordinan o si nadie va a mantener la infraestructura. Un monorepo mal gestionado es más lento que varios repositorios sencillos. La decisión debe revisarse: lo que funciona con diez personas puede no funcionar con doscientas.",
    // --- faq ---
    "### ¿Un monorepo ralentiza siempre?",
    "No siempre, pero sin construcción incremental ni caché el coste crece con el tamaño. La lentitud es un síntoma de gestión, no una condena del modelo.",
    "### ¿Puedo empezar con un monorepo pequeño?",
    "Sí. Muchos equipos empiezan con dos o tres paquetes y añaden herramientas cuando aparece la necesidad real.",
    "### ¿Monorepo y microservicios son incompatibles?",
    "No. Un monorepo puede alojar servicios que se despliegan por separado; lo que cambia es dónde vive el código, no cómo se ejecuta.",
    // --- conclusión ---
    "## En conclusión",
    "Un monorepo sano no es el que lo tiene todo, sino el que tiene reglas claras, herramientas proporcionadas y un equipo que entiende el coste. Para seguir: [cómo escribir código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan), [tests que sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun) y [migrar a pnpm Workspaces](articulo:del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama).",
  ],
});

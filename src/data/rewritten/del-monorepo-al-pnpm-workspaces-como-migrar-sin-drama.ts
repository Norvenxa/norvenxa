import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original real (verificado en seeds-legacy.ts):
 * "del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama".
 * Artículo conceptual con ejemplos, no solo una guía de comandos.
 * Sin versiones ni cifras inventadas: se describe el comportamiento
 * documentado de pnpm (workspace, lockfile único, store, enlaces).
 */
export const pnpmWorkspaces = (): ArticleSeed => ({
  slug: "del-monorepo-al-pnpm-workspaces-como-migrar-sin-drama",
  title: "Del monorepo a pnpm Workspaces: cómo migrar sin drama",
  description:
    "Qué es un gestor de paquetes, en qué se diferencian npm, Yarn y pnpm, qué son los workspaces y cuándo merece la pena organizar varios paquetes con pnpm.",
  categorySlug: "programacion",
  tags: ["pnpm", "Monorepo", "Node.js"],
  content: [
    // --- intro ---
    "Si tu proyecto tiene una web, una API y una librería compartida, acabas copiando dependencias o publicando versiones solo para probar un cambio. pnpm Workspaces resuelve buena parte de ese problema dentro de un mismo repositorio. Antes de ver comandos, conviene entender qué es un gestor de paquetes y qué aporta este enfoque.",
    // --- node ---
    "## Node.js y los paquetes",
    "Node.js es un entorno que ejecuta JavaScript fuera del navegador. Un paquete es una carpeta con código reutilizable y un archivo package.json que declara su nombre, versión y dependencias. Un gestor de paquetes descarga esos paquetes, resuelve versiones y crea la carpeta node_modules donde el código los encuentra. npm es el gestor que viene con Node.js; Yarn y pnpm son alternativas.",
    // --- comparación ---
    "## npm, Yarn y pnpm",
    "Los tres leen package.json y producen un lockfile, el archivo que fija las versiones exactas. npm es el más extendido. Yarn popularizó el lockfile y los workspaces. pnpm se distingue por su almacén content-addressable: guarda cada versión una sola vez en disco y enlaza los archivos con enlaces simbólicos. Eso ahorra espacio y acelera instalaciones, y su node_modules es más estricto: solo puedes importar lo que declaras.",
    // --- workspaces ---
    "## Qué son los workspaces",
    "Un workspace es un conjunto de paquetes que viven en un mismo repositorio y se gestionan juntos. Comparten un lockfile y una instalación, pero conservan su propio package.json. Es la base de un monorepo: varios proyectos, una sola raíz. No es una tecnología distinta de Git ni un servidor: es una convención que el gestor de paquetes entiende.",
    // --- organización ---
    "## Cómo se organiza un workspace con pnpm",
    "En pnpm, un archivo pnpm-workspace.yaml en la raíz declara los patrones de carpetas, por ejemplo packages/*. Cada subcarpeta con su package.json es un paquete. En la raíz puede haber scripts comunes. La instalación se ejecuta una vez y enlaza los paquetes entre sí. Para referenciar un paquete interno se usa el protocolo workspace:, que indica a pnpm que use la copia local en lugar de descargarla del registro.",
    // --- compartir ---
    "## Cómo se comparten dependencias y código",
    "Cuando la web depende de la librería común con workspace:*, un cambio en la librería se refleja al instante. pnpm crea enlaces simbólicos y mantiene una sola versión de cada dependencia externa cuando es compatible. Para ejecutar algo en un paquete concreto se usa pnpm --filter; para hacerlo en todos, pnpm -r. Esa capacidad de lanzar tareas por paquete es lo que convierte el workspace en una herramienta de monorepo.",
    // --- ventajas ---
    "## Ventajas",
    "- Una sola instalación y un solo lockfile para todo el repositorio.",
    "- Menos duplicación de dependencias en disco.",
    "- Enlaces locales inmediatos entre paquetes.",
    "- Ejecución selectiva de scripts por paquete.",
    "- node_modules estricto que revela dependencias no declaradas.",
    // --- límites ---
    "## Limitaciones y errores habituales",
    "pnpm no elimina los problemas de un monorepo: si el repositorio crece, la instalación y la integración continua siguen necesitando estrategias. Algunas herramientas asumen una node_modules plana y requieren configuración. Las versiones recientes pueden pedir aprobación explícita para ejecutar scripts de instalación de dependencias, una medida de seguridad que conviene entender. Y migrar desde npm o Yarn no es copiar un archivo: hay que revisar el lockfile, los scripts y las rutas.",
    // --- ejemplo ---
    "## Un ejemplo sencillo",
    "Imagina un repositorio con apps/web, apps/api y packages/ui. La raíz declara los patrones apps/* y packages/*. apps/web depende de packages/ui mediante workspace:*. Al instalar, pnpm enlaza ui dentro de web. Si cambias un botón en ui, web lo ve sin publicar nada. La API puede compartir packages/types para validar los mismos datos. Cada carpeta conserva sus scripts y su despliegue.",
    // --- antes de migrar ---
    "## Antes de migrar",
    "- Revisa quién usa cada paquete y qué scripts dependen de la raíz.",
    "- Unifica la versión de Node.js y el gestor en todo el equipo.",
    "- Genera un único lockfile y elimina los anteriores.",
    "- Comprueba que las herramientas entienden los enlaces simbólicos.",
    "- Migra primero un paquete pequeño y mide el resultado.",
    // --- cuándo ---
    "## Cuándo merece la pena",
    "Merece la pena cuando tienes varios paquetes que comparten código y quieres una sola instalación reproducible. No hace falta para un proyecto único ni para equipos que no van a mantener la estructura. Empieza con dos paquetes y crece solo si el dolor es real. Migrar sin drama significa migrar por etapas: primero el workspace, después los scripts y al final la integración continua.",
    // --- faq ---
    "### ¿Puedo usar pnpm en un proyecto que ya usa npm?",
    "Sí. Se puede adoptar de forma gradual, pero conviene generar un único lockfile y dejar de mezclar gestores en el mismo repositorio.",
    "### ¿Qué diferencia hay entre workspace y monorepo?",
    "El monorepo es la decisión de tener varios proyectos en un repositorio; el workspace es el mecanismo del gestor para tratarlos como un conjunto.",
    "### ¿pnpm sustituye a Turborepo o Nx?",
    "No. pnpm gestiona paquetes e instalación; herramientas como Turborepo o Nx añaden construcción incremental y caché sobre varios paquetes.",
    // --- conclusión ---
    "## En conclusión",
    "pnpm Workspaces no es magia: es una forma ordenada de compartir código y dependencias sin publicar versiones intermedias. Empieza pequeño, mide el coste y documenta las reglas. Para seguir: [cómo mantener sano un monorepo](articulo:como-mantener-sano-un-monorepo-grande), [código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan) y [tests que sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun).",
  ],
});

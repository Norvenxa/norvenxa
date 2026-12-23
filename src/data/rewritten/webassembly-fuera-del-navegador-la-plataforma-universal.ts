import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados (2026-11-22) con webassembly.org y wasi.dev: Wasm es un
 * formato binario para una máquina virtual de pila, recomendación del W3C, y
 * WASI aplica un modelo de capacidades con versiones 0.1, 0.2 y 0.3.
 */
export const webAssembly = (): ArticleSeed => ({
  slug: "webassembly-fuera-del-navegador-la-plataforma-universal",
  title: "WebAssembly fuera del navegador: la plataforma universal",
  description:
    "Qué es WebAssembly, cómo funciona una máquina virtual, cómo se ejecuta un módulo .wasm, su relación con JavaScript y dónde se usa.",
  categorySlug: "programacion",
  tags: ["WebAssembly", "Rendimiento", "Navegadores"],
  content: [
    // --- intro ---
    "WebAssembly, o Wasm, empezó como una forma de ejecutar código pesado en el navegador sin JavaScript. Hoy es un estándar del W3C que también corre en servidores, plugins y dispositivos. No sustituye a JavaScript ni a los programas nativos: es una pieza más. Aquí explicamos qué es, cómo funciona y dónde tiene sentido.",
    // --- qué es ---
    "## Qué es WebAssembly",
    "WebAssembly es un formato binario de instrucciones para una máquina virtual basada en pila. No es un lenguaje que se escriba a mano, sino un destino de compilación: programas escritos en Rust, C, C++ o Go se traducen a módulos .wasm. Esos módulos se ejecutan en un entorno aislado y pueden llamar a JavaScript y ser llamados por él.",
    // --- origen ---
    "## Por qué apareció",
    "La web quería juegos, editores de vídeo y herramientas de diseño. JavaScript mejoró mucho, pero para cálculo intensivo se quedaba corto. Varios navegadores colaboraron en un formato común, presentado en 2015 y convertido en recomendación del W3C en 2019, que permitiese reutilizar código nativo sin plugins. El objetivo era claro: acercar el rendimiento de una aplicación instalada a una pestaña.",
    // --- máquina virtual ---
    "## Cómo funciona una máquina virtual",
    "Una máquina virtual es un programa que ejecuta instrucciones como si fuese un ordenador. WebAssembly usa una pila: las instrucciones empujan valores y operaciones, y sacan el resultado. Antes de ejecutar, el motor valida el módulo —tipos, límites y memoria— y lo compila a código de la máquina real. Esa validación es lo que permite ejecutar código de terceros con menos riesgo. El módulo no contiene instrucciones para un procesador concreto, sino para una máquina abstracta: por eso el mismo fichero sirve en un Intel, un ARM o un móvil.",
    // --- ejecución ---
    "## Cómo se ejecuta un módulo",
    "El recorrido típico es este: compilas Rust o C a un módulo .wasm; la página lo descarga; el motor lo valida y lo compila; JavaScript lo instancia y llama a sus funciones exportadas. Muchos motores usan dos niveles: uno rápido que empieza a ejecutar cuanto antes y otro optimizador que recompila las funciones más usadas. El módulo tiene su propia memoria lineal, un bloque de bytes que crece por páginas y al que no accede fuera de sus límites. La comunicación con la página pasa por funciones importadas y exportadas.",
    // --- javascript ---
    "## Relación con JavaScript",
    "No son rivales. JavaScript es el anfitrión: maneja el DOM, los eventos y las API del navegador. WebAssembly hace el cálculo y devuelve resultados; para tocar la pantalla necesita JavaScript. Además, cada llamada entre ambos tiene un coste y los datos grandes deben copiarse. Por eso Wasm brilla en tareas pesadas y no en cambiar el color de un botón.",
    // --- lenguajes ---
    "## Qué lenguajes pueden usarlo",
    "Rust y C/C++ son los más habituales porque controlan la memoria y generan módulos pequeños. También hay soporte para Go, C#, Zig, Swift, Kotlin y Python, con proyectos como Pyodide. WASI, el estándar de interfaces del sistema, documenta ejemplos en Rust, JavaScript, Python, Go, C, C# y MoonBit.",
    // --- navegador ---
    "## Aplicaciones dentro del navegador",
    "- Juegos y motores como Unity o Unreal, que compilan a Wasm.",
    "- Editores de imagen, vídeo y audio, como Figma o Photoshop en la web.",
    "- Visualizadores 3D y mapas, como Google Earth.",
    "- Emuladores, compresión, criptografía y cálculo científico.",
    // --- fuera ---
    "## Aplicaciones fuera del navegador",
    "WASI define una interfaz segura para que los módulos accedan a ficheros, red y reloj sin privilegios implícitos. Con runtimes como Wasmtime, Wasmer, WasmEdge o wazero, Wasm se usa en funciones serverless, plugins de proxies, bases de datos con funciones definidas por el usuario, blockchain, IoT y componentes de aplicaciones. Cloudflare Workers permite desplegar módulos en su red de borde, y proxies como Envoy los usan para filtros. La idea es la misma: código portátil en una caja fuerte.",
    // --- rendimiento ---
    "## Rendimiento y portabilidad",
    "El objetivo es ejecutar cerca de la velocidad nativa, y en cálculo puro suele lograrlo. Pero no es magia: el arranque, la compilación, las copias de memoria y el puente con JavaScript suman. Su gran virtud es la portabilidad: el mismo módulo funciona en cualquier navegador o runtime que cumpla el estándar, sin recompilar para cada sistema.",
    // --- límites ---
    "## Limitaciones y seguridad",
    "El módulo se ejecuta en un sandbox: solo ve su memoria y lo que el anfitrión le concede. WASI aplica un modelo de capacidades, es decir, empieza sin autoridad y recibe permisos explícitos. Eso reduce el daño de código malicioso, pero no lo elimina: un fallo del runtime o un canal lateral siguen siendo posibles. Tampoco es ideal para interfaces, porque el DOM no está a su alcance directo.",
    // --- casos ---
    "## Casos de uso reales",
    "- Llevar una herramienta de escritorio al navegador sin reescribirla.",
    "- Ejecutar plugins de terceros con aislamiento.",
    "- Compartir la misma lógica entre servidor, borde y cliente.",
    "- Sustituir contenedores en tareas pequeñas y rápidas.",
    // --- FAQ ---
    "### ¿WebAssembly sustituirá a JavaScript?",
    "No. JavaScript sigue siendo el lenguaje de la web y el intermediario con el navegador. Wasm complementa para cálculo intensivo; la mayoría de webs no lo necesita.",
    "### ¿Puedo ejecutar Python en el navegador?",
    "Sí, con proyectos que compilan el intérprete a Wasm, como Pyodide. Funciona para demos y herramientas, pero el arranque y el tamaño no lo hacen ideal para una web ligera.",
    "### ¿Es más rápido que un programa nativo?",
    "Casi: en cálculo puro puede acercarse, pero el sandbox, la comunicación y el arranque añaden coste. Para una aplicación de escritorio completa, lo nativo suele seguir ganando.",
    "### ¿Necesito aprender C++ para usarlo?",
    "No. Puedes consumir módulos ya compilados desde JavaScript o generar los tuyos con Rust, hoy una de las vías más cómodas. Escribir el módulo a mano solo tiene sentido para pruebas o para entender el formato.",
    // --- conclusión ---
    "## En conclusión",
    "WebAssembly es un destino de compilación seguro y portátil, no un reemplazo universal. Brilla cuando hay que ejecutar código pesado o de terceros dentro de un límite claro, y JavaScript sigue siendo la puerta de entrada al navegador. Para seguir: [qué es el edge computing](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario), [qué son los contenedores](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes), [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno) y [los principios de Zero Trust](articulo:zero-trust-explicado-sin-jerga-por-que-la-vpn-ya-no-basta).",
  ],
});

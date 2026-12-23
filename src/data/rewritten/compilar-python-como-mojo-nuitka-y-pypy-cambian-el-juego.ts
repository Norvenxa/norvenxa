import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados con documentación oficial (2026-11-25): PyPy admite
 * Python 3.12, 3.11 y 2.7; Nuitka admite Python 3.4–3.14 y 2.6/2.7 y exige
 * CPython y un compilador de C; Mojo alcanzó la versión 1.0 en agosto de 2026
 * y su compilador es abierto desde el 2026-08-18 (Apache 2.0). Sin cifras de
 * benchmarks ni comparativas inventadas.
 */
export const compilarPython = (): ArticleSeed => ({
  slug: "compilar-python-como-mojo-nuitka-y-pypy-cambian-el-juego",
  title: "Compilar Python: cómo Mojo, Nuitka y PyPy cambian el juego",
  description:
    "Qué significa interpretar y compilar, cómo funciona CPython, qué aportan PyPy, Nuitka y Mojo, y cuándo merece la pena optimizar un programa en Python.",
  categorySlug: "programacion",
  tags: ["Python", "Rendimiento", "Compiladores"],
  content: [
    // --- intro ---
    "Python es uno de los lenguajes más usados del mundo y también uno de los más criticados por su velocidad. La frase «Python es lento» es imprecisa: quien tiene características propias es su implementación más común, CPython. Aquí explicamos qué significa interpretar y compilar y qué aportan PyPy, Nuitka y Mojo.",
    // --- cómo funciona ---
    "## Cómo funciona Python",
    "Al ejecutar un programa, Python no lee el texto línea a línea. Primero lo traduce a bytecode, un formato intermedio de instrucciones simples, y después una máquina virtual lo ejecuta. El lenguaje es una especificación; CPython es el programa que lo implementa y el que se instala por defecto.",
    // --- interpretar y compilar ---
    "## Interpretar y compilar no son opuestos",
    "Compilar significa traducir el código a otro formato antes de ejecutarlo. Interpretar significa ejecutarlo con ayuda de un programa que lee y realiza las instrucciones. La frontera es borrosa: Python compila a bytecode y luego lo interpreta. Un compilador JIT, o just-in-time, traduce mientras el programa corre, justo antes de necesitar el código.",
    // --- lentitud ---
    "## Por qué un programa puede ejecutarse más despacio",
    "Cada operación en Python arrastra comprobaciones: los tipos se resuelven al vuelo, los números son objetos y cada acceso a un atributo cuesta trabajo. Pero no todo el tiempo se gasta ahí: si el programa usa NumPy, una base de datos o la red, la mayor parte del trabajo ocurre en código C o esperando. Por eso hay que medir antes de optimizar.",
    // --- cpython ---
    "## CPython: la implementación de referencia",
    "CPython está escrita en C y sostiene el ecosistema: la mayoría de bibliotecas se construyen pensando en ella. Su modelo es estable, predecible y fácil de depurar. A cambio, no intenta exprimir cada ciclo del procesador.",
    // --- pypy ---
    "## PyPy y la compilación JIT",
    "PyPy es una implementación alternativa de Python con compilador JIT. En lugar de interpretar siempre el mismo bucle, detecta el código que se repite, lo traduce a código máquina y lo reutiliza. Eso puede acelerar programas con mucha lógica en Python puro. Su compatibilidad actual cubre Python 3.12, 3.11 y 2.7. Tiene límites: necesita calentar, a veces consume más memoria y las extensiones de C pasan por una capa de emulación que puede anular la ganancia.",
    // --- nuitka ---
    "## Nuitka: traducir Python a C",
    "Nuitka es un compilador de Python escrito en Python. Analiza el programa, genera código C equivalente y lo compila con un compilador del sistema. Admite Python 3.4 a 3.14 y también 2.6 y 2.7, y exige CPython y un compilador de C. Su modo por defecto acelera el programa; los modos standalone y onefile crean ejecutables que no necesitan Python instalado en la máquina de destino.",
    "Nuitka no convierte Python en un lenguaje de tipos estáticos ni elimina los comportamientos dinámicos. Compilar tarda bastante más que ejecutar un script, y algunas funciones avanzadas, como depurar con pdb dentro del código compilado, dejan de estar disponibles. Es una herramienta para empaquetar y arañar rendimiento, no una bala de plata.",
    // --- mojo ---
    "## Mojo: un lenguaje nuevo, no un compilador de Python",
    "Mojo lo desarrolla Modular y se presenta como un lenguaje de sistemas para la era de la IA. Su sintaxis recuerda a Python, pero añade tipado fuerte, propiedad de la memoria y compilación, con acceso a GPU y aceleradores. Alcanzó la versión 1.0 en agosto de 2026 y su compilador es abierto desde el 18 de ese mes, con licencia Apache 2.0. Interopera con el ecosistema de Python, pero no ejecuta tus programas existentes: hay que adaptarlos.",
    "No es una versión rápida de Python, sino otro lenguaje con inspiración parecida. Su ecosistema aún es joven y su adopción en proyectos corrientes no está generalizada. Aprenderlo tiene sentido para rendimiento extremo y hardware de IA; migrar una aplicación de gestión, no tanto.",
    // --- diferencias ---
    "## Las diferencias, en corto",
    "- CPython: implementación estándar, máxima compatibilidad, velocidad moderada.",
    "- PyPy: misma forma de programar, JIT para bucles intensivos, buena compatibilidad salvo extensiones problemáticas.",
    "- Nuitka: compila a C, acelera y permite distribuir ejecutables; más tiempo de compilación y menos flexibilidad dinámica.",
    "- Mojo: lenguaje distinto, tipado y compilado, orientado a IA y alto rendimiento; requiere reescribir.",
    // --- compatibilidad ---
    "## Compatibilidad y límites reales",
    "Antes de cambiar de herramienta, comprueba tres cosas: si tus bibliotecas funcionan, si el equipo puede mantener el flujo y si el despliegue lo admite. Un servicio web que pasa el día esperando a la base de datos no mejora por usar PyPy. Una herramienta que quieres entregar a personas sin Python instalado sí puede beneficiarse de Nuitka. Y un cálculo científico con bucles propios puede mejorar con PyPy sin tocar el código, si sus dependencias acompañan.",
    // --- cuándo optimizar ---
    "## Cuándo merece la pena optimizar",
    "Primero mide: un perfilador te dice qué funciones consumen el tiempo. Después prueba lo barato: mejorar el algoritmo, evitar trabajo repetido, cachear resultados, reducir consultas y usar bibliotecas compiladas como NumPy o Polars. Solo si eso no basta plantea cambiar de implementación. Optimizar sin datos es adivinar, y adivinar complica el código sin ganar nada.",
    // --- FAQ ---
    "### ¿PyPy es más rápido que CPython?",
    "Puede serlo en programas con mucho cálculo en Python puro, sobre todo tras un periodo de calentamiento. En tareas dominadas por entrada y salida o por bibliotecas en C, la diferencia se diluye. El proyecto publica sus propias comparativas; la tuya solo la da tu caso.",
    "### ¿Nuitka convierte mi programa en uno imposible de descompilar?",
    "No. Genera código C y un binario, pero no es una protección criptográfica. Dificulta la lectura casual, no impide el análisis por parte de alguien decidido.",
    "### ¿Debo migrar a Mojo?",
    "Solo si tu problema encaja con su propuesta y puedes asumir el coste de reescritura. Para el software habitual, CPython y su ecosistema siguen siendo la opción sensata.",
    // --- conclusión ---
    "## En conclusión",
    "Python no es lento por naturaleza: su implementación prioriza flexibilidad y compatibilidad. PyPy acelera con JIT, Nuitka compila a C y Mojo propone otro lenguaje para otro tipo de problema. Ninguna es una mejora universal, y elegir bien empieza por medir. Para seguir: [Rust frente a Go](articulo:rust-vs-go-en-2026-cuando-elegir-cada-uno), [cómo probar el software](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun) y [el backend de un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026).",
  ],
});

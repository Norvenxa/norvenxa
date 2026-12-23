import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Datos contrastados con documentación oficial (2026-11-22): Rust 1.0 en 2015,
 * Go presentado en 2007 y publicado como proyecto abierto el 2009, soporte de
 * Rust en el núcleo Linux desde la versión 6.1. Sin cifras de benchmarks.
 */
export const rustVsGo = (): ArticleSeed => ({
  slug: "rust-vs-go-en-2026-cuando-elegir-cada-uno",
  title: "Rust vs Go en 2026: cuándo elegir cada uno",
  description:
    "Qué es un lenguaje de programación, qué aportan Rust y Go, cómo gestionan memoria y concurrencia y cuál conviene si empiezas.",
  categorySlug: "programacion",
  tags: ["Rust", "Go", "Backend"],
  content: [
    // --- intro ---
    "Rust y Go aparecen juntos en casi todas las conversaciones sobre lenguajes modernos, con la misma pregunta: ¿cuál es mejor? No compiten por el mismo premio. Go prioriza la sencillez; Rust, el control y la seguridad. Aquí explicamos ambos desde cero para elegir según el contexto.",
    // --- lenguaje ---
    "## Qué es un lenguaje de programación",
    "Un lenguaje de programación es un conjunto de reglas para escribir instrucciones que un ordenador pueda ejecutar. El texto que escribes, el código fuente, no lo entiende la máquina: otro programa, el compilador o el intérprete, lo traduce a instrucciones elementales. Cada lenguaje decide qué tipos de datos existen, cómo se organizan y qué errores detecta antes de ejecutar.",
    "## Por qué existen tantos lenguajes",
    "Ninguno gana en todo. Unos priorizan rapidez de ejecución; otros, facilidad de escritura; otros, seguridad. Un lenguaje para enseñar no sirve para escribir un sistema operativo. Y el ecosistema pesa tanto como el lenguaje: bibliotecas, herramientas y comunidad deciden si un problema cuesta una tarde o una semana.",
    // --- rust ---
    "## Qué es Rust y qué lo hace distinto",
    "Rust nació en Mozilla en 2006, impulsado por Graydon Hoare, y publicó su versión 1.0 en 2015. Su rasgo distintivo es la propiedad: cada valor tiene un único dueño, y el compilador comprueba quién puede leerlo, modificarlo o liberarlo. Esa disciplina evita fugas de memoria, dobles liberaciones y carreras de datos sin recolector de basura. Además, maneja errores con Result y Option en vez de excepciones, y Cargo gestiona dependencias y compilación.",
    // --- go ---
    "## Qué es Go y por qué nació",
    "Go se diseñó en Google en 2007, de la mano de Robert Griesemer, Rob Pike y Ken Thompson, y se publicó como proyecto abierto en noviembre de 2009. Buscaba combinar la eficiencia de un lenguaje compilado con la comodidad de uno dinámico: compilación muy rápida, sintaxis pequeña, recolector de basura y concurrencia integrada mediante goroutines y canales. Su herramienta gofmt formatea el código de todo el mundo igual, y proyectos como Docker y Kubernetes están escritos en Go.",
    // --- memoria ---
    "## Memoria: recolector de basura frente a propiedad",
    "Go usa un recolector de basura: el runtime libera la memoria que ya no se usa y el programador no tiene que reservarla ni devolverla. Es cómodo, aunque el recolector hace trabajo en segundo plano. Rust lo resuelve en tiempo de compilación: si el programa compila, no hay accesos a memoria liberada. A cambio, el compilador rechaza programas que otros lenguajes aceptarían, y hay que aprender a expresar la propiedad con herramientas como Arc o Mutex.",
    // --- concurrencia ---
    "## Concurrencia: goroutines frente a hilos y async",
    "La concurrencia permite que varias tareas avancen a la vez. Go crea goroutines, funciones ligeras que el runtime reparte entre hilos del sistema, y las comunica con canales. Rust ofrece hilos del sistema con garantías en los tipos Send y Sync, y async/await con runtimes como Tokio. Rust detecta carreras de datos en compilación; Go las previene con disciplina y con el detector de carreras de las pruebas.",
    // --- rendimiento ---
    "## Rendimiento: qué significa ser rápido",
    "Ambos compilan a código nativo, así que la diferencia no es la de un lenguaje interpretado frente a uno compilado. Rust evita las pausas del recolector y suele ser más predecible en cálculo intensivo; Go rinde muy bien en servidores de red gracias a su runtime y a sus goroutines. También cuenta la compilación: Go es muy rápido; Rust tarda más. La única respuesta honesta es medir el caso concreto.",
    // --- seguridad memoria ---
    "## Qué es la seguridad de memoria",
    "La seguridad de memoria significa que un programa no lee ni escribe en zonas que no le pertenecen. Los fallos clásicos son el desbordamiento de búfer, el uso después de liberar y la doble liberación. Go también es seguro en ese sentido: comprueba límites y recoge la basura. Lo que no elimina son las carreras de datos, dos tareas escribiendo a la vez sin coordinación. Rust las impide en el código seguro; unsafe permite saltarse esas garantías, bajo responsabilidad de quien lo escribe.",
    // --- aplicaciones ---
    "## Aplicaciones típicas de cada uno",
    "- Rust: núcleos y controladores (el núcleo Linux admite Rust desde la versión 6.1), navegadores, bases de datos, criptografía, herramientas de línea de comandos y módulos WebAssembly.",
    "- Go: APIs y microservicios, herramientas de infraestructura como Docker, Kubernetes o Terraform, proxies de red, tareas de automatización y servicios cloud.",
    // --- curva ---
    "## Curva de aprendizaje",
    "Go presume de lenguaje pequeño: pocas palabras clave y una única forma razonable de hacer las cosas. En semanas se escribe código útil. Rust exige más: la propiedad, los préstamos, los tiempos de vida y los traits forman un modelo mental que tarda meses en asentarse. Para quien empieza, Go da resultados visibles antes; Rust enseña fundamentos que luego se agradecen. No es una ley.",
    // --- ventajas ---
    "## Ventajas y limitaciones",
    "- Rust gana en control, seguridad y previsibilidad; pierde en tiempo de compilación, complejidad y, en algunos nichos, madurez del ecosistema.",
    "- Go gana en simplicidad, compilación rápida, biblioteca estándar y concurrencia; pierde en expresividad, porque carece de herencia y de excepciones, y su recolector no siempre es lo más rápido.",
    // --- FAQ ---
    "### ¿Cuál es más rápido?",
    "Depende de la carga. Rust suele llevar ventaja en cálculo puro y control de memoria; Go es muy competitivo en servicios de red. Sin medir tu caso, cualquier afirmación absoluta es marketing.",
    "### ¿Go es seguro para la memoria?",
    "Sí: el recolector y las comprobaciones evitan accesos fuera de límites y liberaciones dobles. Lo que no elimina son las carreras de datos, de ahí los canales, los mutex y el detector de carreras.",
    "### ¿Con cuál empiezo?",
    "Con el que encaje en tu objetivo. Si quieres levantar servicios y ver resultados pronto, Go. Si te atrae el software de sistemas y quieres entender la memoria a fondo, Rust. Los dos te harán mejor programador.",
    // --- conclusión ---
    "## En conclusión",
    "No hay ganador absoluto: hay contextos. Go es una elección excelente para servicios, herramientas e infraestructura; Rust, para donde un fallo cuesta caro o el rendimiento debe ser predecible. Para seguir: [qué son los contenedores](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes), [cómo diseñar una API](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica) y [el backend de un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026).",
  ],
});

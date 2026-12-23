import type { ArticleSeed } from "../types";

/**
 * Artículo nuevo (FASE E, 2026-12-21), categoría «Informática básica».
 * Enfoque introductorio y comparativo; los artículos de la categoría
 * «Hardware» tratan componentes concretos, aquí solo se presentan.
 */
export const hardwareSoftware = (): ArticleSeed => ({
  slug: "hardware-y-software-diferencias",
  title: "Hardware y software: diferencias, ejemplos y cómo se relacionan",
  description:
    "Qué es el hardware y qué es el software, cómo interactúan dentro de un dispositivo y qué ocurre cuando uno de los dos falla, con ejemplos cotidianos.",
  categorySlug: "informatica-basica",
  tags: ["Hardware", "Software", "Informática básica"],
  cover:
    "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1200&h=675&q=70&fm=webp",
  content: [
    "Las dos palabras que más se escuchan al hablar de tecnología —hardware y software— describen las dos caras de cualquier dispositivo: lo que se toca y lo que se ejecuta. Separarlas bien resuelve la mayoría de las dudas de un principiante, desde «¿mi móvil está malo?» hasta «¿para qué sirve este componente?».",
    "## Qué es el hardware",
    "Hardware es todo lo físico de un ordenador: las piezas que pesan, se calientan y se pueden ver. Sus ejemplos básicos:",
    "- CPU: el procesador que ejecuta las instrucciones.",
    "- RAM: la memoria de trabajo que se borra al apagar.",
    "- Placa base: la tarjeta donde se conectan todas las piezas y por donde circulan los datos.",
    "- SSD o disco: el almacenamiento que conserva todo.",
    "- GPU: la tarjeta gráfica que dibuja imágenes y acelera cálculos.",
    "- Periféricos: teclado, ratón, pantalla, impresora, altavoces.",
    "El hardware tiene límites físicos: se llena, se desgasta, se estropea y hay presupuestos. Si te interesa mirar cada pieza con detalle, la categoría [Hardware](categoria:hardware) trata componentes por separado.",
    "## Qué es el software",
    "Software es todo lo que se ejecuta: instrucciones escritas que ordenan a ese hardware qué hacer. Se divide en capas:",
    "- Sistemas operativos: Windows, macOS, Linux, Android o iOS, la base sobre la que corre todo lo demás.",
    "- Navegadores y aplicaciones: los programas que usas a diario, desde el lector de PDF hasta el juego.",
    "- Controladores: programas pequeños que permiten al sistema hablar con cada pieza concreta.",
    "- Firmware: el software embebido en un componente, como el que arranca la placa base.",
    "El software no pesa ni se rompe por golpes, pero tiene sus propios fallos: errores, incompatibilidades y actualizaciones.",
    "## La diferencia en una sola idea",
    "Si el hardware son los instrumentos, el software es la partitura: ninguno suena sin el otro. Otra comparación útil: el hardware es la carretera y el software es el tráfico que circula por ella. Lo primero es tangible y duradero; lo segundo es lógico, se copia sin coste y se puede cambiar en segundos. Por eso un mismo programa corre en equipos distintos, y por eso puedes actualizar tu móvil de software sin tocar una sola pieza.",
    "## Cómo interactúan entre sí",
    "Trabajan en capas, una encima de otra. De abajo arriba: el hardware; los controladores, que hablan su idioma; el sistema operativo, que reparte recursos; y por último tus programas, que solo hablan con el sistema. Cuando le das a «Imprimir», el documento viaja de la aplicación al sistema operativo, del sistema al controlador de la impresora y del controlador al dispositivo físico.",
    "Esa arquitectura explica por qué un controlador equivocado provoca fallos raros: es la pieza de traducción. Y explica también por qué un sistema operativo nuevo puede mejorar o estropear el rendimiento del mismo hardware, como cuenta nuestra guía de [qué es un sistema operativo](articulo:que-es-un-sistema-operativo).",
    "## Cuando falla el hardware o el software",
    "Los síntomas se distinguen con preguntas sencillas:",
    "- ¿Ruidos raros, grietas, manchas en la pantalla o no enciende del todo? El problema es físico: hardware. A veces se repara; a veces toca sustituir la pieza.",
    "- ¿Enciende, pero aparecen errores, se cierra solo o va más lento que antes? Lo más probable es software: un programa defectuoso, un controlador o el propio sistema. Suele arreglarse reinstalando, actualizando o deshaciendo el último cambio.",
    "- ¿Un archivo se corrompe o una carpeta desaparece? Puede ser cualquiera de los dos: un disco en fin de vida (hardware) o un programa que escribió mal (software).",
    "La distinción importa porque manda en el siguiente paso: no se arregla un disco reinstallando Windows, ni se recupera una aplicación cambiando piezas.",
    "## Ejemplos cotidianos",
    "Tu teléfono con la pantalla rota es un fallo de hardware; la batería que ya no aguanta, también. La aplicación que se cierra al abrir es software; la notificación de actualización, también. En un portátil, una bisagra partida no lo arregla ninguna actualización, y un sistema que arranca en modo a prueba de errores no necesita un taller. Regla práctica: si el equipo no puede ni intentar hacer la tarea, sospecha del hardware; si intenta y falla, sospecha del software.",
    "### ¿Un ordenador sin software sirve para algo?",
    "Solo para mostrar la pantalla de arranque o para instalar un sistema operativo. El hardware sin instrucciones es un cubo de metal listo, pero mudo: necesita al menos un sistema operativo para ser útil.",
    "### ¿El hardware se vuelve obsoleto por el software?",
    "A veces sí: una actualización puede exigir más memoria o un procesador más reciente, y ahí el software marca el ritmo del hardware. Por eso conviene mirar los requisitos antes de actualizar el sistema.",
    "### ¿Puedo mejorar el hardware de cualquier ordenador?",
    "Los sobremesa suelen permitirlo (memoria, SSD, tarjeta gráfica); los portátiles, mucho menos; y los móviles, casi nunca. Antes de comprar piezas, comprueba qué admite tu modelo exacto.",
    "## En conclusión",
    "Hardware y software son la parte física y la parte lógica de un mismo sistema, comunicadas mediante controladores y un sistema operativo. Los fallos se diagnostican empezando por esta separación: lo que no enciende es material; lo que arranca y falla, lógico. Con esa idea clara, cualquier dispositivo deja de ser una caja negra. Para seguir, repasa [qué es un ordenador](articulo:que-es-un-ordenador-y-como-funciona) o explora [Informática básica](categoria:informatica-basica).",
  ],
});

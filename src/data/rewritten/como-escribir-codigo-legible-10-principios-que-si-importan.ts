import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const codigoLegible = (): ArticleSeed => ({
  slug: "como-escribir-codigo-legible-10-principios-que-si-importan",
  title: "Cómo escribir código legible: 10 principios que sí importan",
  description:
    "Qué es el código legible, por qué importa más que la astucia y diez principios prácticos —nombres, funciones pequeñas, duplicación, errores y tests— para escribir software que se mantenga.",
  categorySlug: "programacion",
  tags: ["Clean Code", "Buenas prácticas", "Legibilidad"],
  content: [
    // --- introducción ---
    "En todos los equipos de programación serios se repite la misma frase: el código se lee muchas más veces de las que se escribe. Tú serás el primer lector: dentro de seis meses no recordarás nada. La legibilidad no es un capricho estético: es la diferencia entre un proyecto que evoluciona con tranquilidad y uno que nadie quiere tocar. Aquí van los diez principios que más se notan.",
    // --- por qué importa ---
    "## Por qué importa tanto la legibilidad",
    "El coste principal de un programa no está en escribirlo, sino en mantenerlo: corregir errores, añadir funciones, explicárselo a alguien nuevo. Un código claro hace todo eso rápido; uno confuso lo convierte en arqueología: acaba congelado, porque tocarlo da miedo, o reescrito por completo. Escribir legible no exige talento especial, sino hábitos concretos.",
    // --- principios 1-5 ---
    "## Los diez principios (primera parte)",
    "1. Nombres honestos. Una variable llamada `diasSinPagar` dice exactamente lo que contiene; una llamada `d` obliga a adivinar. Y el nombre no debe mentir: una función `obtenerUsuario()` que además envía un correo rompe la confianza de quien la lee. Si un nombre no encaja con lo que hace, renómbralo: es la mejora más barata que existe.",
    "2. Funciones pequeñas. Una función debería hacer una sola cosa, y su nombre describirla. Si necesitas comentarios internos para separar bloques («primero valida, luego calcula, después guarda»), esas son tres funciones esperando a nacer. Y si necesitas hacer scroll para entenderla, es demasiado larga.",
    "3. Sin sorpresas. El lector debe poder asumir que el código hace lo que dice y nada más. Efectos ocultos —modificar datos que nadie esperaba, conectarse a internet dentro de una función que «formatea texto»— generan más bugs que cualquier algoritmo complicado.",
    "4. Evita la duplicación. Copiar y pegar el mismo fragmento en cinco sitios significa corregir el mismo bug cinco veces. Muchos equipos usan la «regla de tres»: la primera vez se escribe, la segunda se aguanta, a la tercera se extrae a una función común.",
    "5. Menos código, mejor código. Cada línea que borras es una línea que no se lee, no se prueba y no se rompe. Reducir código no es comprimirlo hasta el acertijo, sino eliminar caminos sin uso, opciones que nadie pide y abstracciones con un solo caso.",
    // --- principios 6-10 ---
    "## Los diez principios (segunda parte)",
    "6. Coherencia por encima del gusto personal. En un equipo, lo importante no es tu estilo favorito, sino que todo el código parezca escrito por la misma persona: mismos nombres para los mismos conceptos, misma estructura de carpetas. El formato automático, presente en todos los editores modernos, elimina estas discusiones de raíz.",
    "7. Comentarios que expliquen el porqué. Un buen comentario no repite lo que el código ya dice («incrementa el contador en uno»), sino que cuenta lo que el código no puede contar: por qué se tomó esa decisión, qué restricción externa existe. Si puedes renombrar para que el código se explique solo, mejor aún.",
    "8. Errores explícitos, nunca silenciados. Cuando algo falla, que se note: registra el problema o lanza el error hacia arriba. Un catch vacío convierte un fallo visible en un misterio que reaparecerá semanas más tarde, a kilómetros de distancia.",
    "9. Estructura que se lea de arriba abajo. Primero lo general, después el detalle: la función principal arriba y las auxiliares debajo, en el orden en que se usan; dentro de cada función, primero el caso principal y después los bordes.",
    "10. Tests que sirvan de documentación. Un test bien escrito es el mejor manual de uso de tu código: muestra cómo se llama, qué devuelve y qué pasa cuando algo va mal. Y solo con tests puedes cambiar el código con confianza, la verdadera medida de que es mantenible.",
    // --- ejemplo ---
    "## Un ejemplo antes y después",
    "Imagina una función que calcula el precio final con impuestos. Versión ilegible: recibe tres letras (`p`, `r`, `d`) y devuelve `p*r+(r*d)`: funciona, pero nadie sabe qué significan las letras ni si el orden es correcto. Versión legible: recibe `precio`, `tipoImpositivo` y `descuento`, y el cálculo se descompone en pasos con nombre (`baseConDescuento`, `impuesto`, `total`). Al cambiar la ley de impuestos, solo la segunda se puede tocar con seguridad.",
    // --- hábitos ---
    "## Cómo practicarlo día a día",
    "- Refactoriza al tocar: si, de paso al añadir algo, puedes renombrar dos variables o partir una función confusa, hazlo. El código mejora donde se trabaja, no en expediciones de limpieza.",
    "- Lee tus funciones con ojos de extraño: si te cuesta seguirlas, a un lector nuevo le costará el doble.",
    "- Aprovecha las revisiones de código: que otro lea tu trabajo es la mejor prueba de legibilidad que existe. Y al revisar, pide cambios concretos («este nombre me despista»), no opiniones generales.",
    "- Configura una vez el formateo automático y los avisos de estilo del equipo: la energía se gasta en lo que de verdad importa.",
    // --- FAQ ---
    "### ¿La legibilidad es cuestión de gusto?",
    "En parte, pero menos de lo que parece. Los gustos discuten sobre comillas o llaves; estos principios producen medidas objetivas: tiempo hasta entender un cambio, bugs que se localizan rápido, gente nueva que aporta antes.",
    "### ¿Sirven estos principios en cualquier lenguaje?",
    "Sí: de Python a TypeScript o Rust. Cambian la sintaxis y las herramientas, pero el fondo —decir lo que haces, hacer solo lo que dices, no repetirte— es común a todo el software.",
    "### ¿Y si el código legible es más lento de escribir?",
    "Es algo más lento el primer día y mucho más rápido todos los siguientes: lo que ahorras en depuración, incorporaciones y cambios futuros paga con creces esos minutos extra.",
    // --- conclusión ---
    "## En conclusión",
    "El código legible es un acto de generosidad hacia tu yo futuro y hacia tu equipo: nombres que no mienten, funciones que hacen una cosa, errores que se cuentan y tests que explican el contrato. Ninguno de estos principios exige talento: exigen intención. Para seguir, encajan [qué tests sí valen la pena](articulo:tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun), [cómo mantener sano un monorepo grande](articulo:como-mantener-sano-un-monorepo-grande) y, para tu primer proyecto de interfaz, la elección razonada de [un framework frontend](articulo:como-elegir-framework-frontend-sin-arrepentirte-en-dos-anos).",
  ],
});

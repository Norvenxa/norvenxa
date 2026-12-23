import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Sin cifras de cobertura ni estadísticas inventadas. La pirámide se atribuye
 * a Mike Cohn y el trofeo a Kent C. Dodds, sin fechas dudosas.
 */
export const testsQueValen = (): ArticleSeed => ({
  slug: "tests-que-si-valen-la-pena-piramide-trofeo-y-sentido-comun",
  title: "Tests que sí valen la pena: pirámide, trofeo y sentido común",
  description:
    "Qué significa probar un programa, en qué se diferencian las pruebas unitarias, de integración y end-to-end, y qué conviene probar.",
  categorySlug: "programacion",
  tags: ["Testing", "Calidad", "Buenas prácticas"],
  content: [
    // --- intro ---
    "Todo el mundo quiere software que funcione, pero pocos equipos saben qué probar, cuánto probar y cuándo parar. Los tests no son una obligación religiosa ni una carrera de porcentajes: son una herramienta para cambiar código sin miedo. Aquí explicamos los tipos básicos, sus límites y el criterio que de verdad importa.",
    // --- qué es probar ---
    "## Qué significa probar un programa",
    "Probar es comprobar que un programa hace lo que se espera con unas entradas concretas. Le das un precio y un impuesto, y esperas un total; envías un formulario vacío y esperas un mensaje de error. Una prueba automática repite esa comprobación sin intervención humana y falla cuando el resultado no coincide. Esa repetición es su superpoder: puedes ejecutar cientos en segundos.",
    // --- por qué ---
    "## Por qué los desarrolladores escriben tests",
    "Primero, para detectar regresiones: cambios que rompen algo que ya funcionaba. Segundo, para refactorizar: si el comportamiento está cubierto, puedes reordenar el código y comprobar que nada se movió. Tercero, como documentación ejecutable: un test muestra cómo se usa una función. Y cuarto, para diseñar mejor, porque escribir la prueba obliga a pensar en la interfaz antes que en la implementación.",
    // --- unitarias ---
    "## Pruebas unitarias",
    "Una prueba unitaria examina la pieza más pequeña con sentido propio, normalmente una función o una clase, sin base de datos, red ni interfaz. Es rápida y aísla el fallo: si falla, sabes dónde mirar. Ejemplo: una función que calcula el total con impuesto debe devolver 121 para 100 con un 21 %. También se prueban los bordes: cero, negativos, redondeos y valores enormes.",
    // --- integración ---
    "## Pruebas de integración",
    "Una prueba de integración comprueba varias piezas juntas: el código de la API con una base de datos real o en memoria, el formulario con su validación, el servicio con la cola de mensajes. Son más lentas y más frágiles, pero detectan fallos que la unidad no ve: una consulta mal escrita, un contrato entre módulos o una migración. Su valor está en probar las costuras, no en repetir lo que ya cubre la unidad.",
    // --- e2e ---
    "## Pruebas end-to-end",
    "Una prueba end-to-end recorre el sistema como un usuario: abre el navegador, inicia sesión, añade un producto, paga y comprueba el pedido. Es la que más confianza da y la más cara de mantener: depende de la red, de la interfaz y de servicios externos, y puede fallar por motivos ajenos al código. Por eso se reserva para los recorridos críticos, no para cada botón.",
    // --- pirámide ---
    "## La pirámide, el trofeo y sus límites",
    "La pirámide de testing, popularizada por Mike Cohn, propone muchas pruebas unitarias en la base, algunas de integración en el medio y pocas end-to-end en la cima: baratas y rápidas abajo, lentas y caras arriba. El trofeo, asociado a Kent C. Dodds para el frontend, engorda la integración y añade pruebas estáticas, como tipos y lint. Ningún dibujo es una ley: un proyecto con mucha lógica propia necesita más unidad; uno muy visual, más integración.",
    // --- regresión ---
    "## Qué es una regresión",
    "Una regresión es un fallo que aparece después de un cambio: algo que funcionaba deja de hacerlo. Ocurre al actualizar una dependencia, al optimizar una consulta o al arreglar otra cosa. La respuesta sana es escribir primero un test que reproduzca el fallo, verlo fallar, corregir y dejarlo como guardia permanente. Así el mismo error no vuelve a colarse.",
    // --- automatización ---
    "## Cómo se automatizan las pruebas",
    "Cada lenguaje tiene sus herramientas: Vitest o Jest en JavaScript, pytest en Python, go test en Go. El equipo las ejecuta antes de integrar cambios y, sobre todo, en un servidor de integración continua que lanza la batería en cada subida. La clave es la velocidad: si los tests tardan media hora, nadie los ejecuta. Conviene separar una suite rápida para cada cambio de otra lenta para antes de publicar.",
    // --- mocks ---
    "## Mocks, stubs y cuándo usarlos",
    "Un mock es un sustituto programado para responder como lo haría una dependencia y registrar cómo se usó. Sirve para aislar una pasarela de pago, un reloj o el envío de correos. El riesgo es probar el mock en lugar del código: si imita mal la realidad, la prueba pasa y el sistema falla. Úsalo cuando la dependencia sea lenta, cara o impredecible; si es rápida y barata, mejor usar la real.",
    // --- ejemplo ---
    "## Un ejemplo de principio a fin",
    "Piensa en una transferencia bancaria. La unidad comprueba la comisión; la integración, que el saldo se descuenta y se guarda; la end-to-end, que un usuario puede entrar, transferir y ver el movimiento. Cada nivel responde una pregunta distinta. Si solo tuvieras la end-to-end, un fallo en el redondeo tardaría en aparecer; si solo tuvieras la unitaria, nunca sabrías si la base de datos guarda bien.",
    // --- qué probar ---
    "## Qué conviene probar y qué no",
    "- Sí: reglas de negocio, dinero, permisos, validaciones, fechas, redondeos y cualquier bug que ya ocurrió.",
    "- Sí: los bordes y los errores previstos, no solo el camino feliz.",
    "- No: getters triviales, detalles internos de un framework o el color exacto de un botón.",
    "- No: la implementación concreta si puede cambiar sin alterar el comportamiento.",
    "- Con cuidado: la cobertura. Es una señal de zonas sin visitar, no un objetivo que perseguir.",
    // --- FAQ ---
    "### ¿Los tests garantizan que no hay errores?",
    "No. Comprueban los casos que se te ocurrieron. Un test verde significa que lo probado funciona, no que el sistema sea correcto. Sirven para reducir incertidumbre, no para eliminarla.",
    "### ¿Cuánta cobertura hace falta?",
    "No hay un número mágico. Una cobertura alta con pruebas débiles da falsa seguridad; una baja en zonas críticas es un riesgo. Mira qué queda sin cubrir y decide con criterio.",
    // --- conclusión ---
    "## En conclusión",
    "Probar bien no es escribir muchos tests, sino los adecuados en el nivel adecuado. Unidad para la lógica, integración para las costuras y end-to-end para los recorridos que no pueden fallar. Para seguir: [los principios del código legible](articulo:como-escribir-codigo-legible-10-principios-que-si-importan), [cómo diseñar una API](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica) y [qué es DevSecOps](articulo:devsecops-seguridad-como-parte-del-pipeline-no-como-auditoria-final).",
  ],
});

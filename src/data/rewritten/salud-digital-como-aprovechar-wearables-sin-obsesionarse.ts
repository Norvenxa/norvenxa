import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Enfoque de bienestar, no médico. Verificado con la declaración oficial de
 * Oura (2026): sus funciones son para bienestar general y no diagnosticar,
 * tratar ni sustituir una evaluación clínica. Sin cifras de precisión.
 */
export const saludDigital = (): ArticleSeed => ({
  slug: "salud-digital-como-aprovechar-wearables-sin-obsesionarse",
  title: "Salud digital: cómo aprovechar wearables sin obsesionarse",
  description:
    "Qué son los wearables, cómo miden el pulso, el movimiento y el sueño, qué diferencia hay entre medir y estimar, qué límites tienen y cómo usar sus datos sin ansiedad ni autodiagnósticos.",
  categorySlug: "vida-digital",
  tags: ["Wearables", "Salud", "Datos"],
  content: [
    // --- intro ---
    "Relojes y anillos que cuentan pasos, miden el pulso y puntúan el sueño se han vuelto cotidianos. Son sensores cómodos que registran cosas que antes requerían una consulta. El problema aparece cuando confundimos una estimación con un diagnóstico o cuando las métricas sustituyen a la sensación de encontrarse bien.",
    // --- qué son ---
    "## Qué es un wearable y cómo funciona",
    "Un wearable es un dispositivo que se lleva puesto y recoge datos del cuerpo de forma continua. Los dos formatos dominantes son el reloj y el anillo. Ambos colocan sensores contra la piel y envían la información al móvil por Bluetooth, donde una aplicación la ordena, la interpreta y la guarda.",
    "El reloj tiene pantalla, notificaciones y GPS; el anillo renuncia a la pantalla para ser pequeño y discreto, y suele priorizar el sueño y la recuperación. Ninguno es un aparato médico por llevarlo en la muñeca o en el dedo: son productos de consumo con sensores cada vez mejores.",
    // --- sensores ---
    "## Qué sensores llevan dentro",
    "El sensor principal es el óptico, o PPG: unos LEDs iluminan la piel y un fotodiodo mide cuánta luz vuelve. Con cada latido cambia el volumen de los vasos y la luz reflejada, y de esa variación se deduce el pulso. También hay acelerómetro y giroscopio para el movimiento, termómetro para la piel y, a veces, barómetro o GPS.",
    "De esas señales se derivan métricas que no se miden directamente: variabilidad del ritmo cardíaco, fases del sueño, estrés o preparación física. Son estimaciones con algoritmos, no lecturas de laboratorio. Esa distinción es la clave para usarlos con cabeza.",
    // --- medir vs estimar ---
    "## Medición directa y estimación algorítmica",
    "Medir es comparar con un patrón: contar pasos o detectar un latido se acerca a medir. Estimar es inferir algo que no se observa directamente a partir de señales relacionadas. Cuando un reloj dice que dormiste siete horas con un 20 % de sueño profundo, no ha visto tu cerebro: ha combinado movimiento, pulso y temperatura y ha aplicado un modelo.",
    "Por eso dos dispositivos pueden dar cifras distintas la misma noche, y ninguno tiene por qué estar «mal»: están estimando con reglas diferentes. La utilidad no está en el número absoluto de un día, sino en la tendencia de semanas o meses. Un valor aislado dice poco; una línea que sube o baja durante un mes dice bastante.",
    // --- útil ---
    "## Qué información puede ser útil",
    "- Tendencias de pulso en reposo: una subida sostenida puede acompañar a cansancio, fiebre o sobreentrenamiento.",
    "- Regularidad del sueño: acostarse y levantarse a horas parecidas suele importar más que la puntuación de una noche.",
    "- Actividad acumulada: pasos, minutos en movimiento y ejercicio semanal como recordatorio, no como castigo.",
    "- Avisos de ritmo irregular: algunas pulseras alertan de posibles arritmias y recomiendan consultar; son una señal, no un diagnóstico.",
    "- Temperatura y recuperación: cambios respecto a tu base pueden avisar de que algo no va bien.",
    // --- límites ---
    "## Límites y errores posibles",
    "La precisión depende de cómo lo lleves: un reloj flojo, un anillo en un dedo equivocado, una muñeca tatuada o mucho vello reducen la señal. El frío, el sudor y el movimiento también interfieren. Los picos al hacer ejercicio con las manos ocupadas y las lecturas nocturnas con el sensor movido son fuentes típicas de error.",
    "Además, muchos trastornos del sueño o del ritmo cardíaco no se detectan con un sensor de consumo, y la ausencia de aviso no significa ausencia de problema. Un dolor en el pecho, un desmayo o una falta de aire no se consultan con la aplicación: se consultan con un servicio de urgencias.",
    // --- privacidad ---
    "## Privacidad: son datos de salud",
    "Los datos de un wearable revelan cuándo duermes, cuánto te mueves o cómo cambia tu cuerpo. Son datos sensibles, aunque el dispositivo no sea médico. Revisa qué se sincroniza en la nube, si se comparte con terceros, qué permisos tiene la app y cómo se exportan o borran.",
    "Si el fabricante ofrece cifrado de extremo a extremo, actívalo; si no, asume que el proveedor puede acceder a esa información. Desconfía de las apps que piden acceso a todos tus datos de salud sin explicar para qué. Un panel bonito no compensa regalar un historial clínico.",
    // --- obsesión ---
    "## La trampa de la obsesión",
    "Cuando una métrica se convierte en nota, aparece la tentación de optimizarla. Hay quien se despierta angustiado por una puntuación baja, quien mira el reloj a media noche o quien deja de hacer ejercicio porque «no cuenta». Esa ansiedad va en contra de lo que se busca: descansar mejor.",
    "Tres reglas ayudan. Mira tendencias semanales, no cifras diarias. Silencia las notificaciones que no aportan. Pregunta qué decisión vas a tomar con ese dato: si no hay ninguna, no necesitas mirarlo. El wearable debe servir para vivir mejor, no para vivir pendiente de él.",
    // --- médico ---
    "## Consumo no es médico",
    "Un dispositivo médico está regulado, se valida con estudios y declara para qué sirve y con qué margen de error. Un wearable de consumo se vende para bienestar general: sus fabricantes advierten de que no diagnostican ni sustituyen a un profesional. Algunas funciones, como el electrocardiograma de ciertos relojes, han obtenido autorizaciones sanitarias en algunos países; no generalices ese aval.",
    "La regla es sencilla: úsalo para conocerte y llevar preguntas al médico, no para responderte a ti mismo. Si una métrica te preocupa, el camino es una consulta, no un foro.",
    // --- FAQ ---
    "### ¿Puedo fiarme de la puntuación de sueño?",
    "Es una estimación basada en movimiento, pulso y temperatura, no un registro cerebral. Sirve para ver tendencias, no para diagnosticar insomnio.",
    "### ¿Y si el reloj detecta una arritmia?",
    "Algunos modelos avisan de ritmos irregulares. Es una señal para consultar a un profesional, no un diagnóstico.",
    // --- conclusión ---
    "## En conclusión",
    "Los wearables son sensores cómodos y útiles para ver tendencias, mantener hábitos y detectar cambios. No son instrumentos de laboratorio, no diagnostican y no sustituyen a un profesional. Úsalos con margen, revisa su privacidad y recuerda que la mejor métrica sigue siendo cómo te sientes. Para seguir: [cómo proteger tus cuentas con passkeys](articulo:el-fin-de-las-contrasenas-passkeys-en-la-vida-real), [qué protege el cifrado de extremo a extremo](articulo:cifrado-extremo-a-extremo-que-protege-y-que-no) y [por qué procesar datos en local importa](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario).",
  ],
});

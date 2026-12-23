import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado. Artículo educativo sobre la entrevista de diseño
 * de sistemas y sus conceptos. Sin cifras de empresas ni experiencias
 * inventadas; los ejemplos son hipotéticos y se presentan como tales.
 */
export const disenoSistemas = (): ArticleSeed => ({
  slug: "diseno-de-sistemas-como-prepararse-para-una-entrevista-tecnica-senior",
  title: "Diseño de sistemas: cómo prepararse para una entrevista técnica sénior",
  description:
    "Qué evalúa una entrevista de diseño de sistemas, qué conceptos hay que dominar (caché, réplicas, colas, consistencia) y cómo practicar con un método claro.",
  categorySlug: "profesiones-tech",
  tags: ["Diseño de sistemas", "Entrevistas", "Arquitectura"],
  content: [
    // --- intro ---
    "Una entrevista de diseño de sistemas no mide si memorizas la arquitectura de una gran empresa. Mide si sabes convertir un problema ambiguo en una solución razonable, explicar sus trade-offs y defenderla bajo preguntas. Es la prueba más cercana al trabajo real de un ingeniero sénior: decidir con información incompleta.",
    // --- qué evalúa ---
    "## Qué evalúa de verdad",
    "El entrevistador observa cómo aclaras el problema, cómo estimas, cómo eliges componentes y cómo reaccionas cuando aparecen límites. También mira la comunicación: si dibujas, si priorizas y si escuchas. No hay una respuesta única. Una solución sencilla bien justificada suele puntuar más que una constelación de tecnologías que no sabes conectar.",
    // --- comunicación ---
    "## La comunicación puntúa",
    "Explica lo que dibujas mientras lo dibujas. Nombra los componentes, di qué entra y qué sale y señala los supuestos. Si te bloqueas, verbaliza la duda y propone dos opciones. El entrevistador no puede evaluar lo que piensas si no lo dices. Tampoco hace falta llenar cada silencio: una pausa breve para ordenar ideas es mejor que improvisar una arquitectura.",
    // --- presupuesto ---
    "## Del dibujo al presupuesto",
    "Toda pieza tiene un coste operativo. Añadir una cola mejora la resiliencia, pero exige monitorización y reintentos. Una caché acelera, pero introduce datos obsoletos. Una base distribuida escala, pero complica las transacciones. En la entrevista, di qué ganas y qué pagas por ello. Esa frase —«ganamos esto, perdemos aquello»— es la que distingue a un sénior.",
    // --- método ---
    "## Un método en cinco pasos",
    "1. Aclara el objetivo, los usuarios y el alcance; pregunta qué queda fuera.",
    "2. Define requisitos funcionales y no funcionales, con números aproximados.",
    "3. Dibuja una arquitectura mínima de extremo a extremo.",
    "4. Profundiza en los dos o tres componentes con más riesgo.",
    "5. Cierra con cuellos de botella, fallos y siguiente iteración.",
    "Reserva tiempo para cada paso. Empezar a dibujar sin entender el problema es el error más común.",
    // --- requisitos ---
    "## Requisitos funcionales y no funcionales",
    "Los funcionales describen qué hace el sistema: publicar un enlace, leer un feed, procesar un pago. Los no funcionales describen cómo debe comportarse: latencia, disponibilidad, consistencia, coste y seguridad. Estos últimos suelen decidir la arquitectura. «Rápido» no es un requisito; «menos de 200 ms en el percentil 95» sí lo es, aunque la cifra sea una hipótesis de trabajo.",
    // --- estimaciones ---
    "## Estimaciones sin calculadora",
    "Estimar sirve para dimensionar, no para acertar al decimal. Redondea: un millón de peticiones al día son unas doce por segundo; un año tiene unos 31 millones de segundos. Calcula usuarios activos, lecturas por usuario y tamaño medio de un registro. Si una estimación cambia la decisión, dilo. Si no, no pierdas diez minutos en ella.",
    // --- piezas ---
    "## Las piezas que siempre aparecen",
    "Un balanceador reparte tráfico entre servidores. Una caché guarda respuestas frecuentes para evitar trabajo repetido. Una base de datos relacional aporta transacciones; una NoSQL, flexibilidad o escala horizontal. Las réplicas copian datos para leer más y sobrevivir a fallos. El sharding reparte datos entre nodos. Una cola desacopla productores y consumidores. Un CDN acerca contenido estático al usuario.",
    // --- consistencia ---
    "## Consistencia, disponibilidad y CAP",
    "El teorema CAP dice que, ante una partición de red, un sistema distribuido debe elegir entre consistencia y disponibilidad. En la práctica no se elige una vez para siempre: se decide por operación. Una transferencia bancaria necesita consistencia fuerte; un contador de visitas puede tolerar retraso. Explica qué pierde el usuario en cada caso, porque ahí está el verdadero trade-off.",
    // --- ejemplo ---
    "## Un ejemplo: acortador de URLs",
    "Para acortar enlaces necesitas generar un identificador único, guardar la relación y redirigir con baja latencia. Con muchas lecturas, una caché delante de la base reduce carga. Si el identificador se genera con un contador central, se convierte en cuello de botella; con un algoritmo distribuido, evitas la coordinación pero debes evitar colisiones. Añade métricas y un plan para enlaces borrados. Con eso ya hay conversación para media hora.",
    // --- errores ---
    "## Errores frecuentes",
    "- Empezar por la tecnología en lugar del problema.",
    "- Ignorar requisitos no funcionales y hablar solo de features.",
    "- Meter microservicios sin justificar el coste operativo.",
    "- Olvidar qué pasa cuando un componente falla.",
    "- No mencionar observabilidad ni despliegues.",
    "- Defenderse de las críticas en vez de incorporarlas.",
    // --- preparar ---
    "## Cómo prepararse",
    "Practica en voz alta con problemas clásicos: acortador, feed, carrito, chat, subida de archivos. Dibuja en papel y cronometra. Estudia los conceptos, no las soluciones de moda. Pide a alguien que te interrumpa con preguntas incómodas. Y repasa tus propios proyectos: explicar decisiones reales es la mejor preparación.",
    // --- faq ---
    "### ¿Necesito saber Kubernetes para aprobar?",
    "No. Debes entender qué resuelve y cuándo no compensa. La herramienta concreta importa menos que el criterio.",
    "### ¿Hay que dar la respuesta «correcta»?",
    "No existe una única. Se evalúa el razonamiento, las suposiciones y cómo reaccionas a los límites que te plantean.",
    "### ¿Cuánto se tarda en prepararla?",
    "Depende de la base. Con práctica regular y conceptos claros, unas semanas pueden bastar; sin fundamentos, más.",
    // --- conclusión ---
    "## En conclusión",
    "Diseñar sistemas es elegir con criterio y comunicar por qué. Practica el método, domina las piezas básicas y acepta que toda arquitectura tiene un coste. Para seguir: [diseño de APIs](articulo:diseno-de-apis-rest-graphql-grpc-y-trpc-en-la-practica), [observabilidad](articulo:observabilidad-moderna-logs-metricas-y-trazas-ya-no-bastan) y [antipatrones en microservicios](articulo:antipatrones-en-microservicios-los-errores-que-veo-una-y-otra-vez).",
  ],
});

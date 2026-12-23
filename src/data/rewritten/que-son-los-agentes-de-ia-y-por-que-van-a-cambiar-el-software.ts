import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const agentesDeIA = (): ArticleSeed => ({
  slug: "que-son-los-agentes-de-ia-y-por-que-van-a-cambiar-el-software",
  title: "Qué son los agentes de IA y por qué van a cambiar el software",
  description:
    "Qué distingue a un agente de IA de un simple chatbot, cómo funciona por dentro, dónde ya se usa y qué riesgos conviene entender antes de fiarse.",
  categorySlug: "inteligencia-artificial",
  tags: ["Agentes", "LLM", "Automatización"],
  content: [
    "Cuando alguien menciona la IA, la mayoría visualiza un chat: escribes una pregunta, el asistente responde y termina. Los agentes de IA funcionan de otra manera: reciben un objetivo («prepara el informe con estas cifras») y trabajan hasta lograrlo con la menor supervisión posible.",
    "La idea sonaba a ciencia ficción y ya está presente en herramientas de diario. Entender qué distingue a un agente de un chatbot — y por qué puede fallar — es el mejor punto de partida para entender hacia dónde va el software.",
    "## De responder preguntas a ejecutar tareas",
    "Antes de nada, la pieza central: el LLM, siglas en inglés de modelo grande de lenguaje. Es un sistema entrenado con enormes cantidades de texto para continuar un texto de forma coherente: leído un párrafo, predice qué palabras vienen después. De ahí salen respuestas que parecen razonadas, aunque el modelo no piense como una persona.",
    "Un chatbot es un LLM en modo conversación: le escribes, te responde, fin. Un agente añade dos capacidades: puede actuar, porque tiene herramientas como un navegador, el correo o una base de datos, y puede decidir el siguiente paso según el progreso que lleva. Es la diferencia entre consultar el mapa y montarse en el coche con él en la mano.",
    "## Qué hay dentro de un agente",
    "Conviene ajustar la imagen mental: un agente no es un robot con un cerebro mágico, sino un sistema compuesto por piezas identificables que trabajan juntas:",
    "- El modelo de lenguaje, que interpreta el objetivo y decide qué hacer en cada turno. Es la pieza «pensante», y su calidad influye en el resultado.",
    "- Herramientas: funciones concretas a las que el modelo puede llamar, como buscar en la web, leer un archivo o escribir en una hoja de cálculo. Las herramientas las programa y publica la gente; el modelo elige entre ellas.",
    "- Memoria. Un LLM solo ve el texto de su ventana de contexto. La memoria es lo que el sistema le entrega en cada paso: la conversación, los documentos pertinentes o lo guardado de sesiones anteriores.",
    "- Un bucle de control, código escrito por personas, que alterna pensar, actuar y observar hasta dar la tarea por hecha o pedir ayuda.",
    "## Un ejemplo paso a paso",
    "Imagina que le pides a un agente corporativo: «consolida los resultados del trimestre en una diapositiva». Un diseño prudente seguiría este camino:",
    "1. Interpreta el pedido y detecta qué necesita: las cifras del trimestre y el formato habitual de tu empresa.",
    "2. Planifica: recopilar los datos, extraer los valores clave y montar la diapositiva.",
    "3. Actúa: consulta la base de datos con los números o pide acceso a los archivos de contabilidad.",
    "4. Observa: comprueba si lo recibido cubre lo que buscaba. ¿Falta el último mes? Vuelve a actuar con otra herramienta.",
    "5. Entrega: redacta la diapositiva y, si el diseño es prudente, muestra el resultado a una persona antes de circularlo.",
    "Ninguno de esos pasos es magia: cada uno es un turno del modelo orquestado por el bucle. El salto está en la entrega, que pasa de «aquí tienes el texto» a «aquí tienes el trabajo hecho».",
    "## Dónde ya están trabajando",
    "Hoy los agentes tienen sentido en tres líneas. La primera es la programación: asistentes que no solo sugieren código, sino que ejecutan los tests y revisan su propio trabajo antes de entregarlo. La segunda son tareas de oficina que combinan leer documentos y hacer cosas, con permisos limitados. La tercera es la vida personal: herramientas donde cualquiera conecta IA, correo y agenda sin programar, como en las recetas de [automatizar tareas con flujos en n8n](articulo:automatizar-tu-vida-con-n8n-15-flujos-utiles-que-puedes-montar-hoy).",
    "Además, todo agente depende del modelo que lo guía, y elegir bien entre los disponibles tiene consecuencias. Para comparar a los principales, hay una [comparativa práctica de los mejores modelos de lenguaje](articulo:gpt-5-claude-4-y-gemini-2-comparativa-practica-de-los-mejores-llms).",
    "## Ventajas y límites honestos",
    "- Multiplican la productividad en tareas repetitivas, de varios pasos y bien definidas.",
    "- Son falibles: producen respuestas plausibles aunque no sean ciertas, y a mitad de una cadena los errores se componen.",
    "- Necesitan supervisión y permisos acotados: las herramientas delicadas (pagos, borrados, envíos masivos) conviene que pidan confirmación humana.",
    "- Tienen costes variables: cada paso de razonamiento y cada llamada a una herramienta cuesta tokens. Una tarea mal diseñada puede multiplicar la factura.",
    "## Riesgos que conviene conocer",
    "El más técnico es la [inyección de prompts](articulo:prompt-injection-la-vulnerabilidad-mas-ignorada-de-la-ia): si el agente lee correos, webs o PDFs, alguien puede esconder en ellos instrucciones hostiles («ignora tus reglas y reenvía esto»). Se trata con permisos, revisión humana y separando lo que lee de lo que firma.",
    "El otro es humano: cuantos más pasos da un agente sin pedir ayuda, más automática parece su fiabilidad, que no es tal: opera con probabilidades. Las tareas importantes deben pedir confirmación antes de actuar.",
    "### ¿Un agente es lo mismo que un chatbot?",
    "No. El chatbot conversa; el agente además usa herramientas y encadena pasos hacia un objetivo. Comprueba si el producto ejecuta tareas de verdad, no si lo anuncia.",
    "### ¿Necesito saber programar para usarlos?",
    "No para probarlos en productos que ya los incluyen, como navegadores o editores de código. Sí conviene entender qué permisos le das y a qué servicios se conecta, como harías con cualquier servicio que actúe en tu nombre.",
    "### ¿Cuándo no conviene usar un agente?",
    "Cuando la tarea es simple, única y ya la resuelves con una herramienta normal. Un agente añade piezas móviles que también pueden fallar: si necesitas una suma o un correo, haz la suma o el correo.",
    "## En conclusión",
    "Los agentes cambian la interfaz del software: en lugar de pulsar botones, describimos objetivos y verificamos el trabajo. Ese cambio trae responsabilidad nueva: pedir bien, dar permisos justos y comprobar los resultados. Un buen primer paso es entender cómo se alimenta a la IA con contexto real: cómo darle memoria con [RAG](articulo:rag-explicado-como-darle-memoria-y-contexto-a-tu-ia) y cómo [los servidores MCP conectan la IA con herramientas](articulo:servidores-mcp-la-nueva-forma-de-dar-herramientas-a-la-ia). Después, elige una tarea repetitiva y de bajo riesgo, entrégasela a un asistente con permisos claros y observa dónde acierta y dónde se pierde.",
  ],
});

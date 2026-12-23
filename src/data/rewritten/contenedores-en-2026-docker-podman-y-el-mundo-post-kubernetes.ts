import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 */
export const contenedores2026 = (): ArticleSeed => ({
  slug: "contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes",
  title: "Contenedores en 2026: Docker, Podman y el mundo post-Kubernetes",
  description:
    "Qué son los contenedores y por qué los usa todo el software de servidor: Docker y Podman en la práctica, cuándo (no) necesitas Kubernetes y seguridad básica.",
  categorySlug: "programacion",
  tags: ["Docker", "Contenedores", "DevOps"],
  content: [
    // --- introducción ---
    "Abre el README de casi cualquier herramienta de servidor moderna y aparecerá algo parecido a «docker run…». Los contenedores son hoy el envase estándar del software de servidor, y conviene entender qué son y qué resuelven. Esta guía termina en la pregunta que salta en toda conversación técnica: ¿necesito Kubernetes?",
    // --- problema ---
    "## El problema que resuelven",
    "Piensa en una aplicación de servidor: un programa que necesita un intérprete, unas bibliotecas, una base de datos y una configuración concreta. En un equipo funciona; en otro, no: versión distinta de todo, otras rutas. Es el clásico «en mi máquina sí funciona»: la aplicación y su entorno son una unidad, pero se instalan por separado.",
    "Un contenedor empaqueta las dos cosas juntas: la aplicación con todo lo que necesita. Donde se ejecute, se comportará igual.",    // --- qué es ---
    "## Qué es exactamente un contenedor",
    "La analogía clásica es la del transporte marítimo: un contenedor de carga vale para cualquier mercancía y se manipula igual en el barco, el camión y la grúa, sin que nadie necesite saber qué lleva dentro. El contenedor de software se traslada igual entre equipos. Tres piezas lo hacen posible:",
    "- Imagen: la plantilla congelada con la aplicación y sus dependencias, construida siguiendo pasos que se escriben una vez y se reutilizan siempre.",
    "- Contenedor: una instancia en ejecución de esa imagen. De una misma imagen pueden arrancar muchos contenedores, como una plantilla y sus fotocopias.",
    "- Registro: el almacén de imágenes, público o privado dentro de una empresa.",
    // --- vs VM ---
    "## Contenedor frente a máquina virtual",
    "La diferencia se ve mejor lado a lado. Una máquina virtual (VM) lleva dentro su propio sistema operativo completo, además de la aplicación; un contenedor solo lleva la aplicación con sus dependencias y comparte el núcleo del sistema anfitrión. Por eso una VM arranca en minutos y puede ocupar varios gigabytes, mientras que un contenedor arranca al instante y pesa poco más que la aplicación.",
    "Las dos tienen su sitio: la VM para el aislamiento máximo, el contenedor para desplegar rápido. Y conviven a diario: muchos servicios en la nube corren en máquinas virtuales que a su vez alojan contenedores.",
    // --- docker / podman ---
    "## Docker, Podman y las demás opciones",
    "Docker es el nombre que popularizó el concepto y sigue siendo el más extendido: es a la vez formato de imagen, registro público y herramienta de línea de comandos. En escritorio está Docker Desktop, con una licencia comercial que depende del tamaño de la empresa; revisa su página oficial, porque las condiciones han cambiado más de una vez.",
    "Podman es la alternativa más mencionada, compatible con los mismos formatos y comandos. Sus dos diferencias: no necesita un demonio (un servicio permanente) corriendo en el sistema, y se centra en el modo rootless, es decir, contenedores sin privilegios de administrador, lo que reduce el riesgo si algo se comporta mal. Hay más opciones de escritorio que emulan Docker, como Rancher Desktop o Colima: para aprender vale cualquiera; en una empresa, licencia y seguridad son criterios de decisión.",
    // --- kubernetes ---
    "## ¿Y Kubernetes? Lo que (no) necesitas",
    "Cuando una empresa gestiona decenas o cientos de servicios, llega un momento en que nadie quiere arrancar contenedores a mano: hay que repartirlos entre servidores, vigilarlos y reiniciar los que caigan. Para eso existe Kubernetes, el orquestador de facto, que trata multitud de contenedores como un solo servicio.",
    "Lo que conviene saber antes de entrar: Kubernetes es potente pero complejo, con su propio lenguaje de definición de recursos. Para un proyecto personal o una web pequeña es sobrecarga sin recompensa. Dominar primero los contenedores en un solo equipo y considerar Kubernetes solo cuando la escala — o la alta disponibilidad — lo justifique de verdad.",
    // --- buenas prácticas ---
    "## Buenas prácticas básicas de seguridad",
    "Los contenedores aíslan procesos, pero no son una muralla automática. Hábitos mínimos:",
    "- Preferir el modo rootless cuando esté disponible: si el contenedor se ve comprometido, quien lo explote no tendrá permisos de administrador en tu máquina.",
    "- Usar imágenes pequeñas y de origen confiable: cuantos menos componentes traiga una imagen, menos piezas pueden tener fallos y más rápido se descarga y se actualiza.",
    "- No dejar contraseñas ni claves dentro de las imágenes: quedan en texto plano para quien sepa buscar. Los secretos se pasan en tiempo de ejecución mediante variables de entorno o mecanismos dedicados.",
    "- Actualizar las imágenes de base con periodicidad: una imagen antigua acumula parches que nunca recibirás.",
    "- Firmar y verificar las imágenes en producción: publicar firmas y la lista de componentes de cada imagen (los llamados SBOM) ya es práctica recomendada.",
    // --- para empezar ---
    "## Por dónde empezar de verdad",
    "La mejor manera de entender un contenedor es usarlo. Un buen primer ejercicio: la base de datos de tu primer proyecto. En lugar de instalarla, la descargas como imagen y la arrancas; si el proyecto cambia de rumbo, la borras sin dejar rastros. El paso siguiente es empaquetar una aplicación propia que ya funcione, del tipo que se describe en [el backend de un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026).",
    "Para servidores caseros, esto conecta directamente con el [homelab en casa](articulo:como-montar-un-homelab-en-2026-sin-arruinarte): mucha de esa infraestructura se despliega con contenedores.",
    // --- FAQ ---
    "### ¿Qué es Docker Compose?",
    "Es la herramienta para definir varios contenedores que trabajan juntos — lo típico: tu aplicación y su base de datos — en un único fichero, y arrancarlos todos con un comando.",
    "### ¿Funcionan igual en Windows, Mac y Linux?",
    "El modelo de contenedores comparte el núcleo del sistema anfitrión, así que encaja de forma natural en Linux; en Windows y Mac las herramientas añaden una capa de adaptación, pero el flujo y los comandos son los mismos.",
    // --- conclusión ---
    "## En conclusión",
    "Un contenedor es la unidad en la que hoy se empaqueta el software de servidor: tu aplicación y su entorno, juntos y listos para moverse. Docker y Podman son las herramientas que más verás: la primera por su posición histórica, la segunda por su enfoque sin demonio y sin privilegios. Dominarlas en un equipo sencillo vale más que acometer Kubernetes antes de tiempo; cuando avance la escala, sigue con [Kubernetes explicado con criterio](articulo:kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup) y con [la computación en el borde](articulo:edge-computing-por-que-tu-backend-deberia-vivir-cerca-del-usuario).",
  ],
});

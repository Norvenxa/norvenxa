import type { ArticleSeed } from "../types";

/**
 * Reescritura completa (enfoque educativo NORVENXA).
 * Slug original conservado: mismo URL, contenido nuevo.
 * Nota: no se presenta Kubernetes como necesario para cualquier desarrollador;
 * se explican alternativas más sencillas.
 */
export const kubernetesStartup = (): ArticleSeed => ({
  slug: "kubernetes-en-2026-sigue-teniendo-sentido-para-tu-startup",
  title: "Kubernetes en 2026: ¿sigue teniendo sentido para tu startup?",
  description:
    "Qué problema resuelve Kubernetes, qué son contenedores, clúster, pods y nodos, cómo escala y recupera aplicaciones, cuándo merece la pena y cuándo sobra, explicado desde cero.",
  categorySlug: "redes-y-servidores",
  tags: ["Kubernetes", "Contenedores", "Infraestructura"],
  content: [
    // --- introducción ---
    "Kubernetes es una de esas herramientas que sus fanáticos presentan como imprescindible y sus escépticos como un mecanismo de sobreingeniería. La verdad está en el medio: es la solución estándar a un problema muy concreto, y el error más caro de una startup puede ser adoptarla demasiado pronto. Esta guía explica qué hace, cómo funciona y cuándo conviene y cuándo sobra.",
    // --- problema ---
    "## El problema que resuelve",
    "Imagina una aplicación en contenedores que crece: en lugar de uno, hay decenas de copias repartidas por varios servidores. Aparecen preguntas que un ser humano no puede coordinar a mano: ¿cómo reparto el tráfico entre todas las copias?, ¿qué hago cuando una se cae?, ¿cómo añado capacidad sin cortar el servicio?, ¿cómo actualizo la versión sin parar nada? Kubernetes es la respuesta automatizada a todas ellas: un sistema que vigila, reparte y reacciona solo.",
    // --- vocabulario ---
    "## Contenedores, clúster, nodos y pods",
    "Un contenedor empaqueta una aplicación con todo lo que necesita para funcionar (código, librerías, configuración), de modo que se ejecute igual en cualquier sitio. Es la unidad que Kubernetes administra.",
    "Un clúster es el conjunto de máquinas que trabajan como un solo sistema. Dentro, cada máquina es un nodo, y en los nodos corren los pods: la unidad mínima de Kubernetes, que aloja uno o más contenedores que van juntos. Cuando dices «quiero cinco copias de mi aplicación», Kubernetes no habla de servidores: habla de pods, y decide en qué nodo encaja cada uno.",
    "Un despliegue (deployment) es la definición declarativa de lo que quieres: cinco copias de esta imagen, con estos límites de memoria. Escribes el estado deseado y el sistema trabaja para mantenerlo.",
    // --- qué hace a diario ---
    "## Lo que Kubernetes hace a diario",
    "- Distribuye: reparte los pods entre nodos según recursos disponibles y reglas, y expone los servicios con una dirección estable aunque los pods cambien.",
    "- Escala: puede añadir o quitar copias automáticamente según la carga (autoscaling), desde un comando o una regla de CPU.",
    "- Recupera: si un pod o un nodo entero muere, lo detecta y lanza reemplazos; el «estado deseado» funciona como un termostato que repara desviaciones.",
    "- Actualiza: sustituye copias por la nueva versión poco a poco, y si algo falla, deshace el cambio sin apagar el servicio.",
    // --- docker ---
    "## ¿Y Docker? La relación aclarada",
    "No compiten: son piezas consecutivas de la misma cadena. Docker (o Podman) construye y ejecuta contenedores en una máquina; Kubernetes orquesta muchos contenedores a través de muchas máquinas. En 2026, Docker sigue siendo la forma habitual de crear las imágenes, y Kubernetes la forma de ejecutarlas a escala. Para ejecutar contenedores en un solo servidor no se necesita Kubernetes; para coordinar cientos en decenas de servidores, casi nadie lo hace a mano.",
    // --- complejidad ---
    "## La parte incómoda: la complejidad real",
    "Kubernetes no es gratis de aprender ni de operar. Tiene su propio vocabulario y conceptos (manifiestos, ingress, volúmenes, helm, roles), actualizaciones del clúster que exigen atención, y errores que se disfrazan: una aplicación puede fallar por la configuración del clúster tanto como por su código. Operarlo en producción pide un perfil de plataforma, aunque sea a tiempo parcial; gestionarlo «a mano» sin ese conocimiento suele acabar en un clúster frágil que nadie se atreve a tocar. Por eso existen los servicios gestionados: el proveedor opera el clúster y tú operas solo tus aplicaciones, lo que reduce pero no elimina la curva.",
    // --- cuándo sí / cuándo no ---
    "## Cuándo sí y cuándo no",
    "Tiene sentido cuando: el equipo ya domina la herramienta, la aplicación necesita escalar de forma elástica real, hay requisitos de alta disponibilidad, o corren decenas de servicios que necesitan coordinación y despliegues frecuentes. También cuando la industria del sector lo pide (grandes plataformas, banca).",
    "No tiene sentido cuando: es un proyecto pequeño con dos o tres servicios, el tráfico es estable, el equipo no tiene experiencia y nadie puede dedicarse a operar infraestructura. En ese caso, Kubernetes no resuelve un problema tuyo: crea uno nuevo.",
    // --- alternativas ---
    "## Alternativas más sencillas",
    "Para arrancar, existen caminos con menos fricción: Docker Compose, que define varios contenedores en un único fichero y los levanta en un servidor; las plataformas como servicio (PaaS), donde haces git push y la plataforma gestiona el resto; y los servicios gestionados de Kubernetes, para el día en que la migración toque. La buena noticia es que la inversión es progresiva: una aplicación empaquetada en contenedores y configurada con variables de entorno se traslada a Kubernetes más adelante sin reescribir nada. Lo que decide el futuro no es la herramienta de orquestación: es el empaquetado.",
    // --- FAQ ---
    "### Entonces, ¿sigue teniendo sentido en 2026?",
    "Sí, para lo que fue diseñado: orquestar contenedores a escala con fiabilidad. Sigue siendo el estándar de facto y no hay sustituto equivalente; lo que pierde sentido es su uso ritual, en proyectos que no tienen el problema que resuelve.",
    "### ¿Cuánto cuesta de verdad?",
    "El clúster gestionado en sí puede ser barato; el coste serio está en el sobreaprovisionamiento (recursos reservados «por si acaso») y en el tiempo de equipo dedicado a operarlo. En proyectos pequeños, ese tiempo pesa más que la factura.",
    "### ¿Puedo empezar simple y migrar después?",
    "Sí, y es el camino recomendado: contenedores bien hechos ahora, orquestación cuando la escala o el equipo lo justifiquen. Ese orden evita pagar la complejidad antes de necesitarla.",
    // --- conclusión ---
    "## En conclusión",
    "Kubernetes orquesta contenedores a escala: reparte pods entre nodos, escala con la carga, recupera lo que falla y actualiza sin cortar el servicio. Es potente, estándar y sigue vigente; también es complejo, y para una startup pequeña puede ser un peso antes que una palanca. La estrategia sensata: empaquetar bien en contenedores, empezar con alternativas sencillas y adoptar Kubernetes cuando el problema que resuelve sea el tuyo. Para seguir: [qué son los contenedores](articulo:contenedores-en-2026-docker-podman-y-el-mundo-post-kubernetes), [el backend perfecto para un side project](articulo:el-backend-perfecto-para-un-side-project-en-2026) y [el autohosting en casa](articulo:autohosting-10-servicios-que-puedes-reemplazar-por-alternativas-libres).",
  ],
});

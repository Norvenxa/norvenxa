import type { ArticleSeed } from "../types";

/**
 * Artículo nuevo (FASE E, 2026-12-21), categoría «Informática básica».
 * Vocabulario esencial de información digital; cifras solo definicionales
 * (1 byte = 8 bits, múltiplos binarios), sin estadísticas inventadas.
 */
export const bitsYBytes = (): ArticleSeed => ({
  slug: "bits-y-bytes-como-funciona-la-informacion-digital",
  title: "Bits y bytes: cómo funciona la información digital",
  description:
    "Qué es un bit, qué es un byte y cómo representan los ordenadores texto, imágenes y sonido; diferencias entre KB, MB, GB, TB, capacidad y velocidad.",
  categorySlug: "informatica-basica",
  tags: ["Binario", "Almacenamiento", "Informática básica"],
  cover:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&h=675&q=70&fm=webp",
  content: [
    "Detrás de cada foto, cada canción y cada mensaje hay números, y detrás de los números hay estados muy sencillos: encendido y apagado. Saber leer esos números —qué es un bit, qué es un byte y qué significan las siglas de las capacidades— te permite entender cualquier ficha técnica sin que nadie te la venda como magia.",
    "## Qué es la información digital",
    "La información digital representa el mundo en valores discretos: no hay términos medios, como un interruptor que solo está encendido o apagado. El ordenador traduce todo —letras, fotos, sonidos, vídeo— a esa forma antes de guardarlo o enviarlo. A cambio de esa simplificación, gana algo enorme: puede copiar, transmitir y verificar los datos sin que se degraden, cosa que los formatos analógicos no siempre conseguían.",
    "## Qué es un bit",
    "El bit (dígito binario) es la unidad mínima: puede valer 0 o 1. Físicamente es un estado medible —un voltaje por encima o por debajo de un umbral, un punto magnetizado en una dirección u otra— que el hardware interpreta como apagado o encendido. Por sí solo un bit solo distingue dos cosas; su poder está en combinarse.",
    "## Cómo funciona el sistema binario",
    "El binario es un sistema de numeración con dos dígitos, igual que el decimal tiene diez. Cada posición multiplica por dos: la primera vale 1, la siguiente 2, después 4, luego 8… y así sucesivamente. Así, 10 en binario es dos en decimal, y 101 es cinco: solo sumando los valores de las posiciones encendidas.",
    "¿Por qué dos estados y no diez? Porque a escala electrónica es mucho más fiable distinguir «casi nada» de «casi todo» que medir diez niveles exactos. Esa robustez es la que permite que millones de bits convivan en un chip sin que los errores se disparen.",
    "## Qué es un byte",
    "Un byte reúne 8 bits y ofrece 256 combinaciones posibles (dos elevado a ocho), suficientes para representar de forma única las letras y signos de los sistemas de caracteres clásicos: una «A» mayúscula, una «ñ» o un signo de puntuación ocupan un byte en las codificaciones más sencillas. Los textos modernos usan estándares como UTF-8, que reserva uno o varios bytes según el carácter: las letras en español caben en un byte y los símbolos de otros idiomas, en más.",
    "El byte es la referencia de todo: los programas, los sistemas y los propios fabricantes miden en bytes y sus múltiplos.",
    "## Cómo representan los ordenadores texto, imágenes y sonido",
    "- Texto: cada carácter se guarda como una secuencia de bytes; un documento de diez mil caracteres ocupa aproximadamente diez mil bytes más la cabecera del formato.",
    "- Imágenes: la imagen se guarda como una cuadrícula de píxeles, y cada píxel guarda sus colores en números. Formatos como JPG y PNG deciden cuánta información conservar: por eso JPG pesa menos y se degrada, mientras PNG no pierde datos. La distinción se explica con detalle en [archivos, carpetas y extensiones](articulo:archivos-carpetas-y-extensiones).",
    "- Sonido y vídeo: se muestrea el valor en intervalos regulares y se guarda cada muestra; más muestras y más bits por muestra significan mejor calidad y más peso. De ahí que existan formatos comprimidos para reducir ese tamaño.",
    "En todos los casos, la traducción es la misma: de algo continuo y sensorial a números que caben en bits.",
    "## KB, MB, GB y TB: las unidades",
    "Los múltiplos del byte se nombran así:",
    "- KB (kilobyte): unos mil bytes; un mensaje de texto corto.",
    "- MB (megabyte): unos millones de bytes; una foto en buena calidad o unos minutos de audio.",
    "- GB (gigabyte): unos mil millones de bytes; una película en alta definición o un juego grande.",
    "- TB (terabyte): unos billones de bytes; una biblioteca fotográfica familiar entera.",
    "Hay una trampa honesta que conviene conocer: en el sistema binario cada salto son 1024 veces (1 KB = 1024 bytes), mientras que los fabricantes suelen anunciar en base diez (1 KB = 1000 bytes). Por eso un disco de 1 TB aparece con algo menos de un terabyte de capacidad real en el sistema. No es fraude, son dos convenciones conviviendo; lo importante es que la diferencia entre anuncio y uso ronda unos pocos por cientos, no el doble.",
    "## Capacidad y velocidad no son lo mismo",
    "La capacidad es cuánto cabe: se mide en bytes (GB, TB). La velocidad es cuánto se transfiere o se lee por segundo: Mbps (megabits por segundo) para líneas y conexiones, MB/s (megabytes por segundo) para discos. Fíjate en el detalle: es bits en un caso y bytes en el otro, y ocho veces los separa.",
    "Por eso una fibra de 300 Mbps descarga teóricamente unos 37 MB/s, y por eso un disco lleno de capacidad no implica un equipo rápido. Si te interesa ese lado, [el artículo de almacenamiento](articulo:el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente) separa capacidad, velocidad y tecnologías; y para ver la información en movimiento, [cómo funciona un CDN](articulo:como-funciona-realmente-un-cdn-moderno).",
    "### ¿Los bits tienen color o tamaño?",
    "No: un bit es solo una distinción entre dos estados. El color, el tamaño y el significado los aporta el contexto, es decir, el programa que interpreta esos bits.",
    "### ¿Por qué mi disco de 1 TB tiene menos espacio del anunciado?",
    "Por la diferencia entre base diez y base 1024, y porque el sistema reserva parte del espacio. Comprueba la capacidad en el propio equipo, no en la caja.",
    "### ¿Velocidad de internet y velocidad de disco se comparan?",
    "Se parecen pero no se mezclan: una mide tu línea y otra tu almacenamiento. Un disco rápido no acelera tu fibra, y una fibra rápida no llena más rápido un disco si este es el cuello de botella.",
    "## En conclusión",
    "La información digital nace de un interruptor con dos posiciones: el bit. Agrupado en bytes y multiplicado en KB, MB, GB y TB, sostiene todo lo que guardas y ves; y distinguir capacidad de velocidad te evita las dos mayores confusiones al leer cualquier especificación. Con estas bases ya puedes seguir con [qué es un ordenador](articulo:que-es-un-ordenador-y-como-funciona) o con la categoría [Informática básica](categoria:informatica-basica).",
  ],
});

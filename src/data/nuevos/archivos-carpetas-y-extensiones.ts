import type { ArticleSeed } from "../types";

/**
 * Artículo nuevo (FASE E, 2026-12-21), categoría «Informática básica».
 * Guía práctica de manejo de archivos; no reparte con el artículo de
 * almacenamiento (tecnología de discos), aquí solo el uso cotidiano.
 */
export const archivosCarpetas = (): ArticleSeed => ({
  slug: "archivos-carpetas-y-extensiones",
  title: "Archivos, carpetas y extensiones: guía desde cero",
  description:
    "Archivos, carpetas y extensiones explicados desde cero: cómo se organiza la información en un ordenador y cómo manipular archivos con seguridad.",
  categorySlug: "informatica-basica",
  tags: ["Archivos", "Extensiones", "Informática básica"],
  cover:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=675&q=70&fm=webp",
  content: [
    "Si alguna vez has perdido un documento «que estaba en el escritorio», ya sabes lo que cuesta desordenar un ordenador. La buena noticia es que organizar archivos es más sencillo de lo que parece: solo hay que entender cuatro conceptos —archivo, carpeta, ruta y extensión— y aplicar unas pocas rutinas que evitan sustos.",
    "## Qué es un archivo",
    "Un archivo es una unidad de información guardada con un nombre: un texto, una foto, una canción, un programa. Ocupa espacio en el almacenamiento y puede copiarse, moverse, renombrarse o borrarse. Los archivos no contienen solo datos: también guardan metadatos, como la fecha de modificación o los permisos de quién puede abrirlos.",
    "Un detalle que confunde: el icono no es el archivo. El archivo sigue siendo datos dentro del disco; el icono es solo la cara que le pone el sistema para que lo reconozcas.",
    "## Qué es una carpeta",
    "Las carpetas son contenedores: guardan archivos y otras carpetas, creando una estructura de anidamiento. La analogía del archivador es exacta: cajones con etiquetas, y dentro, folios. Si mezclas todo en un único cajón —el llamado escritorio— encontrar algo depende de la suerte; con subcarpetas por tema, el tiempo de búsqueda cae a segundos.",
    "Toda estructura empieza en una raíz: la unidad principal (C: en Windows, / en Linux y macOS) y desde ahí se ramifica. Esa cadena completa es la ruta.",
    "## Rutas y ubicaciones",
    "La ruta es la dirección postal de un archivo: en Windows se escribe con barras invertidas, como C:\\Usuarios\\Ana\\Documentos\\presupuesto.docx; en macOS y Linux, con barras normales, como /home/ana/documentos/presupuesto.docx. Cada carpeta acota el nombre: dos archivos pueden llamarse igual si viven en carpetas distintas.",
    "Hay tres ubicaciones que conviene distinguir:",
    "- Bibliotecas y carpetas personales (Documentos, Descargas, Imágenes): el lugar normal para tu trabajo.",
    "- Ubicaciones temporales: descargas y caché, que conviene vaciar de vez en cuando.",
    "- Almacenamiento externo o en la nube: útil para copias, pero sujeto a las mismas reglas de orden.",
    "Mover un archivo es cambiar su ruta, no su contenido; y arrastrarlo a la papelera —en vez de borrarlo directamente— deja una red de seguridad antes de vaciarla.",
    "## Qué es la extensión",
    "La extensión es la parte final del nombre, después del último punto: .pdf, .jpg, .mp3. Sirve para que el sistema sepa qué tipo de archivo es y qué programa abrir con doble clic. Por eso renombrar un archivo y cambiar su extensión a lo loco rompe cosas: un documento no se convierte en PDF porque le pongas .pdf.",
    "La extensión oculta también es un riesgo real: si tu sistema no las muestra, un archivo llamado «factura.pdf.exe» puede parecer un documento y ser un ejecutable. Mostrar las extensiones en la configuración del explorador es una costumbre barata y muy efectiva.",
    "## Formatos habituales y qué significan",
    "- PDF: documento de intercambio; conserva el diseño en cualquier equipo, aunque sea difícil de editar.",
    "- JPG: foto con compresión que reduce peso a costa de calidad; ideal para imágenes con degradados.",
    "- PNG: sin pérdida de compresión, aguanta transparencias; mejor para capturas, logotipos y texto nítido.",
    "- MP3: audio comprimido; buena relación entre calidad y tamaño para música y voz.",
    "- MP4: vídeo comprimido; el formato más extendido para compartir y reproducir en cualquier parte.",
    "- TXT: solo texto plano, sin formato; abre en cualquier dispositivo y pesa casi nada.",
    "- DOCX: documento editable de Word con formato; requiere un programa compatible para conservar el diseño.",
    "- EXE: programa ejecutable de Windows; no es un documento, es software que se instala o se ejecuta.",
    "Elegir formato es elegir para qué sirve el archivo: editar, compartir, conservar o ejecutar.",
    "## Cambiar el nombre no es convertir el formato",
    "Renombrar solo cambia el nombre y, con él, el programa que se abre por defecto; el contenido sigue igual. Convertir el formato sí transforma el archivo, y se hace desde un programa —un visor que «guarda como PDF», un editor de vídeo que exporta a MP4—. La consecuencia práctica: cambiar la extensión a mano no convierte nada, y a veces deja el archivo inutilizable. Si necesitas pasar de un formato a otro, busca la opción «Guardar como» o «Exportar» de la aplicación correspondiente.",
    "## Buenas prácticas para organizarte",
    "- Estructura antes que detalle: pocas carpetas claras (Trabajo, Estudios, Fotos, Recibos) valen más que una jerarquía de veinte niveles.",
    "- Nombres con sentido: fecha y asunto, como 2026-12-alquiler; evita «nuevo (2) final v3».",
    "- El escritorio no es un archivo: es una pantalla, no un lugar donde guardar.",
    "- Copias de seguridad: ningún archivo está a salvo de un disco que falla; la regla habitual es mantener al menos una copia aparte del equipo principal. En [el futuro del almacenamiento](articulo:el-futuro-del-almacenamiento-ssds-de-100-tb-y-memoria-persistente) explicamos por qué los discos también se estropean.",
    "- Revisa Descargas de vez en cuando: es donde se acumula lo que nunca se vuelve a abrir.",
    "### ¿Qué hago si no sé con qué programa abrir un archivo?",
    "Mira la extensión y busca un programa que la soporte; en la mayoría de sistemas, al primer doble clic puedes elegir «Elegir otra aplicación» y marcar que siempre se abra así. Para lectura rápida, los visores gratuitos cubren PDF, imágenes y vídeo sin instalar suites completas.",
    "### ¿Se pueden recuperar archivos borrados?",
    "A veces, sí: papelera sin vaciar, copias en la nube o software de recuperación pueden ayudar, pero nada garantiza el resultado. Por eso la copia de seguridad es la única estrategia que funciona siempre.",
    "### ¿Y si renombro un archivo por error?",
    "No pasa nada mientras no toques la extensión: renómbralo de vuelta y sigue siendo el mismo archivo con el mismo contenido.",
    "## En conclusión",
    "Archivos, carpetas, rutas y extensiones son el vocabulario mínimo para moverte por cualquier ordenador sin miedo: la extensión dice qué es el archivo, la ruta dónde está y las carpetas mantienen el orden. Renombrar no convierte formatos, las extensiones ocultas pueden esconder ejecutables y una rutina de copias de seguridad vale más que cualquier truco. Para entender dónde se guardan esos bytes, continúa con [bits y bytes](articulo:bits-y-bytes-como-funciona-la-informacion-digital) y con [Informática básica](categoria:informatica-basica).",
  ],
});

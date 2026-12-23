<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

<!-- NORVENXA:BEGIN -->
> [!IMPORTANT]
> ## Memoria del proyecto NORVENXA (lectura obligatoria antes de trabajar)
>
> Antes de tocar nada del código o del contenido:
>
> 1. **Lee `docs/NORVENXA-BRIEF.md`**: visión, las 9 categorías, reglas
>    editoriales (artículos de 800–1.000 palabras reales, reescritura completa
>    desde cero, sin inventar fechas/autores/fuentes), reglas SEO (canonical
>    absoluto con la constante `SITE_URL`, sitemap/robots, datos estructurados)
>    y reglas de seguridad del proyecto.
> 2. **Lee `docs/NORVENXA-PROGRESS.md`**: qué lotes están hechos, qué artículo
>    toca ahora y qué correcciones técnicas están pendientes.
> 3. **Al terminar cada lote de reescritura: actualiza
>    `docs/NORVENXA-PROGRESS.md`** (artículos completados, palabras reales,
>    decisiones nuevas, próximos pasos). No marques nada como terminado sin
>    haber verificado contenido y extensión.
>
> Reglas duras (vigentes):
>
> - Trabaja en la rama `redisenio-norvenxa`, solo en local: **sin commits, sin
>   push, sin despliegues** salvo que el usuario lo apruebe expresamente en esa
>   sesión.
> - Producción Cloudflare (`norvenxa.norvenxa.workers.dev`) intacta como
>   respaldo. No eliminar/modificar Workers, workflows (incluido
>   `deploy-pages.yml`) ni configuraciones de despliegue.
> - Nunca introducir en el código el host antiguo
>   `norvenxa-norvenxa.norvenxa.workers.dev`.
> - Fechas, autores, fuentes, estadísticas, precios y certificaciones: solo lo
>   verificable. Si no hay dato real, el campo queda vacío y se documenta.
> - Los 57 artículos se conservan con sus slugs y se reescriben completos por
>   lotes de 3 a 5.
<!-- NORVENXA:END -->

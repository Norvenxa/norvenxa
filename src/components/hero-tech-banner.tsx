import { useEffect, useRef } from "react";

/**
 * Banner tecnológico 3D de la portada de NORVENXA.
 *
 * Composición decorativa (aria-hidden) formada por:
 *  - un chip central con sus patillas y un die interior,
 *  - un plano de rejilla/circuitos en profundidad,
 *  - trazas de circuito (SVG) con nodos,
 *  - tres paneles flotantes (tarjetas de datos),
 *  - una red de nodos en primer plano.
 *
 * El parallax está ligado al desplazamiento real de la página: el scroll
 * escribe la variable CSS `--py` (0 → 1) en el nodo raíz y cada capa
 * interpreta esa variable con una amplitud distinta mediante `transform`.
 * No hay estado de React en el bucle, así que no se producen re-renderizados.
 *
 * - `prefers-reduced-motion: reduce` → composición estática (`--py = 0`).
 * - La interpolación se hace con `requestAnimationFrame` y se detiene en
 *   cuanto el valor converge, para no dejar un bucle corriendo.
 * - El componente es idéntico en servidor y cliente (el `--py` inicial
 *   lo define el CSS), por lo que no provoca desajustes de hidratación.
 */
export function HeroTechBanner({ className = "" }: { className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Recorrido de scroll (px) que tarda en completarse el parallax.
    const RANGE = 700;
    const EASE = 0.15;

    let frame = 0;
    let current = 0;
    let target = 0;

    const paint = () => {
      el.style.setProperty("--py", current.toFixed(4));
    };

    const tick = () => {
      frame = 0;
      const delta = target - current;
      if (Math.abs(delta) < 0.001) {
        current = target;
        paint();
        return;
      }
      current += delta * EASE;
      paint();
      frame = requestAnimationFrame(tick);
    };

    const measure = () => {
      if (media.matches) {
        target = 0;
        current = 0;
        paint();
        return;
      }
      const y = window.scrollY || window.pageYOffset || 0;
      target = y <= 0 ? 0 : y >= RANGE ? 1 : y / RANGE;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    measure();

    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    media.addEventListener("change", measure);

    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", measure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={sceneRef} className={`banner-scene ${className}`} aria-hidden="true">
      <div className="banner-stage">
        {/* Luz ambiental (plano más lejano) */}
        <div className="banner-glow" />

        {/* Rejilla de circuitos en perspectiva (plano de suelo) */}
        <div className="banner-floor" />

        {/* Trazas de circuito que salen del chip */}
        <svg className="banner-traces" viewBox="0 0 130 110" fill="none">
          <defs>
            <linearGradient
              id="nv-banner-trace"
              x1="0"
              y1="0"
              x2="130"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#2563EB" />
              <stop offset="1" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <g stroke="url(#nv-banner-trace)" strokeWidth="1.2" strokeLinecap="round" opacity="0.55">
            <path d="M52 40 H30 V20 H6" />
            <path d="M52 62 H34 V92 H12" />
            <path d="M95 46 H112 V22 H128" />
            <path d="M95 66 H116 V96 H104" />
            <path d="M70 29 V10 H44" />
            <path d="M74 73 V100 H96" />
          </g>
          <g fill="#2563EB" opacity="0.75">
            <circle cx="6" cy="20" r="2" />
            <circle cx="12" cy="92" r="2" />
            <circle cx="128" cy="22" r="2" />
            <circle cx="104" cy="96" r="2" />
            <circle cx="44" cy="10" r="2" />
            <circle cx="96" cy="100" r="2" />
          </g>
        </svg>

        {/* Panel 1: estado del sistema */}
        <div className="banner-panel banner-panel--a">
          <span className="banner-panel__head">
            <i className="banner-dot" />
            <i className="banner-bar banner-bar--head" />
          </span>
          <i className="banner-bar" />
          <i className="banner-bar" />
          <i className="banner-bar banner-bar--accent" />
        </div>

        {/* Panel 2: métricas */}
        <div className="banner-panel banner-panel--b">
          <span className="banner-panel__head">
            <i className="banner-dot banner-dot--violet" />
            <i className="banner-bar banner-bar--head" />
          </span>
          <span className="banner-chart">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>

        {/* Panel 3: código */}
        <div className="banner-panel banner-panel--c">
          <i className="banner-bar banner-bar--wide" />
          <i className="banner-bar banner-bar--mid" />
          <i className="banner-bar banner-bar--short" />
          <i className="banner-bar banner-bar--accent" />
        </div>

        {/* Chip central */}
        <div className="banner-chip">
          <i className="banner-pin banner-pin--t" />
          <i className="banner-pin banner-pin--r" />
          <i className="banner-pin banner-pin--b" />
          <i className="banner-pin banner-pin--l" />
          <div className="banner-chip__body">
            <div className="banner-chip__die">
              <div className="banner-chip__core" />
            </div>
          </div>
        </div>

        {/* Red de nodos en primer plano */}
        <svg className="banner-links" viewBox="0 0 130 110" fill="none">
          <g stroke="#7C3AED" strokeWidth="1.1" strokeLinecap="round" opacity="0.55">
            <path d="M114 12 L126 26" />
            <path d="M114 12 L88 29" />
            <path d="M100 100 L118 88" />
            <path d="M100 100 L92 74" />
          </g>
          <g fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.6">
            <circle cx="114" cy="12" r="3" />
            <circle cx="126" cy="26" r="3" />
            <circle cx="118" cy="88" r="3" />
            <circle cx="100" cy="100" r="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Shared hidden SVG optical filters for Liquid Glass refraction.
 *
 * Uses a clean capsule dome displacement map encoded with independent
 * Red (horizontal warp) and Green (vertical warp) channels via screen
 * blending so text & backgrounds passing beneath the floating menubar
 * gently magnify, bow along the curved rim, and stay smoothly blurred.
 */

const CAPSULE_REFRACTION_MAP =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" preserveAspectRatio="none">
      <defs>
        <linearGradient id="rx" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgb(255,0,0)"/>
          <stop offset="12%" stop-color="rgb(185,0,0)"/>
          <stop offset="32%" stop-color="rgb(142,0,0)"/>
          <stop offset="50%" stop-color="rgb(128,0,0)"/>
          <stop offset="68%" stop-color="rgb(114,0,0)"/>
          <stop offset="88%" stop-color="rgb(71,0,0)"/>
          <stop offset="100%" stop-color="rgb(0,0,0)"/>
        </linearGradient>
        <linearGradient id="ry" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgb(0,255,0)"/>
          <stop offset="24%" stop-color="rgb(0,178,0)"/>
          <stop offset="50%" stop-color="rgb(0,128,0)"/>
          <stop offset="76%" stop-color="rgb(0,78,0)"/>
          <stop offset="100%" stop-color="rgb(0,0,0)"/>
        </linearGradient>
      </defs>
      <rect width="240" height="64" fill="rgb(0,0,128)"/>
      <rect width="240" height="64" fill="url(#rx)" style="mix-blend-mode:screen"/>
      <rect width="240" height="64" fill="url(#ry)" style="mix-blend-mode:screen"/>
    </svg>`
  );

export default function LiquidGlassDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "fixed", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        {/* Dark-tinted menubar curved optical warp (blur + magnify + morph) */}
        <filter
          id="liquid-menubar-warp"
          x="-12%"
          y="-24%"
          width="124%"
          height="148%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={CAPSULE_REFRACTION_MAP}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="lensMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="lensMap"
            scale="36"
            xChannelSelector="R"
            yChannelSelector="G"
            result="warped"
          />
          <feGaussianBlur in="warped" stdDeviation="0.55" />
        </filter>

        {/* Slightly stronger curved dome lens for the gliding active droplet pill */}
        <filter
          id="liquid-glass-lens"
          x="-15%"
          y="-25%"
          width="130%"
          height="150%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={CAPSULE_REFRACTION_MAP}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="dropletMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dropletMap"
            scale="44"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Gentler optical ripple for larger liquid glass cards */}
        <filter
          id="liquid-glass-pane"
          x="-6%"
          y="-6%"
          width="112%"
          height="112%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.012"
            numOctaves="1"
            seed="7"
            result="paneNoise"
          />
          <feGaussianBlur in="paneNoise" stdDeviation="3" result="softPaneNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softPaneNoise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

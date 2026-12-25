/**
 * Shared hidden SVG optical filters for Apple-style Liquid Glass refraction.
 * Applied via CSS backdrop-filter: blur(...) url(#...) in supporting browsers,
 * with a clean frosted-blur fallback everywhere else.
 */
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
        {/* Lens refraction for floating navigation capsule & sliding droplet pill */}
        <filter
          id="liquid-glass-lens"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.018"
            numOctaves="2"
            seed="3"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2.2" result="softNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softNoise"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Gentler distortion for larger liquid glass cards and panels */}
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

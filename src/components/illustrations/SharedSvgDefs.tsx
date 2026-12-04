/**
 * Gradients used by illustrations that appear on several pages.
 * Rendered once in the root layout: visited pages stay mounted but hidden, and an SVG
 * gradient defined inside a hidden page stops rendering everywhere it's referenced.
 * Keeping shared defs here (always rendered, zero-size) avoids that and duplicate ids.
 */
export function SharedSvgDefs() {
  return (
    <svg aria-hidden width="0" height="0" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <linearGradient id="sv-staff" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22C7F5" />
          <stop offset="1" stopColor="#1F5BFF" />
        </linearGradient>
        <linearGradient id="sv-mkt-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#1F5BFF" stopOpacity="0.25" />
          <stop offset="1" stopColor="#7C4DFF" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="sv-mkt-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22C7F5" />
          <stop offset="1" stopColor="#9B78FF" />
        </linearGradient>
        <linearGradient id="sv-it-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22C7F5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1F5BFF" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="sv-it-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22C7F5" />
          <stop offset="1" stopColor="#7C4DFF" />
        </linearGradient>
        <linearGradient id="cta-orbit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22C7F5" stopOpacity="0" />
          <stop offset="0.5" stopColor="#1F5BFF" />
          <stop offset="1" stopColor="#7C4DFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

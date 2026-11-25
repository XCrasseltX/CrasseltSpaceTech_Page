// Fixed full-screen backdrop behind all content: slowly drifting blurred
// colour blobs (brand green + teal), a faint dot grid and a vignette.
// Pure CSS, no canvas, so the glass panels have something to blur.
// Base colour, blob strength, dot colour and vignette come from the
// --abstract-bg-* variables in App.css.

// Tuning values: blob colour (HSL), size in vmax, start position in %, drift duration in s
const BACKGROUND_BLOBS = [
  { color: "142 72% 40%", size: 55, top: -10, left: -10, driftSeconds: 26 },
  { color: "168 80% 35%", size: 45, top: 35, left: 60, driftSeconds: 32 },
  { color: "150 60% 25%", size: 60, top: 70, left: 5, driftSeconds: 38 },
  { color: "190 85% 40%", size: 30, top: 10, left: 75, driftSeconds: 22 },
];
const BLOB_BLUR_PIXELS = 90;
const DOT_GRID_SPACING_PIXELS = 28;

export const AbstractBackground = () => {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "var(--abstract-bg-base)" }}>
      {BACKGROUND_BLOBS.map((blob, blobIndex) => (
        <div
          key={blobIndex}
          className="absolute rounded-full abstract-bg-blob"
          style={{
            width: `${blob.size}vmax`,
            height: `${blob.size}vmax`,
            top: `${blob.top}%`,
            left: `${blob.left}%`,
            background: `radial-gradient(circle, hsl(${blob.color} / var(--abstract-bg-blob-alpha)), transparent 65%)`,
            filter: `blur(${BLOB_BLUR_PIXELS}px)`,
            animationDuration: `${blob.driftSeconds}s`,
            animationDelay: `${-blobIndex * 5}s`,
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(var(--abstract-bg-dot-color) 1px, transparent 1px)`,
          backgroundSize: `${DOT_GRID_SPACING_PIXELS}px ${DOT_GRID_SPACING_PIXELS}px`,
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, var(--abstract-bg-vignette))" }}
      />
    </div>
  );
};

// Small (280 px) copies of every project image, see src/assets/mosaic.
const tileUrls = Object.entries(
  import.meta.glob("../assets/mosaic/*.webp", { eager: true, query: "?url", import: "default" }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url as string);

// Deterministic shuffle, so server-rendered HTML and the client always agree.
function shuffled<T>(items: T[], seed = 7): T[] {
  const out = [...items];
  let s = seed;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const TILES = 45; // 9 columns x 5 rows on desktop
const MOBILE_TILES = 25; // 5 columns x 5 rows on phones

const order = shuffled(tileUrls);
const tiles = Array.from({ length: TILES }, (_, i) => order[i % order.length]);

/**
 * Decorative background for a hero: a slightly rotated wall of rounded photo tiles, softened
 * by a veil that is strongest behind the text. Purely visual, so it is hidden from assistive
 * technology and its images load at low priority.
 */
export function HeroMosaic() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -inset-1/4 grid -rotate-8 grid-cols-5 gap-2.5 opacity-90 sm:grid-cols-9">
        {tiles.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className={`aspect-square w-full rounded-[14px] object-cover ${i >= MOBILE_TILES ? "hidden sm:block" : ""}`}
          />
        ))}
      </div>
      <div className="hero-veil absolute inset-0" />
    </div>
  );
}

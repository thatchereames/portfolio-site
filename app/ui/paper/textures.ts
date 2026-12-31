// Shared noise tiles. The global PaperOverlay and every "lifted" object
// (cards, scraps, photos, stickers) draw from the same sources so the
// textures read as one material system.

export const TILE = 256;

const grain = `
<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}">
  <filter id="g">
    <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="4" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer>
      <feFuncA type="linear" slope="0" intercept="1"/>
      <feFuncR type="linear" slope="2.2" intercept="-0.6"/>
      <feFuncG type="linear" slope="2.2" intercept="-0.6"/>
      <feFuncB type="linear" slope="2.2" intercept="-0.6"/>
    </feComponentTransfer>
  </filter>
  <rect width="100%" height="100%" filter="url(#g)"/>
</svg>`;

const fibers = `
<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}">
  <filter id="f">
    <feTurbulence type="fractalNoise" baseFrequency="0.02 0.35"
                  numOctaves="2" stitchTiles="stitch" result="h"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.45 0.02"
                  numOctaves="2" stitchTiles="stitch" seed="7" result="v"/>
    <feBlend in="h" in2="v" mode="multiply" result="mix"/>
    <feColorMatrix in="mix" type="saturate" values="0"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#f)"/>
</svg>`;

// Fine, even grain for photographic prints (no paper fibers).
export const FILM_TILE = 128;

const film = `
<svg xmlns="http://www.w3.org/2000/svg" width="${FILM_TILE}" height="${FILM_TILE}">
  <filter id="n">
    <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#n)"/>
</svg>`;

const toUrl = (svg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg.trim())}")`;

export const GRAIN_URL = toUrl(grain);
export const FIBERS_URL = toUrl(fibers);
export const FILM_URL = toUrl(film);

// Opacity shared by the global overlay and per-object paper masks.
export const PAPER_TEXTURE_OPACITY = 0.1;

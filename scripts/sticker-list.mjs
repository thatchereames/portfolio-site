// Sticker name -> Noto emoji codepoint. Keep in sync with
// STICKERS in app/ui/paper/sticker.tsx. Stickers are static, so one
// frame of each animation is kept (see STICKER_FRAMES).
export const STICKER_CODEPOINTS = {
  wave: '1f44b',
  gradcap: '1f393',
  laptop: '1f4bb',
  rocket: '1f680',
  coffee: '2615',
  eagle: '1f985',
  brain: '1f9e0',
  books: '1f4da',
  bulb: '1f4a1',
  chart: '1f4c8',
  handshake: '1f91d',
  letter: '1f48c',
  camping: '1f3d5_fe0f',
  trophy: '1f3c6',
  star: '2b50',
};

// Which frame to keep, as a 0-1 fraction through the animation. Defaults to
// the first frame; these start blank/unlit, so a later frame reads better.
export const STICKER_FRAMES = {
  chart: 0.97,
  bulb: 0.5,
  books: 0.66,
};

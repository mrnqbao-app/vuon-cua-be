// Hình vẽ nhỏ dùng chung (SVG tự vẽ).
const svg = (body) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${body}</svg>`;
const INK = '#2f3a56';

export const ICONS = {
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  musicOn: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 17V5l11-2v12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="17" r="3"/><circle cx="17.5" cy="15" r="3"/></svg>',
  musicOff: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g opacity=".4"><path d="M9 17V5l11-2v12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="17" r="3"/><circle cx="17.5" cy="15" r="3"/></g><path d="M3 3l18 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  home: svg(`<path d="M12 48 50 16l38 32v38H62V62H38v24H12z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`),
  listen: svg(`<path d="M14 38h18l24-22v68L32 62H14z" fill="${INK}"/><path d="M68 34q12 16 0 32M79 24q20 26 0 52" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`),
  grownups: svg(`<circle cx="50" cy="32" r="18" fill="${INK}"/><path d="M16 88c0-22 15-34 34-34s34 12 34 34z" fill="${INK}"/>`),
};

export const candy = (hex) => svg(`<path d="M26 50 4 30v40zM74 50l22-20v40z" fill="${hex}" opacity=".75"/>
  <circle cx="50" cy="50" r="28" fill="${hex}" stroke="#fff" stroke-width="6"/>
  <path d="M36 42q8-12 20-9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`);

export const CARE = {
  hug: svg('<path d="M50 88C20 68 8 52 8 34a21 21 0 0 1 42-8 21 21 0 0 1 42 8c0 18-12 34-42 54z" fill="#ff5c8a"/>'),
  snack: candy('#ffb020'),
  song: svg('<path d="M36 74V22l46-10v52" fill="none" stroke="#7a4fd0" stroke-width="9"/><circle cx="25" cy="76" r="14" fill="#7a4fd0"/><circle cx="71" cy="66" r="14" fill="#7a4fd0"/>'),
  blanket: svg('<rect x="10" y="34" width="80" height="52" rx="12" fill="#48b8ff"/><path d="M10 52h80M36 34v52M64 34v52" stroke="#fff" stroke-width="6"/><rect x="20" y="16" width="60" height="24" rx="12" fill="#fff" stroke="#48b8ff" stroke-width="5"/>'),
};

// Đồ vật ở các ga.
export const THINGS = {
  moon: svg('<path d="M62 10a42 42 0 1 0 28 66 34 34 0 0 1-28-66z" fill="#ffe27a"/>'),
  fish: svg('<path d="M14 50q28-34 58 0-30 34-58 0z" fill="#48b8ff"/><path d="M70 50l22-22v44z" fill="#48b8ff"/><circle cx="32" cy="44" r="5" fill="#2f3a56"/>'),
  tree: svg('<rect x="43" y="60" width="14" height="32" fill="#9a6236"/><circle cx="50" cy="40" r="30" fill="#4caf7a"/><circle cx="30" cy="54" r="18" fill="#4caf7a"/><circle cx="70" cy="54" r="18" fill="#4caf7a"/>'),
  house: svg('<path d="M10 48 50 14l40 34z" fill="#e8485c"/><rect x="20" y="46" width="60" height="42" fill="#ffd9a0"/><rect x="42" y="60" width="18" height="28" fill="#8a5a3a"/>'),
  apple: svg('<path d="M50 32c20-16 44-2 38 26-5 24-22 38-38 28-16 10-33-4-38-28-6-28 18-42 38-26z" fill="#ff4d5e"/><path d="M50 32q0-16 12-22" fill="none" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/>'),
  star: svg('<path d="M50 6l13 28 31 4-23 21 6 31-27-16-27 16 6-31L6 38l31-4z" fill="#ffd23f"/>'),
};

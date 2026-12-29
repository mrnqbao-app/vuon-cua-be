// Hình vẽ riêng của app (SVG), không dùng hình của app khác.
const svg = (body, viewBox = '0 0 100 100') =>
  `<svg viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;

const eyes = (x1, x2, y) =>
  `<circle cx="${x1}" cy="${y}" r="3.5" fill="#2f3a56"/><circle cx="${x2}" cy="${y}" r="3.5" fill="#2f3a56"/>`;
const smile = (x, y) =>
  `<path d="M${x - 8} ${y}q8 8 16 0" fill="none" stroke="#2f3a56" stroke-width="3" stroke-linecap="round"/>`;

export const AREAS = [
  {
    id: 'body', // quả bóng
    art: svg(`<circle cx="50" cy="52" r="34" fill="#fff"/><path d="M19 39q31 18 62 0M19 67q31-16 62 0" fill="none" stroke="#f6b53c" stroke-width="7"/>${eyes(40, 60, 50)}${smile(50, 58)}`),
  },
  {
    id: 'talk', // bong bóng lời nói
    art: svg(`<path d="M50 16c23 0 40 13 40 31S73 78 50 78q-6 0-12-1L18 88l6-19C15 63 10 56 10 47c0-18 17-31 40-31z" fill="#fff"/>${eyes(38, 62, 44)}${smile(50, 54)}`),
  },
  {
    id: 'social', // hai người bạn
    art: svg(`<circle cx="33" cy="52" r="25" fill="#fff"/><circle cx="68" cy="56" r="22" fill="#ffe08a"/>${eyes(26, 40, 48)}${smile(33, 58)}${eyes(61, 75, 53)}${smile(68, 62)}`),
  },
  {
    id: 'art', // bảng màu
    art: svg(`<path d="M52 14C28 14 10 30 10 52s18 34 36 34c10 0 6-12 14-15s30 4 30-20S74 14 52 14z" fill="#fff"/><circle cx="32" cy="38" r="8" fill="#f08a6b"/><circle cx="54" cy="29" r="8" fill="#f6b53c"/><circle cx="74" cy="42" r="8" fill="#4caf7a"/><circle cx="28" cy="62" r="8" fill="#5aa9e6"/>`),
  },
  {
    id: 'nature', // mầm cây
    art: svg(`<path d="M50 62V36" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M50 40C28 42 18 30 18 16c22-2 32 8 32 24zM50 36c0-18 12-28 32-24 0 18-12 26-32 24z" fill="#d9f7a8"/><path d="M24 60h52l-7 28H31z" fill="#fff"/>${eyes(42, 58, 70)}${smile(50, 75)}`),
  },
];

export const ICONS = {
  home: svg('<path d="M12 48 50 16l38 32v38H62V62H38v24H12z" fill="#2f3a56" stroke="#2f3a56" stroke-width="8" stroke-linejoin="round"/>'),
  listen: svg('<path d="M14 38h18l24-22v68L32 62H14z" fill="#2f3a56"/><path d="M68 34q12 16 0 32M79 24q20 26 0 52" fill="none" stroke="#2f3a56" stroke-width="7" stroke-linecap="round"/>'),
  grownups: svg('<circle cx="50" cy="32" r="18" fill="#2f3a56"/><path d="M16 88c0-22 15-34 34-34s34 12 34 34z" fill="#2f3a56"/>'),
};

export const FLOWER = svg(`${[0, 72, 144, 216, 288]
  .map((a) => `<ellipse cx="50" cy="24" rx="17" ry="23" fill="#ff9fbe" transform="rotate(${a} 50 50)"/>`)
  .join('')}<circle cx="50" cy="50" r="22" fill="#ffd45c"/>${eyes(42, 58, 46)}${smile(50, 54)}`);

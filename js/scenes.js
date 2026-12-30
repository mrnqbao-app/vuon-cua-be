// Cảnh nền của từng trò, app tự vẽ. Khung 1200x800, mặt đất quanh y=560.
const INK = '#150a22';
let serial = 0;

const rect = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, color, width, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

const sky = (uid, top, bottom) => `<defs><linearGradient id="sky${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>${rect(0, 0, 1200, 800, `url(#sky${uid})`)}`;
const stars = (n, depth = 420) => many(n, (i) => circle((i * 193 + 60) % 1200, (i * 97 + 30) % depth, 2 + (i % 3), '#fff', `class="twinkle" style="animation-delay:-${(i % 7) * 0.4}s"`));
const moon = (x, y) => `${circle(x, y, 92, '#fdf6c8', 'opacity=".18"')}${circle(x, y, 58, '#fdf6c8')}${circle(x - 18, y - 12, 12, '#e8dfa0')}${circle(x + 20, y + 18, 8, '#e8dfa0')}`;
const ground = (color, y = 570) => path(`M0 ${y}q300-50 600 0t600 0V800H0z`, color);
const tree = (x, y, s, color = '#14352c') => `${rect(x - 8 * s, y - 40 * s, 16 * s, 60 * s, '#2a1a20')}${path(`M${x} ${y - 190 * s}l${62 * s} ${90 * s}h-${28 * s}l${50 * s} ${80 * s}H${x - 84 * s}l${50 * s}-${80 * s}h-${28 * s}z`, color)}`;
const tyre = (x, y, r) => `${circle(x, y, r, INK)}${circle(x, y, r * 0.55, '#6d628f')}${circle(x, y, r * 0.2, '#ffd23f')}`;

const SCENES = {
  // Sàn nhảy: đèn rọi, quả cầu gương, ô sàn đổi màu
  dance: (u) => `${sky(u, '#14072e', '#4a1463')}
    ${[['#ff4fa0', 180], ['#48d8ff', 600], ['#ffe14f', 1020]].map(([c, x], i) => path(`M${x - 20} -20h40l170 640H${x - 190}z`, c, `opacity=".16" class="beam" style="transform-origin:${x}px 0;animation-delay:-${i}s"`)).join('')}
    ${line('M600 0v70', '#c9c2e0', 5)}${circle(600, 112, 46, '#cfd6ee')}${line('M556 100h88M556 126h88M580 70v84M620 70v84', '#7d86a8', 4)}
    ${many(48, (i) => rect((i % 12) * 100, 590 + Math.floor(i / 12) * 54, 96, 50, ['#ff4fa0', '#48d8ff', '#ffe14f', '#9b5cff'][(i * 5) % 4], 6, `opacity=".55" class="twinkle" style="animation-delay:-${(i % 9) * 0.3}s"`))}`,
  // Chuyến xe đêm: thị trấn và đường ray
  stations: (u) => `${sky(u, '#0d1440', '#3b3f8f')}${stars(40)}${moon(960, 150)}
    ${many(11, (i) => { const h = 110 + ((i * 67) % 130); return `${rect(i * 112, 560 - h, 92, h, '#1c1f52', 6)}${many(4, (k) => rect(i * 112 + 18 + (k % 2) * 36, 580 - h + Math.floor(k / 2) * 40, 20, 22, (i + k) % 3 ? '#ffd86b' : '#2c3070', 3))}`; })}
    ${rect(0, 560, 1200, 240, '#22304a')}${many(20, (i) => rect(i * 64, 665, 36, 90, '#5a3f36', 4))}${line('M0 685h1200M0 735h1200', '#aab4c8', 12)}`,
  // Phòng ngủ ấm
  feelings: (u) => `${sky(u, '#5a3f7a', '#a86a8c')}
    ${rect(80, 120, 300, 260, '#1b1850', 18)}${stars(10, 300).replace(/cx="(\d+)"/g, (_, x) => `cx="${100 + (x % 260)}"`)}${moon(280, 210)}${line('M230 120v260M80 250h300', '#f4e3c8', 14)}${rect(80, 120, 300, 260, 'none', 18, 'stroke="#f4e3c8" stroke-width="16"')}
    ${line('M900 180h240', '#7a4a3a', 16)}${circle(940, 148, 28, '#ffb3c8')}${rect(990, 110, 40, 70, '#7ad0c0', 8)}${rect(1045, 130, 60, 50, '#ffd86b', 8)}
    ${rect(1040, 400, 26, 200, '#7a4a3a')}${path('M990 410l26-90h74l26 90z', '#ffe9a0')}${circle(1053, 400, 130, '#ffe9a0', 'opacity=".12"')}
    ${rect(0, 580, 1200, 220, '#7a4a52')}<ellipse cx="600" cy="680" rx="440" ry="90" fill="#e8a0b4"/><ellipse cx="600" cy="680" rx="320" ry="62" fill="#f6c6a8"/>`,
  // Xưởng: tường dụng cụ, bánh răng
  workshop: (u) => `${sky(u, '#2b2340', '#4d3c5c')}
    ${many(12, (i) => line(`M${i * 110} 0v560`, '#3a2f50', 4))}${rect(60, 110, 250, 250, '#6a4a3a', 12)}${line('M110 160v150M95 150q15-25 30 0', '#d8dcea', 16)}${line('M180 300l70-130', '#d8dcea', 16)}${rect(226, 140, 56, 34, '#ff6a4d', 8)}
    ${[[1010, 210, 90], [1110, 320, 55]].map(([x, y, r]) => `<g class="gear" style="transform-origin:${x}px ${y}px">${many(10, (k) => rect(x - 12, y - r - 16, 24, 30, '#8a7fb0', 4, `transform="rotate(${k * 36} ${x} ${y})"`))}${circle(x, y, r, '#8a7fb0')}${circle(x, y, r * 0.4, '#4d3c5c')}</g>`).join('')}
    ${rect(0, 560, 1200, 240, '#3b3346')}${many(30, (i) => path(`M${i * 46} 560h23l-30 36h-23z`, '#ffd23f'))}${tyre(110, 690, 62)}${tyre(150, 610, 40)}${rect(1010, 640, 130, 100, '#c8503c', 10)}`,
  // Xứ kẹo
  feed: (u) => `${sky(u, '#3a1f6e', '#d86aa8')}${stars(20, 260)}
    ${path('M0 600q180-260 380 0z', '#8a4aa8')}${path('M760 600q240-300 460 0z', '#8a4aa8')}
    ${[[120, 420, 70, '#ff6a8a'], [250, 480, 46, '#62c8ff'], [1000, 400, 82, '#7de07a'], [1120, 500, 50, '#ffd23f']].map(([x, y, r, c]) => `${line(`M${x} ${y}V600`, '#f4e3c8', 14)}${circle(x, y, r, c)}${line(`M${x} ${y}q${r * 0.5} 0 ${r * 0.4}-${r * 0.35}t-${r * 0.8}-${r * 0.1}t${r * 0.2} ${r * 1.05}`, '#fff', 8, 'opacity=".7"')}`).join('')}
    ${ground('#7a3f6a')}${many(26, (i) => circle((i * 149) % 1200, 610 + ((i * 71) % 170), 9, ['#ff6a8a', '#62c8ff', '#7de07a', '#ffd23f'][i % 4]))}`,
  // Gara: cửa cuốn
  garage: (u) => `${sky(u, '#1d1638', '#3a2a66')}${many(9, (i) => rect(60, 40 + i * 58, 1080, 50, i % 2 ? '#3f3168' : '#4a3a76', 6))}
    ${rect(0, 0, 60, 570, '#8a4a3a')}${rect(1140, 0, 60, 570, '#8a4a3a')}${rect(0, 560, 1200, 240, '#2b2638')}${line('M300 800l80-230M900 800l-80-230', '#ffd23f', 10, 'opacity=".5"')}`,
  // Tiệm rửa xe: gạch xanh, bong bóng, vòi sen
  wash: (u) => `${sky(u, '#2a6f9e', '#7fc8dc')}${many(9, (i) => line(`M0 ${i * 70}h1200`, '#fff', 3, 'opacity=".25"'))}${many(14, (i) => line(`M${i * 90} 0v570`, '#fff', 3, 'opacity=".25"'))}
    ${line('M0 90h170q40 0 40 40v20', '#d8dcea', 18)}${path('M170 140h80l18 36H152z', '#d8dcea')}
    ${many(14, (i) => circle(i < 7 ? 40 + i * 36 : 900 + (i - 7) * 42, 520 - ((i * 83) % 330), 14 + (i % 4) * 8, '#fff', `opacity=".45" class="rise" style="animation-delay:-${i % 6}s"`))}
    ${rect(0, 570, 1200, 230, '#3d7f98')}<ellipse cx="600" cy="690" rx="420" ry="70" fill="#9fe0ee" opacity=".55"/>`,
  // Rừng đêm
  flashlight: (u) => `${sky(u, '#08102a', '#1d3a50')}${stars(36, 300)}${moon(180, 130)}
    ${many(13, (i) => tree(i * 100 + 20, 470 + (i % 3) * 16, 1.15 + (i % 2) * 0.3, '#0f2a2a'))}${ground('#173426', 500)}
    ${many(18, (i) => circle((i * 211) % 1200, 340 + ((i * 89) % 380), 5, '#d8ff7a', `class="twinkle" style="animation-delay:-${(i % 5) * 0.6}s"`))}`,
  // Sân khấu
  band: (u) => `${sky(u, '#160a30', '#3a1550')}${stars(18, 300)}
    ${path('M0 0h200q-10 320-200 520z', '#b81f4a')}${path('M1200 0h-200q10 320 200 520z', '#b81f4a')}${path('M0 0h1200v60q-100 60-200 0t-200 0-200 0-200 0-200 0-200 0z', '#d8305a')}
    ${many(13, (i) => circle(50 + i * 92, 96, 11, i % 2 ? '#ffe14f' : '#62c8ff', `class="twinkle" style="animation-delay:-${i * 0.2}s"`))}
    ${rect(0, 560, 1200, 240, '#7a4a32')}${many(12, (i) => line(`M${i * 110} 560l-40 240`, '#5a3422', 5))}`,
  // Sa mạc hoàng hôn
  shadow: (u) => `${sky(u, '#3a2a6e', '#ff9a62')}${circle(600, 470, 150, '#ffd86b')}
    ${path('M0 560q220-130 470-20t730-30V800H0z', '#c8703c')}${path('M0 650q300-90 620 0t580-20V800H0z', '#a85430')}
    ${[[130, 570], [1080, 540]].map(([x, y]) => line(`M${x} ${y}V${y - 190}M${x} ${y - 90}h-50v-60M${x} ${y - 120}h54v-50`, '#2f7a4a', 34)).join('')}`,
  // Bãi cỏ nhìn từ trên
  road: (u) => `${sky(u, '#2f8a5a', '#1f6648')}
    ${many(34, (i) => circle((i * 167 + 40) % 1200, (i * 113 + 40) % 800, 26 + (i % 3) * 9, '#287a4e'))}
    ${many(22, (i) => circle((i * 251 + 90) % 1200, (i * 191 + 70) % 800, 7, ['#ffd23f', '#ff9ad0', '#fff'][i % 3]))}
    <ellipse cx="930" cy="150" rx="150" ry="80" fill="#3fa9e8" opacity=".8"/>`,
  // Trạm sửa xe đường đua
  repair: (u) => `${sky(u, '#24407a', '#6a90c8')}
    ${many(48, (i) => rect((i % 24) * 50, 60 + Math.floor(i / 24) * 40, 50, 40, (i + Math.floor(i / 24)) % 2 ? '#fff' : INK))}
    ${many(30, (i) => circle(30 + i * 40, 210 + (i % 2) * 24, 17, ['#ff6a4d', '#ffd23f', '#7de07a', '#ff9ad0'][i % 4]))}${rect(0, 236, 1200, 30, '#3a3550')}
    ${rect(0, 560, 1200, 240, '#4a4656')}${many(12, (i) => rect(i * 110 + 20, 760, 60, 14, '#fff', 4))}${tyre(90, 650, 50)}${tyre(90, 570, 42)}${tyre(1110, 650, 56)}`,
};

export const SCENE_IDS = Object.keys(SCENES);

export function scene(id) {
  serial += 1;
  return `<svg class="scene" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${SCENES[id](serial)}</svg>`;
}

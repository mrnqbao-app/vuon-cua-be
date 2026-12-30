// Vẽ xe quái vật từ các bộ phận. Mọi hình đều do app tự vẽ.
const INK = '#150a22';

export const COLORS_BODY = {
  sun: ['#ffe25a', '#e07b00'], snow: ['#ffffff', '#9fb0c8'], teal: ['#2f9aa0', '#0d3a44'],
  grape: ['#a06ee0', '#3f1f73'], lime: ['#a6ee4e', '#2f7d2a'], fire: ['#ff6a4d', '#a3122a'],
  sky: ['#62c8ff', '#1d4fa8'], pink: ['#ff9ad0', '#b12f7a'],
};

const stroke = (w = 10) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;

export const BODIES = {
  bus: 'M58 90q6-60 66-62h192q60 2 66 62l8 176q-2 26-28 28H78q-26-2-28-28z',
  box: 'M96 96q6-44 50-46h148q44 2 50 46l12 148q-2 28-32 30H116q-30-2-32-30z',
  round: 'M220 46a128 126 0 1 1-.1 0z',
  ship: 'M112 62h216l8 76 70 22-48 104q-20 30-60 30H142q-40 0-60-30L34 160l70-22z',
  rocket: 'M220 8q112 70 112 170l-8 112H116l-8-112Q108 78 220 8z',
  tank: 'M150 52h140l28 66h56q34 4 34 40v96q-4 30-34 32H66q-30-2-34-32v-96q0-36 34-40h56z',
};

// Ống tròn: viền, màu, rồi vệt sáng phía trên để thấy khối.
const limb = (d, color, outer, inner, cls = '') => `<g${cls}><path d="${d}" fill="none" stroke="${INK}" stroke-width="${outer}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="${color}" stroke-width="${inner}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="#fff" opacity=".35" stroke-width="${inner / 3}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-2 -3)"/></g>`;

const spiderLeg = (i, [hx, hy], [kx, ky], [fx, fy], color) => `<g class="leg l${i % 2}" style="transform-origin:${hx}px ${hy}px">
  ${limb(`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy}`, color, 24, 13)}
  <circle cx="${kx}" cy="${ky}" r="11" fill="${color}" stroke="${INK}" stroke-width="4"/><circle cx="${kx - 4}" cy="${ky - 4}" r="3.500" fill="#fff" opacity=".7"/></g>`;

// Bánh xe có bề dày, lốp bóng và nan hoa (quay khi xe chạy).
const wheel = (x, y, r, uid) => `<ellipse cx="${x + r * 0.22}" cy="${y + r * 0.08}" rx="${r}" ry="${r}" fill="#07040d"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="url(#tyre${uid})" stroke="${INK}" stroke-width="4"/>
  <circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="url(#hub${uid})"/>
  <g class="spoke" style="transform-origin:${x}px ${y}px"><path d="M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}" stroke="${INK}" stroke-width="${r * 0.12}"/></g>
  <circle cx="${x}" cy="${y}" r="${r * 0.22}" fill="#ffd23f" stroke="${INK}" stroke-width="2"/>`;
const tube = (d, color) => limb(d, color, 30, 17, ' class="arm"');

// Phần đi lại: back vẽ sau thân, front vẽ đè lên thân.
export const BASES = {
  none: {}, // trò gắn bánh
  wheels: { front: (uid) => wheel(96, 296, 36, uid) + wheel(344, 296, 36, uid) },
  legs: {
    back: (c) => [
      [[110, 210], [34, 150], [14, 320]], [[140, 240], [70, 214], [72, 332]],
      [[330, 210], [406, 150], [426, 320]], [[300, 240], [370, 214], [368, 332]],
    ].map((p, i) => spiderLeg(i, ...p, c)).join(''),
  },
  tracks: {
    front: (uid) => `<rect x="52" y="272" width="336" height="56" rx="28" fill="url(#tyre${uid})" ${stroke(8)}/>${[84, 138, 193, 247, 302, 356].map((x) => wheel(x, 300, 19, uid)).join('')}`,
  },
  tentacles: {
    back: (c) => ['M130 262q-30 40-90 56', 'M180 280q10 40-30 56', 'M260 280q-10 40 30 56', 'M310 262q30 40 90 56'].map((d) => tube(d, c)).join(''),
  },
  waves: {
    front: () => `<path class="waves" d="M-10 300q30-26 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0v40H-10z" fill="#3fa9e8" opacity=".85" ${stroke(6)}/>`,
  },
};

const wing = (flip) => `<g ${flip ? 'transform="matrix(-1 0 0 1 440 0)"' : ''}><path class="wing" d="M118 160C60 60 22 74 4 126q30-6 38 22q28-12 38 20q22-6 40 18z" fill="#6b3fa0" ${stroke(8)}/></g>`;

export const EXTRAS = {
  none: {},
  horns: { back: () => `<path d="M140 90L92 14l90 44M300 90l48-76-90 44" fill="#e8283c" ${stroke(8)}/>` },
  wings: { back: () => wing(false) + wing(true) },
  siren: { front: (top) => `<rect class="siren" x="196" y="${top - 28}" width="48" height="32" rx="12" fill="#ff2e3e" ${stroke(7)}/>` },
  smoke: { back: (top) => `<path d="M284 ${top + 40}l-4-${top < 40 ? 52 : 68}h44l-4 ${top < 40 ? 52 : 68}z" fill="#2b3247" ${stroke(7)}/><g class="smoke" fill="#b9a7e8" opacity=".65"><circle cx="304" cy="${Math.max(top - 30, 14)}" r="17"/><circle cx="336" cy="${Math.max(top - 44, 10)}" r="11"/></g>` },
  propeller: { front: (top) => `<path d="M220 ${top}v-22" ${stroke(9)}/><g class="spin"><ellipse cx="166" cy="${top - 22}" rx="56" ry="11" fill="#ffd23f" ${stroke(5)}/><ellipse cx="274" cy="${top - 22}" rx="56" ry="11" fill="#ffd23f" ${stroke(5)}/></g>` },
  tentacles: { back: (top, c) => tube('M80 170C10 160 4 92 42 68s56 6 30 24', c) + tube('M360 170c70-10 76-78 38-102s-56 6-30 24', c) },
  claw: { back: () => `${tube('M350 180q50-60 44-130', '#e0a63a')}<path d="M394 58q-40-8-40-44 14 22 40 18 22 4 34-18 4 40-34 44z" fill="#e0a63a" ${stroke(6)}/>` },
  fin: { back: (top) => `<path d="M170 ${top + 34}Q214 ${top - 64} 292 ${top - 40}q-34 34-20 80z" fill="#7d8fb0" ${stroke(8)}/>` },
};

const TOPS = { bus: 28, box: 50, round: 46, ship: 62, rocket: 20, tank: 52 };

export const MOODS = ['happy', 'sad', 'sleepy', 'surprised'];

const EYE_SPOTS = {
  1: [[220, 106, 50]],
  2: [[166, 110, 32], [274, 110, 32]],
  3: [[146, 118, 25], [220, 90, 31], [294, 118, 25]],
};

function eyes(count, mood, uid, top) {
  const shift = top > 45 ? 6 : 0;
  return EYE_SPOTS[count].map(([x, y0, r]) => {
    const y = y0 + shift;
    const lid = mood === 'sleepy'
      ? `<path d="M${x - r - 4} ${y}a${r + 4} ${r + 4} 0 0 1 ${2 * r + 8} 0z" fill="#8c6fc4" ${stroke(5)}/>`
      : mood === 'sad'
        ? `<path d="M${x - r} ${y - r - 2}l${2 * r} 0" ${stroke(9)} stroke-linecap="round" transform="rotate(${x < 220 ? -18 : 18} ${x} ${y - r})"/>`
        : '';
    const tear = mood === 'sad' ? `<path class="drool" d="M${x} ${y + r + 4}q-10 16 0 20q10-4 0-20z" fill="#6fd3ff"/>` : '';
    return `<circle cx="${x + 5}" cy="${y + 7}" r="${r + 9}" fill="#000" opacity=".3"/><g class="eye"><circle cx="${x}" cy="${y}" r="${r + 9}" fill="${INK}"/><circle class="iris" cx="${x}" cy="${y}" r="${r}" fill="url(#iris${uid})"/>
      <ellipse class="pupil" cx="${x}" cy="${y}" rx="${r * (mood === 'surprised' ? 0.36 : 0.2)}" ry="${r * (mood === 'surprised' ? 0.36 : 0.72)}" fill="${INK}"/>
      <circle cx="${x}" cy="${y}" r="${r}" fill="url(#ball${uid})"/>
      <ellipse cx="${x - r * 0.34}" cy="${y - r * 0.44}" rx="${r * 0.3}" ry="${r * 0.19}" fill="#fff" opacity=".9" transform="rotate(-35 ${x - r * 0.34} ${y - r * 0.44})"/>
      <circle cx="${x + r * 0.36}" cy="${y + r * 0.42}" r="${r * 0.08}" fill="#fff" opacity=".7"/>${lid}</g>${tear}`;
  }).join('');
}

// Răng nhọn dọc theo đường cong bậc hai.
const fangs = ([x0, y0], [cx, cy], [x1, y1], n, len, dir) => Array.from({ length: n }, (_, i) => {
  const at = (t) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1]
    .map((v) => Math.round(v * 10) / 10);
  const [a, b] = at(i / n + 0.008), [c, d] = at((i + 1) / n - 0.008), [mx, my] = at((i + 0.5) / n);
  return `<path d="M${a} ${b}L${mx} ${my + dir * len * (i % 2 ? 0.65 : 1)}L${c} ${d}Z" fill="#fbf6dc" ${stroke(2.5)}/>`;
}).join('');

function mouth(mood, uid) {
  const fill = `fill="url(#maw${uid})" ${stroke(10)}`;
  if (mood === 'surprised') {
    return `<ellipse cx="220" cy="218" rx="54" ry="62" ${fill}/>${fangs([176, 186], [220, 150], [264, 186], 5, 20, 1)}`;
  }
  if (mood === 'sleepy') {
    return `<path d="M168 210q52 30 104 0q-52 62-104 0z" ${fill}/>${fangs([168, 210], [220, 240], [272, 210], 5, 16, 1)}`;
  }
  const [l, r, top, bottom] = mood === 'sad' ? [[126, 244], [314, 244], 130, 252] : [[106, 174], [334, 174], 144, 330];
  const tongue = mood === 'sad' ? '' : `<path d="M186 240q34-26 68 0q-8 70-34 78q-30-6-34-78z" fill="#e0457f" ${stroke(4)}/>`;
  return `<path d="M${l}Q220 ${top} ${r}Q220 ${bottom} ${l}Z" ${fill}/>${tongue}
    ${fangs(l, [220, top], r, 11, mood === 'sad' ? 22 : 34, 1)}${fangs(l, [220, bottom], r, 9, mood === 'sad' ? 14 : 30, -1)}`;
}

let serial = 0;

/** spec: { body, color, eyes, base, extra } */
export function monster(spec, mood = 'happy') {
  const uid = ++serial;
  const [light, dark] = COLORS_BODY[spec.color];
  const base = BASES[spec.base];
  const extra = EXTRAS[spec.extra];
  const top = TOPS[spec.body];
  const shape = BODIES[spec.body];
  return `<svg class="monster" viewBox="-10 -30 460 375" aria-hidden="true" focusable="false">
    <defs><linearGradient id="skin${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <radialGradient id="shine${uid}" cx=".32" cy=".2" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
    <radialGradient id="ball${uid}" cx=".35" cy=".3" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <radialGradient id="tyre${uid}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6a5c8c"/><stop offset="1" stop-color="#120b1f"/></radialGradient>
    <radialGradient id="hub${uid}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f4f0ff"/><stop offset="1" stop-color="#5a4f7c"/></radialGradient>
    <radialGradient id="iris${uid}"><stop offset="0" stop-color="#fff36b"/><stop offset=".6" stop-color="#ff7a1a"/><stop offset="1" stop-color="#b3121f"/></radialGradient>
    <radialGradient id="maw${uid}"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#4a0a35"/></radialGradient></defs>
    <ellipse class="shadow" cx="228" cy="330" rx="180" ry="15" fill="#000" opacity=".35"/>
    <g class="rig">
    ${base.back?.(dark) ?? ''}${extra.back?.(top, light) ?? ''}
    <g transform="translate(18 10)"><path d="${shape}" style="fill:var(--skin, ${dark})" ${stroke(10)}/><path d="${shape}" fill="#000" opacity=".45"/></g>
    <path d="${shape}" style="fill:var(--skin, url(#skin${uid}))" ${stroke(10)}/>
    <path d="${shape}" fill="url(#shine${uid})"/>
    ${eyes(spec.eyes, mood, uid, top)}
    <g class="jaw">${mouth(mood, uid)}</g>
    <path class="drool" d="M146 236q3 24-4 40a11 11 0 1 0 22 0q-7-16-4-40z" fill="#8dff5c"/>
    ${base.front?.(uid) ?? ''}${extra.front?.(top, light) ?? ''}
    </g>
  </svg>`;
}

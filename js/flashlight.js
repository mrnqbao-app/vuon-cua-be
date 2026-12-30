// Quan sát: rê đèn pin tìm bạn đang trốn, học từ chỉ vị trí.
import { button } from './controls.js';
import { ROSTER } from './roster.js';
import { el, roar, t } from './shared.js';
import { after, buddy, drag, monsterBox, nameOf, playScreen, shuffle, sparkle } from './ui.js';

const svg = (body) => `<svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${body}</svg>`;
// Chỗ trốn: vị trí theo % sân và hình che phía trước.
export const HIDES = [
  { id: 'tree', x: 16, y: 40, art: svg('<rect x="42" y="30" width="16" height="50" fill="#6a4228"/><circle cx="50" cy="32" r="26" fill="#2f8a52"/><circle cx="30" cy="46" r="18" fill="#287a48"/><circle cx="70" cy="46" r="18" fill="#287a48"/>') },
  { id: 'rock', x: 82, y: 72, art: svg('<path d="M4 80q4-44 34-48t40 14q20 8 18 34z" fill="#8a90a8"/><path d="M24 48q10-10 22-8" fill="none" stroke="#c4c9da" stroke-width="5"/>') },
  { id: 'bush', x: 44, y: 76, art: svg('<circle cx="28" cy="58" r="24" fill="#3a9a52"/><circle cx="56" cy="46" r="30" fill="#48aa5e"/><circle cx="78" cy="62" r="20" fill="#3a9a52"/><rect x="6" y="62" width="90" height="18" rx="9" fill="#3a9a52"/>') },
  { id: 'house', x: 66, y: 34, art: svg('<path d="M10 40 50 10l40 30z" fill="#c8485c"/><rect x="20" y="38" width="60" height="42" fill="#d8a878"/><rect x="32" y="50" width="18" height="18" fill="#ffe27a"/>') },
  { id: 'log', x: 20, y: 80, art: svg('<rect x="4" y="46" width="88" height="34" rx="17" fill="#9a6236"/><ellipse cx="82" cy="63" rx="13" ry="17" fill="#d8a878"/><ellipse cx="82" cy="63" rx="6" ry="9" fill="#9a6236"/>') },
];
const ROUNDS = 4;

export function flashlightScreen(go) {
  const friends = shuffle(ROSTER.filter((r) => r.id !== buddy().id));
  const spots = shuffle(HIDES).slice(0, ROUNDS);
  const dark = el('div', { class: 'dark' });
  const places = HIDES.map((h) => el('div', { class: 'hide', style: `left:${h.x}%;top:${h.y}%` }, el('div', { class: 'prop', html: h.art })));
  const field = el('div', { class: 'field' }, ...places, dark);
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('lightTitle'), field, tray);
  let round = 0;
  let hider;
  let locked = false;

  const hide = () => {
    const place = places[HIDES.indexOf(spots[round])];
    hider = monsterBox(friends[round], 'hider');
    place.prepend(hider);
    dark.classList.remove('off');
    locked = false;
  };
  const found = () => {
    locked = true;
    dark.classList.add('off');
    hider.classList.add('found');
    roar();
    sparkle(hider, 18);
    say(t(`found_${spots[round].id}`, nameOf(friends[round])));
    after(screen, 3200, () => {
      hider.remove();
      round += 1;
      if (round >= ROUNDS) {
        say(t('lightEnd'));
        tray.replaceChildren(button(t('again'), () => go('flashlight')));
        return;
      }
      hide();
      say(t('lightFind', nameOf(friends[round])));
    });
  };

  drag(field, (x, y, box) => {
    dark.style.setProperty('--x', `${x}px`);
    dark.style.setProperty('--y', `${y}px`);
    if (locked) return;
    const at = hider.getBoundingClientRect();
    if (Math.hypot(x + box.left - (at.left + at.width / 2), y + box.top - (at.top + at.height / 2)) < at.width * 0.45) found();
  });

  hide();
  intro(`${t('lightIntro')} ${t('lightFind', nameOf(friends[0]))}`);
  return screen;
}

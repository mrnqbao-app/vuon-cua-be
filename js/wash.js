// Tự chăm sóc: chà bùn, xả bọt, lau khô bằng ngón tay.
import { button } from './controls.js';
import { el, pop, t } from './shared.js';
import { after, buddy, drag, monsterBox, nameOf, playScreen, sparkle } from './ui.js';

const PHASES = ['mud', 'foam', 'water'];
// Vị trí vết bẩn theo % khung xe.
const SPOTS = [[34, 32], [62, 30], [48, 48], [30, 62], [66, 60], [50, 74], [74, 44], [26, 46]];
const HP = 6;

export function washScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const layer = el('div', { class: 'layer' });
  const stage = el('div', { class: 'stage' }, monsterBox(pet, 'washee'), layer);
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('washTitle'), el('div', { class: 'center' }, stage), tray);
  let phase = 0;
  let spots = [];

  const fill = () => {
    spots = SPOTS.map(([x, y]) => {
      const node = el('div', { class: `spot ${PHASES[phase]}`, style: `left:${x}%;top:${y}%` });
      layer.append(node);
      return { node, hp: HP };
    });
  };
  const nextPhase = () => {
    phase += 1;
    sparkle(stage);
    if (phase < PHASES.length) {
      fill();
      say(t(`wash_${PHASES[phase]}`, name));
      return;
    }
    say(t('washDone', name));
    tray.replaceChildren(button(t('again'), () => go('wash')));
  };

  drag(stage, (x, y, box) => {
    for (const spot of [...spots]) {
      const at = spot.node.getBoundingClientRect();
      if (Math.hypot(x + box.left - (at.left + at.width / 2), y + box.top - (at.top + at.height / 2)) > at.width * 0.75) continue;
      spot.hp -= 1;
      spot.node.style.opacity = String(0.25 + (spot.hp / HP) * 0.75);
      if (spot.hp > 0) continue;
      spot.node.remove();
      spots = spots.filter((s) => s !== spot);
      pop(500 + Math.random() * 300);
      if (!spots.length) after(screen, 300, nextPhase);
    }
  });

  fill();
  intro(t('wash_mud', name));
  return screen;
}

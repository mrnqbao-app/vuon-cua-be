// Đếm số: xe thiếu bánh, bé gắn từng bánh và đếm cùng.
import { button } from './controls.js';
import { monster } from './monster.js';
import { el, note, roar, t } from './shared.js';
import { after, buddy, flash, monsterBox, nameOf, playScreen, sparkle } from './ui.js';

const ROUNDS = [3, 4, 5];
const WHEEL = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#150a22"/><circle cx="50" cy="50" r="28" fill="#8d82b0"/><path d="M50 26v48M26 50h48" stroke="#150a22" stroke-width="6"/><circle cx="50" cy="50" r="10" fill="#ffd23f"/></svg>';

export function repairScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const hero = monsterBox(pet, 'washee lifted');
  hero.innerHTML = monster({ ...pet, base: 'none' });
  const slots = el('div', { class: 'slots' });
  const rig = el('div', { class: 'jacked' }, hero, slots);
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('repairTitle'), el('div', { class: 'center' }, rig), tray);
  let round = 0;
  let fitted = 0;
  let busy = false;

  const setup = () => {
    fitted = 0;
    busy = false;
    slots.replaceChildren(...Array.from({ length: ROUNDS[round] }, () => el('div', { class: 'hole' })));
  };
  const wheelButton = button('', () => {
    if (busy) return;
    const hole = slots.children[fitted];
    fitted += 1;
    hole.innerHTML = WHEEL;
    hole.classList.add('full');
    note(392 + fitted * 70);
    say(t(`count_${fitted}`));
    if (fitted < ROUNDS[round]) return;
    busy = true;
    after(screen, 900, () => {
      say(t('repairGo'));
      roar();
      sparkle(rig, 20);
      flash(rig, 'drive-off', 2600);
      after(screen, 2700, () => {
        round += 1;
        if (round >= ROUNDS.length) {
          say(t('repairEnd'));
          tray.replaceChildren(button(t('again'), () => go('repair')));
          return;
        }
        setup();
        say(t(`need_${ROUNDS[round]}`, name));
      });
    });
  });
  wheelButton.classList.add('food');
  wheelButton.setAttribute('aria-label', t('wheel'));
  wheelButton.dataset.wheel = '1';
  wheelButton.innerHTML = WHEEL;
  tray.append(wheelButton);
  setup();
  intro(t(`need_${ROUNDS[0]}`, name));
  return screen;
}

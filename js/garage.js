// Gara: xem cả đội và chọn bạn chơi cùng.
import { button } from './controls.js';
import { ROSTER } from './roster.js';
import { el, roar, store, t } from './shared.js';
import { buddy, flash, monsterBox, nameOf, playScreen, savedMonsters } from './ui.js';

export function garageScreen(go) {
  const grid = el('div', { class: 'garage' });
  const { screen, say, intro } = playScreen(go, t('garageTitle'), grid);
  const chosen = buddy().id;

  grid.append(...[...savedMonsters(), ...ROSTER].map((spec) => {
    const art = monsterBox(spec, 'mini');
    const node = button('', () => {
      store.set('buddy', spec.id);
      grid.querySelectorAll('.pick').forEach((n) => n.setAttribute('aria-pressed', String(n === node)));
      roar();
      flash(art, 'is-chewing', 700);
      say(t('picked', nameOf(spec)));
    });
    node.classList.add('pick');
    node.setAttribute('aria-pressed', String(spec.id === chosen));
    node.dataset.id = spec.id;
    node.append(art, el('span', {}, nameOf(spec)));
    return node;
  }));
  intro(t('garageIntro'));
  return screen;
}

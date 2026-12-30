// Sáng tạo: bé tự lắp xe quái vật của mình rồi cho chạy.
import { button } from './controls.js';
import { COLORS_BODY, monster } from './monster.js';
import { pillTabs } from './pill-tabs.js';
import { MAX_SAVED, PARTS } from './roster.js';
import { el, roar, store, t } from './shared.js';
import { buddy, flash, monsterBox, playScreen, savedMonsters, sparkle } from './ui.js';

export function workshopScreen(go) {
  const { body, color, eyes, base, extra } = buddy();
  const spec = { body, color, eyes, base, extra };
  let part = 'body';

  const hero = monsterBox(spec);
  const tabs = el('div', { class: 'tabs' });
  const options = el('div', { class: 'options' });
  const { screen, say, intro } = playScreen(go, t('workshopTitle'),
    el('div', { class: 'center' }, hero), tabs, options,
    el('div', { class: 'tray' },
      button(t('drive'), () => {
        roar();
        flash(hero, 'drive', 2600);
      }),
      button(t('save'), () => {
        const id = `mine-${Date.now()}`;
        store.set('mine', [{ id, ...spec }, ...savedMonsters()].slice(0, MAX_SAVED));
        store.set('buddy', id);
        roar();
        sparkle(hero, 24);
        say(t('saved'));
      }),
    ),
  );

  const draw = () => {
    hero.innerHTML = monster(spec);
    tabs.replaceChildren(pillTabs(
      Object.keys(PARTS).map((id) => ({ id, label: t(`part_${id}`) })),
      part,
      (id) => {
        part = id;
        draw();
      },
    ));
    const scrolled = options.scrollLeft;
    options.replaceChildren(...PARTS[part].map((value) => {
      const node = button('', () => {
        spec[part] = value;
        draw();
      });
      node.classList.add('option');
      node.setAttribute('aria-label', `${t(`part_${part}`)} ${value}`);
      node.setAttribute('aria-pressed', String(spec[part] === value));
      node.innerHTML = part === 'color'
        ? `<span class="swatch" style="background:linear-gradient(${COLORS_BODY[value].join()})"></span>`
        : monster({ ...spec, [part]: value });
      return node;
    }));
    options.scrollLeft = scrolled;
  };

  draw();
  intro(t('workshopIntro'));
  return screen;
}

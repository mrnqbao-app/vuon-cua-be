// Trò chuyện: xe chở bé qua các ga, chạm vào đồ vật để nghe từ.
import { THINGS } from './art.js';
import { button } from './controls.js';
import { el, pop, speak, t } from './shared.js';
import { buddy, flash, monsterBox, nameOf, playScreen } from './ui.js';

export function stationScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const order = Object.keys(THINGS);
  let index = 0;

  const hero = monsterBox(pet, 'hero small');
  const thing = button('', () => {
    flash(thing, 'wiggle', 600);
    pop(600);
    speak(t(order[index]));
  });
  thing.classList.add('thing');
  const word = el('h1', { class: 'word' });
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('talkTitle'),
    el('div', { class: 'center' }, el('div', { class: 'station' }, hero, thing), word), tray);

  const show = () => {
    const id = order[index];
    thing.innerHTML = THINGS[id];
    thing.setAttribute('aria-label', t(id));
    word.textContent = t(id);
  };
  const next = button(t('next'), () => {
    index += 1;
    flash(hero, 'arrive', 900);
    if (index >= order.length) {
      thing.remove();
      word.textContent = '';
      say(t('storyEnd', name));
      tray.replaceChildren(button(t('again'), () => go('stations')));
      return;
    }
    show();
    say(t(`story_${order[index]}`, name));
  });

  tray.append(next);
  show();
  intro(t(`story_${order[0]}`, name));
  return screen;
}

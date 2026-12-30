// Bạn bè: nhận ra cảm xúc và chăm bạn. Cách chăm nào cũng được đón nhận.
import { CARE } from './art.js';
import { button } from './controls.js';
import { MOODS, monster } from './monster.js';
import { el, pop, t } from './shared.js';
import { after, buddy, flash, monsterBox, nameOf, playScreen, sparkle } from './ui.js';

export function feelingsScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const start = 1 + Math.floor(Math.random() * 3); // sad, sleepy hoặc surprised
  let mood = MOODS[start];
  let helped = 0;
  let busy = false;

  const hero = monsterBox(pet, 'hero', mood);
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('feelTitle'), el('div', { class: 'center' }, hero), tray);
  const setMood = (next) => {
    mood = next;
    hero.innerHTML = monster(pet, mood);
    hero.dataset.mood = mood;
  };
  const ask = () => t(`mood_${mood}`, name);

  tray.append(...Object.entries(CARE).map(([id, art]) => {
    const node = button('', () => {
      if (busy) return;
      busy = true;
      helped += 1;
      setMood('happy');
      pop(700);
      sparkle(hero);
      flash(hero, 'is-chewing', 700);
      say(t(`care_${id}`, name));
      after(screen, 3000, () => {
        busy = false;
        if (helped >= 4) {
          say(t('feelEnd', name));
          tray.replaceChildren(button(t('again'), () => go('feelings')));
          return;
        }
        setMood(MOODS[1 + ((start + helped - 1) % 3)]);
        say(ask());
      });
    });
    node.classList.add('food');
    node.setAttribute('aria-label', t(id));
    node.dataset.care = id;
    node.innerHTML = art;
    return node;
  }));
  setMood(mood);
  intro(ask());
  return screen;
}

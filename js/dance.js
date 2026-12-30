// Vận động: nhạc kêu thì bé nhảy cùng, nhạc tắt thì đứng im.
import { button } from './controls.js';
import { playMusic, stopMusic } from './music.js';
import { el, t } from './shared.js';
import { after, buddy, monsterBox, nameOf, playScreen } from './ui.js';

const ROUNDS = 4;

export function danceScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const hero = monsterBox(pet, 'hero still');
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('danceTitle'), el('div', { class: 'center' }, hero), tray);

  let round = 0;
  const freeze = () => {
    stopMusic();
    hero.classList.add('still');
    hero.classList.remove('dancing');
    round += 1;
    if (round >= ROUNDS) {
      say(t('rest', name));
      tray.replaceChildren(button(t('again'), () => go('dance')));
      return;
    }
    say(t('freeze'));
    after(screen, 3500, dance);
  };
  const dance = () => {
    hero.classList.remove('still');
    hero.classList.add('dancing');
    say(t(`move_${round}`, name));
    playMusic('dance', { force: true });
    after(screen, 7000 + Math.random() * 4000, freeze);
  };

  tray.append(button(t('startDance'), () => {
    tray.replaceChildren();
    dance();
  }));
  intro(t('danceIntro', name));
  return screen;
}

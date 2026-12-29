// Vận động: nhạc kêu thì bé nhảy cùng, nhạc tắt thì đứng im.
import { button } from './controls.js';
import { el, note, t } from './shared.js';
import { after, buddy, monsterBox, nameOf, playScreen } from './ui.js';

const ROUNDS = 4;
const TUNE = [392, 440, 523, 440, 587, 523, 440, 330]; // giai điệu riêng của app

export function danceScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const hero = monsterBox(pet, 'hero still');
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('danceTitle'), el('div', { class: 'center' }, hero), tray);

  let round = 0;
  let turn = 0; // đổi mỗi lần chuyển đoạn, để nhịp cũ tự dừng
  const beat = (mine, i) => {
    if (mine !== turn) return;
    note(TUNE[i % TUNE.length]);
    after(screen, 300, () => beat(mine, i + 1));
  };
  const freeze = () => {
    turn += 1;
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
    turn += 1;
    hero.classList.remove('still');
    hero.classList.add('dancing');
    say(t(`move_${round}`, name));
    const mine = turn;
    after(screen, 2200, () => beat(mine, 0));
    after(screen, 7000 + Math.random() * 4000, freeze);
  };

  tray.append(button(t('startDance'), () => {
    tray.replaceChildren();
    dance();
  }));
  intro(t('danceIntro', name));
  return screen;
}

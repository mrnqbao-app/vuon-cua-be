// Khám phá: cho xe quái vật ăn kẹo theo màu.
import { candy } from './art.js';
import { button } from './controls.js';
import { BITES_TO_BURP, CANDIES, feed, nextWish } from './feed-logic.js';
import { burp, chomp, el, t } from './shared.js';
import { after, buddy, monsterBox, nameOf, playScreen, sparkle } from './ui.js';

const hexOf = (id) => CANDIES.find((c) => c.id === id).hex;

export function feedScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  let state = { bites: 0, wish: nextWish() };
  let busy = false;

  const hero = monsterBox(pet);
  const wishCandy = el('div', { class: 'wish-candy' });
  const belly = el('div', { class: 'belly', 'aria-hidden': 'true' });
  const tray = el('div', { class: 'tray' });
  const wishText = () => t(`want_${state.wish}`, name);
  const showWish = () => {
    wishCandy.innerHTML = candy(hexOf(state.wish));
    wishCandy.dataset.color = state.wish;
  };
  const { screen, say, intro } = playScreen(go, t('feedTitle'),
    el('div', { class: 'center' }, wishCandy, hero, belly), tray);

  const eat = (color, source) => {
    if (busy) return;
    busy = true;
    const from = source.getBoundingClientRect();
    const to = hero.getBoundingClientRect();
    const flyer = el('div', { class: 'flyer', html: candy(color.hex) });
    Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
    screen.append(flyer);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height * 0.65 - (from.top + from.height / 2);
    flyer.animate(
      [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(.35) rotate(360deg)` }],
      { duration: 550, easing: 'ease-in', fill: 'forwards' },
    );
    after(screen, 550, () => {
      flyer.remove();
      hero.classList.add('is-chewing');
      chomp();
      sparkle(hero, 10);
      hero.style.setProperty('--skin', color.hex);
      state = feed(state, color.id);
      belly.append(el('span', { style: `background:${color.hex}` }));
      after(screen, 700, () => {
        hero.classList.remove('is-chewing');
        busy = false;
        if (state.full) {
          burp();
          say(`${t('full', name)} ${t(`find_${color.id}`)}`);
          wishCandy.innerHTML = '';
          tray.replaceChildren(button(t('again'), () => go('feed')));
          return;
        }
        showWish();
        say(`${state.matched ? t('yum') : t(`funny_${color.id}`, name)} ${wishText()}`);
      });
    });
  };

  tray.append(...CANDIES.map((color) => {
    const node = button('', () => eat(color, node));
    node.classList.add('food');
    node.setAttribute('aria-label', t(color.id));
    node.dataset.color = color.id;
    node.innerHTML = candy(color.hex);
    return node;
  }));
  showWish();
  intro(`${t('hungry', name)} ${wishText()}`);
  return screen;
}

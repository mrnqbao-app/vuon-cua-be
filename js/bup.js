// Màn chơi "Cho Bụp ăn".
import { BUP, candy } from './bup-art.js';
import { BITES_TO_BURP, COLORS, feed, nextWish } from './bup-logic.js';
import { button, homeButton, iconButton } from './controls.js';
import { burp, chomp, el, speak, t } from './shared.js';

const hexOf = (id) => COLORS.find((c) => c.id === id).hex;

export function bupScreen(go) {
  let state = { bites: 0, wish: nextWish() };
  let busy = false;

  const monster = el('div', { class: 'bup', html: BUP });
  const wishCandy = el('div', { class: 'wish-candy' });
  const line = el('h2', { 'aria-live': 'polite' });
  const belly = el('div', { class: 'belly', 'aria-hidden': 'true' });

  const say = (text) => {
    line.textContent = text;
    speak(text);
  };
  const wishText = () => t(`want_${state.wish}`);
  const showWish = () => {
    wishCandy.innerHTML = candy(hexOf(state.wish));
    wishCandy.dataset.color = state.wish;
  };

  const eat = (color, source) => {
    if (busy) return;
    busy = true;
    const from = source.getBoundingClientRect();
    const to = monster.getBoundingClientRect();
    const flyer = el('div', { class: 'flyer', html: candy(color.hex) });
    Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
    screen.append(flyer);
    monster.classList.add('is-open');
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height * 0.66 - (from.top + from.height / 2);
    flyer.animate(
      [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(.35) rotate(360deg)` }],
      { duration: 550, easing: 'ease-in', fill: 'forwards' },
    );

    setTimeout(() => {
      if (!screen.isConnected) return;
      flyer.remove();
      monster.classList.remove('is-open');
      monster.classList.add('is-chewing');
      chomp();
      monster.style.setProperty('--skin', color.hex);
      const result = feed(state, color.id);
      state = result;
      belly.append(el('span', { style: `background:${color.hex}` }));

      setTimeout(() => {
        if (!screen.isConnected) return;
        monster.classList.remove('is-chewing');
        busy = false;
        if (result.full) return finish();
        showWish();
        say(result.matched ? `${t('yum')} ${wishText()}` : `${t(`funny_${color.id}`)} ${wishText()}`);
      }, 650);
    }, 550);
  };

  const foods = COLORS.map((color) => {
    const node = button('', () => eat(color, node));
    node.classList.add('food');
    node.setAttribute('aria-label', t(color.id));
    node.dataset.color = color.id;
    node.innerHTML = candy(color.hex);
    return node;
  });
  const tray = el('div', { class: 'tray' }, ...foods);
  const stage = el('div', { class: 'center' },
    el('div', { class: 'wish' }, wishCandy, line),
    monster,
    belly,
  );

  function finish() {
    burp();
    say(t('full'));
    wishCandy.innerHTML = '';
    tray.replaceChildren(button(t('again'), () => go('bup')));
  }

  const screen = el('section', { class: 'screen night' },
    el('header', { class: 'header' },
      homeButton(go),
      el('h1', {}, t('bupTitle')),
      iconButton('listen', t('listen'), () => speak(line.textContent)),
    ),
    stage,
    tray,
  );
  belly.style.setProperty('--slots', BITES_TO_BURP);
  showWish();
  line.textContent = wishText();
  // Đọc sau khi màn hình đã gắn vào trang (go() huỷ giọng cũ trước đó).
  setTimeout(() => screen.isConnected && speak(`${t('hungry')} ${wishText()}`), 0);
  return screen;
}

// Nhận hình dạng: kéo xe vào đúng bóng. Sai thì xe quay về, không trừ điểm.
import { button } from './controls.js';
import { ROSTER } from './roster.js';
import { el, pop, roar, t } from './shared.js';
import { after, buddy, monsterBox, nameOf, playScreen, shuffle, sparkle } from './ui.js';

/** Chọn các xe có dáng khác hẳn nhau để bóng dễ phân biệt. */
export function pickShapes(pool, count, random = Math.random) {
  const chosen = [];
  for (const spec of shuffle(pool, random)) {
    if (chosen.every((c) => c.body !== spec.body && c.base !== spec.base)) chosen.push(spec);
    if (chosen.length === count) break;
  }
  return chosen;
}

export function shadowScreen(go) {
  const friends = pickShapes(ROSTER, 3);
  const shadows = el('div', { class: 'row shadows' });
  const movers = el('div', { class: 'row' });
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('shadowTitle'), el('div', { class: 'center' }, shadows, movers), tray);
  let left = friends.length;
  let selected; // chạm xe rồi chạm bóng cũng được

  const targets = shuffle(friends).map((spec) => {
    const node = el('button', { type: 'button', class: 'slot', 'aria-label': t('shadowTitle'), onclick: () => selected && drop(selected, node) }, monsterBox(spec, 'mini'));
    node.dataset.id = spec.id;
    return node;
  });

  const drop = (piece, target) => {
    selected = null;
    piece.node.classList.remove('picked');
    piece.node.style.transform = '';
    if (!target || target.classList.contains('done')) return;
    if (target.dataset.id !== piece.spec.id) {
      pop(240);
      say(t('shadowTry'));
      return;
    }
    target.classList.add('done');
    piece.node.style.visibility = 'hidden';
    roar();
    sparkle(target);
    say(t('shadowYes', nameOf(piece.spec)));
    left -= 1;
    if (left) return;
    after(screen, 2600, () => {
      say(t('shadowEnd'));
      tray.replaceChildren(button(t('again'), () => go('shadow')));
    });
  };

  movers.append(...shuffle(friends).map((spec) => {
    const node = el('button', { type: 'button', class: 'slot mover', 'aria-label': nameOf(spec) }, monsterBox(spec, 'mini'));
    node.dataset.id = spec.id;
    const piece = { node, spec };
    let start;
    node.addEventListener('pointerdown', (e) => {
      start = [e.clientX, e.clientY];
      node.setPointerCapture(e.pointerId);
      pop();
    });
    node.addEventListener('pointermove', (e) => {
      if (start) node.style.transform = `translate(${e.clientX - start[0]}px, ${e.clientY - start[1]}px) scale(1.1)`;
    });
    node.addEventListener('pointercancel', () => {
      start = null;
      node.style.transform = '';
    });
    node.addEventListener('pointerup', (e) => {
      if (!start) return;
      const moved = Math.hypot(e.clientX - start[0], e.clientY - start[1]);
      start = null;
      if (moved < 12) {
        selected?.node.classList.remove('picked');
        selected = piece;
        node.classList.add('picked');
        return;
      }
      drop(piece, targets.find((target) => {
        const r = target.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      }));
    });
    return node;
  }));
  shadows.append(...targets);
  intro(t('shadowIntro'));
  return screen;
}

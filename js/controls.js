// Điều khiển chung. Màn hình không tự tạo nút riêng.
import { ICONS } from './art.js';
import { musicOn, setMusicOn } from './music.js';
import { el, pop, t } from './shared.js';

export function button(label, onTap) {
  return el('button', {
    type: 'button',
    class: 'btn',
    onclick: () => {
      pop();
      onTap();
    },
  }, label);
}

export function iconButton(icon, label, onTap) {
  const node = button('', onTap);
  node.classList.add('btn-round');
  node.setAttribute('aria-label', label);
  node.innerHTML = ICONS[icon];
  return node;
}

/** Nút phải giữ mới kích hoạt, để bé khó vào góc phụ huynh. */
export function holdButton(icon, label, onDone, ms = 3000) {
  let timer;
  const cancel = () => {
    clearTimeout(timer);
    node.classList.remove('is-holding');
  };
  const start = () => {
    cancel();
    node.classList.add('is-holding');
    timer = setTimeout(() => {
      cancel();
      onDone();
    }, ms);
  };
  const isKey = (e) => e.key === 'Enter' || e.key === ' ';
  const node = el('button', {
    type: 'button',
    class: 'btn btn-round hold',
    'aria-label': label,
    html: ICONS[icon],
    onpointerdown: start,
    onpointerup: cancel,
    onpointerleave: cancel,
    onpointercancel: cancel,
    onkeydown: (e) => { if (isKey(e) && !e.repeat) start(); },
    onkeyup: cancel,
    oncontextmenu: (e) => e.preventDefault(),
  });
  return node;
}

/** Bật/tắt nhạc nền. track: bản phát khi bật lại. */
export function musicButton(track) {
  const node = iconButton(musicOn() ? 'musicOn' : 'musicOff', t('music'), () => {
    setMusicOn(!musicOn(), track);
    node.innerHTML = ICONS[musicOn() ? 'musicOn' : 'musicOff'];
    node.setAttribute('aria-pressed', String(musicOn()));
  });
  node.classList.add('btn-music');
  node.setAttribute('aria-pressed', String(musicOn()));
  return node;
}

export const homeButton = (go) => iconButton('home', t('home'), () => go('garden'));

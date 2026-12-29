// Mảnh giao diện dùng chung cho các trò chơi.
import { homeButton, iconButton } from './controls.js';
import { monster } from './monster.js';
import { ROSTER, isValidSpec } from './roster.js';
import { el, getLang, speak, store, t } from './shared.js';

export const savedMonsters = () => (store.get('mine') || []).filter(isValidSpec);

export const nameOf = (spec) => spec.name?.[getLang()] ?? t('myMonster');

/** Nhân vật bé đang chọn: xe có sẵn hoặc xe tự chế. */
export function buddy() {
  const id = store.get('buddy');
  return ROSTER.find((r) => r.id === id) || savedMonsters().find((s) => s.id === id) || ROSTER[0];
}

export function monsterBox(spec, className = 'hero', mood = 'happy') {
  return el('div', { class: className, html: monster(spec, mood) });
}

/** Thêm class rồi gỡ, để chạy lại một hiệu ứng. */
export function flash(node, className, ms) {
  node.classList.remove(className);
  void node.offsetWidth;
  node.classList.add(className);
  setTimeout(() => node.classList.remove(className), ms);
}

/** Hẹn giờ chỉ chạy nếu bé còn ở màn hình đó. */
export const after = (screen, ms, fn) => setTimeout(() => screen.isConnected && fn(), ms);

/** Khung màn chơi: nút về nhà, tiêu đề, nút nghe lại, câu thoại. */
export function playScreen(go, title, ...children) {
  const line = el('h2', { class: 'line', 'aria-live': 'polite' });
  const say = (text) => {
    line.textContent = text;
    speak(text);
  };
  const screen = el('section', { class: 'screen night' },
    el('header', { class: 'header' },
      homeButton(go),
      el('h1', {}, title),
      iconButton('listen', t('listen'), () => speak(line.textContent)),
    ),
    line,
    ...children,
  );
  // Đọc câu mở đầu sau khi màn hình đã gắn vào trang (go() huỷ giọng cũ trước đó).
  const intro = (text) => {
    line.textContent = text;
    after(screen, 0, () => speak(text));
  };
  return { screen, say, intro };
}

// Mảnh giao diện dùng chung cho các trò chơi.
import { homeButton, iconButton, musicButton } from './controls.js';
import { monster } from './monster.js';
import { ROSTER, isValidSpec } from './roster.js';
import { scene } from './scenes.js';
import { el, getLang, pop, roar, speak, store, t } from './shared.js';

export const savedMonsters = () => (store.get('mine') || []).filter(isValidSpec);

export const nameOf = (spec) => spec.name?.[getLang()] ?? t('myMonster');

/** Nhân vật bé đang chọn: xe có sẵn hoặc xe tự chế. */
export function buddy() {
  const id = store.get('buddy');
  return ROSTER.find((r) => r.id === id) || savedMonsters().find((s) => s.id === id) || ROSTER[0];
}

export function monsterBox(spec, className = 'hero', mood = 'happy') {
  const box = el('div', { class: className, html: monster(spec, mood) });
  if (className.startsWith('hero')) box.addEventListener('pointerdown', () => trick(box));
  return box;
}

const TRICKS = ['jump', 'flip', 'squish', 'shake'];
let lastTrick = -1;

/** Chạm vào xe thì nó làm trò, mỗi lần một kiểu. */
function trick(box) {
  const busy = ['still', 'dancing', 'drive', 'is-chewing', ...TRICKS.map((n) => `do-${n}`)];
  if (busy.some((c) => box.classList.contains(c))) return;
  lastTrick = (lastTrick + 1) % TRICKS.length;
  if (lastTrick === 0) roar();
  else pop(300 + lastTrick * 160);
  flash(box, `do-${TRICKS[lastTrick]}`, 800);
  sparkle(box);
}

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l3 7.5 8 .6-6 5.2 1.9 7.8L12 18l-6.9 4.1L7 14.3 1 9.100 9 8.500z" fill="currentColor"/></svg>';
const SPARKS = ['#ffd23f', '#7dffb4', '#ff9ad0', '#62c8ff'];

/** Chùm sao bắn ra từ giữa một phần tử. */
export function sparkle(node, count = 14) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = node.getBoundingClientRect();
  for (let i = 0; i < count; i += 1) {
    const star = el('div', { class: 'spark', html: STAR });
    star.style.left = `${box.left + box.width / 2}px`;
    star.style.top = `${box.top + box.height / 2}px`;
    star.style.color = SPARKS[i % SPARKS.length];
    document.body.append(star);
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const reach = Math.min(box.width, box.height) * (0.35 + Math.random() * 0.3);
    star.animate([
      { transform: 'translate(-50%, -50%) scale(.3)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(angle) * reach}px), calc(-50% + ${Math.sin(angle) * reach}px)) scale(1.2) rotate(200deg)`, opacity: 0 },
    ], { duration: 750, easing: 'ease-out' }).onfinish = () => star.remove();
  }
}

/** Thêm class rồi gỡ, để chạy lại một hiệu ứng. */
export function flash(node, className, ms) {
  node.classList.remove(className);
  void node.offsetWidth;
  node.classList.add(className);
  setTimeout(() => node.classList.remove(className), ms);
}

export function shuffle(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Theo ngón tay trên một vùng. onPoint(x, y, khung, 'down' | 'move') */
export function drag(node, onPoint, onEnd) {
  let down = false;
  const report = (e, type) => {
    const box = node.getBoundingClientRect();
    onPoint(e.clientX - box.left, e.clientY - box.top, box, type);
  };
  node.classList.add('draggable');
  node.addEventListener('pointerdown', (e) => {
    down = true;
    node.setPointerCapture(e.pointerId);
    report(e, 'down');
  });
  node.addEventListener('pointermove', (e) => down && report(e, 'move'));
  const end = () => {
    if (!down) return;
    down = false;
    onEnd?.();
  };
  node.addEventListener('pointerup', end);
  node.addEventListener('pointercancel', end);
}

/** Hẹn giờ chỉ chạy nếu bé còn ở màn hình đó. */
export const after = (screen, ms, fn) => setTimeout(() => screen.isConnected && fn(), ms);

/** Khung màn chơi: nút về nhà, tiêu đề, nút nghe lại, câu thoại. */
export function playScreen(go, title, ...children) {
  const track = ['workshop', 'garage'].includes(go.current) ? 'garden' : 'play';
  // Trò nhảy và ban nhạc: âm nhạc là luật chơi, không có nút tắt.
  return frame(go, title, ['dance', 'band'].includes(go.current) ? null : musicButton(track), children);
}

function frame(go, title, music, children) {
  const line = el('h2', { class: 'line', 'aria-live': 'polite' });
  const say = (text) => {
    line.textContent = text;
    speak(text);
  };
  const screen = el('section', { class: 'screen night' },
    el('div', { class: 'bg', html: scene(go.current) }),
    el('header', { class: 'header' },
      homeButton(go),
      el('h1', {}, title),
      el('div', { class: 'actions' },
        ...(music ? [music] : []),
        iconButton('listen', t('listen'), () => speak(line.textContent)),
      ),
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

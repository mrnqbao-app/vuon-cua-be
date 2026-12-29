// Mỗi hàm trả về một màn hình. go(tên, tham số) để chuyển.
import { AREAS, FLOWER } from './art.js';
import { BUP } from './bup-art.js';
import { bupScreen } from './bup.js';
import { button, holdButton, homeButton, iconButton } from './controls.js';
import { pillTabs } from './pill-tabs.js';
import { el, getLang, setLang, speak, t } from './shared.js';
import { LANGS } from './strings.js';

const screen = (...children) => el('section', { class: 'screen' }, ...children);
const languageTabs = (onChange) => pillTabs(LANGS, getLang(), (id) => {
  setLang(id);
  onChange();
});

function start(go) {
  return screen(el('div', { class: 'center' },
    el('div', { class: 'big-art', html: FLOWER }),
    el('h1', {}, t('appName')),
    button(t('start'), () => {
      go('garden');
      speak(t('hello'));
    }),
  ));
}

function garden(go) {
  const tiles = AREAS.map((area) => {
    const isBup = area.id === 'nature';
    const tile = button('', () => {
      if (isBup) return go('bup');
      go('area', area.id);
      speak(`${t(area.id)}. ${t('soon')}`);
    });
    tile.classList.add('tile');
    tile.style.setProperty('--accent', `var(--${area.id})`);
    if (isBup) tile.classList.add('night-tile');
    tile.append(el('div', { class: 'art', html: isBup ? BUP : area.art }), el('h2', {}, t(area.id)));
    return tile;
  });

  return screen(
    el('header', { class: 'header' },
      holdButton('grownups', t('grownups'), () => go('gate')),
      el('h1', {}, t('appName')),
      languageTabs(() => {
        go('garden');
        speak(t('hello'));
      }),
    ),
    el('div', { class: 'garden' }, ...tiles),
  );
}

function area(go, id) {
  const { art } = AREAS.find((a) => a.id === id);
  const badge = el('div', { class: 'big-art badge', html: art });
  badge.style.setProperty('--accent', `var(--${id})`);
  return screen(
    el('header', { class: 'header' },
      homeButton(go),
      el('h1', {}, t(id)),
      iconButton('listen', t('listen'), () => speak(`${t(id)}. ${t('soon')}`)),
    ),
    el('div', { class: 'center' }, badge, el('h2', {}, t('soon'))),
  );
}

// Cổng phụ huynh: phép nhân mà bé 4 tuổi không giải được.
function gate(go, failed) {
  const digit = () => 3 + Math.floor(Math.random() * 7);
  const a = digit();
  const b = digit();
  const answer = String(a * b);
  let typed = '';
  const output = el('output', { class: 'answer' });

  const press = (n) => {
    typed += n;
    output.textContent = typed;
    if (typed.length < answer.length) return;
    if (typed === answer) go('parent');
    else go('gate', true);
  };
  const erase = button('⌫', () => {
    typed = typed.slice(0, -1);
    output.textContent = typed;
  });
  erase.setAttribute('aria-label', t('erase'));

  return screen(
    el('header', { class: 'header' }, homeButton(go)),
    el('div', { class: 'center' }, el('div', { class: 'card' },
      el('h2', {}, t('gateTitle')),
      ...(failed ? [el('p', { class: 'note' }, t('gateRetry'))] : []),
      el('h1', { 'data-testid': 'question' }, `${a} × ${b} = ?`),
      output,
      el('div', { class: 'keypad' },
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => button(String(n), () => press(n))),
        erase,
        button('0', () => press(0)),
      ),
    )),
  );
}

function parent(go) {
  return screen(
    el('header', { class: 'header' }, homeButton(go), el('h1', {}, t('parentTitle'))),
    el('div', { class: 'center' }, el('div', { class: 'card' },
      el('h2', {}, t('language')),
      languageTabs(() => go('parent')),
      button(t('voiceTest'), () => speak(t('hello'))),
      el('p', { class: 'note' }, t('voiceHelp')),
    )),
  );
}

export const SCREENS = { start, garden, area, gate, parent, bup: bupScreen };

// Mỗi hàm trả về một màn hình. go(tên, tham số) để chuyển.
import { button, holdButton, homeButton, musicButton } from './controls.js';
import { danceScreen } from './dance.js';
import { feedScreen } from './feed.js';
import { feelingsScreen } from './feelings.js';
import { garageScreen } from './garage.js';
import { pillTabs } from './pill-tabs.js';
import { ROSTER } from './roster.js';
import { el, getLang, setLang, speak, t } from './shared.js';
import { stationScreen } from './stations.js';
import { LANGS } from './strings.js';
import { buddy, monsterBox } from './ui.js';
import { workshopScreen } from './workshop.js';

// Sáu ô trong vườn: 5 lĩnh vực Nuri và gara.
export const TILES = [
  { id: 'body', to: 'dance', mascot: 'xixeo' },
  { id: 'talk', to: 'stations', mascot: 'tutu' },
  { id: 'social', to: 'feelings', mascot: 'bibo' },
  { id: 'art', to: 'workshop', mascot: 'vut' },
  { id: 'nature', to: 'feed', mascot: 'bup' },
  { id: 'garage', to: 'garage' },
];

const screen = (...children) => el('section', { class: 'screen' }, ...children);
const languageTabs = (onChange) => pillTabs(LANGS, getLang(), (id) => {
  setLang(id);
  onChange();
});

function start(go) {
  return screen(el('div', { class: 'center' },
    monsterBox(buddy()),
    el('h1', {}, t('appName')),
    button(t('start'), () => {
      go('garden');
      speak(t('hello'));
    }),
  ));
}

function garden(go) {
  const tiles = TILES.map(({ id, to, mascot }) => {
    const tile = button('', () => go(to));
    tile.classList.add('tile');
    tile.dataset.id = id;
    tile.style.setProperty('--accent', `var(--${id})`);
    const spec = ROSTER.find((r) => r.id === mascot) ?? buddy();
    tile.append(monsterBox(spec, 'art'), el('h2', {}, t(id)));
    return tile;
  });

  return screen(
    el('header', { class: 'header' },
      holdButton('grownups', t('grownups'), () => go('gate')),
      el('h1', {}, t('appName')),
      el('div', { class: 'actions' },
        musicButton('garden'),
        languageTabs(() => {
          go('garden');
          speak(t('hello'));
        }),
      ),
    ),
    el('div', { class: 'garden' }, ...tiles),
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

export const SCREENS = {
  start, garden, gate, parent,
  dance: danceScreen,
  stations: stationScreen,
  feelings: feelingsScreen,
  workshop: workshopScreen,
  feed: feedScreen,
  garage: garageScreen,
};

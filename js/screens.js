// Mỗi hàm trả về một màn hình. go(tên, tham số) để chuyển.
import { bandScreen } from './band.js';
import { button, homeButton } from './controls.js';
import { danceScreen } from './dance.js';
import { feedScreen } from './feed.js';
import { feelingsScreen } from './feelings.js';
import { flashlightScreen } from './flashlight.js';
import { garageScreen } from './garage.js';
import { mapScreen } from './map.js';
import { pillTabs } from './pill-tabs.js';
import { repairScreen } from './repair.js';
import { roadScreen } from './road.js';
import { shadowScreen } from './shadow.js';
import { el, getLang, setLang, speak, t } from './shared.js';
import { stationScreen } from './stations.js';
import { LANGS } from './strings.js';
import { buddy, monsterBox } from './ui.js';
import { washScreen } from './wash.js';
import { workshopScreen } from './workshop.js';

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
  start, gate, parent,
  garden: mapScreen,
  wash: washScreen,
  flashlight: flashlightScreen,
  band: bandScreen,
  shadow: shadowScreen,
  road: roadScreen,
  repair: repairScreen,
  dance: danceScreen,
  stations: stationScreen,
  feelings: feelingsScreen,
  workshop: workshopScreen,
  feed: feedScreen,
  garage: garageScreen,
};

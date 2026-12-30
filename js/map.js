// Bản đồ thị trấn đêm: mỗi trò là một địa điểm, xe của bé chạy trên đường tới đó.
import { holdButton, iconButton, musicButton } from './controls.js';
import { pillTabs } from './pill-tabs.js';
import { scene } from './scenes.js';
import { el, getLang, roar, setLang, speak, t } from './shared.js';
import { LANGS } from './strings.js';
import { after, buddy, monsterBox } from './ui.js';

export const PLACES = ['garage', 'dance', 'feed', 'wash', 'flashlight', 'stations', 'feelings', 'workshop', 'band', 'shadow', 'road', 'repair'];

let lastPlace = 0; // quay về đúng chỗ vừa chơi

export function mapScreen(go) {
  const pet = buddy();
  const car = monsterBox(pet, 'car mini');
  const road = el('div', { class: 'road' });
  const world = el('div', { class: 'world' }, road);
  const map = el('div', { class: 'map' }, world);
  let leaving = false;

  const screen = el('section', { class: 'screen town' },
    el('header', { class: 'header' },
      holdButton('grownups', t('grownups'), () => go('gate')),
      el('h1', {}, t('appName')),
      el('div', { class: 'actions' },
        musicButton('garden'),
        pillTabs(LANGS, getLang(), (id) => {
          setLang(id);
          go('garden');
          speak(t('hello'));
        }),
      ),
    ),
    map,
  );

  const spots = PLACES.map((id, i) => {
    const node = el('button', { type: 'button', class: 'place' },
      el('div', { class: 'window' }, el('div', { class: 'view', html: scene(id) }), monsterBox(pet, 'mini')),
      el('span', { class: 'sign' }, t(`place_${id}`)),
    );
    node.dataset.id = id;
    node.style.gridColumn = `${i + 1} / span 2`;
    node.style.gridRow = i % 2 ? '3' : '1';
    node.addEventListener('click', () => {
      if (leaving) return;
      leaving = true;
      lastPlace = i;
      roar();
      speak(t(`place_${id}`));
      car.classList.toggle('back', node.offsetLeft < car.offsetLeft);
      car.classList.add('driving');
      car.style.left = `${node.offsetLeft + node.offsetWidth / 2}px`;
      after(screen, 850, () => go(id));
    });
    return node;
  });
  world.append(...spots, car);

  const scrollBy = (direction) => map.scrollBy({ left: direction * map.clientWidth * 0.7, behavior: 'smooth' });
  const arrows = [['left', -1], ['right', 1]].map(([icon, direction]) => {
    const node = iconButton(icon, t(icon), () => scrollBy(direction));
    node.classList.add('arrow', icon);
    return node;
  });
  screen.append(...arrows);

  after(screen, 0, () => {
    const spot = spots[lastPlace];
    car.style.left = `${spot.offsetLeft + spot.offsetWidth / 2}px`;
    map.scrollLeft = spot.offsetLeft + spot.offsetWidth / 2 - map.clientWidth / 2;
  });
  return screen;
}

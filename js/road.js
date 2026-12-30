// Vận động tinh: vẽ đường bằng ngón tay, xe chạy theo đường đó.
import { THINGS } from './art.js';
import { button } from './controls.js';
import { el, pop, roar, t } from './shared.js';
import { after, buddy, drag, monsterBox, nameOf, playScreen, sparkle } from './ui.js';

// Đích của từng chặng, theo % sân.
const GOALS = [{ id: 'house', x: 86, y: 70 }, { id: 'apple', x: 14, y: 22 }, { id: 'star', x: 86, y: 20 }];
const NS = 'http://www.w3.org/2000/svg';

export function roadScreen(go) {
  const pet = buddy();
  const name = nameOf(pet);
  const ink = document.createElementNS(NS, 'svg');
  ink.setAttribute('class', 'ink');
  const car = monsterBox(pet, 'car mini');
  const goal = el('div', { class: 'goal' });
  const field = el('div', { class: 'field' }, ink, goal, car);
  const tray = el('div', { class: 'tray' });
  const { screen, say, intro } = playScreen(go, t('roadTitle'), field, tray);
  let level = 0;
  let at = [14, 70]; // vị trí xe theo %
  let points = [];
  let busy = false;
  let paths = [];

  const place = (node, [x, y]) => {
    node.style.left = `${x}%`;
    node.style.top = `${y}%`;
  };
  const setGoal = () => {
    goal.innerHTML = THINGS[GOALS[level].id];
    goal.dataset.id = GOALS[level].id;
    place(goal, [GOALS[level].x, GOALS[level].y]);
  };
  const travel = () => {
    const box = field.getBoundingClientRect();
    const route = points;
    const lengths = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
    const total = lengths.reduce((a, b) => a + b, 0);
    const duration = Math.min(Math.max(total * 3, 700), 3500);
    const began = performance.now();
    roar();
    const step = (now) => {
      if (!screen.isConnected) return;
      let d = Math.min((now - began) / duration, 1) * total;
      let i = 0;
      while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++];
      const k = lengths[i] ? Math.min(d / lengths[i], 1) : 1;
      const x = route[i][0] + (route[i + 1][0] - route[i][0]) * k;
      const y = route[i][1] + (route[i + 1][1] - route[i][1]) * k;
      at = [(x / box.width) * 100, (y / box.height) * 100];
      place(car, at);
      if (now - began < duration) requestAnimationFrame(step);
      else arrive(box);
    };
    requestAnimationFrame(step);
  };

  const arrive = (box) => {
    const { x, y } = GOALS[level];
    const near = Math.hypot(((x - at[0]) / 100) * box.width, ((y - at[1]) / 100) * box.height) < Math.min(box.width, box.height) * 0.22;
    if (!near) {
      busy = false;
      say(t('roadMore'));
      return;
    }
    sparkle(goal, 20);
    say(t('roadThere', name));
    level += 1;
    after(screen, 2600, () => {
      paths.forEach((p) => p.remove());
      paths = [];
      if (level >= GOALS.length) {
        say(t('roadEnd'));
        tray.replaceChildren(button(t('again'), () => go('road')));
        return;
      }
      setGoal();
      busy = false;
      say(t(`road_${GOALS[level].id}`, name));
    });
  };

  drag(field, (x, y, box, type) => {
    if (busy) return;
    if (type === 'down') {
      pop();
      points = [[(at[0] / 100) * box.width, (at[1] / 100) * box.height]];
      const made = ['edge', 'asphalt', 'dash'].map((cls) => {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('class', cls);
        ink.append(p);
        return p;
      });
      paths.push(...made);
    }
    const last = points.at(-1);
    if (last && Math.hypot(x - last[0], y - last[1]) > 8) {
      points.push([Math.round(x), Math.round(y)]);
      paths.slice(-3).forEach((p) => p.setAttribute('d', `M${points.map((q) => q.join(' ')).join('L')}`));
    }
  }, () => {
    if (busy || points.length < 2) return;
    busy = true;
    travel();
  });

  place(car, at);
  setGoal();
  intro(t(`road_${GOALS[0].id}`, name));
  return screen;
}

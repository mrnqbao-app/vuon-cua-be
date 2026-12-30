// Sáng tạo âm nhạc: mỗi xe một bè, bé bật tắt để tự phối.
import { bandLayers, playMusic } from './music.js';
import { button } from './controls.js';
import { ROSTER } from './roster.js';
import { el, t } from './shared.js';
import { buddy, monsterBox, nameOf, playScreen, sparkle } from './ui.js';

export const PLAYERS = ['drum', 'bass', 'lead', 'bell', 'boing', 'clap'];

export function bandScreen(go) {
  const pet = buddy();
  const members = [pet, ...ROSTER.filter((r) => r.id !== pet.id)].slice(0, PLAYERS.length);
  bandLayers.clear();
  const stage = el('div', { class: 'band' }, ...members.map((spec, i) => {
    const art = monsterBox(spec, 'mini');
    const node = button('', () => {
      const layer = PLAYERS[i];
      const on = !bandLayers.delete(layer);
      if (on) {
        bandLayers.add(layer);
        sparkle(node, 8);
      }
      node.setAttribute('aria-pressed', String(on));
      playMusic('band', { force: true });
    });
    node.classList.add('player');
    node.setAttribute('aria-pressed', 'false');
    node.setAttribute('aria-label', nameOf(spec));
    node.dataset.layer = PLAYERS[i];
    node.append(art);
    return node;
  }));
  const { screen, intro } = playScreen(go, t('bandTitle'), el('div', { class: 'center' }, stage));
  intro(t('bandIntro'));
  return screen;
}

import { el, pop } from './shared.js';

/** items: [{ id, label }] */
export function pillTabs(items, selected, onSelect) {
  return el('div', { class: 'pill-tabs', role: 'group' }, ...items.map((item) =>
    el('button', {
      type: 'button',
      'aria-pressed': String(item.id === selected),
      onclick: () => {
        pop(440);
        onSelect(item.id);
      },
    }, item.label),
  ));
}

// Luật chơi của Bụp, tách riêng để kiểm thử. Ăn màu nào cũng được, không có "sai".
export const COLORS = [
  { id: 'red', hex: '#ff4d5e' },
  { id: 'yellow', hex: '#ffd23f' },
  { id: 'green', hex: '#5ee06a' },
  { id: 'blue', hex: '#48b8ff' },
];
export const BITES_TO_BURP = 5;

export function nextWish(previous, random = Math.random) {
  const choices = COLORS.filter((c) => c.id !== previous);
  return choices[Math.floor(random() * choices.length)].id;
}

export function feed(state, color, random = Math.random) {
  const matched = color === state.wish;
  const bites = state.bites + 1;
  return {
    bites,
    matched,
    full: bites >= BITES_TO_BURP,
    wish: matched ? nextWish(state.wish, random) : state.wish,
  };
}

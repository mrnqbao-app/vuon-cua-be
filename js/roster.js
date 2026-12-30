// Đội xe quái vật. Thêm nhân vật: thêm một dòng.
const m = (id, en, ko, body, color, eyes, base, extra) => ({ id, name: { en, ko }, body, color, eyes, base, extra });

export const ROSTER = [
  m('bup', 'Bup', '붑', 'bus', 'sun', 1, 'wheels', 'tentacles'),
  m('bibo', 'Beebo', '삐보', 'box', 'snow', 2, 'legs', 'siren'),
  m('tutu', 'Tootoo', '뚜뚜', 'round', 'teal', 2, 'wheels', 'wings'),
  m('amam', 'Boomy', '쿵쿵', 'tank', 'lime', 3, 'tracks', 'none'),
  m('rirao', 'Splashy', '철썩', 'ship', 'sky', 2, 'waves', 'fin'),
  m('xucxac', 'Scoopy', '퍽퍽', 'box', 'sun', 2, 'tracks', 'claw'),
  m('vuvu', 'Zoomy', '붕붕', 'round', 'fire', 1, 'wheels', 'propeller'),
  m('lachcach', 'Clanky', '덜컹', 'box', 'lime', 3, 'tentacles', 'smoke'),
  m('phanhphach', 'Whirly', '빙글', 'round', 'grape', 3, 'legs', 'propeller'),
  m('lengkeng', 'Jingle', '딸랑', 'bus', 'pink', 2, 'wheels', 'horns'),
  m('vut', 'Whoosh', '슝', 'rocket', 'grape', 1, 'tentacles', 'wings'),
  m('xixeo', 'Sizzle', '치익', 'bus', 'fire', 2, 'legs', 'siren'),
];

export const PARTS = {
  body: ['bus', 'box', 'round', 'ship', 'rocket', 'tank'],
  color: ['sun', 'snow', 'teal', 'grape', 'lime', 'fire', 'sky', 'pink'],
  eyes: [1, 2, 3],
  base: ['wheels', 'legs', 'tracks', 'tentacles', 'waves'],
  extra: ['none', 'horns', 'wings', 'siren', 'smoke', 'propeller', 'tentacles', 'claw', 'fin'],
};

export const MAX_SAVED = 12;

/** Bỏ dữ liệu lưu bị hỏng hoặc bộ phận không còn tồn tại. */
export const isValidSpec = (spec) =>
  Boolean(spec) && Object.entries(PARTS).every(([key, options]) => options.includes(spec[key]));

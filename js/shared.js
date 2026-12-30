// Phần dùng chung: tạo phần tử, ngôn ngữ, lưu cài đặt, âm thanh.
import { LANGS, STRINGS } from './strings.js';

const STORE_KEY = 'vuon-cua-be';

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}

const settings = { lang: 'en', ...load() };
if (!LANGS.some((l) => l.id === settings.lang)) settings.lang = 'en';

export const getLang = () => settings.lang;

export function setLang(lang) {
  settings.lang = lang;
  save();
  document.documentElement.lang = lang;
}

/** name thay cho {name} trong câu. */
export const t = (key, name = '') => STRINGS[settings.lang][key].replaceAll('{name}', name);

export const store = {
  get: (key) => settings[key],
  set(key, value) {
    settings[key] = value;
    save();
  },
};

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(settings));
  } catch {
    // Chế độ riêng tư có thể chặn lưu; app vẫn chạy.
  }
}

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else if (name === 'html') node.innerHTML = value; // chỉ dùng cho SVG nội bộ
    else node.setAttribute(name, value);
  }
  node.append(...children);
  return node;
}

let speakHook = () => {};
export const onSpeak = (fn) => { speakHook = fn; };

/** AudioContext dùng chung; gọi lần đầu từ một cú chạm. */
export function audioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  audio ??= new Ctx();
  if (audio.state !== 'running' && !document.hidden) audio.resume();
  return audio;
}

/** Đọc to bằng giọng có sẵn trên máy. Trả về false nếu máy không hỗ trợ. */
export function speak(text) {
  const synth = window.speechSynthesis;
  if (!synth) return false;
  const tag = LANGS.find((l) => l.id === settings.lang).speech;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = tag;
  const voice = synth.getVoices().find((v) => v.lang.replace('_', '-') === tag);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  synth.cancel();
  synth.speak(utterance);
  speakHook(text.length * 85 + 700); // ước lượng thời gian đọc
  return true;
}

let audio;

/** Một nốt tổng hợp, không cần file. Gọi lần đầu từ một cú chạm. */
function tone(from, to, length, delay = 0, type = 'sine') {
  if (!audioContext()) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const start = audio.currentTime + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length * 0.7);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.2, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + length + 0.02);
}

export const pop = (freq = 520) => tone(freq, freq * 1.8, 0.18);
export const chomp = () => [0, 0.2, 0.4].forEach((d) => tone(220, 70, 0.14, d, 'square'));
export const burp = () => tone(160, 55, 0.7, 0, 'sawtooth');
export const note = (freq) => tone(freq, freq, 0.26, 0, 'triangle');
export const roar = () => {
  tone(90, 200, 0.45, 0, 'sawtooth');
  tone(140, 60, 0.4, 0.3, 'square');
};

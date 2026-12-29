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

const settings = { lang: 'vi', ...load() };
if (!LANGS.some((l) => l.id === settings.lang)) settings.lang = 'vi';

export const getLang = () => settings.lang;

export function setLang(lang) {
  settings.lang = lang;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(settings));
  } catch {
    // Chế độ riêng tư có thể chặn lưu; app vẫn chạy.
  }
  document.documentElement.lang = lang;
}

export const t = (key) => STRINGS[settings.lang][key];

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
  return true;
}

let audio;

/** Tiếng "bụp" tổng hợp, không cần file. Gọi lần đầu từ một cú chạm. */
export function pop(freq = 520) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  if (audio.state !== 'running') audio.resume();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.8, now + 0.12);
  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

// Nhạc nền tự tổng hợp, giai điệu riêng của app, không cần file.
import { audioContext, onSpeak, store } from './shared.js';

// Nốt theo số MIDI, 0 là nghỉ. Mỗi ô là một nửa phách.
export const TRACKS = {
  garden: {
    bpm: 104, wave: 'triangle',
    lead: [62, 0, 65, 69, 67, 0, 65, 0, 64, 0, 67, 71, 69, 0, 0, 0, 74, 0, 72, 69, 71, 0, 67, 0, 65, 64, 62, 0, 61, 0, 62, 0],
    bass: [38, 45, 38, 45, 40, 47, 45, 33],
  },
  play: {
    bpm: 84, wave: 'sine',
    lead: [69, 0, 0, 72, 0, 0, 76, 0, 74, 0, 0, 71, 0, 0, 0, 0, 69, 0, 0, 74, 0, 0, 77, 0, 76, 0, 72, 0, 69, 0, 0, 0],
    bass: [45, 52, 43, 50, 41, 48, 40, 52],
  },
  dance: {
    bpm: 132, wave: 'square', drum: true,
    lead: [67, 67, 70, 0, 72, 70, 67, 0, 65, 65, 69, 0, 70, 69, 65, 0, 67, 70, 74, 0, 72, 70, 72, 74, 75, 74, 72, 70, 67, 0, 67, 0],
    bass: [43, 43, 41, 41, 39, 39, 41, 38],
  },
};

// Ban nhạc: mỗi bè một mẫu 8 ô, bé bật tắt từng bè.
export const bandLayers = new Set();
const PARTS = {
  drum: { wave: 'sine', level: 0.25, length: 0.14, notes: [33, 0, 0, 0, 33, 0, 33, 0] },
  bass: { wave: 'triangle', level: 0.16, length: 0.3, notes: [43, 0, 43, 46, 0, 48, 0, 46] },
  lead: { wave: 'square', level: 0.035, length: 0.25, notes: [67, 70, 72, 0, 74, 72, 70, 0] },
  bell: { wave: 'sine', level: 0.07, length: 0.7, notes: [86, 0, 0, 0, 82, 0, 0, 0] },
  boing: { wave: 'sawtooth', level: 0.04, length: 0.2, notes: [0, 0, 55, 0, 0, 0, 62, 60] },
  clap: { wave: 'square', level: 0.05, length: 0.06, notes: [0, 0, 96, 0, 0, 0, 96, 0] },
};
TRACKS.band = { bpm: 100 };

const freq = (midi) => 440 * 2 ** ((midi - 69) / 12);

let current = null; // tên bản đang phát
let timer;
let step = 0;
let next = 0;
let master;
let quietUntil = 0;

export const musicOn = () => store.get('music') !== false;

function voice(ctx, midi, at, length, type, level) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq(midi), at);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(level, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

function schedule() {
  const ctx = audioContext();
  if (!ctx || ctx.state !== 'running') return;
  const track = TRACKS[current];
  const half = 30 / track.bpm;
  if (next < ctx.currentTime) next = ctx.currentTime + 0.05;
  // Nhỏ nhạc khi đang đọc lời để bé nghe rõ.
  master.gain.setTargetAtTime(Date.now() < quietUntil ? 0.25 : 1, ctx.currentTime, 0.15);
  while (next < ctx.currentTime + 0.3) {
    if (!track.lead) {
      for (const id of bandLayers) {
        const part = PARTS[id];
        const midi = part.notes[step % part.notes.length];
        if (midi) voice(ctx, midi, next, part.length, part.wave, part.level);
      }
      step += 1;
      next += half;
      continue;
    }
    const i = step % track.lead.length;
    if (track.lead[i]) voice(ctx, track.lead[i], next, half * 1.6, track.wave, track.wave === 'square' ? 0.035 : 0.07);
    if (i % 4 === 0) voice(ctx, track.bass[(i / 4) % track.bass.length], next, half * 3.4, 'sine', 0.1);
    if (track.drum && i % 2 === 0) voice(ctx, 33, next, 0.12, 'sine', 0.22);
    step += 1;
    next += half;
  }
}

export function stopMusic() {
  clearInterval(timer);
  current = null;
  // Cắt cả những nốt đã hẹn trước.
  master?.disconnect();
  master = null;
}

/** force: phát cả khi đã tắt nhạc nền (trò nhảy cần nhạc để chơi). */
export function playMusic(name, { force = false } = {}) {
  if (!force && !musicOn()) return stopMusic();
  if (name === current) return;
  const ctx = audioContext();
  if (!ctx) return;
  stopMusic();
  current = name;
  step = 0;
  next = 0;
  master = ctx.createGain();
  master.connect(ctx.destination);
  timer = setInterval(schedule, 100);
}

export function setMusicOn(on, name) {
  store.set('music', on);
  if (on) playMusic(name);
  else stopMusic();
}

onSpeak((ms) => { quietUntil = Date.now() + ms; });

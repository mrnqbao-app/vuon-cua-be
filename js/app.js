import { SCREENS } from './screens.js';
import { playMusic, stopMusic } from './music.js';
import { audioContext, getLang, setLang, t } from './shared.js';

const root = document.getElementById('app');

function go(name, param) {
  window.speechSynthesis?.cancel();
  go.current = name;
  root.replaceChildren(SCREENS[name](go, param));
  // Trò nhảy tự điều khiển nhạc; màn chào chưa có cú chạm nên chưa phát được.
  if (['start', 'dance', 'band'].includes(name)) stopMusic();
  else playMusic(['garden', 'garage', 'workshop'].includes(name) ? 'garden' : 'play');
  document.title = t('appName');
}

document.addEventListener('visibilitychange', () => {
  const ctx = audioContext();
  if (document.hidden) ctx?.suspend();
  else ctx?.resume();
});
// iOS có thể treo âm thanh sau khi chuyển app; cú chạm kế tiếp mở lại.
document.addEventListener('pointerdown', () => audioContext(), { passive: true });

setLang(getLang());
go('start');

// Một số máy chỉ nạp danh sách giọng sau lần gọi đầu.
window.speechSynthesis?.getVoices();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((err) => console.warn('Offline chưa sẵn sàng:', err));
}

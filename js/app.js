import { SCREENS } from './screens.js';
import { getLang, setLang, t } from './shared.js';

const root = document.getElementById('app');

function go(name, param) {
  window.speechSynthesis?.cancel();
  root.replaceChildren(SCREENS[name](go, param));
  document.title = t('appName');
}

setLang(getLang());
go('start');

// Một số máy chỉ nạp danh sách giọng sau lần gọi đầu.
window.speechSynthesis?.getVoices();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((err) => console.warn('Offline chưa sẵn sàng:', err));
}

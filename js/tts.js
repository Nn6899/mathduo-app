// Shared TTS (Web Speech API) & STT (SpeechRecognition) + MediaRecorder Engine
import { store } from './store.js';

export const VOICE_OPTIONS = [
  { id: 'Ava', label: 'Ava (Nữ – Mỹ, tự nhiên)', accent: 'US', lang: 'en-US', gender: 'female' },
  { id: 'Andrew', label: 'Andrew (Nam – Mỹ, ấm rõ)', accent: 'US', lang: 'en-US', gender: 'male' },
  { id: 'Aria', label: 'Aria (Nữ – Mỹ, diễn cảm)', accent: 'US', lang: 'en-US', gender: 'female' },
  { id: 'Jenny', label: 'Jenny (Nữ – Mỹ, sư phạm)', accent: 'US', lang: 'en-US', gender: 'female' },
  { id: 'Sonia', label: 'Sonia (Nữ – Anh UK, tự nhiên)', accent: 'UK', lang: 'en-GB', gender: 'female' },
  { id: 'Ryan', label: 'Ryan (Nam – Anh UK, rõ chữ)', accent: 'UK', lang: 'en-GB', gender: 'male' },
  { id: 'Browser', label: 'Giọng trình duyệt (Ngoại tuyến)', accent: 'ALL', lang: 'en-US', gender: 'any' },
];

export const SPEED_OPTIONS = [0.65, 0.75, 0.85, 1, 1.25];

export function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

export function copyText(text) {
  if (!text) return;
  navigator.clipboard?.writeText(text).then(
    () => showToast('Đã sao chép vào clipboard!'),
    () => showToast('Không thể sao chép tự động, vui lòng copy thủ công.')
  );
}

export function speakEnglish(text, overrideSpeed = null) {
  if (!text || !('speechSynthesis' in window)) {
    showToast('Trình duyệt không hỗ trợ đọc giọng nói (TTS).');
    return;
  }
  window.speechSynthesis.cancel();
  const cleanText = text.replace(/\$/g, '').replace(/\\[a-zA-Z]+/g, ' ');
  const utter = new SpeechSynthesisUtterance(cleanText);
  const { accent, voiceId, speed } = store.state.tts;
  const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
  utter.lang = targetLang;
  utter.rate = overrideSpeed || speed || 0.85;

  const voices = window.speechSynthesis.getVoices();
  const matching = voices.filter((v) => v.lang.startsWith(targetLang));
  if (matching.length > 0) {
    const byName = matching.find((v) => v.name.toLowerCase().includes(voiceId.toLowerCase()));
    utter.voice = byName || matching[0];
  } else {
    const anyEn = voices.find((v) => v.lang.startsWith('en'));
    if (anyEn) utter.voice = anyEn;
  }
  window.speechSynthesis.speak(utter);
}

export function startSpeechRecognition({ onResult, onError, onEnd }) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast('Trình duyệt chưa hỗ trợ nhận diện giọng nói (STT). Hãy dùng Chrome/Edge.');
    onError?.('unsupported');
    return null;
  }
  const rec = new SpeechRecognition();
  rec.lang = store.state.tts.accent === 'UK' ? 'en-GB' : 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    const transcript = e.results[0]?.[0]?.transcript || '';
    const confidence = e.results[0]?.[0]?.confidence || 0.85;
    onResult?.(transcript, confidence);
  };
  rec.onerror = (e) => onError?.(e.error);
  rec.onend = () => onEnd?.();
  rec.start();
  return rec;
}

export function renderGlobalTTSBar() {
  const bar = document.getElementById('global-tts-bar');
  if (!bar) return;
  const { accent, voiceId, speed } = store.state.tts;
  bar.innerHTML = `
    <div class="tts-group">
      <span class="muted-text">Giọng:</span>
      <button class="btn btn-xs ${accent === 'US' ? 'btn-active' : 'btn-ghost'}" data-tts-accent="US">Anh – Mỹ (US)</button>
      <button class="btn btn-xs ${accent === 'UK' ? 'btn-active' : 'btn-ghost'}" data-tts-accent="UK">Anh – Anh (UK)</button>
      <select id="global-voice-select" class="select" style="width:auto;padding:4px 8px;font-size:0.78rem;">
        ${VOICE_OPTIONS.map(
          (v) => `<option value="${v.id}" ${v.id === voiceId ? 'selected' : ''}>${v.label}</option>`
        ).join('')}
      </select>
    </div>
    <div class="tts-group">
      <span class="muted-text">Tốc độ:</span>
      ${SPEED_OPTIONS.map(
        (sp) => `<button class="btn btn-xs ${sp === speed ? 'btn-active' : 'btn-ghost'}" data-tts-speed="${sp}">${sp}x</button>`
      ).join('')}
    </div>
  `;

  bar.querySelectorAll('[data-tts-accent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.update((s) => {
        s.tts.accent = btn.dataset.ttsAccent;
      });
      renderGlobalTTSBar();
    });
  });

  bar.querySelector('#global-voice-select')?.addEventListener('change', (e) => {
    store.update((s) => {
      s.tts.voiceId = e.target.value;
    });
  });

  bar.querySelectorAll('[data-tts-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.update((s) => {
        s.tts.speed = parseFloat(btn.dataset.ttsSpeed);
      });
      renderGlobalTTSBar();
    });
  });
}

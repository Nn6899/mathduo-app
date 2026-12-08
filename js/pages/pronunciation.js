import { speakEnglish, startSpeechRecognition, showToast } from '../tts.js';
import { store } from '../store.js';

const PRACTICE_MODES = [
  { id: 'word', label: 'Luyện từ đơn', sample: 'derivative', vi: 'đạo hàm', ipa: '/dɪˈrɪvətɪv/', viApprox: 'đơ-ri-vơ-tiv' },
  { id: 'short', label: 'Luyện câu ngắn', sample: 'Find the domain of this function.', vi: 'Tìm tập xác định của hàm số này.', ipa: '/faɪnd ðə doʊˈmeɪn əv ðɪs ˈfʌŋkʃən/', viApprox: 'Phai-đ đờ đâu-mên ợp đít phăng-sần.' },
  { id: 'teach', label: 'Luyện câu giảng Toán', sample: 'Remember to add the constant of integration C.', vi: 'Nhớ cộng thêm hằng số tích phân C.', ipa: '/rɪˈmembər tu æd ðə ˈkɒnstənt əv ˌɪntɪˈɡreɪʃən siː/', viApprox: 'Ri-mem-bơ tu ét đờ con-xtần ợp in-tơ-grây-sần xi.' },
  { id: 'paragraph', label: 'Luyện đoạn giảng bài', sample: 'Today we will study the definite integral. Geometrically, it represents the signed area under the curve from a to b.', vi: 'Hôm nay chúng ta học tích phân xác định. Về hình học, nó biểu diễn diện tích đại số dưới đường cong từ a đến b.', ipa: '/təˈdeɪ wi wɪl ˈstʌdi ðə ˈdefɪnət ˈɪntɪɡrəl/', viApprox: 'Tơ-đây uy uyn x-ta-đi đờ đé-phơ-nịt in-ti-grồ.' },
  { id: 'stand', label: 'Tình huống đứng lớp', sample: 'Could someone come up to the board and sketch the graph?', vi: 'Có bạn nào lên bảng phác thảo đồ thị không?', ipa: '/kʊd ˈsʌmwʌn kʌm ʌp tə ðə bɔːrd ənd sketʃ ðə ɡræf/', viApprox: 'Cút xăm-oăn căm ắp tơ đờ bo-đ en x-két đờ gráp?' },
];

export function renderPronunciation(container) {
  let activeMode = PRACTICE_MODES[2];
  let customText = activeMode.sample;
  let mediaRecorder = null;
  let recordTimer = null;
  let seconds = 0;

  function render() {
    container.innerHTML = `
      <div class="tabs">
        ${PRACTICE_MODES.map(
          (m) => `<button class="tab-btn ${m.id === activeMode.id ? 'active' : ''}" data-mode="${m.id}">${m.label}</button>`
        ).join('')}
      </div>

      <div class="grid grid-2">
        <div class="card">
          <h2 class="section-title">Bước 1: Nghe mẫu chuẩn theo 5 tốc độ</h2>
          <label class="field-label">Nội dung luyện đọc tiếng Anh</label>
          <textarea id="pron-text" class="textarea">${customText}</textarea>
          <div class="phonetic-box">
            <div class="muted-text">Nghĩa: ${activeMode.vi}</div>
            <div class="ipa-text">${activeMode.ipa}</div>
            <div class="vi-approx">Mẹo đọc: ${activeMode.viApprox}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            ${[0.65, 0.75, 0.85, 1, 1.25]
              .map((sp) => `<button class="btn btn-sm btn-primary" data-pron-speed="${sp}">🔊 Nghe ${sp}x</button>`)
              .join('')}
          </div>
        </div>

        <div class="card">
          <h2 class="section-title">Bước 2: Ghi âm & Chấm phát âm (STT)</h2>
          <p class="muted-text">Ghi âm giọng đọc của bạn hoặc dùng nhận diện giọng nói để kiểm tra độ chính xác từng từ.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
            <button id="rec-start-btn" class="btn btn-emerald">🎙️ Bắt đầu ghi âm</button>
            <button id="rec-stop-btn" class="btn btn-amber" disabled>⏹️ Dừng ghi</button>
            <button id="stt-check-btn" class="btn btn-primary">🗣️ Nói chấm từ (STT)</button>
          </div>
          <div class="muted-text" id="rec-timer">Thời lượng ghi: ${seconds} giây</div>
          <div id="stt-result-box" style="margin-top:12px;"></div>
        </div>
      </div>

      <div class="card" style="margin-top:16px;">
        <h3 class="section-title">🎧 Bản ghi âm đã lưu (${store.state.stats.recordings.length})</h3>
        ${
          store.state.stats.recordings.length === 0
            ? '<p class="muted-text">Chưa có bản ghi âm nào. Hãy bấm "Bắt đầu ghi âm" ở trên.</p>'
            : store.state.stats.recordings
                .slice(0, 6)
                .map(
                  (r) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color);gap:10px;flex-wrap:wrap;">
                <div>
                  <div style="font-weight:600;font-size:0.88rem;">${r.text.slice(0, 60)}</div>
                  <div class="muted-text" style="font-size:0.76rem;">${r.date} • ${r.duration}s</div>
                </div>
                ${r.url ? `<audio controls src="${r.url}" style="height:32px;"></audio>` : '<span class="chip">Đã lưu lịch sử</span>'}
              </div>
            `
                )
                .join('')
        }
      </div>
    `;

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = PRACTICE_MODES.find((m) => m.id === btn.dataset.mode);
        customText = activeMode.sample;
        render();
      });
    });

    container.querySelector('#pron-text')?.addEventListener('input', (e) => {
      customText = e.target.value;
    });

    container.querySelectorAll('[data-pron-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speakEnglish(customText, parseFloat(btn.dataset.pronSpeed));
      });
    });

    const startBtn = container.querySelector('#rec-start-btn');
    const stopBtn = container.querySelector('#rec-stop-btn');
    const timerEl = container.querySelector('#rec-timer');

    startBtn?.addEventListener('click', async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
        mediaRecorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          store.update((s) => {
            s.stats.pronunciationSeconds += seconds;
            s.stats.recordings.unshift({
              text: customText,
              duration: seconds,
              date: new Date().toLocaleTimeString('vi-VN'),
              url,
            });
          });
          stream.getTracks().forEach((t) => t.stop());
          showToast('Đã lưu bản ghi âm!');
          render();
        };
        seconds = 0;
        mediaRecorder.start();
        startBtn.disabled = true;
        stopBtn.disabled = false;
        recordTimer = setInterval(() => {
          seconds += 1;
          timerEl.textContent = `Thời lượng ghi: ${seconds} giây`;
        }, 1000);
      } catch {
        showToast('Không thể truy cập micro. Vui lòng cấp quyền micro cho trình duyệt.');
      }
    });

    stopBtn?.addEventListener('click', () => {
      clearInterval(recordTimer);
      mediaRecorder?.stop();
    });

    container.querySelector('#stt-check-btn')?.addEventListener('click', () => {
      const box = container.querySelector('#stt-result-box');
      box.innerHTML = '<div class="muted-text">🎙️ Đang lắng nghe... Hãy đọc to câu tiếng Anh.</div>';
      startSpeechRecognition({
        onResult: (spoken, conf) => {
          const targetWords = customText.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
          const spokenWords = spoken.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
          const matched = targetWords.filter((w) => spokenWords.includes(w)).length;
          const score = Math.round((matched / Math.max(1, targetWords.length)) * 100);
          store.update((s) => { s.stats.pronunciationSeconds += 15; });
          box.innerHTML = `
            <div class="phonetic-box">
              <div><strong>Bạn đã nói:</strong> "${spoken}"</div>
              <div style="margin-top:6px;"><strong>Độ khớp từ vựng:</strong> <span style="color:var(--accent-emerald);font-weight:700;">${score}%</span> (Độ tin cậy: ${Math.round(conf * 100)}%)</div>
            </div>
          `;
        },
        onError: () => {
          box.innerHTML = '<div class="muted-text">⚠️ Không nhận được giọng nói, hãy thử lại.</div>';
        },
      });
    });
  }

  render();
}

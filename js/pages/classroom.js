import { CLASSROOM_CATEGORIES, CLASSROOM_PHRASES } from '../data/curriculum.js';
import { speakEnglish, copyText, startSpeechRecognition, showToast } from '../tts.js';
import { store } from '../store.js';

export function renderClassroomEnglish(container) {
  let activeCategory = 'Tất cả';
  let searchQuery = '';
  let drillIndex = 1;

  function render() {
    const drill = CLASSROOM_PHRASES[drillIndex % CLASSROOM_PHRASES.length];
    const filtered = CLASSROOM_PHRASES.filter((p) => {
      const matchCat = activeCategory === 'Tất cả' || p.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.en.toLowerCase().includes(q) || p.vi.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    container.innerHTML = `
      <!-- Random Reflex Drill -->
      <div class="card" style="margin-bottom:20px;border-color:rgba(56,189,248,0.35);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h2 class="section-title" style="margin:0;">⚡ Luyện tình huống ngẫu nhiên trên lớp</h2>
          <button id="drill-next-btn" class="btn btn-sm btn-ghost">🔀 Đổi tình huống khác</button>
        </div>
        <div class="muted-text" style="margin-bottom:8px;">
          <strong>Tình huống (${drill.category}):</strong> ${drill.title} — <em>"${drill.vi}"</em>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="drill-input" class="input" style="flex:1;min-width:220px;" placeholder="Nhập hoặc bấm Nói (STT) câu tiếng Anh của bạn..." />
          <button id="drill-stt-btn" class="btn btn-amber">🎙️ Nói (STT)</button>
          <button id="drill-check-btn" class="btn btn-primary">✅ Kiểm tra & xem gợi ý</button>
        </div>
        <div id="drill-feedback" style="margin-top:12px;"></div>
      </div>

      <!-- Search & Category Filter -->
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <input id="ce-search" class="input" style="flex:1;min-width:220px;" value="${searchQuery}" placeholder="Tìm kiếm mẫu câu (VD: integral, homework, board...)" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="chip ${activeCategory === 'Tất cả' ? 'btn-active' : ''}" data-cat="Tất cả">Tất cả nhóm (${CLASSROOM_PHRASES.length})</button>
          ${CLASSROOM_CATEGORIES.map((c) => {
            const count = CLASSROOM_PHRASES.filter((p) => p.category === c).length;
            return `<button class="chip ${activeCategory === c ? 'btn-active' : ''}" data-cat="${c}">${c} (${count})</button>`;
          }).join('')}
        </div>
      </div>

      <!-- Phrase Cards -->
      <div class="grid grid-2">
        ${filtered
          .map(
            (p) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="chip">${p.category}</span>
              <span class="muted-text" style="font-size:0.78rem;">#${p.id}</span>
            </div>
            <div style="font-weight:700;margin-bottom:6px;">${p.title}</div>
            <div style="font-size:1rem;font-weight:600;color:var(--accent-cyan);margin-bottom:4px;">"${p.en}"</div>
            <div class="muted-text" style="margin-bottom:8px;">${p.vi}</div>
            <div class="phonetic-box">
              <div class="ipa-text">${p.ipa}</div>
              <div class="vi-approx">Đọc gợi ý: ${p.viApprox}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;flex-wrap:wrap;gap:8px;">
              <div style="display:flex;gap:6px;">
                ${p.terms.map((t) => `<span class="chip chip-amber">${t}</span>`).join('')}
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-xs btn-primary" data-speak="${p.id}">🔊 Nghe đọc</button>
                <button class="btn btn-xs btn-ghost" data-copy="${p.id}">📋 Sao chép</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    container.querySelector('#drill-next-btn')?.addEventListener('click', () => {
      drillIndex = Math.floor(Math.random() * CLASSROOM_PHRASES.length);
      render();
    });

    container.querySelector('#drill-stt-btn')?.addEventListener('click', () => {
      showToast('Đang nghe giọng nói tiếng Anh...');
      startSpeechRecognition({
        onResult: (text) => {
          container.querySelector('#drill-input').value = text;
          showToast('Đã nhận diện giọng nói!');
        },
        onError: () => showToast('Không nhận được giọng nói, hãy thử lại.'),
      });
    });

    container.querySelector('#drill-check-btn')?.addEventListener('click', () => {
      const userAns = container.querySelector('#drill-input').value.trim();
      const fb = container.querySelector('#drill-feedback');
      fb.innerHTML = `
        <div class="phonetic-box">
          <div><strong>Câu gợi ý chuẩn:</strong> ${drill.en}</div>
          <div class="ipa-text">${drill.ipa}</div>
          <div class="vi-approx">Đọc gợi ý: ${drill.viApprox}</div>
          ${userAns ? `<div style="margin-top:6px;"><strong>Bạn đã nhập:</strong> ${userAns}</div>` : ''}
          <button id="drill-speak-ans" class="btn btn-xs btn-primary" style="margin-top:8px;">🔊 Nghe câu mẫu</button>
        </div>
      `;
      fb.querySelector('#drill-speak-ans')?.addEventListener('click', () => speakEnglish(drill.en));
      store.update((s) => { s.stats.classroomMinutes += 1; });
    });

    container.querySelector('#ce-search')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });

    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        render();
      });
    });

    container.querySelectorAll('[data-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = CLASSROOM_PHRASES.find((x) => x.id === parseInt(btn.dataset.speak, 10));
        if (item) speakEnglish(item.en);
      });
    });

    container.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = CLASSROOM_PHRASES.find((x) => x.id === parseInt(btn.dataset.copy, 10));
        if (item) copyText(item.en);
      });
    });
  }

  render();
}

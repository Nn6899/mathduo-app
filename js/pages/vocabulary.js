import { VOCABULARY_TERMS, MATH_TOPICS } from '../data/curriculum.js';
import { speakEnglish, showToast } from '../tts.js';
import { exportWordDoc, exportExcelCSV } from '../export.js';
import { store } from '../store.js';

export function renderVocabulary(container) {
  let query = '';
  let gradeFilter = 'Tất cả';
  let topicFilter = 'Tất cả';
  let onlyFav = false;
  let quizMode = false;
  let quizIndex = 0;
  let quizScore = 0;

  function render() {
    const favs = store.state.stats.vocabFavoriteIds;
    const learned = store.state.stats.vocabLearnedIds;

    const filtered = VOCABULARY_TERMS.filter((t) => {
      const q = query.toLowerCase();
      const matchQ = !q || t.en.toLowerCase().includes(q) || t.vi.toLowerCase().includes(q);
      const matchG = gradeFilter === 'Tất cả' || t.grade === gradeFilter;
      const matchT = topicFilter === 'Tất cả' || t.topic === topicFilter;
      const matchF = !onlyFav || favs.includes(t.id);
      return matchQ && matchG && matchT && matchF;
    });

    if (quizMode) {
      const pool = VOCABULARY_TERMS.slice(0, 8);
      if (quizIndex >= pool.length) {
        container.innerHTML = `
          <div class="card" style="text-align:center;padding:32px;">
            <h2>🎉 Hoàn thành Kiểm tra Từ vựng!</h2>
            <p style="font-size:1.3rem;font-weight:700;color:var(--accent-emerald);">Điểm của bạn: ${quizScore} / ${pool.length}</p>
            <button id="vq-back" class="btn btn-primary">Quay lại Từ điển</button>
          </div>
        `;
        container.querySelector('#vq-back')?.addEventListener('click', () => {
          quizMode = false;
          render();
        });
        return;
      }
      const qTerm = pool[quizIndex];
      const distractors = VOCABULARY_TERMS.filter((x) => x.id !== qTerm.id).slice(0, 3);
      const options = [qTerm, ...distractors].sort((a, b) => a.en.localeCompare(b.en));

      container.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span class="chip">Câu ${quizIndex + 1} / ${pool.length}</span>
            <button id="vq-exit" class="btn btn-xs btn-ghost">Thoát Quiz</button>
          </div>
          <h3>Nghĩa tiếng Việt của thuật ngữ "<span style="color:var(--accent-cyan);">${qTerm.en}</span>" là gì?</h3>
          <div class="ipa-text" style="margin-bottom:12px;">${qTerm.ipa} <button id="vq-speak" class="btn btn-xs btn-primary">🔊 Nghe</button></div>
          <div class="grid grid-2">
            ${options
              .map(
                (o) => `<button class="btn btn-ghost" style="justify-content:flex-start;padding:12px;" data-vq-opt="${o.id}">${o.vi}</button>`
              )
              .join('')}
          </div>
        </div>
      `;
      container.querySelector('#vq-exit')?.addEventListener('click', () => { quizMode = false; render(); });
      container.querySelector('#vq-speak')?.addEventListener('click', () => speakEnglish(qTerm.en));
      container.querySelectorAll('[data-vq-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = parseInt(btn.dataset.vqOpt, 10);
          if (picked === qTerm.id) {
            quizScore += 1;
            showToast('Chính xác! 🎉');
            store.update((s) => {
              if (!s.stats.vocabLearnedIds.includes(qTerm.id)) s.stats.vocabLearnedIds.push(qTerm.id);
            });
          } else {
            showToast(`Chưa đúng. Đáp án: ${qTerm.vi}`);
          }
          quizIndex += 1;
          render();
        });
      });
      return;
    }

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
          <input id="voc-search" class="input" style="flex:1;min-width:200px;" value="${query}" placeholder="Tìm thuật ngữ Anh hoặc Việt..." />
          <select id="voc-grade" class="select" style="width:auto;">
            <option value="Tất cả">Tất cả lớp</option>
            <option value="10" ${gradeFilter === '10' ? 'selected' : ''}>Lớp 10</option>
            <option value="11" ${gradeFilter === '11' ? 'selected' : ''}>Lớp 11</option>
            <option value="12" ${gradeFilter === '12' ? 'selected' : ''}>Lớp 12</option>
          </select>
          <select id="voc-topic" class="select" style="width:auto;">
            <option value="Tất cả">Tất cả chuyên đề</option>
            ${MATH_TOPICS.map((t) => `<option value="${t}" ${topicFilter === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="voc-fav-toggle" class="btn btn-sm ${onlyFav ? 'btn-active' : 'btn-ghost'}">⭐ Yêu thích (${favs.length})</button>
            <button id="voc-quiz-btn" class="btn btn-sm btn-primary">🎯 Kiểm tra ghi nhớ (Quiz)</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="voc-word-btn" class="btn btn-sm btn-ghost">📄 Xuất Word</button>
            <button id="voc-excel-btn" class="btn btn-sm btn-emerald">📊 Xuất Excel (.csv)</button>
          </div>
        </div>
      </div>

      <div class="grid grid-3">
        ${filtered
          .map((t) => {
            const isFav = favs.includes(t.id);
            const isLearned = learned.includes(t.id);
            return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="chip">Lớp ${t.grade}</span>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-xs ${isLearned ? 'btn-emerald' : 'btn-ghost'}" data-learn="${t.id}">${isLearned ? '✓ Đã học' : 'Đánh dấu học'}</button>
                <button class="btn btn-xs ${isFav ? 'btn-amber' : 'btn-ghost'}" data-fav="${t.id}">⭐</button>
              </div>
            </div>
            <div style="font-size:1.1rem;font-weight:800;color:var(--accent-cyan);">${t.en}</div>
            <div style="font-weight:600;margin:2px 0 6px;">${t.vi}</div>
            <div class="phonetic-box">
              <div class="ipa-text">${t.ipa}</div>
              <div class="vi-approx">Đọc: ${t.viApprox}</div>
            </div>
            <div style="font-size:0.83rem;margin:6px 0;">
              <strong>Ví dụ:</strong> ${t.exEn}<br/>
              <span class="muted-text">${t.exVi}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
              <span class="muted-text" style="font-size:0.75rem;">${t.note}</span>
              <button class="btn btn-xs btn-primary" data-speak-term="${t.id}">🔊 Nghe</button>
            </div>
          </div>
        `;
          })
          .join('')}
      </div>
    `;

    container.querySelector('#voc-search')?.addEventListener('input', (e) => { query = e.target.value; render(); });
    container.querySelector('#voc-grade')?.addEventListener('change', (e) => { gradeFilter = e.target.value; render(); });
    container.querySelector('#voc-topic')?.addEventListener('change', (e) => { topicFilter = e.target.value; render(); });
    container.querySelector('#voc-fav-toggle')?.addEventListener('click', () => { onlyFav = !onlyFav; render(); });
    container.querySelector('#voc-quiz-btn')?.addEventListener('click', () => { quizMode = true; quizIndex = 0; quizScore = 0; render(); });

    container.querySelectorAll('[data-speak-term]').forEach((b) => {
      b.addEventListener('click', () => {
        const term = VOCABULARY_TERMS.find((x) => x.id === parseInt(b.dataset.speakTerm, 10));
        if (term) speakEnglish(`${term.en}. ${term.exEn}`);
      });
    });

    container.querySelectorAll('[data-fav]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = parseInt(b.dataset.fav, 10);
        store.update((s) => {
          const i = s.stats.vocabFavoriteIds.indexOf(id);
          if (i >= 0) s.stats.vocabFavoriteIds.splice(i, 1);
          else s.stats.vocabFavoriteIds.push(id);
        });
        render();
      });
    });

    container.querySelectorAll('[data-learn]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = parseInt(b.dataset.learn, 10);
        store.update((s) => {
          if (!s.stats.vocabLearnedIds.includes(id)) s.stats.vocabLearnedIds.push(id);
        });
        render();
      });
    });

    container.querySelector('#voc-word-btn')?.addEventListener('click', () => {
      const html = `<table><tr><th>Thuật ngữ</th><th>Nghĩa</th><th>IPA</th><th>Ví dụ</th></tr>${filtered
        .map((t) => `<tr><td>${t.en}</td><td>${t.vi}</td><td>${t.ipa}</td><td>${t.exEn}</td></tr>`)
        .join('')}</table>`;
      exportWordDoc('Tu_dien_Toan_THPT.docx', 'Từ điển Thuật ngữ Toán GDPT 2018', html);
    });

    container.querySelector('#voc-excel-btn')?.addEventListener('click', () => {
      exportExcelCSV(
        'Tu_dien_Toan_THPT.csv',
        ['English', 'Vietnamese', 'IPA', 'Grade', 'Topic', 'Example'],
        filtered.map((t) => [t.en, t.vi, t.ipa, t.grade, t.topic, t.exEn])
      );
    });
  }

  render();
}

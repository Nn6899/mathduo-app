import { LEARNING_MILESTONES, DIAGNOSTIC_QUIZ } from '../data/curriculum.js';
import { store } from '../store.js';
import { showToast } from '../tts.js';

export function renderLearning(container) {
  function render() {
    const completed = store.state.stats.learningCompletedMilestones;
    const score = store.state.stats.diagnosticScore;

    container.innerHTML = `
      <div class="card" style="margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="section-title" style="margin:0;">🎯 Lộ trình Tự học Tiếng Anh Chuyên ngành (12 Tuần)</h2>
            <p class="muted-text" style="margin:4px 0 0;">Hoàn thành ${completed.length} / ${LEARNING_MILESTONES.length} giai đoạn</p>
          </div>
          <span class="chip chip-emerald">${Math.round((completed.length / LEARNING_MILESTONES.length) * 100)}% hoàn thành</span>
        </div>
      </div>

      <div class="grid grid-2" style="margin-bottom:20px;">
        ${LEARNING_MILESTONES.map((m) => {
          const done = completed.includes(m.id);
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="chip ${done ? 'chip-emerald' : ''}">${m.weeks}</span>
                <button class="btn btn-xs ${done ? 'btn-emerald' : 'btn-ghost'}" data-toggle-ms="${m.id}">
                  ${done ? '✓ Đã hoàn thành' : 'Đánh dấu xong'}
                </button>
              </div>
              <h3 style="margin:4px 0;">${m.title}</h3>
              <p class="muted-text" style="font-size:0.85rem;margin-bottom:10px;">${m.target}</p>
              <a href="${m.route}" class="btn btn-xs btn-primary">Mở phân hệ thực hành →</a>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <h2 class="section-title">📝 Kiểm tra định kỳ năng lực Tiếng Anh Toán học (6 câu)</h2>
        ${score !== null ? `<div class="phonetic-box" style="margin-bottom:12px;"><strong>Kết quả gần nhất:</strong> ${score} / ${DIAGNOSTIC_QUIZ.length} câu đúng</div>` : ''}
        <form id="diag-form">
          ${DIAGNOSTIC_QUIZ.map(
            (item, idx) => `
            <div style="margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border-color);">
              <div style="font-weight:600;margin-bottom:6px;">Câu ${idx + 1}: ${item.q}</div>
              <div class="grid grid-2" style="gap:6px;">
                ${item.opts
                  .map(
                    (o, oi) => `
                  <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem;">
                    <input type="radio" name="q_${idx}" value="${oi}" required />
                    <span>${o}</span>
                  </label>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
          ).join('')}
          <button type="submit" class="btn btn-primary">✅ Chấm điểm & Lưu kết quả</button>
        </form>
      </div>
    `;

    container.querySelectorAll('[data-toggle-ms]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.toggleMs;
        store.update((s) => {
          const i = s.stats.learningCompletedMilestones.indexOf(id);
          if (i >= 0) s.stats.learningCompletedMilestones.splice(i, 1);
          else s.stats.learningCompletedMilestones.push(id);
        });
        render();
      });
    });

    container.querySelector('#diag-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      let sCount = 0;
      DIAGNOSTIC_QUIZ.forEach((item, idx) => {
        if (parseInt(fd.get(`q_${idx}`), 10) === item.ans) sCount += 1;
      });
      store.update((s) => { s.stats.diagnosticScore = sCount; });
      showToast(`Bạn đạt ${sCount} / ${DIAGNOSTIC_QUIZ.length} điểm!`);
      render();
    });
  }

  render();
}

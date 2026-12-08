import { MATH_TOPICS, TEXTBOOKS } from '../data/curriculum.js';
import { callAI, hasActiveAIKey, runMathQA, renderMathQABanner } from '../ai.js';
import { speakEnglish, showToast } from '../tts.js';
import { exportWordDoc, exportPDF } from '../export.js';
import { store } from '../store.js';

function buildFallbackQuestions(count, topic, grade, qtype) {
  const bank = [
    {
      stemEn: `Evaluate the definite integral I = \\int_{0}^{1} 3x^2\\,dx.`,
      stemVi: `Tính tích phân xác định I = \\int_{0}^{1} 3x^2\\,dx.`,
      options: ['A. 1', 'B. 2', 'C. 3', 'D. 0'],
      answer: 'A. 1',
      solEn: 'An antiderivative of 3x² is x³. Evaluating from 0 to 1 gives 1³ - 0³ = 1.',
      solVi: 'Nguyên hàm của 3x² là x³. Thay cận từ 0 đến 1 ta được 1³ - 0³ = 1.',
    },
    {
      stemEn: `Find the derivative of f(x) = x^3 - 4x + 5 at x = 2.`,
      stemVi: `Tính đạo hàm của hàm số f(x) = x^3 - 4x + 5 tại x = 2.`,
      options: ['A. 8', 'B. 12', 'C. 4', 'D. 10'],
      answer: 'A. 8',
      solEn: 'f\'(x) = 3x² - 4, so f\'(2) = 3(4) - 4 = 8.',
      solVi: 'f\'(x) = 3x² - 4, suy ra f\'(2) = 3(4) - 4 = 8.',
    },
    {
      stemEn: `Determine the domain of y = \\log_2(x - 3).`,
      stemVi: `Tìm tập xác định của hàm số y = \\log_2(x - 3).`,
      options: ['A. (3, +∞)', 'B. [3, +∞)', 'C. (-∞, 3)', 'D. ℝ \\ {3}'],
      answer: 'A. (3, +∞)',
      solEn: 'The argument of the logarithm must be strictly positive: x - 3 > 0 ⇔ x > 3.',
      solVi: 'Biểu thức trong lôgarit phải dương: x - 3 > 0 ⇔ x > 3.',
    },
  ];
  const list = [];
  for (let i = 0; i < count; i++) {
    const base = bank[i % bank.length];
    list.push({ ...base, id: i + 1, type: qtype, topic, grade });
  }
  return list;
}

export function renderWorksheet(container) {
  let questions = [];
  let showAnswers = true;

  container.innerHTML = `
    <div class="card" style="margin-bottom:20px;">
      <div class="grid grid-3">
        <div>
          <label class="field-label">Loại tài liệu</label>
          <select id="ws-mode" class="select">
            <option>Phiếu bài tập</option>
            <option>Đề kiểm tra</option>
          </select>
        </div>
        <div>
          <label class="field-label">Khối lớp</label>
          <select id="ws-grade" class="select">
            <option value="10">Lớp 10</option>
            <option value="11">Lớp 11</option>
            <option value="12" selected>Lớp 12</option>
          </select>
        </div>
        <div>
          <label class="field-label">Bộ sách</label>
          <select id="ws-textbook" class="select">
            ${TEXTBOOKS.map((t) => `<option>${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Chuyên đề</label>
          <select id="ws-topic" class="select">
            ${MATH_TOPICS.map((t) => `<option>${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Số câu hỏi (1–20)</label>
          <input id="ws-count" class="input" type="number" value="4" min="1" max="20" />
        </div>
        <div>
          <label class="field-label">Dạng câu hỏi chính</label>
          <select id="ws-qtype" class="select">
            <option>Trắc nghiệm nhiều lựa chọn</option>
            <option>Trắc nghiệm đúng / sai</option>
            <option>Trả lời ngắn</option>
            <option>Tự luận</option>
          </select>
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
        <button id="ws-gen-btn" class="btn btn-primary">✨ Tạo đề / phiếu bài tập</button>
        <button id="ws-toggle-ans" class="btn btn-ghost">👁️ Ẩn/Hiện đáp án</button>
      </div>
    </div>

    <div id="ws-output"></div>
  `;

  function renderOutput() {
    const out = container.querySelector('#ws-output');
    if (questions.length === 0) {
      out.innerHTML = '';
      return;
    }
    const mode = container.querySelector('#ws-mode').value;
    const grade = container.querySelector('#ws-grade').value;
    const topic = container.querySelector('#ws-topic').value;
    const qa = runMathQA(JSON.stringify(questions), { grade });

    out.innerHTML = `
      ${renderMathQABanner(qa)}
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h3 style="margin:0;">${mode} — ${topic} (Lớp ${grade})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button id="ws-save-btn" class="btn btn-sm btn-emerald">💾 Lưu Thư viện</button>
            <button id="ws-word-btn" class="btn btn-sm btn-primary">📄 Xuất Word</button>
            <button id="ws-pdf-btn" class="btn btn-sm btn-ghost">🖨️ Xuất PDF (A4)</button>
          </div>
        </div>

        ${questions
          .map(
            (q, idx) => `
          <div style="padding:14px;border:1px solid var(--border-color);border-radius:12px;margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>Question ${idx + 1} (${q.type})</strong>
              <button class="btn btn-xs btn-primary no-print" data-speak-q="${idx}">🔊 Nghe đọc đề</button>
            </div>
            <div style="font-weight:600;color:var(--accent-cyan);">${q.stemEn}</div>
            <div class="muted-text" style="margin:4px 0 8px;">${q.stemVi}</div>
            ${
              q.options && q.options.length > 0
                ? `<div class="grid grid-2" style="gap:6px;margin-bottom:8px;">${q.options.map((o) => `<div>${o}</div>`).join('')}</div>`
                : ''
            }
            ${
              showAnswers
                ? `
              <div class="phonetic-box">
                <div><strong>Đáp án:</strong> ${q.answer}</div>
                <div style="font-size:0.83rem;margin-top:4px;"><strong>Solution (EN):</strong> ${q.solEn}</div>
                <div class="muted-text" style="font-size:0.83rem;"><strong>Lời giải (VI):</strong> ${q.solVi}</div>
              </div>
            `
                : ''
            }
          </div>
        `
          )
          .join('')}
      </div>
    `;

    out.querySelectorAll('[data-speak-q]').forEach((b) => {
      b.addEventListener('click', () => speakEnglish(questions[parseInt(b.dataset.speakQ, 10)].stemEn));
    });

    out.querySelector('#ws-save-btn')?.addEventListener('click', () => {
      store.saveToLibrary({
        id: 'ws-' + Date.now(),
        type: mode === 'Đề kiểm tra' ? 'Đề kiểm tra' : 'Bài tập',
        title: `${mode}: ${topic}`,
        grade,
        topic,
        textbook: container.querySelector('#ws-textbook').value,
        shared: false,
        createdAt: new Date().toISOString(),
        content: questions,
      });
      showToast('Đã lưu vào Thư viện!');
    });

    out.querySelector('#ws-word-btn')?.addEventListener('click', () => {
      const html = questions
        .map(
          (q, i) => `
        <p><strong>Question ${i + 1}:</strong> ${q.stemEn}<br/><em>${q.stemVi}</em></p>
        ${q.options ? `<p>${q.options.join(' &nbsp;&nbsp; ')}</p>` : ''}
        ${showAnswers ? `<p><strong>Answer:</strong> ${q.answer}<br/>${q.solEn}</p>` : ''}
      `
        )
        .join('');
      exportWordDoc(`De_bai_tap_Lop_${grade}.docx`, `${mode} - ${topic}`, html);
    });

    out.querySelector('#ws-pdf-btn')?.addEventListener('click', exportPDF);
  }

  container.querySelector('#ws-gen-btn')?.addEventListener('click', async () => {
    const count = Math.min(20, Math.max(1, parseInt(container.querySelector('#ws-count').value, 10) || 4));
    const topic = container.querySelector('#ws-topic').value;
    const grade = container.querySelector('#ws-grade').value;
    const qtype = container.querySelector('#ws-qtype').value;

    if (hasActiveAIKey()) {
      container.querySelector('#ws-output').innerHTML = '<div class="card muted-text">⏳ Đang tạo bộ câu hỏi song ngữ bằng AI...</div>';
      try {
        const raw = await callAI({
          systemPrompt: 'Tạo đề Toán THPT song ngữ Anh-Việt. Trả về JSON array: [{ stemEn, stemVi, options, answer, solEn, solVi }].',
          userPrompt: `Tạo ${count} câu dạng ${qtype}, Lớp ${grade}, Chuyên đề ${topic}.`,
          jsonMode: true,
        });
        questions = JSON.parse(raw).map((q, i) => ({ ...q, id: i + 1, type: qtype, topic, grade }));
        renderOutput();
        return;
      } catch { /* fallback */ }
    }
    questions = buildFallbackQuestions(count, topic, grade, qtype);
    renderOutput();
    showToast(`Đã tạo ${count} câu hỏi song ngữ!`);
  });

  container.querySelector('#ws-toggle-ans')?.addEventListener('click', () => {
    showAnswers = !showAnswers;
    renderOutput();
  });
}

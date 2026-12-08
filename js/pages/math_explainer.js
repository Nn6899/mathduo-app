import { MATH_TOPICS } from '../data/curriculum.js';
import { callAI, hasActiveAIKey, runMathQA, renderMathQABanner } from '../ai.js';
import { speakEnglish, copyText, showToast } from '../tts.js';

const SAMPLE_PROMPTS = [
  'Giải thích ý nghĩa hình học của tích phân xác định',
  'Tại sao đạo hàm bằng 0 tại điểm cực trị?',
  'Phân biệt hoán vị, chỉnh hợp và tổ hợp',
  'Ý nghĩa của vectơ pháp tuyến mặt phẳng trong Oxyz',
];

function buildFallbackLevels(prompt) {
  return [
    {
      level: 'Mức 1: Tiếng Anh đơn giản (Dễ nói trên lớp)',
      en: `To understand "${prompt}", think of it step by step with a simple picture and clear numbers.`,
      vi: `Để hiểu "${prompt}", hãy hình dung từng bước bằng hình ảnh trực quan và các con số đơn giản.`,
      exampleEn: 'For example, if f(x) = 2x on [0, 2], the area under the line is a triangle of area 4.',
      exampleVi: 'Ví dụ, với f(x) = 2x trên [0, 2], diện tích dưới đường thẳng là một tam giác có diện tích bằng 4.',
      checkQ: 'What shape is formed under y = 2x on [0, 2]?',
      checkA: 'A right triangle (Một tam giác vuông).',
    },
    {
      level: 'Mức 2: Tiếng Anh chuẩn sách giáo khoa',
      en: `In high school mathematics, ${prompt} connects algebraic formulas with geometric meaning under well-defined conditions.`,
      vi: `Trong Toán THPT, nội dung này kết nối công thức đại số với ý nghĩa hình học dưới các điều kiện xác định rõ ràng.`,
      exampleEn: 'Let f be continuous on [a, b]. Then the definite integral measures the net signed area.',
      exampleVi: 'Cho f liên tục trên [a, b]. Khi đó tích phân xác định đo diện tích đại số có dấu.',
      checkQ: 'What condition on f(x) guarantees integrability on [a, b]?',
      checkA: 'Continuity on [a, b] (Tính liên tục trên [a, b]).',
    },
    {
      level: 'Mức 3: Tiếng Anh học thuật (Academic)',
      en: `Formally, this concept arises as the limit of Riemann sums or local linear approximations in real analysis.`,
      vi: `Về mặt chặt chẽ học thuật, khái niệm này xuất phát từ giới hạn tổng Riemann hoặc xấp xỉ tuyến tính địa phương trong giải tích thực.`,
      exampleEn: 'By the Fundamental Theorem of Calculus, differentiation and integration are inverse operations.',
      exampleVi: 'Theo Định lý Cơ bản của Giải tích, phép lấy đạo hàm và phép lấy tích phân là hai phép toán ngược nhau.',
      checkQ: 'Which theorem links antiderivatives and definite integrals?',
      checkA: 'The Fundamental Theorem of Calculus.',
    },
  ];
}

export function renderMathExplainer(container) {
  let levels = null;

  container.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <h2 class="section-title">💡 Chọn nhanh câu hỏi mẫu</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        ${SAMPLE_PROMPTS.map((p) => `<button class="chip" data-sprompt="${p}">${p}</button>`).join('')}
      </div>
      <div class="grid grid-2">
        <div>
          <label class="field-label">Khối lớp</label>
          <select id="me-grade" class="select">
            <option value="10">Lớp 10</option>
            <option value="11">Lớp 11</option>
            <option value="12" selected>Lớp 12</option>
          </select>
        </div>
        <div>
          <label class="field-label">Chuyên đề</label>
          <select id="me-topic" class="select">
            ${MATH_TOPICS.map((t) => `<option value="${t}">${t}</option>`).join('')}
          </select>
        </div>
      </div>
      <label class="field-label">Kiến thức cần diễn giải</label>
      <textarea id="me-prompt" class="textarea">${SAMPLE_PROMPTS[0]}</textarea>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
        <button id="me-ai-btn" class="btn btn-primary">✨ Diễn giải 3 mức bằng AI</button>
        <button id="me-tpl-btn" class="btn btn-emerald">📋 Xem mẫu biên soạn sẵn</button>
      </div>
    </div>
    <div id="me-output"></div>
  `;

  function renderResult() {
    const out = container.querySelector('#me-output');
    if (!levels) return;
    const qa = runMathQA(JSON.stringify(levels), { grade: container.querySelector('#me-grade').value });
    out.innerHTML = `
      ${renderMathQABanner(qa)}
      <div class="grid grid-3">
        ${levels
          .map(
            (lv, idx) => `
          <div class="card">
            <span class="chip ${idx === 0 ? 'chip-emerald' : idx === 1 ? '' : 'chip-purple'}">${lv.level}</span>
            <p style="font-weight:600;margin:10px 0 6px;">${lv.en}</p>
            <p class="muted-text" style="font-size:0.84rem;">${lv.vi}</p>
            <div class="phonetic-box">
              <div><strong>Ví dụ:</strong> ${lv.exampleEn}</div>
              <div class="muted-text" style="font-size:0.8rem;">${lv.exampleVi}</div>
            </div>
            <div style="font-size:0.83rem;margin-top:8px;">
              <strong>❓ Kiểm tra hiểu bài:</strong> ${lv.checkQ}<br/>
              <span class="muted-text">Đáp án: ${lv.checkA}</span>
            </div>
            <div style="display:flex;gap:6px;margin-top:12px;">
              <button class="btn btn-xs btn-primary" data-speak-lv="${idx}">🔊 Nghe đọc</button>
              <button class="btn btn-xs btn-ghost" data-copy-lv="${idx}">📋 Sao chép</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
    out.querySelectorAll('[data-speak-lv]').forEach((b) => {
      b.addEventListener('click', () => speakEnglish(levels[parseInt(b.dataset.speakLv, 10)].en));
    });
    out.querySelectorAll('[data-copy-lv]').forEach((b) => {
      b.addEventListener('click', () => copyText(levels[parseInt(b.dataset.copyLv, 10)].en));
    });
  }

  container.querySelectorAll('[data-sprompt]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelector('#me-prompt').value = b.dataset.sprompt;
    });
  });

  container.querySelector('#me-tpl-btn')?.addEventListener('click', () => {
    levels = buildFallbackLevels(container.querySelector('#me-prompt').value.trim());
    renderResult();
    showToast('Đã tạo diễn giải 3 mức độ!');
  });

  container.querySelector('#me-ai-btn')?.addEventListener('click', async () => {
    const prompt = container.querySelector('#me-prompt').value.trim();
    const out = container.querySelector('#me-output');
    out.innerHTML = '<div class="card muted-text">⏳ Đang diễn giải 3 mức độ bằng AI...</div>';
    if (hasActiveAIKey()) {
      try {
        const raw = await callAI({
          systemPrompt: 'Diễn giải kiến thức Toán THPT theo 3 mức tiếng Anh. Trả về JSON array 3 phần tử: [{ level, en, vi, exampleEn, exampleVi, checkQ, checkA }].',
          userPrompt: prompt,
          jsonMode: true,
        });
        levels = JSON.parse(raw);
        renderResult();
        return;
      } catch { /* fallback */ }
    }
    levels = buildFallbackLevels(prompt);
    renderResult();
    showToast('Đã tạo diễn giải 3 mức (chế độ mẫu chuẩn).');
  });
}

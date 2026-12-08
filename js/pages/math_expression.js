import { MATH_EXPRESSION_PRESETS, deterministicReadLatex } from '../data/curriculum.js';
import { speakEnglish, copyText, showToast } from '../tts.js';
import { callAI, hasActiveAIKey } from '../ai.js';
import { store } from '../store.js';

const QUICK_INSERTS = [
  ['+ Phân số a/b', '\\frac{a}{b}'],
  ['+ x²', 'x^2'],
  ['+ Lũy thừa a^n', 'a^n'],
  ['+ Chỉ số x_i', 'x_i'],
  ['+ Căn bậc 2', '\\sqrt{x}'],
  ['+ Căn bậc n', '\\sqrt[n]{x}'],
  ['+ Tích phân', '\\int_{a}^{b} f(x)\\,dx'],
  ['+ Đạo hàm dy/dx', '\\frac{dy}{dx}'],
  ['+ Giới hạn lim', '\\lim_{x \\to 0}'],
  ['+ Tổng Sigma', '\\sum_{i=1}^{n} a_i'],
  ['+ Vectơ u', '\\vec{u}'],
  ['+ Vuông góc ⊥', '\\perp'],
  ['+ Song song ∥', '\\parallel'],
  ['+ Tam giác △', '\\triangle ABC'],
];

export function renderMathExpression(container) {
  let latex = MATH_EXPRESSION_PRESETS[0].latex;
  let contextText = MATH_EXPRESSION_PRESETS[0].context;

  function renderKatexPreview() {
    const previewEl = container.querySelector('#katex-preview');
    const statusEl = container.querySelector('#katex-status');
    if (!previewEl) return;
    if (typeof window.katex !== 'undefined') {
      try {
        window.katex.render(latex, previewEl, { displayMode: true, throwOnError: true });
        statusEl.innerHTML = '<span style="color:var(--accent-emerald);">● LaTeX hợp lệ</span>';
      } catch (err) {
        previewEl.textContent = latex;
        statusEl.innerHTML = `<span style="color:var(--accent-rose);">● Lỗi cú pháp: ${err.message}</span>`;
      }
    } else {
      previewEl.textContent = latex;
    }

    const reading = deterministicReadLatex(latex);
    container.querySelector('#expr-english').textContent = reading.english;
    container.querySelector('#expr-paused').textContent = reading.paused;
    container.querySelector('#expr-ipa').textContent = reading.ipa;
    container.querySelector('#expr-vi-approx').textContent = reading.viApprox;
  }

  container.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <h2 class="section-title">📐 12 Nhóm công thức chuẩn GDPT 2018</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${MATH_EXPRESSION_PRESETS.map(
          (p, i) => `<button class="chip" data-preset="${i}">${p.name}</button>`
        ).join('')}
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <h3 class="section-title" style="margin:0;">Soạn thảo LaTeX</h3>
          <span id="katex-status" style="font-size:0.8rem;"></span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          ${QUICK_INSERTS.map(
            ([label, snippet]) => `<button class="btn btn-xs btn-ghost" data-insert="${snippet.replace(/"/g, '&quot;')}">${label}</button>`
          ).join('')}
        </div>
        <textarea id="latex-input" class="textarea mono">${latex}</textarea>
        <label class="field-label">Ngữ cảnh bài học</label>
        <input id="expr-context" class="input" value="${contextText}" />
        <div id="katex-preview" style="margin-top:14px;padding:18px;background:var(--bg-subtle);border:1px solid var(--border-color);border-radius:12px;min-height:80px;display:grid;place-items:center;overflow-x:auto;"></div>
      </div>

      <div class="card">
        <h3 class="section-title">🔊 Cách đọc Tiếng Anh & Nhịp ngắt</h3>
        <div class="phonetic-box">
          <div style="font-weight:700;font-size:1.05rem;" id="expr-english"></div>
          <div style="margin-top:8px;"><strong>Nhịp ngắt khi đọc:</strong> <span id="expr-paused" style="color:var(--accent-cyan);"></span></div>
          <div class="ipa-text" style="margin-top:6px;" id="expr-ipa"></div>
          <div class="vi-approx" style="margin-top:4px;" id="expr-vi-approx"></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button id="expr-speak-btn" class="btn btn-primary">🔊 Nghe đọc</button>
          <button id="expr-copy-btn" class="btn btn-ghost">📋 Sao chép câu đọc</button>
          <button id="expr-ai-btn" class="btn btn-emerald">✨ Phân tích từng ký hiệu (AI)</button>
        </div>
        <div id="expr-ai-box" style="margin-top:14px;"></div>
      </div>
    </div>
  `;

  renderKatexPreview();

  const latexEl = container.querySelector('#latex-input');
  latexEl.addEventListener('input', () => {
    latex = latexEl.value;
    renderKatexPreview();
  });

  container.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = MATH_EXPRESSION_PRESETS[parseInt(btn.dataset.preset, 10)];
      latex = p.latex;
      contextText = p.context;
      latexEl.value = latex;
      container.querySelector('#expr-context').value = contextText;
      renderKatexPreview();
      store.update((s) => { s.stats.mathExpressionMinutes += 1; });
    });
  });

  container.querySelectorAll('[data-insert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      latexEl.value += ' ' + btn.dataset.insert;
      latex = latexEl.value;
      renderKatexPreview();
    });
  });

  container.querySelector('#expr-speak-btn')?.addEventListener('click', () => {
    speakEnglish(container.querySelector('#expr-english').textContent);
  });

  container.querySelector('#expr-copy-btn')?.addEventListener('click', () => {
    copyText(container.querySelector('#expr-english').textContent);
  });

  container.querySelector('#expr-ai-btn')?.addEventListener('click', async () => {
    const box = container.querySelector('#expr-ai-box');
    box.innerHTML = '<div class="muted-text">⏳ Đang phân tích từng ký hiệu...</div>';
    if (hasActiveAIKey()) {
      try {
        const text = await callAI({
          systemPrompt: 'Phân tích ngắn gọn từng ký hiệu trong công thức LaTeX sang tiếng Anh và tiếng Việt cho giáo viên Toán THPT.',
          userPrompt: `Công thức: ${latex}. Ngữ cảnh: ${contextText}`,
        });
        box.innerHTML = `<div class="phonetic-box" style="white-space:pre-wrap;">${text}</div>`;
        return;
      } catch { /* fallback below */ }
    }
    const r = deterministicReadLatex(latex);
    box.innerHTML = `
      <div class="phonetic-box">
        <strong>Phân tích nhanh (Offline):</strong>
        <ul style="margin:6px 0 0 18px;padding:0;">
          <li>Ngữ cảnh: ${contextText}</li>
          <li>Câu đọc chuẩn: <em>${r.english}</em></li>
          <li>Mẹo sư phạm: Ngắt hơi nhẹ tại các dấu <code>/</code> trong nhịp đọc để học sinh theo kịp.</li>
        </ul>
      </div>
    `;
    showToast('Đã phân tích công thức!');
  });
}

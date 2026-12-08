import { callAI, hasActiveAIKey } from '../ai.js';
import { speakEnglish, startSpeechRecognition, showToast } from '../tts.js';

const ROLES = [
  { id: 'student', label: 'Giáo viên – Học sinh', openerEn: 'Teacher, why do we need to check x > 0 before taking the logarithm?', openerVi: 'Thưa thầy/cô, tại sao ta phải kiểm tra x > 0 trước khi lấy lôgarit ạ?' },
  { id: 'colleague', label: 'Giáo viên – Đồng nghiệp', openerEn: 'Hi colleague! How do you explain the chain rule simply in English?', openerVi: 'Chào đồng nghiệp! Bạn giải thích quy tắc đạo hàm hàm hợp bằng tiếng Anh thế nào cho dễ hiểu?' },
  { id: 'examiner', label: 'Giáo viên – Giám khảo', openerEn: 'Good morning. Could you briefly present the objectives of your Grade 12 integral lesson?', openerVi: 'Chào thầy/cô. Thầy/cô hãy trình bày ngắn gọn mục tiêu bài giảng tích phân lớp 12?' },
];

export function renderConversation(container) {
  let activeRole = ROLES[0];
  let messages = [{ role: 'ai', en: activeRole.openerEn, vi: activeRole.openerVi }];

  function render() {
    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${ROLES.map((r) => `<button class="btn btn-sm ${r.id === activeRole.id ? 'btn-active' : 'btn-ghost'}" data-role="${r.id}">${r.label}</button>`).join('')}
          </div>
          <button id="conv-reset" class="btn btn-xs btn-ghost">🔄 Bắt đầu hội thoại mới</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;min-height:280px;max-height:460px;overflow-y:auto;" id="conv-chat">
        ${messages
          .map(
            (m, i) => `
          <div style="margin-bottom:12px;padding:12px;border-radius:12px;background:${m.role === 'ai' ? 'rgba(56,189,248,0.1)' : 'rgba(16,185,129,0.1)'};border:1px solid var(--border-color);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong>${m.role === 'ai' ? `🤖 ${activeRole.label.split('–')[1]?.trim() || 'AI'}` : '👨‍🏫 Bạn (Giáo viên)'}</strong>
              <button class="btn btn-xs btn-primary" data-speak-msg="${i}">🔊 Nghe</button>
            </div>
            <div>${m.en}</div>
            ${m.vi ? `<div class="muted-text" style="font-size:0.82rem;margin-top:4px;">${m.vi}</div>` : ''}
          </div>
        `
          )
          .join('')}
      </div>

      <div class="card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="conv-input" class="input" style="flex:1;min-width:220px;" placeholder="Nhập câu trả lời bằng tiếng Anh..." />
          <button id="conv-stt" class="btn btn-amber">🎙️ Nói</button>
          <button id="conv-send" class="btn btn-primary">📤 Gửi lượt nói</button>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-role]').forEach((b) => {
      b.addEventListener('click', () => {
        activeRole = ROLES.find((r) => r.id === b.dataset.role);
        messages = [{ role: 'ai', en: activeRole.openerEn, vi: activeRole.openerVi }];
        render();
      });
    });

    container.querySelector('#conv-reset')?.addEventListener('click', () => {
      messages = [{ role: 'ai', en: activeRole.openerEn, vi: activeRole.openerVi }];
      render();
    });

    container.querySelectorAll('[data-speak-msg]').forEach((b) => {
      b.addEventListener('click', () => speakEnglish(messages[parseInt(b.dataset.speakMsg, 10)].en));
    });

    container.querySelector('#conv-stt')?.addEventListener('click', () => {
      startSpeechRecognition({
        onResult: (text) => { container.querySelector('#conv-input').value = text; },
        onError: () => showToast('Không nhận được giọng nói.'),
      });
    });

    async function sendTurn() {
      const inp = container.querySelector('#conv-input');
      const text = inp.value.trim();
      if (!text) return;
      messages.push({ role: 'user', en: text });
      inp.value = '';
      render();

      let replyEn = 'That is a very clear explanation! Could you give one quick example on the board?';
      let replyVi = 'Giải thích rất rõ ràng! Thầy/cô có thể cho thêm một ví dụ nhanh trên bảng không?';

      if (hasActiveAIKey()) {
        try {
          const raw = await callAI({
            systemPrompt: `Bạn đang đóng vai trong tình huống ${activeRole.label} dạy Toán THPT. Trả lời ngắn gọn bằng JSON: { "en": "...", "vi": "..." }`,
            userPrompt: text,
            jsonMode: true,
          });
          const parsed = JSON.parse(raw);
          replyEn = parsed.en || replyEn;
          replyVi = parsed.vi || replyVi;
        } catch { /* fallback */ }
      }
      messages.push({ role: 'ai', en: replyEn, vi: replyVi });
      render();
    }

    container.querySelector('#conv-send')?.addEventListener('click', sendTurn);
    container.querySelector('#conv-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendTurn();
    });
  }

  render();
}

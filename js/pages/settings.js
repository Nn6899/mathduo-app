import { store } from '../store.js';
import { TEXTBOOKS } from '../data/curriculum.js';
import { showToast } from '../tts.js';
import { callAI } from '../ai.js';

export function renderSettings(container) {
  const s = store.state;
  container.innerHTML = `
    <div class="grid grid-2">
      <div class="card">
        <h2 class="section-title">👤 Hồ sơ Giáo viên mặc định</h2>
        <label class="field-label">Tên hiển thị</label>
        <input id="set-name" class="input" value="${s.profile.name}" />
        <label class="field-label">Khối lớp mặc định</label>
        <select id="set-grade" class="select">
          <option value="10" ${s.profile.defaultGrade === '10' ? 'selected' : ''}>Lớp 10</option>
          <option value="11" ${s.profile.defaultGrade === '11' ? 'selected' : ''}>Lớp 11</option>
          <option value="12" ${s.profile.defaultGrade === '12' ? 'selected' : ''}>Lớp 12</option>
        </select>
        <label class="field-label">Bộ sách giáo khoa</label>
        <select id="set-textbook" class="select">
          ${TEXTBOOKS.map((t) => `<option value="${t}" ${s.profile.defaultTextbook === t ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
        <label class="field-label">Năm học</label>
        <input id="set-year" class="input" value="${s.profile.schoolYear}" />
        <button id="save-profile-btn" class="btn btn-primary" style="margin-top:14px;">💾 Lưu hồ sơ</button>
      </div>

      <div class="card">
        <h2 class="section-title">🤖 Cấu hình AI Provider (Tùy chọn)</h2>
        <p class="muted-text" style="margin-top:0;">Ứng dụng chạy tốt ngay cả khi không có API Key (dùng bộ mẫu chuẩn GDPT 2018). Nhập key nếu muốn AI sinh nội dung tùy biến.</p>
        <label class="field-label">Nhà cung cấp AI ưu tiên</label>
        <select id="set-provider" class="select">
          <option value="gemini" ${s.aiConfig.provider === 'gemini' ? 'selected' : ''}>Google Gemini API</option>
          <option value="openai" ${s.aiConfig.provider === 'openai' ? 'selected' : ''}>OpenAI (GPT)</option>
          <option value="deepseek" ${s.aiConfig.provider === 'deepseek' ? 'selected' : ''}>DeepSeek API</option>
        </select>

        <label class="field-label">Google Gemini API Key (Model: ${s.aiConfig.geminiModel})</label>
        <input id="set-gemini-key" type="password" class="input" value="${s.aiConfig.geminiKey}" placeholder="AIza..." />

        <label class="field-label">OpenAI API Key (Model: ${s.aiConfig.openaiModel})</label>
        <input id="set-openai-key" type="password" class="input" value="${s.aiConfig.openaiKey}" placeholder="sk-..." />

        <label class="field-label">DeepSeek API Key (Model: ${s.aiConfig.deepseekModel})</label>
        <input id="set-deepseek-key" type="password" class="input" value="${s.aiConfig.deepseekKey}" placeholder="sk-..." />

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
          <button id="save-ai-btn" class="btn btn-primary">💾 Lưu cấu hình AI</button>
          <button id="test-ai-btn" class="btn btn-emerald">🔌 Kiểm tra kết nối</button>
        </div>
        <div id="ai-test-result" style="margin-top:10px;font-size:0.85rem;"></div>
      </div>
    </div>
  `;

  container.querySelector('#save-profile-btn')?.addEventListener('click', () => {
    store.update((st) => {
      st.profile.name = container.querySelector('#set-name').value.trim() || 'Thầy/Cô';
      st.profile.defaultGrade = container.querySelector('#set-grade').value;
      st.profile.defaultTextbook = container.querySelector('#set-textbook').value;
      st.profile.schoolYear = container.querySelector('#set-year').value;
    });
    document.getElementById('header-user-name').textContent = store.state.profile.name;
    showToast('Đã lưu hồ sơ giáo viên!');
  });

  function saveAI() {
    store.update((st) => {
      st.aiConfig.provider = container.querySelector('#set-provider').value;
      st.aiConfig.geminiKey = container.querySelector('#set-gemini-key').value.trim();
      st.aiConfig.openaiKey = container.querySelector('#set-openai-key').value.trim();
      st.aiConfig.deepseekKey = container.querySelector('#set-deepseek-key').value.trim();
    });
  }

  container.querySelector('#save-ai-btn')?.addEventListener('click', () => {
    saveAI();
    showToast('Đã lưu cấu hình AI!');
  });

  container.querySelector('#test-ai-btn')?.addEventListener('click', async () => {
    saveAI();
    const resEl = container.querySelector('#ai-test-result');
    resEl.textContent = '⏳ Đang kiểm tra kết nối...';
    try {
      const reply = await callAI({
        systemPrompt: 'Reply with OK.',
        userPrompt: 'Ping',
      });
      resEl.innerHTML = `<span style="color:var(--accent-emerald);">✅ Kết nối thành công! Phản hồi: ${reply.slice(0, 60)}</span>`;
    } catch (err) {
      resEl.innerHTML = `<span style="color:var(--accent-amber);">⚠️ ${err.message === 'NO_API_KEY' ? 'Chưa nhập API Key cho nhà cung cấp đang chọn.' : err.message}</span>`;
    }
  });
}

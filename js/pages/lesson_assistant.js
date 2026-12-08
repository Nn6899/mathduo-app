import { LESSON_PRESETS, MATH_TOPICS, TEXTBOOKS } from '../data/curriculum.js';
import { callAI, hasActiveAIKey, runMathQA, renderMathQABanner } from '../ai.js';
import { speakEnglish, showToast } from '../tts.js';
import { exportWordDoc, exportPDF } from '../export.js';
import { store } from '../store.js';

function buildFallbackLesson({ grade, duration, textbook, topic, level, title }) {
  return {
    title,
    grade,
    duration,
    textbook,
    topic,
    level,
    objectivesEn: [
      `Understand core definitions and properties of ${topic} (Grade ${grade}).`,
      `Apply key formulas accurately to solve standard GDPT 2018 problems.`,
    ],
    objectivesVi: [
      `Nắm vững khái niệm và tính chất trọng tâm của chuyên đề ${topic} (Lớp ${grade}).`,
      `Vận dụng công thức giải quyết các bài toán chuẩn GDPT 2018.`,
    ],
    stages: [
      {
        stage: '1. Khởi động (Warm-up • 5 phút)',
        teacherEn: 'Good morning, class! Today we explore a key topic. Let us recall the previous formula first.',
        teacherVi: 'Chào cả lớp! Hôm nay chúng ta khám phá chủ đề trọng tâm. Hãy nhắc lại công thức bài trước nhé.',
        ipa: '/ɡʊd ˈmɔːrnɪŋ klæs! təˈdeɪ wi ɪkˈsplɔːr ə kiː ˈtɒpɪk/',
      },
      {
        stage: '2. Hình thành kiến thức (Presentation • 15 phút)',
        teacherEn: `Look at the definition on the board. Notice how the conditions apply to ${title}.`,
        teacherVi: `Quan sát định nghĩa trên bảng. Chú ý các điều kiện áp dụng cho bài ${title}.`,
        ipa: '/lʊk æt ðə ˌdefɪˈnɪʃən ɒn ðə bɔːrd/',
      },
      {
        stage: '3. Luyện tập (Practice • 15 phút)',
        teacherEn: 'Work in pairs for five minutes to solve Example 1 and compare your steps.',
        teacherVi: 'Làm việc theo cặp trong 5 phút để giải Ví dụ 1 và đối chiếu các bước.',
        ipa: '/wɜːrk ɪn perz fɔːr faɪv ˈmɪnɪts tə sɒlv ɪɡˈzæmpəl wʌn/',
      },
      {
        stage: '4. Vận dụng & Dặn dò (Wrap-up • 10 phút)',
        teacherEn: 'To wrap up, review the summary box and complete exercises 1 to 3 at home.',
        teacherVi: 'Để tổng kết, hãy xem lại khung tóm tắt và làm bài tập 1 đến 3 ở nhà.',
        ipa: '/tu ræp ʌp, rɪˈvjuː ðə ˈsʌməri bɒks/',
      },
    ],
  };
}

export function renderLessonAssistant(container) {
  let currentLesson = null;
  let activeTab = 'bilingual';

  container.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <h2 class="section-title">📚 Chọn nhanh 10 bài mẫu chuẩn GDPT 2018</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${LESSON_PRESETS.map(
          (p, i) => `<button class="chip" data-lpreset="${i}">Lớp ${p.grade}: ${p.titleVi}</button>`
        ).join('')}
      </div>
    </div>

    <div class="card" style="margin-bottom:20px;">
      <div class="grid grid-3">
        <div>
          <label class="field-label">Khối lớp</label>
          <select id="la-grade" class="select">
            <option value="10">Lớp 10</option>
            <option value="11">Lớp 11</option>
            <option value="12" selected>Lớp 12</option>
          </select>
        </div>
        <div>
          <label class="field-label">Thời lượng (phút)</label>
          <input id="la-duration" class="input" type="number" value="45" min="15" max="90" />
        </div>
        <div>
          <label class="field-label">Bộ sách giáo khoa</label>
          <select id="la-textbook" class="select">
            ${TEXTBOOKS.map((t) => `<option value="${t}">${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Chuyên đề Toán</label>
          <select id="la-topic" class="select">
            ${MATH_TOPICS.map((t) => `<option value="${t}">${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Mức độ học sinh</label>
          <select id="la-level" class="select">
            <option>Cơ bản</option>
            <option selected>Trung bình</option>
            <option>Khá / Chuyên</option>
          </select>
        </div>
        <div>
          <label class="field-label">Tên bài dạy</label>
          <input id="la-title" class="input" value="Tích phân xác định và Ứng dụng" />
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
        <button id="la-gen-ai" class="btn btn-primary">✨ Soạn giáo án & lời giảng bằng AI</button>
        <button id="la-gen-template" class="btn btn-emerald">📋 Dùng mẫu chuẩn GDPT 2018 (không cần AI)</button>
      </div>
    </div>

    <div id="la-output"></div>
  `;

  function renderOutput() {
    const out = container.querySelector('#la-output');
    if (!currentLesson) {
      out.innerHTML = '';
      return;
    }
    const qa = runMathQA(JSON.stringify(currentLesson), { grade: currentLesson.grade });

    out.innerHTML = `
      ${renderMathQABanner(qa)}
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div class="tabs" style="margin:0;border:none;padding:0;">
            <button class="tab-btn ${activeTab === 'bilingual' ? 'active' : ''}" data-ltab="bilingual">Song ngữ đầy đủ</button>
            <button class="tab-btn ${activeTab === 'script' ? 'active' : ''}" data-ltab="script">Chỉ kịch bản đọc trên lớp</button>
            <button class="tab-btn ${activeTab === 'table' ? 'active' : ''}" data-ltab="table">Bảng giáo án</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button id="la-save-btn" class="btn btn-sm btn-emerald">💾 Lưu vào Thư viện</button>
            <button id="la-word-btn" class="btn btn-sm btn-primary">📄 Xuất Word (.doc)</button>
            <button id="la-pdf-btn" class="btn btn-sm btn-ghost">🖨️ Xuất PDF (A4)</button>
          </div>
        </div>

        <h3 style="margin:0 0 6px;">${currentLesson.title} (Lớp ${currentLesson.grade} • ${currentLesson.duration} phút)</h3>
        <p class="muted-text" style="margin:0 0 14px;">${currentLesson.textbook} • ${currentLesson.topic}</p>

        ${
          activeTab === 'table'
            ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Hoạt động</th><th>Lời giảng Tiếng Anh</th><th>Nghĩa Tiếng Việt</th></tr></thead>
              <tbody>
                ${currentLesson.stages
                  .map(
                    (st) => `<tr><td><strong>${st.stage}</strong></td><td>${st.teacherEn}</td><td>${st.teacherVi}</td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `
            : `
          ${
            activeTab === 'bilingual'
              ? `
            <div class="phonetic-box" style="margin-bottom:14px;">
              <strong>Mục tiêu bài học (Objectives):</strong>
              <ul style="margin:6px 0 0 18px;">
                ${currentLesson.objectivesEn.map((o, i) => `<li>${o} <span class="muted-text">(${currentLesson.objectivesVi[i] || ''})</span></li>`).join('')}
              </ul>
            </div>
          `
              : ''
          }
          ${currentLesson.stages
            .map(
              (st, idx) => `
            <div style="padding:12px;border:1px solid var(--border-color);border-radius:12px;margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong>${st.stage}</strong>
                <button class="btn btn-xs btn-primary no-print" data-speak-stage="${idx}">🔊 Nghe lời giảng</button>
              </div>
              <div style="color:var(--accent-cyan);font-weight:600;">"${st.teacherEn}"</div>
              ${activeTab === 'bilingual' ? `<div class="muted-text" style="margin-top:4px;">${st.teacherVi}</div>` : ''}
              <div class="ipa-text" style="font-size:0.8rem;margin-top:4px;">${st.ipa || ''}</div>
            </div>
          `
            )
            .join('')}
        `
        }
      </div>
    `;

    out.querySelectorAll('[data-ltab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.ltab;
        renderOutput();
      });
    });

    out.querySelectorAll('[data-speak-stage]').forEach((b) => {
      b.addEventListener('click', () => {
        const st = currentLesson.stages[parseInt(b.dataset.speakStage, 10)];
        if (st) speakEnglish(st.teacherEn);
      });
    });

    out.querySelector('#la-save-btn')?.addEventListener('click', () => {
      store.saveToLibrary({
        id: 'lesson-' + Date.now(),
        type: 'Giáo án',
        title: currentLesson.title,
        grade: currentLesson.grade,
        topic: currentLesson.topic,
        textbook: currentLesson.textbook,
        shared: false,
        createdAt: new Date().toISOString(),
        content: currentLesson,
      });
      showToast('Đã lưu giáo án vào Thư viện!');
    });

    out.querySelector('#la-word-btn')?.addEventListener('click', () => {
      const html = `
        <p><strong>Khối lớp:</strong> ${currentLesson.grade} | <strong>Bộ sách:</strong> ${currentLesson.textbook}</p>
        <h3>Mục tiêu (Objectives)</h3>
        <ul>${currentLesson.objectivesEn.map((o, i) => `<li>${o} (${currentLesson.objectivesVi[i] || ''})</li>`).join('')}</ul>
        <h3>Tiến trình bài dạy</h3>
        <table><tr><th>Giai đoạn</th><th>Lời giảng Tiếng Anh</th><th>Tiếng Việt</th></tr>
        ${currentLesson.stages.map((s) => `<tr><td>${s.stage}</td><td>${s.teacherEn}</td><td>${s.teacherVi}</td></tr>`).join('')}
        </table>
      `;
      exportWordDoc(`Giao_an_${currentLesson.grade}.docx`, currentLesson.title, html);
    });

    out.querySelector('#la-pdf-btn')?.addEventListener('click', exportPDF);
  }

  container.querySelectorAll('[data-lpreset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = LESSON_PRESETS[parseInt(btn.dataset.lpreset, 10)];
      container.querySelector('#la-grade').value = p.grade;
      container.querySelector('#la-topic').value = p.topic;
      container.querySelector('#la-title').value = `${p.titleVi} (${p.titleEn})`;
    });
  });

  function readInputs() {
    return {
      grade: container.querySelector('#la-grade').value,
      duration: container.querySelector('#la-duration').value,
      textbook: container.querySelector('#la-textbook').value,
      topic: container.querySelector('#la-topic').value,
      level: container.querySelector('#la-level').value,
      title: container.querySelector('#la-title').value.trim() || 'Bài giảng Toán THPT',
    };
  }

  container.querySelector('#la-gen-template')?.addEventListener('click', () => {
    currentLesson = buildFallbackLesson(readInputs());
    renderOutput();
    showToast('Đã tạo giáo án theo mẫu chuẩn GDPT 2018!');
  });

  container.querySelector('#la-gen-ai')?.addEventListener('click', async () => {
    const inp = readInputs();
    const out = container.querySelector('#la-output');
    out.innerHTML = '<div class="card muted-text">⏳ Đang soạn giáo án song ngữ bằng AI...</div>';
    if (hasActiveAIKey()) {
      try {
        const raw = await callAI({
          systemPrompt: 'Soạn giáo án Toán THPT song ngữ Anh-Việt GDPT 2018. Trả về JSON: { objectivesEn: string[], objectivesVi: string[], stages: [{ stage, teacherEn, teacherVi, ipa }] }',
          userPrompt: `Bài: ${inp.title}, Lớp ${inp.grade}, ${inp.duration} phút, SGK ${inp.textbook}, Chuyên đề ${inp.topic}, Mức ${inp.level}.`,
          jsonMode: true,
        });
        const parsed = JSON.parse(raw);
        currentLesson = { ...inp, ...parsed };
        renderOutput();
        return;
      } catch { /* fallback */ }
    }
    currentLesson = buildFallbackLesson(inp);
    renderOutput();
    showToast('Chưa có API Key AI — đã tạo bằng mẫu chuẩn GDPT 2018.');
  });
}

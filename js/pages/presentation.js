import { LESSON_PRESETS, MATH_TOPICS, TEXTBOOKS } from '../data/curriculum.js';
import { callAI, hasActiveAIKey, runMathQA, renderMathQABanner } from '../ai.js';
import { speakEnglish, showToast } from '../tts.js';
import { exportPresentationPPTX, exportPDF } from '../export.js';
import { store } from '../store.js';

function build9Slides({ titleEn, titleVi, grade, topic }) {
  const templates = [
    ['Title & Overview', titleVi, [`Grade ${grade} • ${topic}`, 'GDPT 2018 Bilingual Mathematics'], [`Lớp ${grade} • ${topic}`, 'Toán THPT Song ngữ GDPT 2018'], 'Welcome to our bilingual math lesson today.', 'Chào mừng các em đến với bài học Toán song ngữ hôm nay.'],
    ['Learning Objectives', 'Mục tiêu bài học', ['Define key terms accurately', 'Apply core formulas in problem solving'], ['Định nghĩa chính xác thuật ngữ', 'Vận dụng công thức giải bài tập'], 'By the end of this lesson, you will master two key skills.', 'Cuối bài học, các em sẽ nắm vững hai kỹ năng trọng tâm.'],
    ['Warm-up Activity', 'Khởi động', ['Quick 2-minute review question', 'Connect prior knowledge to today’s topic'], ['Câu hỏi ôn tập nhanh 2 phút', 'Kết nối kiến thức cũ với bài mới'], 'Let us start with a quick warm-up question.', 'Hãy bắt đầu với một câu hỏi khởi động nhanh.'],
    ['Core Concepts', 'Kiến thức trọng tâm', ['Key definition and notation', 'Visual interpretation & conditions'], ['Định nghĩa và ký hiệu chuẩn', 'Ý nghĩa trực quan và điều kiện'], 'Pay close attention to the notation on this slide.', 'Hãy chú ý kỹ ký hiệu trên trang trình chiếu này.'],
    ['Worked Example 1', 'Ví dụ minh họa 1', ['Step 1: Identify domain and formula', 'Step 2: Compute and verify'], ['Bước 1: Tìm điều kiện và công thức', 'Bước 2: Tính toán và kiểm tra'], 'Let us walk through Example 1 together.', 'Chúng ta cùng giải Ví dụ 1 nhé.'],
    ['Guided Practice', 'Luyện tập có hướng dẫn', ['Work in pairs for 4 minutes', 'Share your reasoning in English'], ['Thảo luận cặp đôi trong 4 phút', 'Trình bày lập luận bằng tiếng Anh'], 'Work with your partner and compare your steps.', 'Làm việc cùng bạn bên cạnh và đối chiếu các bước.'],
    ['Independent Practice', 'Luyện tập độc lập', ['Solve 2 multiple-choice items', 'Check edge cases carefully'], ['Giải 2 câu trắc nghiệm nhanh', 'Kiểm tra kỹ các trường hợp biên'], 'Try these two problems on your own.', 'Tự giải hai bài toán này nhé.'],
    ['Summary & Key Takeaways', 'Tổng kết bài học', ['Recap main formula', 'Common mistakes to avoid'], ['Nhắc lại công thức chính', 'Các lỗi thường gặp cần tránh'], 'To wrap up, remember these key takeaways.', 'Để tổng kết, hãy ghi nhớ các điểm chính này.'],
    ['Homework & Next Steps', 'Bài tập về nhà', ['Complete exercises 1–4 in textbook', 'Review vocabulary list'], ['Hoàn thành bài 1–4 trong SGK', 'Ôn lại danh sách thuật ngữ'], 'For homework, complete exercises one through four.', 'Về nhà, các em làm bài tập 1 đến 4 nhé.'],
  ];
  return templates.map(([titleEnS, titleViS, bulletsEn, bulletsVi, notesEn, notesVi], idx) => ({
    slideNumber: idx + 1,
    titleEn: idx === 0 ? titleEn : titleEnS,
    titleVi: titleViS,
    bulletsEn,
    bulletsVi,
    speakerNotesEn: notesEn,
    speakerNotesVi: notesVi,
    ipa: '/ˈspiːkər noʊts fɔːr ˈtiːtʃərz/',
  }));
}

export function renderPresentation(container) {
  let slides = [];

  container.innerHTML = `
    <div class="card" style="margin-bottom:20px;">
      <div class="grid grid-3">
        <div>
          <label class="field-label">Khối lớp</label>
          <select id="pr-grade" class="select">
            <option value="10">Lớp 10</option>
            <option value="11">Lớp 11</option>
            <option value="12" selected>Lớp 12</option>
          </select>
        </div>
        <div>
          <label class="field-label">Chuyên đề</label>
          <select id="pr-topic" class="select">
            ${MATH_TOPICS.map((t) => `<option>${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Bộ sách</label>
          <select id="pr-textbook" class="select">
            ${TEXTBOOKS.map((t) => `<option>${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Tiêu đề Tiếng Anh</label>
          <input id="pr-title-en" class="input" value="${LESSON_PRESETS[7].titleEn}" />
        </div>
        <div>
          <label class="field-label">Tiêu đề Tiếng Việt</label>
          <input id="pr-title-vi" class="input" value="${LESSON_PRESETS[7].titleVi}" />
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
        <button id="pr-gen-ai" class="btn btn-primary">✨ Tạo 9 slide bằng AI</button>
        <button id="pr-gen-tpl" class="btn btn-emerald">📋 Dùng mẫu 9 slide chuẩn GDPT 2018</button>
      </div>
    </div>
    <div id="pr-output"></div>
  `;

  function renderSlides() {
    const out = container.querySelector('#pr-output');
    if (slides.length === 0) return;
    const titleEn = container.querySelector('#pr-title-en').value;
    const grade = container.querySelector('#pr-grade').value;
    const topic = container.querySelector('#pr-topic').value;
    const qa = runMathQA(JSON.stringify(slides), { grade });

    out.innerHTML = `
      ${renderMathQABanner(qa)}
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h3 style="margin:0;">Bộ 9 Slide: ${titleEn}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;" class="no-print">
            <button id="pr-save-btn" class="btn btn-sm btn-emerald">💾 Lưu Thư viện</button>
            <button id="pr-pptx-btn" class="btn btn-sm btn-primary">📊 Xuất PowerPoint (.pptx)</button>
            <button id="pr-pdf-btn" class="btn btn-sm btn-ghost">🖨️ Xuất PDF (A4)</button>
          </div>
        </div>
      </div>

      <div class="grid grid-2">
        ${slides
          .map(
            (sl, idx) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="chip">Slide ${sl.slideNumber}</span>
              <button class="btn btn-xs btn-primary no-print" data-speak-slide="${idx}">🔊 Nghe lời giảng</button>
            </div>
            <h4 style="margin:0 0 4px;color:var(--accent-cyan);">${sl.titleEn}</h4>
            <div class="muted-text" style="font-size:0.82rem;margin-bottom:8px;">${sl.titleVi}</div>
            <ul style="margin:0 0 10px 18px;padding:0;font-size:0.88rem;">
              ${sl.bulletsEn.map((b, i) => `<li>${b} <span class="muted-text">(${sl.bulletsVi?.[i] || ''})</span></li>`).join('')}
            </ul>
            <div class="phonetic-box">
              <strong>Speaker Notes:</strong> ${sl.speakerNotesEn}<br/>
              <span class="muted-text">${sl.speakerNotesVi}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    out.querySelectorAll('[data-speak-slide]').forEach((b) => {
      b.addEventListener('click', () => speakEnglish(slides[parseInt(b.dataset.speakSlide, 10)].speakerNotesEn));
    });

    out.querySelector('#pr-save-btn')?.addEventListener('click', () => {
      store.saveToLibrary({
        id: 'pres-' + Date.now(),
        type: 'Bài trình chiếu',
        title: titleEn,
        grade,
        topic,
        textbook: container.querySelector('#pr-textbook').value,
        shared: false,
        createdAt: new Date().toISOString(),
        content: slides,
      });
      showToast('Đã lưu bài trình chiếu vào Thư viện!');
    });

    out.querySelector('#pr-pptx-btn')?.addEventListener('click', () => {
      exportPresentationPPTX(`Slide_Toan_Lop_${grade}.pptx`, titleEn, slides);
    });

    out.querySelector('#pr-pdf-btn')?.addEventListener('click', exportPDF);
  }

  function readMeta() {
    return {
      grade: container.querySelector('#pr-grade').value,
      topic: container.querySelector('#pr-topic').value,
      titleEn: container.querySelector('#pr-title-en').value.trim() || 'Bilingual Math Lesson',
      titleVi: container.querySelector('#pr-title-vi').value.trim() || 'Bài giảng Toán song ngữ',
    };
  }

  container.querySelector('#pr-gen-tpl')?.addEventListener('click', () => {
    slides = build9Slides(readMeta());
    renderSlides();
    showToast('Đã tạo bộ 9 slide chuẩn GDPT 2018!');
  });

  container.querySelector('#pr-gen-ai')?.addEventListener('click', async () => {
    const meta = readMeta();
    container.querySelector('#pr-output').innerHTML = '<div class="card muted-text">⏳ Đang tạo 9 slide bằng AI...</div>';
    if (hasActiveAIKey()) {
      try {
        const raw = await callAI({
          systemPrompt: 'Tạo 9 slide bài giảng Toán THPT song ngữ. Trả về JSON array 9 phần tử: [{ slideNumber, titleEn, titleVi, bulletsEn, bulletsVi, speakerNotesEn, speakerNotesVi }].',
          userPrompt: `Bài: ${meta.titleEn} (${meta.titleVi}), Lớp ${meta.grade}, Chuyên đề ${meta.topic}.`,
          jsonMode: true,
        });
        slides = JSON.parse(raw);
        renderSlides();
        return;
      } catch { /* fallback */ }
    }
    slides = build9Slides(meta);
    renderSlides();
    showToast('Đã tạo 9 slide (chế độ mẫu chuẩn).');
  });
}

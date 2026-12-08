import { store } from '../store.js';
import { callAI, hasActiveAIKey } from '../ai.js';
import { speakEnglish, copyText, showToast } from '../tts.js';
import { VOCABULARY_TERMS } from '../data/curriculum.js';

const HERO_SLIDES = [
  {
    title: 'Đồng hành cùng thầy cô trong hành trình dạy học hiện đại!',
    desc: 'Chuyển đổi câu giảng Toán từ tiếng Việt sang tiếng Anh tự nhiên với IPA và mẹo đọc chuẩn sư phạm.',
    ctaText: 'Khám phá Trợ lý soạn bài',
    ctaHref: '#/lesson-assistant',
  },
  {
    title: 'Đọc chuẩn 12 nhóm công thức Toán bằng tiếng Anh tự nhiên!',
    desc: 'Hỗ trợ LaTeX trực tiếp, xem trước KaTeX và ngắt nhịp đọc chuẩn cho học sinh THPT.',
    ctaText: 'Mở Đọc công thức Toán',
    ctaHref: '#/math-expression',
  },
  {
    title: 'Soạn giáo án, đề thi & slide .pptx giữ nguyên cấu trúc song ngữ!',
    desc: 'Kiểm định Math QA 8 tiêu chí – Xuất Word, Excel, PowerPoint & PDF A4 chỉ với 1 cú nhấp.',
    ctaText: 'Tạo bài trình chiếu',
    ctaHref: '#/presentation',
  },
];

export function renderDashboard(container) {
  let slideIndex = 0;
  const s = store.state;
  const totalDocs = s.library.length;
  const learnedCount = s.stats.vocabLearnedIds.length;
  const totalVocab = VOCABULARY_TERMS.length;
  const pronMin = Math.floor(s.stats.pronunciationSeconds / 60);
  const pronSec = s.stats.pronunciationSeconds % 60;
  const completedMilestones = s.stats.learningCompletedMilestones.length;

  container.innerHTML = `
    <div class="hero-grid">
      <div class="hero-slide" id="hero-slide-box"></div>
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong>Trạng thái hệ thống</strong>
            <span class="chip ${hasActiveAIKey() ? 'chip-emerald' : 'chip-amber'}">
              ${hasActiveAIKey() ? `AI: ${s.aiConfig.provider.toUpperCase()}` : 'Chế độ Mẫu chuẩn'}
            </span>
          </div>
          <p class="muted-text" style="margin:4px 0;">📅 ${new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
          <p class="muted-text" style="margin:4px 0;">👤 Giáo viên: <strong>${s.profile.name}</strong> (Lớp ${s.profile.defaultGrade})</p>
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <a href="#/settings" class="btn btn-sm btn-ghost">⚙️ Cấu hình AI & Hồ sơ</a>
          <a href="#/learning" class="btn btn-sm btn-primary">🎯 Lộ trình 12 tuần</a>
        </div>
      </div>
    </div>

    <!-- Quick Classroom Translator -->
    <div class="card" style="margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h2 class="section-title" style="margin:0;">⚡ Nói ngay trên lớp — Nhập tiếng Việt, nhận câu tiếng Anh đọc trực tiếp</h2>
        <button id="toggle-guide-btn" class="btn btn-xs btn-ghost">📘 Hướng dẫn</button>
      </div>
      <div id="quick-guide-box" class="phonetic-box hidden" style="margin-bottom:12px;">
        <strong>3 bước dùng nhanh trên lớp:</strong> (1) Nhập câu tiếng Việt bạn muốn nói → (2) Bấm <em>Chuyển thành câu giảng</em> → (3) Bấm <em>Nghe đọc</em> hoặc đọc theo phiên âm gợi ý.
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <input id="quick-translate-input" class="input" style="flex:1;min-width:240px;" value="Hôm nay chúng ta học bài tích phân" placeholder="Nhập câu giảng tiếng Việt..." />
        <button id="quick-translate-btn" class="btn btn-primary">✨ Chuyển thành câu giảng</button>
      </div>
      <div id="quick-translate-result" style="margin-top:14px;"></div>
    </div>

    <!-- 4 KPI Cards -->
    <div class="grid grid-4" style="margin-bottom:20px;">
      <div class="card">
        <div class="muted-text">Tài liệu đã lưu</div>
        <div style="font-size:1.8rem;font-weight:800;color:var(--accent-cyan);margin:4px 0;">${totalDocs}</div>
        <div class="muted-text" style="font-size:0.78rem;">Giáo án, đề thi, slide</div>
      </div>
      <div class="card">
        <div class="muted-text">Thuật ngữ đã học</div>
        <div style="font-size:1.8rem;font-weight:800;color:var(--accent-emerald);margin:4px 0;">${learnedCount} / ${totalVocab}</div>
        <div class="muted-text" style="font-size:0.78rem;">Yêu thích: ${s.stats.vocabFavoriteIds.length} từ</div>
      </div>
      <div class="card">
        <div class="muted-text">Luyện phát âm</div>
        <div style="font-size:1.8rem;font-weight:800;color:var(--accent-amber);margin:4px 0;">${pronMin}p ${pronSec}s</div>
        <div class="muted-text" style="font-size:0.78rem;">Bản ghi âm: ${s.stats.recordings.length}</div>
      </div>
      <div class="card">
        <div class="muted-text">Tiến độ lộ trình 12 tuần</div>
        <div style="font-size:1.8rem;font-weight:800;color:var(--accent-purple);margin:4px 0;">${completedMilestones} / 6</div>
        <a href="#/learning" class="muted-text" style="font-size:0.78rem;color:var(--accent-cyan);">Xem chi tiết →</a>
      </div>
    </div>

    <!-- 8 Quick Access Modules -->
    <h2 class="section-title">🚀 Truy cập nhanh các phân hệ</h2>
    <div class="grid grid-4" style="margin-bottom:20px;">
      ${[
        ['#/classroom-english', '🗣️', 'Tiếng Anh trên lớp', '35 mẫu câu & luyện phản xạ'],
        ['#/pronunciation', '🎙️', 'Luyện phát âm', '5 chế độ nghe & ghi âm'],
        ['#/math-expression', '∑', 'Đọc công thức Toán', 'KaTeX live & nhịp ngắt'],
        ['#/lesson-assistant', '📝', 'Trợ lý soạn bài', 'Giáo án song ngữ GDPT 2018'],
        ['#/math-explainer', '💡', 'Giải thích kiến thức', 'Diễn giải 3 mức độ'],
        ['#/worksheet', '📄', 'Tạo bài tập & đề thi', '5 dạng câu hỏi + Bloom'],
        ['#/presentation', '📊', 'Tạo bài trình chiếu', '9 slide + xuất .pptx'],
        ['#/vocabulary', '📚', 'Từ điển Toán học', 'Thuật ngữ + Quiz + Excel'],
      ]
        .map(
          ([href, icon, title, sub]) => `
        <a href="${href}" class="card card-hover" style="text-decoration:none;color:inherit;">
          <div style="font-size:1.5rem;margin-bottom:8px;">${icon}</div>
          <div style="font-weight:700;margin-bottom:4px;">${title}</div>
          <div class="muted-text" style="font-size:0.8rem;">${sub}</div>
        </a>
      `
        )
        .join('')}
    </div>

    <!-- Bottom Activity Lists -->
    <div class="grid grid-2">
      <div class="card">
        <h3 class="section-title">📂 Tài liệu gần đây</h3>
        ${s.library
          .slice(0, 4)
          .map(
            (doc) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color);">
            <div>
              <div style="font-weight:600;font-size:0.9rem;">${doc.title}</div>
              <div class="muted-text" style="font-size:0.76rem;">${doc.type} • Lớp ${doc.grade}</div>
            </div>
            <a href="#/library" class="btn btn-xs btn-ghost">Mở</a>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="card">
        <h3 class="section-title">🕒 Lịch sử hoạt động gần đây</h3>
        ${s.activities
          .slice(0, 5)
          .map(
            (a) => `
          <div style="display:flex;gap:10px;padding:7px 0;border-bottom:1px solid var(--border-color);font-size:0.85rem;">
            <span class="mono muted-text">${a.time}</span>
            <span>${a.text}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  function renderSlide() {
    const sl = HERO_SLIDES[slideIndex];
    const box = container.querySelector('#hero-slide-box');
    if (!box) return;
    box.innerHTML = `
      <div>
        <span class="chip">GDPT 2018 • Toán THPT Song ngữ</span>
        <h2 style="margin:12px 0 8px;font-size:1.35rem;">${sl.title}</h2>
        <p class="muted-text" style="margin:0;">${sl.desc}</p>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
        <a href="${sl.ctaHref}" class="btn btn-primary">${sl.ctaText} →</a>
        <div style="display:flex;gap:6px;">
          ${HERO_SLIDES.map(
            (_, idx) => `<button class="btn btn-xs ${idx === slideIndex ? 'btn-active' : 'btn-ghost'}" data-slide="${idx}">${idx + 1}</button>`
          ).join('')}
        </div>
      </div>
    `;
    box.querySelectorAll('[data-slide]').forEach((b) => {
      b.addEventListener('click', () => {
        slideIndex = parseInt(b.dataset.slide, 10);
        renderSlide();
      });
    });
  }
  renderSlide();

  container.querySelector('#toggle-guide-btn')?.addEventListener('click', () => {
    container.querySelector('#quick-guide-box')?.classList.toggle('hidden');
  });

  async function doQuickTranslate() {
    const input = container.querySelector('#quick-translate-input').value.trim();
    const resBox = container.querySelector('#quick-translate-result');
    if (!input) return;
    resBox.innerHTML = '<div class="muted-text">⏳ Đang chuyển ngữ sư phạm...</div>';

    let result;
    if (hasActiveAIKey()) {
      try {
        const raw = await callAI({
          systemPrompt: 'Bạn là chuyên gia dạy Toán THPT bằng tiếng Anh. Trả về JSON gồm: english, vietnamese, ipa, viApprox, keyTermsUsed (array).',
          userPrompt: `Chuyển câu giảng tiếng Việt sau sang tiếng Anh tự nhiên trên lớp Toán THPT: "${input}"`,
          jsonMode: true,
        });
        result = JSON.parse(raw);
      } catch {
        result = null;
      }
    }

    if (!result) {
      // Fallback curated/smart mapping
      const lower = input.toLowerCase();
      if (lower.includes('tích phân')) {
        result = {
          english: 'Today, we are going to learn about definite integrals and how to evaluate them.',
          vietnamese: input,
          ipa: '/təˈdeɪ, wi ɑːr ˈɡoʊɪŋ tu lɜːrn əˈbaʊt ˈdefɪnət ˈɪntɪɡrəlz/',
          viApprox: 'Tơ-đây, uy a gâu-inh tu lơn ơ-bao đé-phơ-nịt in-ti-grồz en hao tu i-va-liu-ết đem.',
          keyTermsUsed: ['definite integral', 'evaluate'],
        };
      } else if (lower.includes('đạo hàm')) {
        result = {
          english: 'Let us find the derivative of this function step by step.',
          vietnamese: input,
          ipa: '/let ʌs faɪnd ðə dɪˈrɪvətɪv əv ðɪs ˈfʌŋkʃən step baɪ step/',
          viApprox: 'Lét ớt phai-đ đờ đơ-ri-vơ-tiv ợp đít phăng-sần x-tép bai x-tép.',
          keyTermsUsed: ['derivative', 'function'],
        };
      } else {
        result = {
          english: `Let us focus on this mathematical concept: "${input}".`,
          vietnamese: input,
          ipa: '/let ʌs ˈfoʊkəs ɒn ðɪs ˌmæθəˈmætɪkəl ˈkɒnsept/',
          viApprox: 'Lét ớt phâu-cớt on đít ma-thơ-ma-ti-cồ con-xép.',
          keyTermsUsed: ['mathematical concept', 'focus on'],
        };
      }
    }

    resBox.innerHTML = `
      <div class="phonetic-box">
        <div style="font-size:1.05rem;font-weight:700;margin-bottom:4px;">"${result.english}"</div>
        <div class="muted-text" style="margin-bottom:6px;">Tiếng Việt: ${result.vietnamese}</div>
        <div class="ipa-text">IPA: ${result.ipa}</div>
        <div class="vi-approx">Gợi ý đọc: ${result.viApprox}</div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <button id="qt-speak" class="btn btn-sm btn-primary">🔊 Nghe đọc</button>
          <button id="qt-copy" class="btn btn-sm btn-ghost">📋 Sao chép</button>
        </div>
      </div>
    `;
    resBox.querySelector('#qt-speak')?.addEventListener('click', () => speakEnglish(result.english));
    resBox.querySelector('#qt-copy')?.addEventListener('click', () => copyText(result.english));
    store.logActivity(`Dịch nhanh câu giảng: "${input.slice(0, 35)}..."`);
    showToast('Đã tạo câu giảng tiếng Anh!');
  }

  container.querySelector('#quick-translate-btn')?.addEventListener('click', doQuickTranslate);
}

import { store } from './store.js';
import { renderGlobalTTSBar, showToast } from './tts.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderClassroomEnglish } from './pages/classroom.js';
import { renderPronunciation } from './pages/pronunciation.js';
import { renderMathExpression } from './pages/math_expression.js';
import { renderLessonAssistant } from './pages/lesson_assistant.js';
import { renderMathExplainer } from './pages/math_explainer.js';
import { renderWorksheet } from './pages/worksheet.js';
import { renderPresentation } from './pages/presentation.js';
import { renderVocabulary } from './pages/vocabulary.js';
import { renderConversation } from './pages/conversation.js';
import { renderLibrary } from './pages/library.js';
import { renderLearning } from './pages/learning.js';
import { renderSettings } from './pages/settings.js';

const NAV_GROUPS = [
  {
    title: 'Giảng dạy trực tiếp',
    dotClass: 'dot-cyan',
    items: [
      { path: '/dashboard', icon: '🏠', title: 'Trang chủ', subtitle: 'Learn Math – Speak English', tts: false, render: renderDashboard },
      { path: '/classroom-english', icon: '🗣️', title: 'Tiếng Anh trên lớp', subtitle: '35 mẫu câu & luyện phản xạ', tts: true, render: renderClassroomEnglish },
      { path: '/pronunciation', icon: '🎙️', title: 'Luyện phát âm', subtitle: '5 chế độ nghe & ghi âm', tts: true, render: renderPronunciation },
      { path: '/math-expression', icon: '∑', title: 'Đọc công thức Toán', subtitle: 'LaTeX, KaTeX & nhịp ngắt chuẩn', tts: true, render: renderMathExpression },
    ],
  },
  {
    title: 'Soạn giảng & Xuất bản',
    dotClass: 'dot-amber',
    items: [
      { path: '/lesson-assistant', icon: '📝', title: 'Trợ lý soạn bài', subtitle: 'Giáo án song ngữ GDPT 2018', tts: true, render: renderLessonAssistant },
      { path: '/math-explainer', icon: '💡', title: 'Giải thích kiến thức', subtitle: 'Diễn giải 3 mức độ sư phạm', tts: true, render: renderMathExplainer },
      { path: '/worksheet', icon: '📄', title: 'Tạo bài tập & đề thi', subtitle: '5 dạng câu hỏi + mức Bloom', tts: true, render: renderWorksheet },
      { path: '/presentation', icon: '📊', title: 'Tạo bài trình chiếu', subtitle: '9 slide song ngữ + xuất .pptx', tts: true, render: renderPresentation },
    ],
  },
  {
    title: 'Học liệu & Cấu hình',
    dotClass: 'dot-emerald',
    items: [
      { path: '/vocabulary', icon: '📚', title: 'Từ điển Toán học', subtitle: 'Thuật ngữ GDPT 2018 & Quiz', tts: true, render: renderVocabulary },
      { path: '/conversation', icon: '💬', title: 'Luyện hội thoại AI', subtitle: 'Nhập vai 3 tình huống sư phạm', tts: true, render: renderConversation },
      { path: '/library', icon: '🗂️', title: 'Thư viện tài liệu', subtitle: 'Kho lưu trữ & chia sẻ Tổ CM', tts: false, render: renderLibrary },
      { path: '/learning', icon: '🎯', title: 'Lộ trình học tập', subtitle: 'Kế hoạch 12 tuần & kiểm tra', tts: false, render: renderLearning },
      { path: '/settings', icon: '⚙️', title: 'Cài đặt hệ thống', subtitle: 'Hồ sơ giáo viên & AI Provider', tts: false, render: renderSettings },
    ],
  },
];

const ALL_ROUTES = NAV_GROUPS.flatMap((g) => g.items);

function renderSidebar(currentPath) {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = NAV_GROUPS.map(
    (g) => `
    <div class="nav-group">
      <div class="nav-group-title"><span class="dot ${g.dotClass}"></span> ${g.title}</div>
      ${g.items
        .map(
          (it) => `
        <a href="#${it.path}" class="nav-link ${it.path === currentPath ? 'active' : ''}">
          <span>${it.icon}</span>
          <span>${it.title}</span>
        </a>
      `
        )
        .join('')}
    </div>
  `
  ).join('');
}

function navigate() {
  let hash = window.location.hash.replace(/^#/, '') || '/dashboard';
  const route = ALL_ROUTES.find((r) => r.path === hash) || ALL_ROUTES[0];

  renderSidebar(route.path);
  document.getElementById('header-icon').textContent = route.icon;
  document.getElementById('header-title').textContent = route.title;
  document.getElementById('header-subtitle').textContent = route.subtitle;
  document.title = `MATHDUO — ${route.title}`;

  const ttsBar = document.getElementById('global-tts-bar');
  if (route.tts) {
    ttsBar.classList.remove('hidden');
    renderGlobalTTSBar();
  } else {
    ttsBar.classList.add('hidden');
  }

  const main = document.getElementById('main-content');
  main.innerHTML = '';
  route.render(main);
  document.getElementById('sidebar')?.classList.remove('open');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
}

function initShell() {
  applyTheme(store.state.theme);
  document.getElementById('header-user-name').textContent = store.state.profile.name;

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    const next = store.state.theme === 'dark' ? 'light' : 'dark';
    store.update((s) => { s.theme = next; });
    applyTheme(next);
  });

  // Mobile sidebar
  document.getElementById('sidebar-open-btn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.add('open');
  });
  document.getElementById('sidebar-close-btn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.remove('open');
  });

  // Profile modal
  const modal = document.getElementById('profile-modal');
  document.getElementById('profile-btn')?.addEventListener('click', () => {
    document.getElementById('modal-teacher-name').value = store.state.profile.name;
    modal.classList.remove('hidden');
  });
  modal.querySelectorAll('.modal-close, .modal-backdrop').forEach((el) => {
    el.addEventListener('click', () => modal.classList.add('hidden'));
  });
  document.getElementById('modal-save-profile')?.addEventListener('click', () => {
    const val = document.getElementById('modal-teacher-name').value.trim() || 'Thầy/Cô';
    store.update((s) => { s.profile.name = val; });
    document.getElementById('header-user-name').textContent = val;
    modal.classList.add('hidden');
    showToast('Đã cập nhật tên hiển thị!');
  });

  window.addEventListener('hashchange', navigate);
  if (!window.location.hash) window.location.hash = '#/dashboard';
  else navigate();
}

initShell();

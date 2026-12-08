// Centralized LocalStorage State Store for MATHDUO

const STORAGE_KEY = 'mathduo_app_state_v2';

const DEFAULT_STATE = {
  theme: 'light',
  profile: {
    name: 'Thầy/Cô',
    defaultGrade: '12',
    defaultTextbook: 'Kết nối tri thức với cuộc sống',
    studentLevel: 'Trung bình',
    schoolYear: '2026-2027',
  },
  aiConfig: {
    provider: 'gemini', // gemini | openai | deepseek
    geminiModel: 'gemini-2.5-flash',
    geminiKey: '',
    openaiModel: 'gpt-4o-mini',
    openaiKey: '',
    deepseekModel: 'deepseek-chat',
    deepseekKey: '',
    rateLimit: 20,
  },
  tts: {
    accent: 'US', // US | UK
    voiceId: 'Ava',
    speed: 0.85,
  },
  stats: {
    pronunciationSeconds: 0,
    classroomMinutes: 0,
    mathExpressionMinutes: 0,
    vocabLearnedIds: [],
    vocabFavoriteIds: [],
    customWordSets: [],
    recordings: [],
    learningCompletedMilestones: [],
    diagnosticScore: null,
  },
  library: [
    {
      id: 'sample-lesson-1',
      type: 'Giáo án',
      title: 'Tích phân xác định (Definite Integrals)',
      grade: '12',
      topic: 'Nguyên hàm & Tích phân',
      textbook: 'Kết nối tri thức với cuộc sống',
      shared: true,
      createdAt: new Date().toISOString(),
      content: null,
    },
    {
      id: 'sample-ws-1',
      type: 'Bài tập',
      title: 'Phiếu bài tập Đạo hàm & Tiếp tuyến',
      grade: '11',
      topic: 'Đạo hàm',
      textbook: 'Chân trời sáng tạo',
      shared: false,
      createdAt: new Date().toISOString(),
      content: null,
    },
  ],
  activities: [
    { time: new Date().toLocaleTimeString('vi-VN'), text: 'Khởi tạo không gian làm việc MATHDUO (GDPT 2018)' },
  ],
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...deepClone(DEFAULT_STATE),
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      aiConfig: { ...DEFAULT_STATE.aiConfig, ...(parsed.aiConfig || {}) },
      tts: { ...DEFAULT_STATE.tts, ...(parsed.tts || {}) },
      stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) },
    };
  } catch {
    return deepClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const store = {
  state: loadState(),
  update(mutator) {
    mutator(this.state);
    saveState(this.state);
    window.dispatchEvent(new CustomEvent('mathduo:statechange'));
  },
  logActivity(text) {
    this.update((s) => {
      s.activities.unshift({
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        text,
      });
      s.activities = s.activities.slice(0, 20);
    });
  },
  saveToLibrary(item) {
    this.update((s) => {
      const idx = s.library.findIndex((x) => x.id === item.id);
      if (idx >= 0) s.library[idx] = item;
      else s.library.unshift(item);
    });
    this.logActivity(`Đã lưu "${item.title}" (${item.type}) vào Thư viện`);
  },
};

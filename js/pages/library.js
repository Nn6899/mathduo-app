import { store } from '../store.js';
import { exportJSON } from '../export.js';
import { showToast } from '../tts.js';

export function renderLibrary(container) {
  let typeFilter = 'Tất cả';
  let onlyShared = false;

  function render() {
    const items = store.state.library.filter((it) => {
      const matchT = typeFilter === 'Tất cả' || it.type === typeFilter;
      const matchS = !onlyShared || it.shared;
      return matchT && matchS;
    });

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="lib-type" class="select" style="width:auto;">
              <option>Tất cả</option>
              <option>Giáo án</option>
              <option>Bài tập</option>
              <option>Đề kiểm tra</option>
              <option>Bài trình chiếu</option>
            </select>
            <button id="lib-shared-btn" class="btn btn-sm ${onlyShared ? 'btn-active' : 'btn-ghost'}">👥 Thư viện Tổ chuyên môn</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="lib-export-json" class="btn btn-sm btn-primary">📦 Xuất gói Tổ CM (.json)</button>
            <label class="btn btn-sm btn-emerald" style="cursor:pointer;">
              📥 Nhập gói Tổ CM
              <input id="lib-import-json" type="file" accept=".json" class="hidden" />
            </label>
          </div>
        </div>
      </div>

      <div class="grid grid-2">
        ${
          items.length === 0
            ? '<div class="card muted-text">Chưa có tài liệu nào khớp bộ lọc.</div>'
            : items
                .map(
                  (it) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="chip">${it.type} • Lớp ${it.grade}</span>
              <span class="muted-text" style="font-size:0.75rem;">${new Date(it.createdAt).toLocaleDateString('vi-VN')}</span>
            </div>
            <h3 style="margin:6px 0;">${it.title}</h3>
            <p class="muted-text" style="font-size:0.83rem;margin:0 0 10px;">${it.topic} • ${it.textbook}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-xs ${it.shared ? 'btn-emerald' : 'btn-ghost'}" data-share="${it.id}">${it.shared ? '✓ Đang chia sẻ Tổ CM' : 'Chia sẻ Tổ CM'}</button>
              <button class="btn btn-xs btn-ghost" data-del="${it.id}">🗑️ Xóa</button>
            </div>
          </div>
        `
                )
                .join('')
        }
      </div>
    `;

    container.querySelector('#lib-type').value = typeFilter;
    container.querySelector('#lib-type')?.addEventListener('change', (e) => { typeFilter = e.target.value; render(); });
    container.querySelector('#lib-shared-btn')?.addEventListener('click', () => { onlyShared = !onlyShared; render(); });

    container.querySelector('#lib-export-json')?.addEventListener('click', () => {
      exportJSON('MATHDUO_To_Chuyen_Mon.json', store.state.library);
    });

    container.querySelector('#lib-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (Array.isArray(imported)) {
            store.update((s) => {
              imported.forEach((doc) => {
                if (!s.library.some((x) => x.id === doc.id)) s.library.unshift(doc);
              });
            });
            showToast(`Đã nhập ${imported.length} tài liệu!`);
            render();
          }
        } catch {
          showToast('File JSON không hợp lệ.');
        }
      };
      reader.readAsText(file);
    });

    container.querySelectorAll('[data-share]').forEach((b) => {
      b.addEventListener('click', () => {
        store.update((s) => {
          const item = s.library.find((x) => x.id === b.dataset.share);
          if (item) item.shared = !item.shared;
        });
        render();
      });
    });

    container.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        store.update((s) => {
          s.library = s.library.filter((x) => x.id !== b.dataset.del);
        });
        showToast('Đã xóa tài liệu.');
        render();
      });
    });
  }

  render();
}

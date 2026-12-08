// Client-side Export Utilities (.docx, .xlsx, .pptx, .json, PDF A4)
import { showToast } from './tts.js';

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportWordDoc(filename, title, htmlBody) {
  const fullHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office'
          xmlns:w='urn:schemas-microsoft-com:office:word'
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>${title}</title>
    <style>
      body { font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.5; }
      h1, h2, h3 { color: #0f172a; }
      table { border-collapse: collapse; width: 100%; margin: 12px 0; }
      th, td { border: 1px solid #333; padding: 6px 10px; text-align: left; }
    </style></head>
    <body><h1>${title}</h1>${htmlBody}</body></html>`;
  const blob = new Blob(['\ufeff', fullHtml], { type: 'application/msword' });
  triggerDownload(blob, filename.endsWith('.docx') ? filename.replace(/\.docx$/, '.doc') : filename);
  showToast(`Đã xuất file Word: ${title}`);
}

export function exportExcelCSV(filename, headers, rows) {
  const escape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))];
  const blob = new Blob(['\ufeff', lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, filename);
  showToast(`Đã xuất bảng tính Excel/CSV: ${filename}`);
}

export function exportJSON(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  triggerDownload(blob, filename);
  showToast(`Đã xuất gói JSON: ${filename}`);
}

export function exportPDF() {
  window.print();
}

export function exportPresentationPPTX(filename, title, slidesData) {
  if (typeof window.PptxGenJS === 'undefined') {
    showToast('Thư viện PptxGenJS đang tải, vui lòng thử lại sau giây lát.');
    return;
  }
  const pptx = new window.PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.title = title;

  slidesData.forEach((s, idx) => {
    const slide = pptx.addSlide();
    slide.background = { color: idx === 0 ? '0B152C' : 'FFFFFF' };
    const titleColor = idx === 0 ? '38BDF8' : '0F172A';
    const textColor = idx === 0 ? 'F1F5F9' : '1E293B';

    slide.addText(`${idx + 1}. ${s.titleEn}`, {
      x: 0.6, y: 0.4, w: 8.8, h: 0.7,
      fontSize: 24, bold: true, color: titleColor,
    });
    slide.addText(s.titleVi || '', {
      x: 0.6, y: 1.05, w: 8.8, h: 0.4,
      fontSize: 14, italic: true, color: idx === 0 ? '94A3B8' : '475569',
    });

    const bullets = (s.bulletsEn || []).map((b, i) => ({
      text: `${b}\n(${s.bulletsVi?.[i] || ''})`,
      options: { bullet: true, breakLine: true, fontSize: 14, color: textColor },
    }));
    if (bullets.length > 0) {
      slide.addText(bullets, { x: 0.6, y: 1.65, w: 8.8, h: 3.4, valign: 'top' });
    }
    if (s.speakerNotesEn) {
      slide.addNotes(`${s.speakerNotesEn}\nIPA: ${s.ipa || ''}\nDịch: ${s.speakerNotesVi || ''}`);
    }
  });

  pptx.writeFile({ fileName: filename });
  showToast(`Đã xuất PowerPoint (.pptx): ${filename}`);
}

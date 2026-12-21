// Trình sửa nội dung trang (admin.php?a=content)
(() => {
const C = JSON.parse(document.getElementById('cur').textContent);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CATS = C.meta.cats, AUD = C.meta.aud;
const lessonOpts = () => C.lessons.map(l => [l.id, l.t]);

const SEC = {
  settings: {n: 'Cài đặt chung', d: 'Hotline, Zalo, giờ làm việc, tiêu đề trang chủ', obj: true, fields: [
    ['topbar', 'Dòng chữ trên cùng', 'text', 80],
    ['phone', 'Số điện thoại (hiện trên toàn trang)', 'text', 20, 'Ví dụ: 0901 455 988'],
    ['zalo', 'Số Zalo', 'text', 20, 'Chỉ nhập chữ số'],
    ['hours', 'Giờ làm việc', 'text', 140],
    ['heroBadge', 'Nhãn nhỏ phía trên tiêu đề', 'text', 80],
    ['heroTitle', 'Tiêu đề lớn trang chủ', 'text', 160, 'Đặt chữ giữa *dấu sao* để tô xanh, giữa _gạch dưới_ để tô đỏ gạch chân'],
    ['heroLead', 'Đoạn mô tả dưới tiêu đề', 'textarea', 500]]},
  news: {n: 'Điểm mới cần nắm', d: 'Tin thuế, kế toán trên trang chủ', blank: () => ({k: '', t: '', l: ''}), title: x => x.k || x.t, fields: [
    ['k', 'Chữ nổi bật (ngắn)', 'text', 40, 'Ví dụ: Hết 8%'],
    ['t', 'Nội dung', 'textarea', 500],
    ['l', 'Nút “Học bài này” dẫn tới bài', 'lesson']]},
  faq: {n: 'Câu hỏi thường gặp', d: 'Phần hỏi đáp cuối trang chủ', blank: () => ({q: 'Câu hỏi mới', a: ''}), title: x => x.q, fields: [
    ['q', 'Câu hỏi', 'text', 250], ['a', 'Trả lời', 'textarea', 2000]]},
  courses: {n: 'Chương trình kèm 1-1', d: 'Trang Học kèm 1-1 và form đăng ký', blank: () => ({n: 'Chương trình mới', lv: '', c: '#1747d1', f: 'Kèm 1-1 · Online', s: '', fit: '', out: '', items: []}), title: x => x.n, fields: [
    ['n', 'Tên chương trình', 'text', 120], ['lv', 'Đối tượng', 'text', 80, 'Ví dụ: Người đi làm · Sinh viên'], ['c', 'Màu thẻ', 'color'],
    ['f', 'Hình thức', 'text', 60], ['s', 'Mô tả ngắn', 'textarea', 600], ['fit', 'Phù hợp với ai', 'textarea', 600],
    ['out', 'Học xong làm được', 'textarea', 600], ['items', 'Bài giảng thuộc chương trình', 'lessons']]},
  services: {n: 'Dịch vụ', d: 'Trang Dịch vụ và khối dịch vụ trang chủ', blank: () => ({n: 'Dịch vụ mới', lb: 'DV', c: '#1747d1', who: '', p: '', li: []}), title: x => x.n, fields: [
    ['n', 'Tên dịch vụ', 'text', 120], ['lb', 'Chữ trên biểu tượng (tối đa 6 ký tự)', 'text', 6], ['c', 'Màu biểu tượng', 'color'],
    ['who', 'Dành cho', 'text', 160], ['p', 'Mô tả', 'textarea', 600], ['li', 'Các đầu việc (mỗi dòng một ý)', 'lines']]},
  lessons: {n: 'Bài giảng', d: 'Thêm, sửa, xóa bài giảng', blank: () => ({id: 'bai-' + Date.now().toString(36), m: 'A', cat: CATS[0].id, t: 'Bài giảng mới', min: 10, a: [], s: '', lb: '', b: '<p>Nội dung bài…</p>', q: []}), title: x => x.t, view: x => './#bai-' + x.id, fields: [
    ['t', 'Tiêu đề bài', 'text', 200], ['cat', 'Chuyên mục', 'cat'], ['min', 'Số phút đọc', 'number'],
    ['a', 'Dành cho (bài sẽ được thêm vào khóa học của nhóm đã chọn)', 'aud'], ['lb', 'Chữ trên ảnh bìa (ngắn, có thể bỏ trống)', 'text', 12],
    ['s', 'Tóm tắt (hiện ở thẻ bài)', 'textarea', 400], ['b', 'Nội dung bài', 'html'], ['q', 'Câu hỏi kiểm tra cuối bài', 'quiz']]},
  featured: {n: 'Bài nổi bật trang chủ', d: 'Chọn bài hiện ở trang chủ', pick: true}
};
const ORDER = ['settings', 'news', 'faq', 'courses', 'services', 'lessons', 'featured'];

let cur = ORDER.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'settings', sel = 0, dirty = false;
const say = (m, ok = true) => { $('#msg').innerHTML = `<p class="${ok ? 'ok' : 'err'}">${esc(m)}</p>`; if (ok) setTimeout(() => { if ($('#msg p')?.textContent === m) $('#msg').innerHTML = ''; }, 4000); };
const markDirty = () => { dirty = true; const d = $('#dirty'); if (d) d.textContent = 'Có thay đổi chưa lưu'; };
addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

function tabs() {
  $('#tabs').innerHTML = ORDER.map(k => `<button type="button" data-tab="${k}" aria-current="${k === cur}">${esc(SEC[k].n)}<small>${C.custom.includes(k) ? 'Đã chỉnh sửa' : 'Đang dùng mặc định'}</small></button>`).join('');
}
function go(k) {
  if (dirty && !confirm('Mục này có thay đổi chưa lưu. Bỏ qua thay đổi?')) return;
  if (dirty) { dirty = false; location.hash = k; location.reload(); return; }
  cur = k; sel = 0; history.replaceState(null, '', '#' + k); render();
}

// ---- ô nhập ----
function field(o, [key, label, type, max, hint]) {
  const v = o[key], id = 'f-' + key;
  const h = hint ? ` <span class="hint">${esc(hint)}</span>` : '';
  const ml = max ? ` maxlength="${max}"` : '';
  switch (type) {
    case 'text': return `<label>${esc(label)}${h}<input id="${id}" data-k="${key}" value="${esc(v)}"${ml}></label>`;
    case 'number': return `<label>${esc(label)}<input id="${id}" data-k="${key}" data-num type="number" min="1" max="240" value="${esc(v)}"></label>`;
    case 'textarea': return `<label>${esc(label)}${h}<textarea id="${id}" data-k="${key}" rows="4"${ml}>${esc(v)}</textarea></label>`;
    case 'color': return `<label>${esc(label)}<input id="${id}" data-k="${key}" type="color" value="${esc(v || '#1747d1')}" style="max-width:120px;padding:4px"></label>`;
    case 'lines': return `<label>${esc(label)}<textarea id="${id}" data-k="${key}" data-lines rows="5">${esc((v || []).join('\n'))}</textarea></label>`;
    case 'lesson': return `<label>${esc(label)}<select id="${id}" data-k="${key}"><option value="">— Dẫn tới trang Văn bản luật —</option>${lessonOpts().map(([i, t]) => `<option value="${esc(i)}"${i === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    case 'cat': return `<label>${esc(label)}<select id="${id}" data-k="${key}">${CATS.map(c => `<option value="${esc(c.id)}"${c.id === v ? ' selected' : ''}>${esc(c.n)}</option>`).join('')}</select></label>`;
    case 'lessons': return `<fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;margin-bottom:4px">${esc(label)}</legend><div class="picks" data-multi="${key}">${lessonOpts().map(([i, t]) => `<label><input type="checkbox" value="${esc(i)}"${(v || []).includes(i) ? ' checked' : ''}>${esc(t)}</label>`).join('')}</div></fieldset>`;
    case 'aud': return `<fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;margin-bottom:4px">${esc(label)}</legend><div class="picks" data-multi="${key}" style="max-height:none;grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${AUD.map(a => `<label><input type="checkbox" value="${esc(a.id)}"${(v || []).includes(a.id) ? ' checked' : ''}>${esc(a.n)}</label>`).join('')}</div></fieldset>`;
    case 'html': return `<div><b style="font-size:15px">${esc(label)}</b> <span class="hint">Gõ trực tiếp như Word. Dán từ Word/Google Docs được, định dạng lạ sẽ tự bỏ khi lưu.</span>
      <div class="tb" role="toolbar" aria-label="Định dạng">
       <button type="button" data-cmd="bold"><b>Đậm</b></button><button type="button" data-cmd="italic"><i>Nghiêng</i></button>
       <button type="button" data-cmd="formatBlock" data-v="H2">Tiêu đề</button><button type="button" data-cmd="formatBlock" data-v="H3">Tiêu đề nhỏ</button><button type="button" data-cmd="formatBlock" data-v="P">Đoạn thường</button>
       <button type="button" data-cmd="insertUnorderedList">• Danh sách</button><button type="button" data-cmd="insertOrderedList">1. Danh sách</button>
       <button type="button" data-cmd="note">Khung lưu ý</button><button type="button" data-cmd="table">Bảng</button>
       <button type="button" data-cmd="createLink">Liên kết</button><button type="button" data-cmd="removeFormat">Bỏ định dạng</button>
       <button type="button" data-cmd="src">Xem mã HTML</button></div>
      <div class="ed" contenteditable="true" data-html="${key}" aria-label="${esc(label)}">${v || ''}</div>
      <textarea data-src="${key}" rows="16" hidden style="border-radius:0 0 10px 10px;font-family:monospace;font-size:14px">${esc(v)}</textarea></div>`;
    case 'quiz': return `<label>${esc(label)} <span class="hint">Mỗi câu: dòng đầu là câu hỏi, các dòng sau là đáp án; đáp án đúng bắt đầu bằng dấu *, đáp án sai bắt đầu bằng dấu -. Các câu cách nhau một dòng trống.</span>
      <textarea data-quiz="${key}" rows="8" placeholder="Doanh thu bán hàng ghi vào bên nào?&#10;* Có TK 511&#10;- Nợ TK 511">${esc(quizText(v))}</textarea></label>`;
  }
  return '';
}
const quizText = q => (q || []).map(x => [x.q, ...x.o.map((o, i) => (i === x.c ? '* ' : '- ') + o)].join('\n')).join('\n\n');
const quizParse = s => s.split(/\n\s*\n/).map(b => {
  const ls = b.split('\n').map(x => x.trim()).filter(Boolean); if (ls.length < 3) return null;
  const o = [], c = []; ls.slice(1).forEach(l => { const ok = l.startsWith('*'); o.push(l.replace(/^[*\-+•]\s*/, '')); if (ok) c.push(o.length - 1); });
  return {q: ls[0], o, c: c[0] ?? 0};
}).filter(Boolean);

function bind(o, box) {
  box.querySelectorAll('[data-k]').forEach(e => e.addEventListener('input', () => {
    const k = e.dataset.k; o[k] = e.dataset.lines !== undefined ? e.value.split('\n').map(x => x.trim()).filter(Boolean) : e.dataset.num !== undefined ? +e.value : e.value;
    markDirty(); if (SEC[cur].title) refreshTitle();
  }));
  box.querySelectorAll('[data-multi]').forEach(g => g.addEventListener('change', () => { o[g.dataset.multi] = [...g.querySelectorAll('input:checked')].map(i => i.value); markDirty(); }));
  box.querySelectorAll('[data-quiz]').forEach(t => t.addEventListener('input', () => { o[t.dataset.quiz] = quizParse(t.value); markDirty(); }));
  box.querySelectorAll('[data-html]').forEach(ed => {
    const k = ed.dataset.html, src = box.querySelector(`[data-src="${k}"]`);
    ed.addEventListener('input', () => { o[k] = ed.innerHTML; markDirty(); });
    src.addEventListener('input', () => { o[k] = src.value; markDirty(); });
    box.querySelectorAll('.tb button').forEach(b => b.addEventListener('mousedown', e => e.preventDefault()));
    box.querySelectorAll('.tb button').forEach(b => b.addEventListener('click', () => {
      const c = b.dataset.cmd;
      if (c === 'src') { const show = src.hidden; if (show) src.value = ed.innerHTML; else { ed.innerHTML = src.value; o[k] = src.value; } src.hidden = !show; ed.hidden = show; b.textContent = show ? 'Quay lại soạn thảo' : 'Xem mã HTML'; return; }
      ed.focus();
      if (c === 'createLink') { const u = prompt('Địa chỉ liên kết (https://… hoặc #bai-a1):'); if (u) document.execCommand('createLink', false, u); }
      else if (c === 'note') document.execCommand('insertHTML', false, '<div class="note"><b>Lưu ý:</b> …</div><p></p>');
      else if (c === 'table') document.execCommand('insertHTML', false, '<div class="scroll"><table><thead><tr><th>Cột 1</th><th>Cột 2</th></tr></thead><tbody><tr><td>…</td><td>…</td></tr><tr><td>…</td><td>…</td></tr></tbody></table></div><p></p>');
      else document.execCommand(c, false, b.dataset.v || null);
      o[k] = ed.innerHTML; markDirty();
    }));
  });
}

function refreshTitle() {
  const b = $('#items')?.querySelector(`[data-i="${sel}"]`); if (b) b.textContent = itemTitle(C[cur][sel], sel);
}
const itemTitle = (x, i) => (SEC[cur].title(x) || '(chưa có tiêu đề)').slice(0, 70) || `Mục ${i + 1}`;

function render() {
  tabs();
  const S = SEC[cur], data = C[cur];
  const head = `<div class="card"><h2>${esc(S.n)}</h2><p class="mut" style="margin-top:-8px">${esc(S.d)}. ${C.custom.includes(cur) ? 'Mục này đang dùng nội dung bạn đã sửa.' : 'Mục này đang dùng nội dung mặc định.'}</p>`;
  const foot = `<div class="save"><button type="button" class="pri" id="save">Lưu và cập nhật website</button><span id="dirty" class="dirty"></span>${C.custom.includes(cur) ? '<button type="button" id="reset" class="del" style="margin-left:auto">Khôi phục mặc định</button>' : ''}</div></div>`;
  let body = '';
  if (S.obj) body = `<form id="form" onsubmit="return false">${S.fields.map(f => field(data, f)).join('')}</form>`;
  else if (S.pick) body = `<p>Đánh dấu các bài muốn hiện trong mục “Bài giảng nổi bật” ở trang chủ (hiện theo thứ tự trong danh sách).</p><div class="picks" id="fpick" style="max-height:60vh">${C.lessons.map(l => `<label><input type="checkbox" value="${esc(l.id)}"${data.includes(l.id) ? ' checked' : ''}>${esc(l.t)}</label>`).join('')}</div>`;
  else {
    if (sel >= data.length) sel = Math.max(0, data.length - 1);
    body = `<div class="le"><div><div class="bar"><button type="button" id="add">+ Thêm mới</button><button type="button" id="up" aria-label="Lên trên">↑</button><button type="button" id="down" aria-label="Xuống dưới">↓</button><button type="button" id="del" class="del">Xóa</button></div>
      <div class="items" id="items">${data.map((x, i) => `<button type="button" data-i="${i}" aria-current="${i === sel}">${esc(itemTitle(x, i))}</button>`).join('') || '<p class="mut">Chưa có mục nào.</p>'}</div></div>
      <form id="form" onsubmit="return false">${data[sel] ? (S.view ? `<p class="mut" style="margin:0">Mã bài: ${esc(data[sel].id)} · <a href="${esc(S.view(data[sel]))}" target="_blank">Xem trên website ↗</a> (sau khi lưu)</p>` : '') + S.fields.map(f => field(data[sel], f)).join('') : ''}</form></div>`;
  }
  $('#pane').innerHTML = head + body + foot;
  if (dirty) markDirty();
  if (S.obj) bind(data, $('#form'));
  else if (S.pick) $('#fpick').addEventListener('change', () => { C.featured = [...$('#fpick').querySelectorAll('input:checked')].map(i => i.value); markDirty(); });
  else {
    if (data[sel]) bind(data[sel], $('#form'));
    $('#items').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { sel = +b.dataset.i; render(); } });
    $('#add').onclick = () => { data.push(S.blank()); sel = data.length - 1; markDirty(); render(); $('#form input,#form textarea')?.focus(); };
    $('#up').onclick = () => { if (sel > 0) { [data[sel - 1], data[sel]] = [data[sel], data[sel - 1]]; sel--; markDirty(); render(); } };
    $('#down').onclick = () => { if (sel < data.length - 1) { [data[sel + 1], data[sel]] = [data[sel], data[sel + 1]]; sel++; markDirty(); render(); } };
    $('#del').onclick = () => { if (data[sel] && confirm(`Xóa “${itemTitle(data[sel], sel)}”? Nhớ bấm Lưu để áp dụng.`)) { data.splice(sel, 1); markDirty(); render(); } };
  }
  $('#save').onclick = save;
  if ($('#reset')) $('#reset').onclick = reset;
}

async function post(act, extra) {
  const fd = new FormData(); fd.append('csrf', CSRF); fd.append('act', act); fd.append('sec', cur);
  Object.entries(extra || {}).forEach(([k, v]) => fd.append(k, v));
  const r = await fetch('admin.php', {method: 'POST', body: fd, credentials: 'same-origin'});
  try { return await r.json(); } catch (e) { return {ok: false, msg: 'Phiên đăng nhập đã hết hạn. Hãy sao lưu nội dung đang soạn, tải lại trang và đăng nhập lại.'}; }
}
async function save() {
  const b = $('#save'); b.disabled = true; b.textContent = 'Đang lưu…';
  if (cur === 'lessons') { const ids = C.lessons.map(l => l.id); if (new Set(ids).size !== ids.length) { say('Có hai bài trùng mã, hãy xóa bớt một bài.', false); b.disabled = false; b.textContent = 'Lưu và cập nhật website'; return; } }
  const r = await post('content_save', {data: JSON.stringify(C[cur])});
  b.disabled = false; b.textContent = 'Lưu và cập nhật website';
  if (!r.ok) { say(r.msg || 'Chưa lưu được.', false); return; }
  C[cur] = r.data; if (!C.custom.includes(cur)) C.custom.push(cur); dirty = false; render(); say(r.msg);
}
async function reset() {
  if (!confirm('Bỏ toàn bộ chỉnh sửa của mục này và quay về nội dung mặc định?')) return;
  const r = await post('content_reset');
  if (r.ok) { dirty = false; location.reload(); } else say(r.msg, false);
}

$('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b && b.dataset.tab !== cur) go(b.dataset.tab); });
render();
})();

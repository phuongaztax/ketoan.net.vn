// Kiểm tra dữ liệu mục Ôn tập: bút toán cân, tài khoản có trong Thông tư 99, không trùng mã, đáp án sai không trùng đáp án đúng.
//   node tools/kiem-tra-on-tap.js
const fs = require('fs'), path = require('path');
const doc = f => fs.readFileSync(path.join(__dirname, '../assets/js', f), 'utf8');
const KT = new Function(doc('on-tap-ke-toan.js') + ';' + doc('so-do-chu-t.js') + ';' + doc('tai-khoan-chi-tiet.js') + ';' + doc('chuan-muc-chi-tiet.js') + ';' + doc('chuyen-de-ke-toan.js') + ';return KT')();
let loi = 0; const bao = (...a) => { loi++; console.log('LỖI', ...a); };
const tk = new Set(); KT.TK.forEach(a => { tk.add(a[0]); (a[2] || '').split(';').forEach(s => s && tk.add(s.split(' ')[0])); });
const goiY = c => KT.CD[c].s.filter(x => x[0][0] === '~'); KT.TK.forEach(a => goiY(a[0]).forEach(x => tk.add(x[0].slice(1))));
const dong = s => s.split(',').map(x => x.split(':')).map(([c, v]) => [c, +v]);
function butToan(ma, no, co) {
  const N = dong(no), C = dong(co), tong = x => Math.round(x.reduce((t, e) => t + e[1], 0) * 1000);
  [...N, ...C].forEach(([c, v]) => { if (!tk.has(c)) bao(ma, 'không có TK', c); if (!(v > 0)) bao(ma, 'số tiền sai ở TK', c); });
  if (tong(N) !== tong(C)) bao(ma, 'Nợ, Có không cân');
}
const cau = new Set(), ma = new Set(), chuDe = new Set(KT.TN.map(t => t.id));
KT.TN.forEach(t => t.q.forEach(q => {
  if (cau.has(q[0])) bao('trùng câu hỏi:', q[0]); cau.add(q[0]);
  if (q.length !== 5 || new Set([q[1], ...q[2]]).size !== 4) bao(t.id, 'câu hỏi thiếu phần hoặc trùng đáp án:', q[0]);
}));
KT.DK.forEach(d => {
  if (d.length !== 8 || !/^k\d{3}$/.test(d[0]) || !chuDe.has(d[1]) || ![1, 2, 3].includes(d[2])) bao(d[0], 'sai cấu trúc');
  if (ma.has(d[0])) bao('trùng mã', d[0]); ma.add(d[0]); butToan(d[0], d[4], d[5]);
});
KT.CG.forEach(c => {
  if (!c.id || !c.nhom || !c.n || !c.d || !c.cc || !c.de || !c.kq || !c.qt.length || !c.ngt.length || !c.loi.length || !c.meo || !c.meo.length || !c.gc) bao(c.id, 'chuyên đề thiếu phần');
  c.lq.forEach(x => { if (!tk.has(x)) bao(c.id, 'tài khoản liên quan sai', x); });
  c.vd.forEach(g => g[1].forEach((e, i) => { if (e.length !== 4) bao(c.id, 'bút toán sai cấu trúc'); butToan(c.id + ' ' + g[0] + ' ' + (i + 1), e[1], e[2]); }));
  c.bt.forEach(m => { if (!KT.DK.some(q => q[0] === m)) bao(c.id, 'không có bài tập', m); });
  [c.tb, c.dc].forEach(b => b.r.forEach(r => { if (r.length !== b.h.length) bao(c.id, 'bảng lệch cột', r[0]); }));
});
KT.BT.forEach(b => b.b.forEach((e, i) => butToan(b.id + ' bút toán ' + (i + 1), e[1], e[2])));
KT.TK.forEach(([c]) => { if (!KT.CT[c]) bao(c, 'chưa có sơ đồ chữ T'); });
Object.entries(KT.CT).forEach(([c, t]) => {
  if (!KT.TK.some(a => a[0] === c)) bao(c, 'có sơ đồ chữ T nhưng không phải tài khoản cấp 1');
  if (!t.no.length || !t.co.length || t.d.length !== 2) bao(c, 'sơ đồ chữ T thiếu phần');
  if (/^[5-9]/.test(c) !== !(t.d[0] || t.d[1])) bao(c, 'số dư cuối kỳ không đúng loại tài khoản');
  [...t.no, ...t.co].forEach(r => { const [k, nd] = r.split('|'); if (!nd) bao(c, 'thiếu nội dung:', r); if (k !== '…') k.split(', ').forEach(x => { if (!tk.has(x)) bao(c, 'sơ đồ chữ T có TK không tồn tại:', x); }); });
});
// Số hiệu chuẩn mực lấy từ danh sách ở mục Văn bản luật (app.js)
const VAS = new Set([...doc('app.js').matchAll(/\["(\d\d)", "/g)].map(m => m[1]));
if (VAS.size !== 26) bao('danh sách chuẩn mực không đủ 26:', VAS.size);
const MAU = { TT: ['01', '02', '03', '04', '05', '06', '07', '08a', '08b', '09'], VT: ['01', '02', '03', '04', '05', '06', '07'], BH: ['01', '02'], LĐTL: ['01', '02', '03', '04', '05', '06', '07', '08'], TSCĐ: ['01', '02', '03', '04', '05', '06'] };
KT.TK.forEach(([c]) => {
  const q = KT.CD[c]; if (!q) return bao(c, 'chưa có nội dung chi tiết');
  if (!q.g || !q.v.length) bao(c, 'thiếu câu tóm tắt hoặc phần chuẩn mực');
  q.v.forEach(x => { if (x.length !== 4 || !VAS.has(x[0]) || !/^\d+(, \d+)*$/.test(x[1]) || !x[2] || !x[3]) bao(c, 'sai dòng chuẩn mực:', x.join('|')); });
  q.v.forEach(x => { if ((KT.VC[x[0] + '|' + x[1]] || []).length < 2) bao(c, 'chuẩn mực chưa có ý cụ thể:', x[0], x[1]); x[1].split(', ').forEach(d => { if (!(KT.VN[x[0] + '.' + d] || []).length) bao(c, 'thiếu nguyên văn', x[0], 'đoạn', d); }); });
  if (!q.e.t || !q.e.s || !q.e.r || !q.e.b.length) bao(c, 'thiếu ví dụ');
  q.e.b.forEach((x, i) => { if (x.length !== 3 || !x[2]) bao(c, 'ví dụ sai cấu trúc'); else butToan(c + ' ví dụ bút toán ' + (i + 1), x[0], x[1]); });
  if (!q.e.b.some(x => dong(x[0] + ',' + x[1]).some(y => y[0].slice(0, 3) === c)) && c !== '413') bao(c, 'ví dụ không có tài khoản này');
  const sub = (KT.TK.find(x => x[0] === c)[2] || '').split(';').filter(Boolean).map(x => x.split(' ')[0]);
  if (sub.length ? sub.join() !== q.s.map(x => x[0]).join() : q.s.length !== 1 + goiY(c).length || q.s[0][0] !== '?' || !q.s[0][1]) bao(c, 'mục #s không khớp danh sách tài khoản chi tiết');
  goiY(c).forEach(x => { const m = x[0].slice(1); if (m.slice(0, 3) !== c || !x[1] || !x[2] || !x[3] || x.length % 2) bao(m, 'gợi ý thiếu phần');
    for (let i = 5; i < x.length; i += 2) { const [no, co] = x[i].split('>'); butToan('gợi ý ' + m, no, co); if (i === 5 && !dong(x[i].replace('>', ',')).some(y => y[0] === m)) bao(m, 'ví dụ không dùng tài khoản này'); } });
  sub.forEach((m, i) => { const x = q.s[i] || []; if (!x[1]) bao(m, 'thiếu nội dung'); if (sub.some(y => y !== m && y.startsWith(m))) return;
    if (!x[2] || !x[3]) return bao(m, 'thiếu ví dụ'); const [no, co] = x[3].split('>'); butToan('ví dụ ' + m, no, co); if (!dong(x[3].replace('>', ',')).some(y => y[0] === m)) bao(m, 'ví dụ không dùng tài khoản này'); });
  if (!q.n.length || !q.b.length || !q.c.length || q.m.length < 2) bao(c, 'thiếu nguyên tắc, báo cáo tài chính, chứng từ hoặc mẹo');
  q.n.forEach(x => { if (!x.t || !x.h || x.h.length > 45) bao(c, 'nguyên tắc trống hoặc nhãn sai ở điểm', x.d); });
  q.b.forEach(x => { if (x.length !== 4 || !/^B0[12]$/.test(x[0]) || !x[2] || !x[3]) bao(c, 'sai dòng báo cáo tài chính:', x.join('|')); });
  q.c.concat(q.m).forEach(x => [...x.matchAll(/(\d\d[ab]?)-(TT|VT|BH|LĐTL|TSCĐ)/g)].forEach(m => { if (!MAU[m[2]].includes(m[1])) bao(c, 'không có biểu mẫu', m[0]); }));
});
Object.keys(KT.CD).forEach(c => { if (!KT.TK.some(a => a[0] === c)) bao(c, 'có nội dung chi tiết nhưng không phải tài khoản cấp 1'); });
console.log(`${KT.TK.length} tài khoản, ${cau.size} câu trắc nghiệm, ${KT.DK.length} bài định khoản, ${KT.BT.length} bài tổng hợp. ${loi ? loi + ' lỗi' : 'Không có lỗi'}.`);
process.exit(loi ? 1 : 0);

// Kiểm tra dữ liệu mục Ôn tập: bút toán cân, tài khoản có trong Thông tư 99, không trùng mã, đáp án sai không trùng đáp án đúng.
//   node tools/kiem-tra-on-tap.js
const fs = require('fs'), path = require('path');
const doc = f => fs.readFileSync(path.join(__dirname, '../assets/js', f), 'utf8');
const KT = new Function(doc('on-tap-ke-toan.js') + ';' + doc('so-do-chu-t.js') + ';return KT')();
let loi = 0; const bao = (...a) => { loi++; console.log('LỖI', ...a); };
const tk = new Set(); KT.TK.forEach(a => { tk.add(a[0]); (a[2] || '').split(';').forEach(s => s && tk.add(s.split(' ')[0])); });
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
KT.BT.forEach(b => b.b.forEach((e, i) => butToan(b.id + ' bút toán ' + (i + 1), e[1], e[2])));
KT.TK.forEach(([c]) => { if (!KT.CT[c]) bao(c, 'chưa có sơ đồ chữ T'); });
Object.entries(KT.CT).forEach(([c, t]) => {
  if (!KT.TK.some(a => a[0] === c)) bao(c, 'có sơ đồ chữ T nhưng không phải tài khoản cấp 1');
  if (!t.n.length || !t.no.length || !t.co.length || t.d.length !== 2) bao(c, 'sơ đồ chữ T thiếu phần');
  if (/^[5-9]/.test(c) !== !(t.d[0] || t.d[1])) bao(c, 'số dư cuối kỳ không đúng loại tài khoản');
  [...t.no, ...t.co].forEach(r => { const [k, nd] = r.split('|'); if (!nd) bao(c, 'thiếu nội dung:', r); if (k !== '…') k.split(', ').forEach(x => { if (!tk.has(x)) bao(c, 'sơ đồ chữ T có TK không tồn tại:', x); }); });
});
console.log(`${KT.TK.length} tài khoản, ${cau.size} câu trắc nghiệm, ${KT.DK.length} bài định khoản, ${KT.BT.length} bài tổng hợp. ${loi ? loi + ' lỗi' : 'Không có lỗi'}.`);
process.exit(loi ? 1 : 0);

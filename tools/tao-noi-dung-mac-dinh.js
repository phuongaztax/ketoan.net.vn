// Tạo lại file noi-dung-mac-dinh.json từ dữ liệu trong assets/js/app.js.
// Chạy sau khi sửa trực tiếp bài giảng, tin, dịch vụ, chương trình kèm… trong app.js,
// để trang quản trị (admin.php > Nội dung trang) hiện đúng nội dung mặc định mới.
//   npm install      (chỉ lần đầu)
//   npm run defaults
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const root = path.join(__dirname, '..');
const outFile = path.join(root, 'noi-dung-mac-dinh.json');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let js = fs.readFileSync(path.join(root, 'assets/js/app.js'), 'utf8');

// Mở dữ liệu nội bộ ra ngoài để đọc (chỉ trong bản chạy thử này)
const hook = "addEventListener('hashchange',route);route();";
if (!js.includes(hook)) { console.error('Không tìm thấy điểm khởi động trong app.js'); process.exit(1); }
js = js.replace(hook, 'window.__g={L,NEWS,COURSES,SVC,FAQ,CATS,AUD,catOf};' + hook);
const onTap = fs.readFileSync(path.join(root, 'assets/js/on-tap-ke-toan.js'), 'utf8'); // app.js cần dữ liệu này để khởi động
html = html.replace('<script src="content.php"></script>', '')
           .replace('<script src="assets/js/on-tap-ke-toan.js"></script>', '<script>' + onTap + '</script>')
           .replace('<script src="assets/js/so-do-chu-t.js"></script>', '')
           .replace('<script src="assets/js/app.js"></script>', '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>');

const vc = new VirtualConsole();
vc.on('jsdomError', e => { if (!/Not implemented/.test(e.message)) console.error('Lỗi trang:', e.message); });
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://ketoan.net.vn/#home', virtualConsole: vc, pretendToBeVisual: true });
const w = dom.window;
w.scrollTo = () => {};

setTimeout(() => {
  const g = w.__g;
  if (!g) { console.error('Không đọc được dữ liệu, kiểm tra lỗi trong app.js'); process.exit(1); }
  const q = s => w.document.querySelector(s);
  const old = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
  const plain = x => JSON.parse(JSON.stringify(x));
  const out = {
    settings: old.settings || {
      topbar: 'Kèm 1 kèm 1 kế toán – thuế', phone: '0901 455 988', zalo: '0901455988',
      hours: 'Thứ Hai – Thứ Sáu, 8:00–17:00 (nghỉ trưa 12:00–13:30).',
      heroBadge: q('#hero-badge').textContent, heroTitle: q('#hero-h1').textContent, heroLead: q('#hero-lead').textContent
    },
    featured: old.featured || ['a3', 'b2', 'e1', 'b4', 'b5', 'c2', 'c3', 'c4'],
    news: g.NEWS.map(n => ({ k: n.k, t: n.t, l: n.l || '' })),
    faq: g.FAQ.map(f => ({ q: f.q, a: f.a })),
    courses: g.COURSES.map(c => ({ n: c.n, lv: c.lv, c: c.c, f: c.f, s: c.s, fit: c.fit, out: c.out, items: [...c.items] })),
    services: plain(g.SVC),
    lessons: g.L.map(x => ({ id: x.id, m: x.m, cat: g.catOf(x.id).id, t: x.t, min: x.min, a: [...x.a], s: x.s, lb: x.lb || '', b: x.b.trim(), q: plain(x.q || []) })),
    meta: { cats: g.CATS.map(c => ({ id: c.id, n: c.n })), aud: Object.entries(g.AUD).map(([k, v]) => ({ id: k, n: v.n })) }
  };
  fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
  console.log(`Đã ghi noi-dung-mac-dinh.json: ${out.lessons.length} bài giảng, ${out.news.length} tin, ${out.courses.length} chương trình, ${out.services.length} dịch vụ, ${out.faq.length} câu hỏi.`);
  process.exit(0);
}, 500);

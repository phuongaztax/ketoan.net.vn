// Đóng gói các file cần tải lên hosting vào thư mục dist/ (rồi nén thủ công hoặc kéo thả lên public_html).
//   npm run zip
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dist = path.join(root, 'dist');
const files = ['index.html', 'chu-doanh-nghiep.html', 'giao-dich-lien-ket.html', 'thanh-toan-khong-dung-tien-mat.html', 'admin.php', 'api.php', 'common.php', 'content.php', 'download.php', 'student.php',
  'admin-noidung.js', 'noi-dung-mac-dinh.json', 'manifest.webmanifest', 'sw.js',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', '.htaccess', 'robots.txt', 'sitemap.xml',
  'assets/css/style.css', 'assets/css/chuyen-de.css', 'assets/js/on-tap-ke-toan.js', 'assets/js/so-do-chu-t.js', 'assets/js/app.js', 'assets/js/bai-viet.js', 'assets/img/logo.png', 'assets/img/hero.webp',
  'assets/img/chuyen-muc/thue-gtgt.webp', 'assets/img/chuyen-muc/ho-kinh-doanh.webp'];
fs.rmSync(dist, { recursive: true, force: true });
for (const f of files) {
  const src = path.join(root, f), dst = path.join(dist, f);
  if (!fs.existsSync(src)) { console.error('Thiếu file:', f); process.exit(1); }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}
console.log(`Đã chép ${files.length} file vào dist/. Tải toàn bộ nội dung thư mục dist/ lên public_html (giữ nguyên thư mục data/ và uploads/ trên hosting).`);

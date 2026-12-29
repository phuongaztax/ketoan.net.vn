// Đóng gói các file cần tải lên hosting vào thư mục dist/ (rồi nén thủ công hoặc kéo thả lên public_html).
//   npm run zip
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dist = path.join(root, 'dist');
const files = ['index.html', 'chu-doanh-nghiep.html', 'giao-dich-lien-ket.html', 'thanh-toan-khong-dung-tien-mat.html', 'admin.php', 'api.php', 'common.php', 'content.php', 'download.php', 'student.php',
  'admin-noidung.js', 'noi-dung-mac-dinh.json', 'manifest.webmanifest', 'sw.js',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', '.htaccess', 'robots.txt', 'sitemap.xml',
  'assets/mau/BCTC-nam-TT99.xlsx', 'assets/mau/Thuyet-minh-B09-DN-TT99.docx', 'assets/mau/BCTC-giua-nien-do-TT99.xlsx', 'assets/mau/Thuyet-minh-B09a-DN-TT99.docx', 'assets/mau/BCTC-khong-lien-tuc-TT99.xlsx', 'assets/mau/Thuyet-minh-B09-DNKLT-TT99.docx',
  'assets/css/style.css', 'assets/css/chuyen-de.css', 'assets/js/on-tap-ke-toan.js', 'assets/js/so-do-chu-t.js', 'assets/js/tai-khoan-chi-tiet.js', 'assets/js/chuan-muc-chi-tiet.js', 'assets/js/chuyen-de-ke-toan.js', 'assets/js/app.js', 'assets/js/bai-viet.js', 'assets/img/logo.png', 'assets/img/hero.webp',
  'assets/img/chuyen-muc/thue-gtgt.webp', 'assets/img/chuyen-muc/ho-kinh-doanh.webp',
  'assets/img/chuyen-muc/thue-tncn.webp', 'assets/img/chuyen-muc/thue-tndn.webp', 'assets/img/chuyen-muc/hoa-don.webp', 'assets/img/chuyen-muc/tt99.webp', 'assets/img/chuyen-muc/ke-toan-tong-hop.webp', 'assets/img/chuyen-muc/luong-bao-hiem.webp', 'assets/img/chuyen-muc/chu-doanh-nghiep.webp', 'assets/img/chuyen-muc/sinh-vien.webp', 'assets/img/bai-viet/giao-dich-lien-ket.webp', 'assets/img/bai-viet/thanh-toan-khong-dung-tien-mat.webp', 'assets/img/bai-viet/nam-con-so.webp', 'assets/img/bai-viet/rui-ro-thue.webp', 'assets/img/bai-viet/bao-cao-tai-chinh.webp', 'assets/img/chuong-trinh/ke-toan-tu-so-0.webp', 'assets/img/chuong-trinh/ke-toan-tong-hop.webp', 'assets/img/chuong-trinh/ke-khai-thue.webp', 'assets/img/chuong-trinh/chu-doanh-nghiep.webp', 'assets/img/chuong-trinh/misa-excel.webp', 'assets/img/dich-vu.webp', 'assets/img/chia-se.png'];
fs.rmSync(dist, { recursive: true, force: true });
for (const f of files) {
  const src = path.join(root, f), dst = path.join(dist, f);
  if (!fs.existsSync(src)) { console.error('Thiếu file:', f); process.exit(1); }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}
console.log(`Đã chép ${files.length} file vào dist/. Tải toàn bộ nội dung thư mục dist/ lên public_html (giữ nguyên thư mục data/ và uploads/ trên hosting).`);

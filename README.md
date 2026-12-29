# ketoan.net.vn – Website và app học kế toán, kê khai thuế

Website dạy kế toán và kê khai thuế, tập trung vào **kèm 1-1**. Viết bằng HTML, CSS, JavaScript thuần, cộng thêm vài file PHP. **Không cần database và không cần bước build**: sửa file xong là chạy được ngay.

## 1. Mở và chạy thử trong VS Code

1. Giải nén, rồi trong VS Code chọn **File → Open Folder…** và mở thư mục `ketoan-net-vn`.
2. Cài các tiện ích VS Code gợi ý khi được hỏi (PHP Intelephense, PHP Server).
3. Cài PHP 8 trên máy nếu chưa có:
   - Windows: tải tại windows.php.net, hoặc dùng XAMPP / Laragon.
   - macOS: `brew install php`.
   - Kiểm tra bằng lệnh `php -v`.
4. Chạy website: nhấn **Ctrl+Shift+B**, hoặc mở Terminal và gõ:
   ```
   php -S localhost:8000
   ```
   Sau đó mở trình duyệt tại http://localhost:8000
5. Trang quản trị nằm ở http://localhost:8000/admin.php. Lần đầu mở trang sẽ yêu cầu tạo tài khoản chủ web.

> Mở thẳng file `index.html` (không qua PHP) thì vẫn xem được giao diện. Các phần cần máy chủ sẽ không chạy: trang quản trị, tài khoản học viên, biểu mẫu tải lên, cài app.

Một số tác vụ cần Node.js. Cài từ nodejs.org rồi chạy `npm install` một lần:

| Lệnh | Việc |
|---|---|
| `npm run dev` | Chạy website ở cổng 8000 |
| `npm run check` | Kiểm tra lỗi cú pháp các file JS |
| `npm run check:php` | Kiểm tra lỗi cú pháp các file PHP |
| `npm run defaults` | Tạo lại `noi-dung-mac-dinh.json` sau khi sửa dữ liệu trong `app.js` |
| `npm run zip` | Chép các file cần tải lên hosting vào thư mục `dist/` |

Các lệnh này cũng có sẵn trong VS Code: **Terminal → Run Task…**

## 2. Cấu trúc thư mục

```
index.html              Khung trang: header, menu, các "view" (mỗi trang là một <section class="view" id="v-…">), footer
chu-doanh-nghiep.html   Trang tổng hợp bài viết cho chủ doanh nghiệp (kiểu trang tin)
giao-dich-lien-ket.html, thanh-toan-khong-dung-tien-mat.html   Các bài viết, có menu, thanh chuyên mục và footer riêng: đổi menu hoặc CATS thì đổi cả ở đây và ở chu-doanh-nghiep.html
assets/js/bai-viet.js   Danh sách bài hiện trên trang tổng hợp
assets/css/chuyen-de.css  Giao diện chung của các trang chuyên đề
assets/css/style.css    Toàn bộ giao diện (màu chủ đạo trong :root: --b xanh, --y vàng, --r đỏ)
assets/js/app.js        Dữ liệu và chức năng phía trình duyệt
assets/js/so-do-chu-t.js  Sơ đồ chữ T của 71 tài khoản (KT.CT), nạp sau on-tap-ke-toan.js. Sửa xong chạy: node tools/kiem-tra-on-tap.js
assets/js/tai-khoan-chi-tiet.js  Nguyên tắc kế toán, tác động của chuẩn mực kế toán (VAS), vị trí trên báo cáo tài chính, chứng từ, mẹo của 71 tài khoản (KT.CD). Chỉ nạp khi mở mục Tài khoản, sơ đồ chữ T. Sửa xong chạy: node tools/kiem-tra-on-tap.js
assets/js/chuan-muc-chi-tiet.js  Ý cụ thể (KT.VC) và nguyên văn (KT.VN) các đoạn chuẩn mực được dẫn ở mục Tài khoản. Nạp cùng tai-khoan-chi-tiet.js
assets/js/chuyen-de-ke-toan.js  Tab Chuyên đề (KT.CG): quy trình, nguyên tắc, bút toán, lỗi hay gặp, mã bài tập. Thêm chuyên đề mới thì thêm một mục vào KT.CG
assets/mau/              Biểu mẫu báo cáo tài chính Thông tư 99 (Excel có công thức, Word). Danh sách hiện ở mục Biểu mẫu là hằng MAU trong app.js
assets/js/on-tap-ke-toan.js  Dữ liệu mục Ôn tập phần kế toán theo Thông tư 99: KT.TK (71 tài khoản), KT.TN (trắc nghiệm), KT.DK (định khoản có số tiền), KT.BT (bài tổng hợp). Nạp trước app.js. Mã bài k001, b1… không được đổi vì dùng để lưu tiến độ học viên; thêm bài thì thêm mã mới. Sửa xong chạy: node tools/kiem-tra-on-tap.js
assets/img/hero.webp    Hình đầu trang chủ
assets/img/chuyen-muc/  Hình minh họa từng chuyên mục bài giảng (1280 x 720)
assets/img/bai-viet/    Hình bài viết Chủ doanh nghiệp (gắn qua `anh` trong bai-viet.js)
assets/img/chuong-trinh/ Hình chương trình kèm 1-1 (gắn qua `CIMG` trong app.js, khớp tên chương trình)
assets/img/dich-vu.webp  Hình trang Dịch vụ
assets/img/chia-se.png   Ảnh hiện khi gửi link qua Zalo, Facebook
assets/img/logo.png     Logo cũ, hiện không dùng
admin.php               Trang quản trị: Nội dung trang, Biểu mẫu, Học viên, đổi mật khẩu
admin-noidung.js        Trình sửa nội dung trong trang quản trị
common.php              Hàm dùng chung: đọc/ghi JSON, khóa file, làm sạch dữ liệu, lọc HTML bài giảng
content.php             Trả nội dung chủ web đã sửa (data/site.json) cho trang chủ
student.php             API tài khoản học viên: đăng ký, đăng nhập, đồng bộ tiến độ
api.php, download.php   Danh sách và tải biểu mẫu
noi-dung-mac-dinh.json  Nội dung mặc định hiển thị trong trang quản trị (tạo bằng npm run defaults)
manifest.webmanifest, sw.js, icon-*.png   Phần "app cài từ website" (PWA)
.htaccess               Cấu hình Apache: chuyển sang HTTPS, bỏ www, chặn file nội bộ (bật SSL trước khi tải lên)
robots.txt, sitemap.xml Khai báo cho Google (sửa lastmod trong sitemap.xml khi cập nhật lớn)
deploy/                 Cấu hình Docker và hướng dẫn cập nhật trên VPS
tools/                  Script hỗ trợ (tạo nội dung mặc định, đóng gói)
data/, uploads/         Tự tạo khi chạy: dữ liệu thật (KHÔNG đưa lên git, nhớ sao lưu trên hosting)
```

## 3. Bản đồ `assets/js/app.js`

Toàn bộ mã nằm trong một khối `{ … }` nên các biến không lọt ra ngoài phạm vi toàn cục. Dùng **Ctrl+F** tìm theo tên:

| Tìm | Nội dung |
|---|---|
| `const AUD` | 4 nhóm người học: người mới, sinh viên, người đi làm, chủ doanh nghiệp |
| `const L=[` | **Bài giảng**: id, tiêu đề, phút đọc, đối tượng, tóm tắt, nội dung HTML, câu hỏi cuối bài |
| `const PATH` | Thứ tự bài trong từng khóa học |
| `const GOV` | Đường link văn bản luật trên trang của Chính phủ |
| `const LAWG` | Trang **Văn bản luật**, chia theo sắc thuế |
| `const CATS` | Chuyên mục bài giảng |
| `const NEWS` | Tin "Điểm mới cần nắm" |
| `const COURSES` | Các chương trình **kèm 1-1** |
| `const SVC` | **Dịch vụ** |
| `const FAQ` | Câu hỏi thường gặp |
| `function home()` | Dựng trang chủ |
| `const QZ` | Bài kiểm tra 60 giây ở trang chủ |
| `const TK=[` | Hướng dẫn từng tờ khai trên HTKK (trang **Kê khai thuế**) |
| `const BR`, `function pit` | Biểu thuế TNCN lũy tiến |
| `const HOL`, `function genYear` | Ngày nghỉ lễ và cách tính **lịch nộp thuế** (tự lùi hạn khi trùng ngày nghỉ) |
| `function route()` | Điều hướng theo `#hash`, ví dụ `#khoa-hoc`, `#bai-a1`, `#luyen` |
| `const ACC`, `const DK` | Hệ thống tài khoản và 44 nghiệp vụ **luyện định khoản** |
| `function genTK` | Sinh đề **thực hành tờ khai** (01/GTGT, TNCN) |
| `const TN=[` | **Trắc nghiệm Nguyên lý kế toán** (7 chương, 84 câu) |
| `function icsFile`, `checkRemind` | Nhắc hạn nộp thuế (.ics và thông báo) |
| `function initUser`, `function me()` | Tài khoản học viên, trang "Của tôi" |
| `function applySettings` | Áp dụng hotline, tiêu đề… do chủ web sửa trong trang quản trị |

### Thêm bài cho mục Chủ doanh nghiệp

1. Chép `giao-dich-lien-ket.html` thành file mới (tên không dấu, có gạch nối), sửa `title`, `description`, `canonical` và nội dung.
2. Trong `assets/js/bai-viet.js`, thêm một dòng vào **đầu** danh sách `BAI`. Bài đầu tiên tự thành bài nổi bật.
3. Thêm đường dẫn vào `sitemap.xml` và `tools/dong-goi.js`.

### Thêm hình cho chuyên mục

1. Chép hình vào `assets/img/chuyen-muc/`, ví dụ `thue-tncn.webp`.
2. Trong `const CATS`, thêm `img:'thue-tncn'` vào dòng của chuyên mục đó. Chuyên mục chưa có `img` thì tự hiện khối màu có chữ.
3. Thêm đường dẫn hình vào `tools/dong-goi.js`.

### Công cụ tính thuế TNCN

Khung HTML là `id="ke-khai-tncn"` trong `index.html`, chỉ hiện ở chuyên mục Thuế TNCN (`#cm-thue-tncn`, xem `function cm`). Phần tính nằm ở `function pit` và `function calc`.

### Thêm câu trắc nghiệm

Mỗi câu trong `TN` có dạng:

```js
['Câu hỏi?', 'Đáp án đúng', ['Sai 1', 'Sai 2', 'Sai 3'], 'Giải thích']
```

Đáp án đúng luôn viết ở vị trí thứ hai, khi hiển thị trang sẽ tự xáo trộn. Muốn thêm chương mới thì thêm một khối `{id:'c8', n:'Tên chương', d:'Mô tả', q:[…]}`. Nhớ sửa thêm cột "/7" trong `admin.php` (trang Học viên) cho đúng tổng số chương.

### Thêm nghiệp vụ định khoản

Thêm một dòng vào `DK`:

```js
['d45', 'Nội dung nghiệp vụ', ['TK Nợ'], ['TK Có'], 'Giải thích']
```

Mã phải theo dạng `d` + 2 chữ số, vì máy chủ chỉ nhận mã như vậy (xem `student.php`). Tài khoản dùng trong đáp án phải có trong `ACC`.

## 4. Lưu ý khi sửa

- **Nội dung chủ web sửa trong admin được ưu tiên hơn nội dung trong `app.js`.** Mỗi mục đã chỉnh trong admin (tin, dịch vụ, bài giảng…) sẽ thay hẳn dữ liệu mặc định của mục đó. Muốn bản sửa trong code có hiệu lực thì bấm "Khôi phục mặc định" cho mục đó trong admin.
- Sửa dữ liệu mặc định trong `app.js` xong thì chạy `npm run defaults`, để trang quản trị thấy nội dung mới.
- Mọi chữ do người dùng nhập đều phải hiển thị qua hàm `esc()` để chống chèn mã. Nội dung bài giảng (HTML) được `clean_html()` trong `common.php` lọc trước khi lưu.
- Thay đổi CSS/JS lớn thì tăng số phiên bản `ktnv-v…` trong `sw.js` để app trên điện thoại học viên xóa bộ nhớ đệm cũ. App vẫn luôn ưu tiên lấy bản mới khi có mạng.
- Số điện thoại, Zalo, giờ làm việc nên sửa trong admin (**Cài đặt chung**) thay vì sửa code.
- Nội dung thuế (thuế suất, hạn nộp, mẫu tờ khai) cập nhật đến tháng 12/2026. Cần rà lại khi có văn bản mới.

## 5. Đưa lên web

Web thật chạy trên VPS: push lên GitHub rồi `git pull` trên máy chủ, xem `deploy/HUONG-DAN-VPS.md`.

Nếu dùng hosting thường: chạy `npm run zip` rồi tải nội dung thư mục `dist/` lên `public_html`. Nếu không dùng Node thì tải lên đúng các file liệt kê trong `tools/dong-goi.js`.

Xem thêm `HUONG-DAN-CAI-DAT.txt`: tạo tài khoản admin, SSL, sao lưu `data/` và `uploads/`.

**Không ghi đè thư mục `data/` và `uploads/` trên hosting.** Đó là dữ liệu thật: tài khoản admin, học viên, nội dung đã sửa, biểu mẫu.

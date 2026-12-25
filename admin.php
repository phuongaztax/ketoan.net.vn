<?php
// Trang quản trị: đăng nhập, sửa nội dung trang, đăng / sửa / xóa biểu mẫu, đổi mật khẩu.
require __DIR__ . '/common.php';
ensure_dirs();

$https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_name('ktnv_admin');
session_start();
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(16));
$csrf = $_SESSION['csrf'];
$acct = read_json('admin.json', []);
$a = $_GET['a'] ?? '';
$msg = $_SESSION['msg'] ?? ''; unset($_SESSION['msg']);
$err = '';

function go(string $to, string $m = ''): void { if ($m) $_SESSION['msg'] = $m; header("Location: admin.php$to"); exit; }
function check_csrf(): void { if (!hash_equals($_SESSION['csrf'] ?? '', $_POST['csrf'] ?? '')) { http_response_code(400); exit('Phiên làm việc hết hạn, hãy tải lại trang.'); } }
// Dấu vân tay mật khẩu: đổi mật khẩu thì mọi phiên đăng nhập cũ tự hết hiệu lực
function pw_mark(string $hash): string { return hash('sha256', 'ktnv|' . $hash); }
function start_admin(string $user, string $hash): void {
  session_regenerate_id(true);
  $_SESSION['admin'] = $user; $_SESSION['pw'] = pw_mark($hash); $_SESSION['t0'] = $_SESSION['seen'] = time();
  $_SESSION['csrf'] = bin2hex(random_bytes(16));
}
function ip(): string { return $_SERVER['REMOTE_ADDR'] ?? '0'; }

// ---- Tạo tài khoản lần đầu ----
if (!$acct) {
  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();
    $u = trim($_POST['user'] ?? ''); $p = $_POST['pass'] ?? '';
    if (!preg_match('/^[A-Za-z0-9_.]{3,32}$/', $u)) $err = 'Tên đăng nhập 3–32 ký tự, chỉ gồm chữ không dấu, số, dấu chấm hoặc gạch dưới.';
    elseif (strlen($p) < 10) $err = 'Mật khẩu tối thiểu 10 ký tự.';
    elseif ($p !== ($_POST['pass2'] ?? '')) $err = 'Hai lần nhập mật khẩu không khớp.';
    else {
      with_lock(function () use ($u, $p) { if (!read_json('admin.json', [])) write_json('admin.json', ['user' => $u, 'hash' => password_hash($p, PASSWORD_DEFAULT)]); });
      $acct = read_json('admin.json', []);
      if (!hash_equals($acct['user'], $u) || !password_verify($p, $acct['hash'])) go('');
      start_admin($u, $acct['hash']);
      go('', 'Đã tạo tài khoản quản trị. Từ giờ trang này chỉ còn màn hình đăng nhập.');
    }
  }
  page('Tạo tài khoản quản trị', function () use ($csrf, $err) { ?>
    <div class="auth"><h1>Tạo tài khoản chủ web</h1>
    <p class="mut">Màn hình này chỉ xuất hiện một lần, ngay sau khi tải website lên hosting. Hãy tạo tài khoản ngay.</p>
    <?php if ($err) echo '<p class="err">' . h($err) . '</p>'; ?>
    <form method="post"><input type="hidden" name="csrf" value="<?= h($csrf) ?>">
    <label>Tên đăng nhập<input name="user" required autocomplete="username" value="<?= h($_POST['user'] ?? 'admin') ?>"></label>
    <label>Mật khẩu (từ 10 ký tự)<input type="password" name="pass" required minlength="10" autocomplete="new-password"></label>
    <label>Nhập lại mật khẩu<input type="password" name="pass2" required minlength="10" autocomplete="new-password"></label>
    <button class="pri">Tạo tài khoản</button></form></div>
  <?php });
  exit;
}

// ---- Đăng xuất ----
if ($a === 'logout') { $_SESSION = []; session_destroy(); go(''); }

// ---- Phiên hết hạn: không dùng 4 giờ, quá 12 giờ, hoặc mật khẩu đã đổi ----
if (!empty($_SESSION['admin'])) {
  $now = time();
  if ($now - ($_SESSION['seen'] ?? 0) > 4 * 3600 || $now - ($_SESSION['t0'] ?? 0) > 12 * 3600 || !hash_equals(pw_mark($acct['hash']), $_SESSION['pw'] ?? '')) {
    $_SESSION = ['csrf' => bin2hex(random_bytes(16))]; $csrf = $_SESSION['csrf'];
    session_regenerate_id(true);
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && str_starts_with((string)($_POST['act'] ?? ''), 'content_')) {
      header('Content-Type: application/json; charset=utf-8');
      echo json_encode(['ok' => false, 'msg' => 'Phiên đăng nhập đã hết hạn, chưa lưu được. Hãy đăng nhập lại ở thẻ khác, chép nội dung đang sửa rồi tải lại trang.'], JSON_UNESCAPED_UNICODE); exit;
    }
    if ($_SERVER['REQUEST_METHOD'] === 'POST') go('');
  } else $_SESSION['seen'] = $now;
}

// ---- Đăng nhập ----
if (empty($_SESSION['admin'])) {
  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();
    $locked = with_lock(function () use ($acct, &$ok) {
      $att = read_json('login.json', []); $now = time(); $k = hash('sha256', ip());
      $att = array_filter($att, fn($r) => $now - $r['t'] < 900);
      $mine = array_values(array_filter($att, fn($r) => $r['k'] === $k));
      if (count($mine) >= 5) { write_json('login.json', array_values($att)); return true; }
      $passOk = password_verify((string)($_POST['pass'] ?? ''), $acct['hash']); // luôn kiểm tra để thời gian trả lời không lộ tên đăng nhập
      $ok = hash_equals($acct['user'], (string)($_POST['user'] ?? '')) && $passOk;
      if (!$ok) $att[] = ['k' => $k, 't' => $now];
      write_json('login.json', array_values($att));
      return false;
    });
    if ($locked) $err = 'Sai quá 5 lần. Vui lòng thử lại sau 15 phút.';
    elseif (!empty($ok)) { start_admin($acct['user'], $acct['hash']); go(''); }
    else $err = 'Sai tên đăng nhập hoặc mật khẩu.';
  }
  page('Đăng nhập quản trị', function () use ($csrf, $err) { ?>
    <div class="auth"><h1>Đăng nhập quản trị</h1>
    <?php if ($err) echo '<p class="err">' . h($err) . '</p>'; ?>
    <form method="post"><input type="hidden" name="csrf" value="<?= h($csrf) ?>">
    <label>Tên đăng nhập<input name="user" required autocomplete="username"></label>
    <label>Mật khẩu<input type="password" name="pass" required autocomplete="current-password"></label>
    <button class="pri">Đăng nhập</button></form>
    <p class="mut"><a href="./">← Về trang chủ</a></p></div>
  <?php });
  exit;
}

// ======= Đã đăng nhập =======
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  check_csrf();
  $act = $_POST['act'] ?? '';

  // ---- Lưu / khôi phục nội dung trang (gọi bằng fetch, trả JSON) ----
  if ($act === 'content_save' || $act === 'content_reset') {
    header('Content-Type: application/json; charset=utf-8');
    $sec = $_POST['sec'] ?? '';
    if (!in_array($sec, SECTIONS, true)) { echo json_encode(['ok' => false, 'msg' => 'Mục không hợp lệ.']); exit; }
    try {
      $res = with_lock(function () use ($act, $sec) {
        $site = load_site(); $def = load_defaults();
        if ($act === 'content_reset') { unset($site[$sec]); write_json('site.json', $site); return null; }
        $data = json_decode((string)($_POST['data'] ?? ''), true, 64);
        if ($data === null) throw new Exception('Dữ liệu gửi lên bị lỗi, hãy tải lại trang.');
        $lessons = $sec === 'lessons' ? null : ($site['lessons'] ?? $def['lessons'] ?? []);
        if ($sec === 'lessons') { $clean = clean_section('lessons', $data, [], $def['meta'] ?? []); }
        else { $clean = clean_section($sec, $data, array_column($lessons, 'id'), $def['meta'] ?? []); }
        $site[$sec] = $clean; $site['updated'] = date('c');
        write_json('site.json', $site);
        return $clean;
      });
      echo json_encode(['ok' => true, 'data' => $res, 'msg' => $act === 'content_reset' ? 'Đã khôi phục nội dung mặc định.' : 'Đã lưu. Trang web đã cập nhật.'], JSON_UNESCAPED_UNICODE);
    } catch (Throwable $e) {
      echo json_encode(['ok' => false, 'msg' => $e instanceof Exception ? $e->getMessage() : 'Lỗi máy chủ, chưa lưu được.'], JSON_UNESCAPED_UNICODE);
    }
    exit;
  }

  if ($act === 'upload') {
    $f = $_FILES['file'] ?? null;
    $title = trim($_POST['title'] ?? ''); $cat = $_POST['cat'] ?? 'khac'; $desc = trim($_POST['desc'] ?? '');
    if (!$f || $f['error'] !== UPLOAD_ERR_OK) go('', 'Lỗi: chưa chọn file hoặc file vượt giới hạn hosting cho phép.');
    if ($f['size'] > MAX_SIZE) go('', 'Lỗi: file lớn hơn ' . (MAX_SIZE / 1048576) . ' MB.');
    $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ALLOWED, true)) go('', 'Lỗi: chỉ nhận file ' . implode(', ', ALLOWED) . '.');
    if (!isset(CATS[$cat])) $cat = 'khac';
    if ($title === '') $title = pathinfo($f['name'], PATHINFO_FILENAME);
    $id = bin2hex(random_bytes(8));
    if (!is_uploaded_file($f['tmp_name']) || !move_uploaded_file($f['tmp_name'], UP_DIR . "/$id.$ext")) go('', 'Lỗi: không lưu được file. Kiểm tra quyền ghi thư mục uploads.');
    with_lock(function () use ($id, $ext, $title, $cat, $desc, $f) {
      $docs = load_docs();
      $docs[] = ['id' => $id, 'title' => mb_substr($title, 0, 200), 'cat' => $cat, 'desc' => mb_substr($desc, 0, 600), 'ext' => $ext,
                 'size' => (int)$f['size'], 'date' => date('Y-m-d'), 'downloads' => 0, 'pinned' => !empty($_POST['pinned'])];
      save_docs($docs);
    });
    go('', 'Đã đăng biểu mẫu "' . $title . '".');
  }

  if ($act === 'edit' && valid_id($_POST['id'] ?? '')) {
    with_lock(function () {
      $docs = load_docs();
      foreach ($docs as &$d) if ($d['id'] === $_POST['id']) {
        $d['title'] = mb_substr(trim($_POST['title'] ?? $d['title']), 0, 200) ?: $d['title'];
        $d['cat'] = isset(CATS[$_POST['cat'] ?? '']) ? $_POST['cat'] : $d['cat'];
        $d['desc'] = mb_substr(trim($_POST['desc'] ?? ''), 0, 600);
        $d['pinned'] = !empty($_POST['pinned']);
      }
      save_docs($docs);
    });
    go('', 'Đã lưu thay đổi.');
  }

  if ($act === 'delete' && valid_id($_POST['id'] ?? '')) {
    with_lock(function () {
      $docs = load_docs(); $keep = [];
      foreach ($docs as $d) { if ($d['id'] === $_POST['id']) @unlink(UP_DIR . "/{$d['id']}.{$d['ext']}"); else $keep[] = $d; }
      save_docs($keep);
    });
    go('', 'Đã xóa biểu mẫu.');
  }

  if ($act === 'student_delete' && valid_id($_POST['id'] ?? '')) {
    with_lock(function () { $st = read_json('students.json', []); unset($st[$_POST['id']]); write_json('students.json', $st); });
    go('?a=students', 'Đã xóa tài khoản học viên.');
  }

  if ($act === 'password') {
    $p = $_POST['pass'] ?? '';
    if (!password_verify($_POST['old'] ?? '', $acct['hash'])) go('?a=pw', 'Lỗi: mật khẩu hiện tại không đúng.');
    if (strlen($p) < 10 || $p !== ($_POST['pass2'] ?? '')) go('?a=pw', 'Lỗi: mật khẩu mới tối thiểu 10 ký tự và hai lần nhập phải khớp.');
    $hash = password_hash($p, PASSWORD_DEFAULT);
    with_lock(function () use ($acct, $hash) { write_json('admin.json', ['user' => $acct['user'], 'hash' => $hash]); });
    start_admin($acct['user'], $hash);
    go('', 'Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất.');
  }
  go('');
}

$docs = load_docs();
usort($docs, fn($x, $y) => strcmp($y['date'] . $y['id'], $x['date'] . $x['id']));
$catOpts = function ($sel = '') { foreach (CATS as $k => $v) echo '<option value="' . h($k) . '"' . ($k === $sel ? ' selected' : '') . '>' . h($v) . '</option>'; };

if ($a === 'pw') {
  page('Đổi mật khẩu', function () use ($csrf, $msg) { ?>
    <?php topbar(); ?><div class="wrap"><?php flash($msg); ?><div class="card" style="max-width:460px"><h2>Đổi mật khẩu</h2>
    <form method="post"><input type="hidden" name="csrf" value="<?= h($csrf) ?>"><input type="hidden" name="act" value="password">
    <label>Mật khẩu hiện tại<input type="password" name="old" required autocomplete="current-password"></label>
    <label>Mật khẩu mới<input type="password" name="pass" required minlength="10" autocomplete="new-password"></label>
    <label>Nhập lại mật khẩu mới<input type="password" name="pass2" required minlength="10" autocomplete="new-password"></label>
    <button class="pri">Lưu mật khẩu</button> <a href="admin.php">Hủy</a></form></div></div>
  <?php });
  exit;
}

if ($a === 'students') {
  $st = read_json('students.json', []);
  uasort($st, fn($x, $y) => strcmp($y['seen'] ?? '', $x['seen'] ?? ''));
  if (($_GET['csv'] ?? '') === '1') {
    header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="hoc-vien.csv"');
    $f = fopen('php://output', 'w'); fwrite($f, "\xEF\xBB\xBF");
    fputcsv($f, ['Họ tên', 'Điện thoại', 'Ngày đăng ký', 'Lần học gần nhất', 'Bài đã học', 'XP', 'Chuỗi ngày', 'Định khoản đúng', 'Định khoản đã làm', 'Tờ khai đúng', 'Chương trắc nghiệm đạt']);
    $safe = fn($v) => preg_match('/^[=+\-@\t\r]/', (string)$v) ? "'" . $v : $v;
    foreach ($st as $u) { $g = $u['progress'] ?? []; fputcsv($f, [$safe($u['name']), $safe($u['phone']), substr($u['created'] ?? '', 0, 10), substr($u['seen'] ?? '', 0, 10), count($g['done'] ?? []), $g['xp'] ?? 0, $g['streak'] ?? 0, $g['dk']['ok'] ?? 0, $g['dk']['n'] ?? 0, ($g['tk']['gtgt']['ok'] ?? 0) + ($g['tk']['tncn']['ok'] ?? 0), count(array_filter($g['tn'] ?? [], fn($v) => $v >= 80))]); }
    exit;
  }
  page('Học viên', function () use ($st, $csrf, $msg) { topbar(); ?>
  <div class="wrap"><?php flash($msg); ?>
  <div class="stats"><div><b><?= count($st) ?></b>học viên đã tạo tài khoản</div><div><b><?= count(array_filter($st, fn($u) => strtotime($u['seen'] ?? '0') > time() - 7 * 86400)) ?></b>học trong 7 ngày qua</div></div>
  <div class="card"><h2>Danh sách học viên</h2><p class="mut">Học viên tự tạo tài khoản trong mục “Của tôi” của app để lưu tiến độ. Số điện thoại là thông tin cá nhân, chỉ dùng để liên hệ tư vấn khi học viên đồng ý. <a href="?a=students&csv=1">Tải danh sách (Excel/CSV)</a></p>
  <?php if (!$st): ?><p class="mut">Chưa có học viên nào.</p><?php else: ?>
  <div class="scroll"><table><thead><tr><th>Học viên</th><th>Đăng ký</th><th>Học gần nhất</th><th>Bài đã học</th><th>XP</th><th>Chuỗi ngày</th><th>Định khoản đúng</th><th>Tờ khai đúng</th><th>Trắc nghiệm đạt</th><th></th></tr></thead><tbody>
  <?php foreach ($st as $id => $u): $g = $u['progress'] ?? []; ?>
  <tr><td><b><?= h($u['name']) ?></b><div class="mut"><a href="tel:<?= h($u['phone']) ?>"><?= h($u['phone']) ?></a> · <a href="https://zalo.me/<?= h($u['phone']) ?>" target="_blank" rel="noopener">Zalo</a></div></td>
  <td><?= h(date('d/m/Y', strtotime($u['created'] ?? 'now'))) ?></td><td><?= h(date('d/m/Y', strtotime($u['seen'] ?? 'now'))) ?></td>
  <td><?= count($g['done'] ?? []) ?></td><td><?= (int)($g['xp'] ?? 0) ?></td><td><?= (int)($g['streak'] ?? 0) ?></td>
  <td><?= (int)($g['dk']['ok'] ?? 0) ?>/<?= (int)($g['dk']['n'] ?? 0) ?></td><td><?= (int)($g['tk']['gtgt']['ok'] ?? 0) + (int)($g['tk']['tncn']['ok'] ?? 0) ?></td><td><?= count(array_filter($g['tn'] ?? [], fn($v) => $v >= 80)) ?>/7</td>
  <td class="act"><form method="post" onsubmit="return confirm('Xóa tài khoản học viên này? Tiến độ học trên máy chủ sẽ mất.')"><input type="hidden" name="csrf" value="<?= h($csrf) ?>"><input type="hidden" name="act" value="student_delete"><input type="hidden" name="id" value="<?= h($id) ?>"><button class="del">Xóa</button></form></td></tr>
  <?php endforeach; ?></tbody></table></div><?php endif; ?></div></div>
  <?php });
  exit;
}

if ($a === 'content') {
  $def = load_defaults(); $site = load_site();
  if (!$def) { page('Nội dung trang', function () { topbar(); echo '<div class="wrap"><p class="err">Thiếu file noi-dung-mac-dinh.json. Hãy tải lại file này lên cùng thư mục với admin.php.</p></div>'; }); exit; }
  $cur = ['meta' => $def['meta'], 'custom' => []];
  foreach (SECTIONS as $k) { $cur[$k] = $site[$k] ?? $def[$k] ?? []; if (isset($site[$k])) $cur['custom'][] = $k; }
  page('Nội dung trang', function () use ($cur, $csrf) { topbar(); ?>
  <div class="wrap">
  <div id="msg" role="status" aria-live="polite"></div>
  <div class="ce">
    <nav class="tabs" id="tabs" aria-label="Các mục nội dung"></nav>
    <div id="pane"></div>
  </div></div>
  <script type="application/json" id="cur"><?= json_encode($cur, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?></script>
  <script>const CSRF=<?= json_encode($csrf) ?>;</script>
  <script src="admin-noidung.js"></script>
  <?php });
  exit;
}

$edit = null;
if ($a === 'edit' && valid_id($_GET['id'] ?? '')) foreach ($docs as $d) if ($d['id'] === $_GET['id']) $edit = $d;

page('Quản lý biểu mẫu', function () use ($docs, $csrf, $msg, $catOpts, $edit) {
  $total = array_sum(array_map(fn($d) => (int)$d['downloads'], $docs)); ?>
  <?php topbar(); ?>
  <div class="wrap">
  <?php flash($msg); ?>
  <div class="stats"><div><b><?= count($docs) ?></b>biểu mẫu</div><div><b><?= number_format($total, 0, ',', '.') ?></b>lượt tải</div><div><b><?= count(array_filter($docs, fn($d) => !empty($d['pinned']))) ?></b>nổi bật</div></div>

  <?php if ($edit): ?>
  <div class="card"><h2>Sửa biểu mẫu</h2>
  <form method="post"><input type="hidden" name="csrf" value="<?= h($csrf) ?>"><input type="hidden" name="act" value="edit"><input type="hidden" name="id" value="<?= h($edit['id']) ?>">
  <label>Tiêu đề<input name="title" required maxlength="200" value="<?= h($edit['title']) ?>"></label>
  <label>Chuyên mục<select name="cat"><?php $catOpts($edit['cat']); ?></select></label>
  <label>Mô tả ngắn<textarea name="desc" rows="3" maxlength="600"><?= h($edit['desc']) ?></textarea></label>
  <label class="chk"><input type="checkbox" name="pinned" <?= !empty($edit['pinned']) ? 'checked' : '' ?>> Đánh dấu nổi bật (hiện đầu danh sách)</label>
  <button class="pri">Lưu</button> <a href="admin.php">Hủy</a></form></div>
  <?php else: ?>
  <div class="card"><h2>Đăng biểu mẫu mới</h2>
  <form method="post" enctype="multipart/form-data"><input type="hidden" name="csrf" value="<?= h($csrf) ?>"><input type="hidden" name="act" value="upload">
  <label>File (<?= h(implode(', ', ALLOWED)) ?> · tối đa <?= MAX_SIZE / 1048576 ?> MB)<input type="file" name="file" required></label>
  <div class="g2"><label>Tiêu đề<input name="title" maxlength="200" placeholder="Để trống sẽ lấy tên file"></label>
  <label>Chuyên mục<select name="cat"><?php $catOpts('gtgt'); ?></select></label></div>
  <label>Mô tả ngắn<textarea name="desc" rows="2" maxlength="600" placeholder="Ví dụ: Tờ khai 01/GTGT mẫu Thông tư 89/2026, có ví dụ điền sẵn."></textarea></label>
  <label class="chk"><input type="checkbox" name="pinned"> Đánh dấu nổi bật</label>
  <button class="pri">Đăng biểu mẫu</button></form></div>
  <?php endif; ?>

  <div class="card"><h2>Biểu mẫu đã đăng</h2>
  <?php if (!$docs): ?><p class="mut">Chưa có biểu mẫu nào.</p><?php else: ?>
  <div class="scroll"><table><thead><tr><th>Tiêu đề</th><th>Chuyên mục</th><th>File</th><th>Ngày đăng</th><th>Lượt tải</th><th></th></tr></thead><tbody>
  <?php foreach ($docs as $d): ?>
  <tr><td><b><?= h($d['title']) ?></b><?= !empty($d['pinned']) ? ' <span class="pin">Nổi bật</span>' : '' ?><div class="mut"><?= h($d['desc']) ?></div></td>
  <td><?= h(CATS[$d['cat']] ?? '') ?></td><td><?= h(strtoupper($d['ext'])) ?> · <?= h(human_size((int)$d['size'])) ?></td>
  <td><?= h(date('d/m/Y', strtotime($d['date']))) ?></td><td><?= (int)$d['downloads'] ?></td>
  <td class="act"><a href="download.php?id=<?= h($d['id']) ?>">Tải</a> <a href="?a=edit&id=<?= h($d['id']) ?>">Sửa</a>
  <form method="post" onsubmit="return confirm('Xóa vĩnh viễn biểu mẫu này? Không khôi phục được.')"><input type="hidden" name="csrf" value="<?= h($csrf) ?>"><input type="hidden" name="act" value="delete"><input type="hidden" name="id" value="<?= h($d['id']) ?>"><button class="del">Xóa</button></form></td></tr>
  <?php endforeach; ?></tbody></table></div><?php endif; ?></div>
  </div>
<?php });

// ---------- giao diện ----------
function topbar(): void { ?>
  <header><div class="wrap hd"><a class="logo" href="./">ketoan<b>.net.vn</b></a><span class="mut">Quản trị · <?= h($_SESSION['admin']) ?></span>
  <nav><a href="?a=content"><b>Nội dung trang</b></a><a href="admin.php"><b>Biểu mẫu</b></a><a href="?a=students"><b>Học viên</b></a><a href="./" target="_blank">Xem website ↗</a><a href="?a=pw">Đổi mật khẩu</a><a href="?a=logout">Đăng xuất</a></nav></div></header>
<?php }
function flash(string $m): void { if ($m) echo '<p class="' . (str_starts_with($m, 'Lỗi') ? 'err' : 'ok') . '">' . h($m) . '</p>'; }
function page(string $title, callable $body): void { ?><!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title><?= h($title) ?> – ketoan.net.vn</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&display=swap">
<style>
:root{--b:#1747d1;--ln:#e2e6ef;--mut:#5a6275}*{box-sizing:border-box;min-width:0}
body{margin:0;background:#f3f6fd;color:#121826;font:16px/1.55 "Be Vietnam Pro",system-ui,sans-serif}
.wrap{max-width:1100px;margin:0 auto;padding:0 18px}a{color:var(--b)}.mut{color:var(--mut);font-size:14px}
header{background:#fff;border-bottom:1px solid var(--ln);margin-bottom:24px}.hd{display:flex;gap:16px;align-items:center;flex-wrap:wrap;min-height:60px}
.logo{font-weight:800;font-size:20px;text-decoration:none;color:#121826}.logo b{color:var(--b)}nav{margin-left:auto;display:flex;gap:16px;flex-wrap:wrap}
.card{background:#fff;border:1px solid var(--ln);border-radius:16px;padding:22px;margin-bottom:22px}h1,h2{margin:0 0 14px}h2{font-size:20px}
form{display:grid;gap:12px}label{display:grid;gap:4px;font-weight:600;font-size:15px}label.chk{display:flex;align-items:center;gap:8px;font-weight:500}
input,select,textarea{font:inherit;font-size:16px;padding:9px 12px;border:1.5px solid var(--ln);border-radius:10px;width:100%;min-height:44px;background:#fff}
input[type=checkbox]{width:20px;min-height:20px}
button{font:inherit;font-weight:600;min-height:44px;padding:9px 20px;border-radius:10px;border:2px solid var(--b);background:#fff;color:var(--b);cursor:pointer;justify-self:start}
.pri{background:var(--b);color:#fff}.del{border-color:#e5383b;color:#e5383b;min-height:36px;padding:4px 12px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:640px){.g2{grid-template-columns:1fr}}
.auth{max-width:440px;margin:8vh auto;background:#fff;border:1px solid var(--ln);border-radius:18px;padding:28px}
.err,.ok{padding:12px 16px;border-radius:10px;font-weight:600}.err{background:#fde8e8;color:#a3191f}.ok{background:#e4f6ea;color:#137a3f}
.stats{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:22px}.stats div{background:#fff;border:1px solid var(--ln);border-radius:14px;padding:14px 20px;flex:1 1 160px;color:var(--mut)}
.stats b{display:block;font-size:28px;color:var(--b)}
.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:15px}td,th{text-align:left;padding:10px 8px;border-bottom:1px solid var(--ln);vertical-align:top}
.ce{display:grid;grid-template-columns:230px minmax(0,1fr);gap:20px;align-items:start}@media(max-width:820px){.ce{grid-template-columns:minmax(0,1fr)}}
.tabs{display:grid;gap:6px;position:sticky;top:12px}.tabs button{justify-self:stretch;text-align:left;border:1px solid var(--ln);color:#121826;font-weight:600}
.tabs button[aria-current=true]{background:var(--b);color:#fff;border-color:var(--b)}.tabs small{display:block;font-weight:500;font-size:12px;opacity:.75}
@media(max-width:820px){.tabs{position:static;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}
.le{display:grid;grid-template-columns:260px minmax(0,1fr);gap:18px;align-items:start}@media(max-width:1000px){.le{grid-template-columns:minmax(0,1fr)}}
.items{display:grid;gap:4px;max-height:70vh;overflow:auto;border:1px solid var(--ln);border-radius:12px;padding:6px}
.items button{justify-self:stretch;text-align:left;border:0;border-radius:8px;color:#121826;font-weight:500;min-height:40px;padding:6px 10px;font-size:14px}
.items button[aria-current=true]{background:#e7eeff;color:var(--b);font-weight:700}
.bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}.bar button{min-height:38px;padding:4px 12px;font-size:14px}
.save{position:sticky;bottom:0;background:#fff;border-top:1px solid var(--ln);padding:12px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:16px;z-index:2}
.dirty{color:#a35b00;font-weight:600;font-size:14px}.hint{font-weight:400;color:var(--mut);font-size:13px}
.picks{max-height:260px;overflow:auto;border:1.5px solid var(--ln);border-radius:10px;padding:8px;display:grid;gap:4px;font-weight:400}
.picks label{display:flex;gap:8px;align-items:center;font-weight:400;font-size:14px}
.tb{display:flex;gap:4px;flex-wrap:wrap;padding:6px;border:1.5px solid var(--ln);border-bottom:0;border-radius:10px 10px 0 0;background:#f7f9fe}
.tb button{min-height:34px;padding:2px 10px;font-size:14px;border-width:1px}
.ed{min-height:320px;max-height:70vh;overflow:auto;border:1.5px solid var(--ln);border-radius:0 0 10px 10px;padding:14px;background:#fff;font-weight:400;line-height:1.6}
.ed:focus{outline:2px solid var(--b)}.ed table{border-collapse:collapse}.ed td,.ed th{border:1px solid var(--ln);padding:4px 8px}
.ed .note{background:#fff7d6;border-left:4px solid #ffd21f;padding:8px 12px;border-radius:8px}
#msg p{position:sticky;top:0;z-index:5}
.act{white-space:nowrap}.act a{margin-right:10px}.act form{display:inline}.pin{background:#ffd21f;font-size:12px;padding:2px 8px;border-radius:99px;font-weight:700}
</style></head><body><?php $body(); ?></body></html>
<?php }

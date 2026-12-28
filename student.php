<?php
// Tài khoản học viên: đăng ký, đăng nhập, đồng bộ tiến độ học. Trả JSON.
require __DIR__ . '/common.php';
ensure_dirs();
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params(['lifetime' => 60 * 60 * 24 * 180, 'path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Lax']);
session_name('ktnv_hv');
session_start();
if (empty($_SESSION['tok'])) $_SESSION['tok'] = bin2hex(random_bytes(16));

function out(array $a): void { $a['token'] = $_SESSION['tok']; echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function phone_norm($p): string { $d = preg_replace('/\D/', '', (string)$p); if (str_starts_with($d, '84')) $d = '0' . substr($d, 2); return $d; }
function pub_user(array $u): array { return ['name' => $u['name'], 'phone' => $u['phone']]; }

// Làm sạch tiến độ gửi lên
function clean_progress($g): array {
  $g = is_array($g) ? $g : [];
  $done = [];
  foreach ((is_array($g['done'] ?? null) ? $g['done'] : []) as $k => $v) if (preg_match('/^[a-z0-9-]{1,24}$/', (string)$k) && count($done) < 400) $done[$k] = 1;
  $int = fn($v, $max = 10000000) => max(0, min($max, (int)$v));
  $pair = fn($v) => ['ok' => $int($v['ok'] ?? 0), 'n' => $int($v['n'] ?? 0)];
  $wrong = [];
  foreach ((is_array($g['wrong'] ?? null) ? $g['wrong'] : []) as $k => $v) if (preg_match('/^d[0-9]{2}$/', (string)$k)) $wrong[$k] = $int($v, 99);
  $tn = [];
  foreach ((is_array($g['tn'] ?? null) ? $g['tn'] : []) as $k => $v) if (preg_match('/^([ck][0-9]{1,2}|all|k-all)$/', (string)$k)) $tn[$k] = $int($v, 100);
  // nk: bài định khoản có số tiền (1 = đã làm đúng); bt: điểm % bài tập tổng hợp
  $nk = []; $bt = [];
  foreach ((is_array($g['nk'] ?? null) ? $g['nk'] : []) as $k => $v) if (preg_match('/^k[0-9]{3}$/', (string)$k)) $nk[$k] = $int($v, 1);
  foreach ((is_array($g['bt'] ?? null) ? $g['bt'] : []) as $k => $v) if (preg_match('/^b[0-9]{1,2}$/', (string)$k)) $bt[$k] = $int($v, 100);
  $last = is_string($g['last'] ?? null) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $g['last']) ? $g['last'] : '';
  return ['done' => $done, 'xp' => $int($g['xp'] ?? 0), 'streak' => $int($g['streak'] ?? 0, 5000), 'best' => $int($g['best'] ?? 0, 5000), 'last' => $last,
          'tn' => $tn, 'nk' => $nk, 'bt' => $bt, 'dk' => $pair($g['dk'] ?? []), 'tk' => ['gtgt' => $pair($g['tk']['gtgt'] ?? []), 'tncn' => $pair($g['tk']['tncn'] ?? [])], 'wrong' => $wrong];
}
// Gộp tiến độ trên máy chủ với tiến độ trên thiết bị: lấy phần nhiều hơn
function merge_progress(array $a, array $b): array {
  $m = clean_progress($a); $b = clean_progress($b);
  $m['done'] = $m['done'] + $b['done'];
  foreach (['xp', 'best'] as $k) $m[$k] = max($m[$k], $b[$k]);
  if ($b['last'] > $m['last'] || ($b['last'] === $m['last'] && $b['streak'] > $m['streak'])) { $m['last'] = $b['last']; $m['streak'] = $b['streak']; }
  foreach (['ok', 'n'] as $k) { $m['dk'][$k] = max($m['dk'][$k], $b['dk'][$k]); foreach (['gtgt', 'tncn'] as $t) $m['tk'][$t][$k] = max($m['tk'][$t][$k], $b['tk'][$t][$k]); }
  foreach (['tn', 'nk', 'bt'] as $t) foreach ($b[$t] as $k => $v) $m[$t][$k] = max($m[$t][$k] ?? 0, $v);
  $m['wrong'] = $b['wrong'] ?: $m['wrong'];
  return $m;
}

$a = $_GET['a'] ?? '';
$in = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $raw = file_get_contents('php://input', false, null, 0, 65536);
  $in = json_decode((string)$raw, true) ?: [];
  $a = (string)($in['a'] ?? '');
  if (!hash_equals($_SESSION['tok'], (string)($in['token'] ?? ''))) { http_response_code(400); out(['ok' => false, 'msg' => 'Phiên làm việc hết hạn, hãy tải lại trang.']); }
}

$uid = $_SESSION['hv'] ?? null;

if ($a === 'me') {
  $st = read_json('students.json', []);
  if ($uid && isset($st[$uid])) out(['ok' => true, 'user' => pub_user($st[$uid]), 'progress' => clean_progress($st[$uid]['progress'] ?? [])]);
  unset($_SESSION['hv']); out(['ok' => true, 'user' => null]);
}

if ($a === 'register') {
  $name = t($in['name'] ?? '', 60); $phone = phone_norm($in['phone'] ?? ''); $pass = (string)($in['pass'] ?? '');
  if (mb_strlen($name) < 2) out(['ok' => false, 'msg' => 'Hãy nhập họ và tên.']);
  if (!preg_match('/^0\d{9,10}$/', $phone)) out(['ok' => false, 'msg' => 'Số điện thoại chưa đúng (10 hoặc 11 số, bắt đầu bằng 0).']);
  if (strlen($pass) < 8 || strlen($pass) > 200) out(['ok' => false, 'msg' => 'Mật khẩu từ 8 ký tự.']);
  $r = with_lock(function () use ($name, $phone, $pass, $in) {
    $att = read_json('reg.json', []); $now = time(); $k = hash('sha256', ip_addr());
    $att = array_values(array_filter($att, fn($x) => $now - $x['t'] < 3600));
    if (count(array_filter($att, fn($x) => $x['k'] === $k)) >= 10) return 'Thử quá nhiều lần từ một mạng. Vui lòng thử lại sau 1 giờ.';
    // Tính cả lần thử không thành công, để không dò được số điện thoại nào đã có tài khoản
    $att[] = ['k' => $k, 't' => $now]; write_json('reg.json', $att);
    $st = read_json('students.json', []);
    foreach ($st as $u) if ($u['phone'] === $phone) return 'Số điện thoại này đã có tài khoản. Hãy chọn Đăng nhập.';
    if (count($st) >= 20000) return 'Hệ thống tạm đầy, vui lòng liên hệ trung tâm.';
    $id = bin2hex(random_bytes(8));
    $st[$id] = ['name' => $name, 'phone' => $phone, 'hash' => password_hash($pass, PASSWORD_DEFAULT), 'created' => date('c'), 'seen' => date('c'),
                'progress' => clean_progress($in['progress'] ?? [])];
    write_json('students.json', $st);
    return ['id' => $id, 'u' => $st[$id]];
  });
  if (is_string($r)) out(['ok' => false, 'msg' => $r]);
  session_regenerate_id(true); $_SESSION['hv'] = $r['id'];
  out(['ok' => true, 'user' => pub_user($r['u']), 'progress' => $r['u']['progress']]);
}

if ($a === 'login') {
  $phone = phone_norm($in['phone'] ?? ''); $pass = (string)($in['pass'] ?? '');
  $r = with_lock(function () use ($phone, $pass, $in) {
    $att = read_json('hvlogin.json', []); $now = time(); $k = hash('sha256', ip_addr() . '|' . $phone); $ik = hash('sha256', ip_addr());
    $att = array_values(array_filter($att, fn($x) => $now - $x['t'] < 900));
    if (count(array_filter($att, fn($x) => $x['k'] === $k)) >= 5) { write_json('hvlogin.json', $att); return 'Sai quá 5 lần. Vui lòng thử lại sau 15 phút.'; }
    // Một mạng thử nhiều số khác nhau (dò mật khẩu hàng loạt)
    if (count(array_filter($att, fn($x) => ($x['i'] ?? '') === $ik)) >= 20) { write_json('hvlogin.json', $att); return 'Sai quá nhiều lần từ mạng này. Vui lòng thử lại sau 15 phút.'; }
    $st = read_json('students.json', []); $id = null;
    foreach ($st as $i => $u) if ($u['phone'] === $phone) { $id = $i; break; }
    if (!$id) password_hash($pass === '' ? 'x' : str_replace("\0", '', $pass), PASSWORD_DEFAULT); // tốn thời gian như khi có tài khoản
    if (!$id || !password_verify($pass, $st[$id]['hash'])) { $att[] = ['k' => $k, 'i' => $ik, 't' => $now]; write_json('hvlogin.json', $att); return 'Sai số điện thoại hoặc mật khẩu.'; }
    $st[$id]['progress'] = merge_progress($st[$id]['progress'] ?? [], $in['progress'] ?? []);
    $st[$id]['seen'] = date('c');
    write_json('students.json', $st);
    return ['id' => $id, 'u' => $st[$id]];
  });
  if (is_string($r)) out(['ok' => false, 'msg' => $r]);
  session_regenerate_id(true); $_SESSION['hv'] = $r['id'];
  out(['ok' => true, 'user' => pub_user($r['u']), 'progress' => $r['u']['progress']]);
}

if ($a === 'sync') {
  if (!$uid) out(['ok' => false, 'msg' => 'Chưa đăng nhập.']);
  $r = with_lock(function () use ($uid, $in) {
    $st = read_json('students.json', []); if (!isset($st[$uid])) return null;
    $st[$uid]['progress'] = merge_progress($st[$uid]['progress'] ?? [], $in['progress'] ?? []);
    $st[$uid]['seen'] = date('c');
    write_json('students.json', $st); return $st[$uid]['progress'];
  });
  if ($r === null) { unset($_SESSION['hv']); out(['ok' => false, 'msg' => 'Tài khoản không còn tồn tại.']); }
  out(['ok' => true, 'progress' => $r]);
}

if ($a === 'logout') { unset($_SESSION['hv']); session_regenerate_id(true); out(['ok' => true]); }

http_response_code(400);
out(['ok' => false, 'msg' => 'Yêu cầu không hợp lệ.']);

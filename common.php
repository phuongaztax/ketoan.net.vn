<?php
// Cấu hình và hàm dùng chung cho api.php, download.php, admin.php
declare(strict_types=1);
date_default_timezone_set('Asia/Ho_Chi_Minh');
ini_set('display_errors', '0');          // không để lộ đường dẫn, mã nguồn khi có lỗi (lỗi vẫn ghi vào log)
ini_set('log_errors', '1');
ini_set('session.use_strict_mode', '1'); // không nhận mã phiên do người khác tự đặt

const DATA_DIR = __DIR__ . '/data';
const UP_DIR   = __DIR__ . '/uploads';
const MAX_SIZE = 30 * 1024 * 1024; // 30 MB mỗi file
const ALLOWED  = ['pdf','doc','docx','xls','xlsx','ppt','pptx','zip','rar','txt','csv','jpg','jpeg','png'];
const CATS = [
  'gtgt'     => 'Biểu mẫu thuế GTGT',
  'tncn'     => 'Biểu mẫu thuế TNCN',
  'tndn'     => 'Biểu mẫu thuế TNDN',
  'hkd'      => 'Biểu mẫu hộ kinh doanh',
  'qlt'      => 'Đăng ký thuế, khai bổ sung',
  'hoa-don'  => 'Hóa đơn, chứng từ',
  'ke-toan'  => 'Chứng từ, sổ kế toán',
  'luong'    => 'Lao động, tiền lương, bảo hiểm',
  'excel'    => 'Mẫu sổ Excel',
  'khac'     => 'Biểu mẫu khác',
];

function ensure_dirs(): void {
  $deny = "Require all denied\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n";
  foreach ([DATA_DIR, UP_DIR] as $d) {
    if (!is_dir($d)) mkdir($d, 0755, true);
    if (!is_file("$d/.htaccess")) file_put_contents("$d/.htaccess", $deny);
    if (!is_file("$d/index.html")) file_put_contents("$d/index.html", '');
  }
}

function read_json(string $name, $default) {
  $f = DATA_DIR . "/$name";
  if (!is_file($f)) return $default;
  $j = json_decode((string)file_get_contents($f), true);
  if (is_array($j)) return $j;
  // File chỉ dùng đếm lần thử thì bỏ qua được. File dữ liệu hỏng thì phải dừng: nếu coi như rỗng,
  // lần lưu sau sẽ xóa sạch dữ liệu, hoặc admin.php mở lại màn hình tạo tài khoản cho người lạ.
  if (in_array($name, ['login.json', 'reg.json', 'hvlogin.json'], true)) return $default;
  http_response_code(500);
  throw new RuntimeException("File dữ liệu $name bị hỏng, hãy khôi phục từ bản sao lưu.");
}

function write_json(string $name, $data): void {
  $f = DATA_DIR . "/$name";
  $tmp = $f . '.' . bin2hex(random_bytes(4)) . '.tmp';
  $s = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR);
  // Ghi thiếu (đầy ổ đĩa...) thì giữ nguyên file cũ
  if (@file_put_contents($tmp, $s, LOCK_EX) !== strlen($s)) { @unlink($tmp); http_response_code(500); throw new RuntimeException("Không ghi được $name."); }
  @chmod($tmp, 0600);
  if (!rename($tmp, $f)) { @unlink($tmp); http_response_code(500); throw new RuntimeException("Không ghi được $name."); }
}

// Chạy $fn trong khóa file để tránh hai người ghi docs.json cùng lúc
function with_lock(callable $fn) {
  ensure_dirs();
  $lk = fopen(DATA_DIR . '/.lock', 'c');
  flock($lk, LOCK_EX);
  try { return $fn(); } finally { flock($lk, LOCK_UN); fclose($lk); }
}

function load_docs(): array { return read_json('docs.json', []); }
function save_docs(array $d): void { write_json('docs.json', array_values($d)); }

function h($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

function valid_id($id): bool { return is_string($id) && preg_match('/^[a-f0-9]{16}$/', $id) === 1; }

function human_size(int $b): string {
  if ($b >= 1048576) return number_format($b / 1048576, 1, ',', '.') . ' MB';
  return max(1, (int)round($b / 1024)) . ' KB';
}

function public_doc(array $d): array {
  return [
    'id' => $d['id'], 'title' => $d['title'], 'cat' => $d['cat'],
    'catName' => CATS[$d['cat']] ?? 'Biểu mẫu khác', 'desc' => $d['desc'],
    'ext' => $d['ext'], 'size' => human_size((int)$d['size']), 'date' => $d['date'],
    'downloads' => (int)$d['downloads'], 'pinned' => !empty($d['pinned']),
  ];
}

// ================== Nội dung trang (trang quản trị > Nội dung) ==================
const SECTIONS = ['settings', 'news', 'faq', 'courses', 'services', 'lessons', 'featured'];

function load_defaults(): array {
  $j = json_decode((string)@file_get_contents(__DIR__ . '/noi-dung-mac-dinh.json'), true);
  return is_array($j) ? $j : [];
}
function load_site(): array { return read_json('site.json', []); }

function t($v, int $max): string {
  $s = is_scalar($v) ? (string)$v : '';
  $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
  // Chữ thuần: bỏ thẻ HTML và ký tự có thể phá vỡ mã trang
  $s = strtr(strip_tags($s), ['<' => '', '>' => '', '"' => '”', "'" => '’', '`' => '’']);
  return mb_substr(trim($s), 0, $max);
}
function color($v, string $def = '#1747d1'): string { return is_string($v) && preg_match('/^#[0-9a-fA-F]{6}$/', $v) ? strtolower($v) : $def; }
function lid($v): string { return is_string($v) && preg_match('/^[a-z0-9-]{1,24}$/', $v) ? $v : ''; }
function arr($v): array { return is_array($v) ? array_values($v) : []; }

// Giữ lại thẻ HTML an toàn cho nội dung bài giảng, bỏ script, sự kiện, style...
function clean_html(string $html): string {
  $allow = ['p','br','b','strong','i','em','u','h2','h3','h4','ul','ol','li','table','thead','tbody','tr','th','td',
            'blockquote','a','code','div','span','small','sup','sub','hr','details','summary'];
  $html = mb_substr($html, 0, 120000);
  if (trim($html) === '') return '';
  $doc = new DOMDocument();
  libxml_use_internal_errors(true);
  $doc->loadHTML('<?xml encoding="utf-8"?><div id="__r">' . $html . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD | LIBXML_NONET);
  libxml_clear_errors();
  $root = $doc->getElementById('__r');
  if (!$root) return '';
  $walk = function (DOMNode $n) use (&$walk, $allow) {
    for ($c = $n->firstChild; $c; $c = $next) {
      $next = $c->nextSibling;
      if ($c instanceof DOMElement) {
        $tag = strtolower($c->tagName);
        if (in_array($tag, ['script','style','iframe','object','embed','form','input','button','textarea','select','svg','math','link','meta','base','template','noscript'], true)) { $n->removeChild($c); continue; }
        $walk($c);
        if (!in_array($tag, $allow, true)) { // bỏ thẻ, giữ chữ bên trong
          while ($c->firstChild) $n->insertBefore($c->firstChild, $c);
          $n->removeChild($c); continue;
        }
        foreach (iterator_to_array($c->attributes) as $at) {
          $name = strtolower($at->name); $val = trim($at->value); $keep = false;
          if ($name === 'class' && preg_match('/^[a-z0-9 _-]{1,60}$/i', $val)) $keep = true;
          if ($tag === 'a' && $name === 'href' && preg_match('~^(https?://|#|mailto:|tel:)~i', $val)) $keep = true;
          if (in_array($tag, ['td','th'], true) && in_array($name, ['colspan','rowspan'], true) && ctype_digit($val)) $keep = true;
          if (!$keep) $c->removeAttribute($at->name);
        }
        if ($tag === 'a' && preg_match('~^https?://~i', $c->getAttribute('href'))) { $c->setAttribute('target', '_blank'); $c->setAttribute('rel', 'noopener'); }
      } elseif (!($c instanceof DOMText)) {
        $n->removeChild($c);
      }
    }
  };
  $walk($root);
  $out = '';
  foreach ($root->childNodes as $c) $out .= $doc->saveHTML($c);
  return trim($out);
}

// Kiểm tra, làm sạch dữ liệu từng mục trước khi lưu
function clean_section(string $sec, $d, array $lessonIds, array $meta) {
  switch ($sec) {
    case 'settings':
      $d = is_array($d) ? $d : [];
      $phone = t($d['phone'] ?? '', 20);
      if ($phone !== '' && !preg_match('/^[0-9 .+]{8,20}$/', $phone)) throw new Exception('Số điện thoại chỉ gồm chữ số, dấu cách hoặc dấu chấm.');
      return ['topbar' => t($d['topbar'] ?? '', 80), 'phone' => $phone, 'zalo' => preg_replace('/\D/', '', t($d['zalo'] ?? '', 20)),
              'hours' => t($d['hours'] ?? '', 140), 'heroBadge' => t($d['heroBadge'] ?? '', 80),
              'heroTitle' => t($d['heroTitle'] ?? '', 160), 'heroLead' => t($d['heroLead'] ?? '', 500)];
    case 'news':
      return array_slice(array_values(array_filter(array_map(fn($x) => ['k' => t($x['k'] ?? '', 40), 't' => t($x['t'] ?? '', 500),
        'l' => in_array($x['l'] ?? '', $lessonIds, true) ? $x['l'] : ''], arr($d)), fn($x) => $x['t'] !== '')), 0, 40);
    case 'faq':
      return array_slice(array_values(array_filter(array_map(fn($x) => ['q' => t($x['q'] ?? '', 250), 'a' => t($x['a'] ?? '', 2000)], arr($d)), fn($x) => $x['q'] !== '')), 0, 40);
    case 'courses':
      return array_slice(array_values(array_filter(array_map(fn($x) => ['n' => t($x['n'] ?? '', 120), 'lv' => t($x['lv'] ?? '', 80), 'c' => color($x['c'] ?? ''),
        'f' => t($x['f'] ?? 'Kèm 1-1 · Online', 60), 's' => t($x['s'] ?? '', 600), 'fit' => t($x['fit'] ?? '', 600), 'out' => t($x['out'] ?? '', 600),
        'items' => array_values(array_intersect(array_map('strval', arr($x['items'] ?? [])), $lessonIds))], arr($d)), fn($x) => $x['n'] !== '')), 0, 20);
    case 'services':
      return array_slice(array_values(array_filter(array_map(fn($x) => ['n' => t($x['n'] ?? '', 120), 'lb' => t($x['lb'] ?? '', 6), 'c' => color($x['c'] ?? ''),
        'who' => t($x['who'] ?? '', 160), 'p' => t($x['p'] ?? '', 600),
        'li' => array_slice(array_values(array_filter(array_map(fn($l) => t($l, 200), arr($x['li'] ?? [])))), 0, 12)], arr($d)), fn($x) => $x['n'] !== '')), 0, 24);
    case 'featured':
      return array_slice(array_values(array_intersect(array_map('strval', arr($d)), $lessonIds)), 0, 16);
    case 'lessons':
      $cats = array_column($meta['cats'] ?? [], 'id'); $aud = array_column($meta['aud'] ?? [], 'id');
      $out = []; $seen = [];
      foreach (array_slice(arr($d), 0, 300) as $x) {
        $id = lid($x['id'] ?? ''); if ($id === '' || isset($seen[$id])) continue; $seen[$id] = 1;
        $title = t($x['t'] ?? '', 200); if ($title === '') continue;
        $q = [];
        foreach (array_slice(arr($x['q'] ?? []), 0, 10) as $qq) {
          $o = array_slice(array_values(array_filter(array_map(fn($v) => t($v, 300), arr($qq['o'] ?? [])), fn($v) => $v !== '')), 0, 6);
          $c = (int)($qq['c'] ?? 0); $qt = t($qq['q'] ?? '', 400);
          if ($qt !== '' && count($o) >= 2) $q[] = ['q' => $qt, 'o' => $o, 'c' => max(0, min($c, count($o) - 1))];
        }
        $out[] = ['id' => $id, 'm' => t($x['m'] ?? 'A', 2), 'cat' => in_array($x['cat'] ?? '', $cats, true) ? $x['cat'] : ($cats[0] ?? ''),
          't' => $title, 'min' => max(1, min(240, (int)($x['min'] ?? 10))),
          'a' => array_values(array_intersect(array_map('strval', arr($x['a'] ?? [])), $aud)),
          's' => t($x['s'] ?? '', 400), 'lb' => t($x['lb'] ?? '', 12), 'b' => clean_html((string)($x['b'] ?? '')), 'q' => $q];
      }
      if (!$out) throw new Exception('Phải còn ít nhất một bài giảng.');
      return $out;
  }
  throw new Exception('Mục không hợp lệ.');
}

function ip_addr(): string { return $_SERVER['REMOTE_ADDR'] ?? '0'; }

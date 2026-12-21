<?php
// Tải tài liệu: download.php?id=...  (đếm lượt tải, không lộ đường dẫn thật)
require __DIR__ . '/common.php';
$id = $_GET['id'] ?? '';
if (!valid_id($id)) { http_response_code(400); exit('Mã tài liệu không hợp lệ.'); }

$doc = with_lock(function () use ($id) {
  $docs = load_docs();
  foreach ($docs as &$d) {
    if ($d['id'] === $id) { $d['downloads'] = (int)$d['downloads'] + 1; save_docs($docs); return $d; }
  }
  return null;
});
if (!$doc) { http_response_code(404); exit('Không tìm thấy tài liệu.'); }

$path = UP_DIR . '/' . $doc['id'] . '.' . $doc['ext'];
if (!is_file($path)) { http_response_code(404); exit('File đã bị xóa.'); }

$name = preg_replace('/[\\\\\/:*?"<>|\r\n]+/u', ' ', $doc['title']) . '.' . $doc['ext'];
$ascii = preg_replace('/[^A-Za-z0-9._-]+/', '_', iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $name) ?: 'tai-lieu.' . $doc['ext']);
header('Content-Type: application/octet-stream');
header('Content-Length: ' . filesize($path));
header('X-Content-Type-Options: nosniff');
header("Content-Disposition: attachment; filename=\"$ascii\"; filename*=UTF-8''" . rawurlencode($name));
readfile($path);

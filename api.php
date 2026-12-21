<?php
// Danh sách tài liệu công khai cho trang chủ: GET api.php
require __DIR__ . '/common.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
ensure_dirs();
$docs = array_map('public_doc', load_docs());
usort($docs, fn($a, $b) => [$b['pinned'], $b['date']] <=> [$a['pinned'], $a['date']]);
$cats = [];
foreach (CATS as $k => $v) $cats[] = ['id' => $k, 'name' => $v];
echo json_encode(['docs' => $docs, 'cats' => $cats], JSON_UNESCAPED_UNICODE);

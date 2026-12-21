<?php
// Nội dung chủ web đã sửa trong trang quản trị, nạp vào trang chủ dưới dạng JavaScript.
require __DIR__ . '/common.php';
header('Content-Type: application/javascript; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-cache');
$site = load_site();
echo 'window.SITE=' . json_encode((object)$site, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ';';

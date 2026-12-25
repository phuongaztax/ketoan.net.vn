# Chạy ketoan.net.vn trên VPS (azvps)

Web chạy trong Docker (PHP 8.3 + Apache) ở `/opt/ketoannet`, cổng `127.0.0.1:8100`. HTTPS do Caddy dùng chung (`/opt/caddy`) lo.

```
/opt/ketoannet/
  site/                 bản clone repo GitHub (chỉ đọc trong container)
  data/  uploads/       DỮ LIỆU THẬT: tài khoản admin, học viên, nội dung đã sửa, biểu mẫu. Sao lưu định kỳ.
  sessions/             phiên đăng nhập
  docker-compose.yml    chép từ site/deploy/docker-compose.yml
```

## Cập nhật code sau khi push GitHub

```
cd /opt/ketoannet/site && git pull && cd .. && docker compose up -d --build
```

Chỉ sửa HTML/CSS/JS/PHP thì `git pull` là đủ, không cần chạy lại container. Nhớ tăng số phiên bản trong `sw.js` khi đổi CSS/JS lớn.

## Caddy

Khối trong `/opt/caddy/Caddyfile` (sao lưu Caddyfile trước khi sửa):

```
ketoan.net.vn {
	encode gzip zstd
	reverse_proxy 127.0.0.1:8100
}
www.ketoan.net.vn {
	redir https://ketoan.net.vn{uri} permanent
}
```

## Sao lưu

Tự động mỗi ngày: `/etc/cron.d/ketoannet-backup` chạy `/usr/local/sbin/ketoannet-backup`, lưu vào `/root/backup-ketoannet/`, giữ 14 bản. Sao lưu tay trước khi sửa lớn:

```
tar czf /root/ketoannet-data-$(date +%F).tgz -C /opt/ketoannet data uploads
```

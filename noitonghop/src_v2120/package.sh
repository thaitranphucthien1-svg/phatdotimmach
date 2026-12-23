#!/bin/bash
# Đóng gói bộ 6 tệp: bash package.sh <thư-mục-ra> [index.html bản đang chạy để lùi lại]
set -euo pipefail
cd "$(dirname "$0")"; OUT=$1; LIVE=${2:-}
bash build.sh; bash tests/mkdata.sh
VER=$(grep -o "APPVER='[^ ']*" app.js | cut -d"'" -f2); P=NTH-v$VER; NGAY=$(date +%d/%m/%Y)
rm -rf "$OUT"; mkdir -p "$OUT"; W=$(mktemp -d)
LEC=$(node tests/run_lec.js 2>&1|tail -1); RN=$(node tests/run_node.js 2>&1|tail -1); LY=$(node tests/run_ly.js 2>&1|tail -1); HP=$(node tests/run_hp.js 2>&1|tail -1); DEN=$(node tests/run_deng.js 2>&1|tail -1); INV=$(node tests/invariants.js 2>&1|tail -1)
# 0 xem nhanh
cp index.html "$OUT/$P-0-Xem-nhanh.html"
# 1 PWA
D="$W/pwa"; mkdir -p "$D"; cp pwa/* "$D/"
sed "s/const CACHE='[^']*'/const CACHE='nth-v$VER'/" pwa/sw.js > "$D/sw.js"
python3 - "$D/index.html" <<'PY'
import sys
s=open('index.html').read();a="'serviceWorker' in navigator&&location.protocol==='https:'&&/github\\.io$/.test(location.hostname)"
assert a in s
open(sys.argv[1],'w').write(s.replace(a,"'serviceWorker' in navigator&&window.isSecureContext"))
PY
cat > "$D/HUONG-DAN.txt" <<T
ĐIỀU TRỊ NỘI TỔNG HỢP v$VER – BẢN ĐIỆN THOẠI (PWA)
Tệp ZIP không tự cài được lên điện thoại: phải đưa cả thư mục này lên một trang web có https (ví dụ GitHub Pages).
Sau đó trên iPhone: mở đường dẫn bằng Safari > Chia sẻ > Thêm vào MH chính.
Mở một lần khi có mạng, những lần sau dùng được khi mất mạng.
T
(cd "$D" && zip -qr "$OUT/$P-1-Dien-thoai-man-hinh-chinh-PWA.zip" .)
# 2 máy tính
M="$W/pc/NoiTongHop"; mkdir -p "$M"; grep -v '<link rel="manifest"' index.html > "$M/NoiTongHop.html"; cp pwa/apple-touch-icon.png pwa/icon-192.png "$M/"
cat > "$M/HUONG-DAN.txt" <<T
ĐIỀU TRỊ NỘI TỔNG HỢP v$VER – BẢN MÁY TÍNH (Windows và Mac)
1. Giải nén tệp ZIP (Windows: chuột phải > Extract All; Mac: bấm đúp).
2. Bấm đúp NoiTongHop.html để mở bằng Chrome, Edge hoặc Safari. Không cần cài đặt, không cần mạng.
Muốn mở từ màn hình nền: Windows chuột phải tệp > Send to > Desktop; Mac chuột phải > Make Alias.
T
(cd "$W/pc" && zip -qr "$OUT/$P-2-May-tinh-Windows-Mac.zip" .)
# 4 mã nguồn
S="$W/src/NoiTongHop-ma-nguon"; mkdir -p "$S"
cp *.js *.html *.sh *.py "$S/"; cp -r tests pwa "$S/"; rm -f "$S/index.html"
cat > "$S/DOC-TRUOC.txt" <<T
bash build.sh: ghép ra index.html. bash package.sh <thư-mục-ra>: kiểm thử và đóng gói bộ 6 tệp. Cần Node.js và Python 3.
T
(cd "$W/src" && zip -qr "$OUT/$P-4-Ma-nguon.zip" .)
# 5 báo cáo
{ cat <<T
# Báo cáo kiểm tra – Điều trị Nội tổng hợp v$VER
Ngày đóng gói: $NGAY. Tác giả: ThS. BS. Thái Trần Phúc Thiện.
Trạng thái: **bản thử, chưa đưa lên trang chính. Nội dung bài giảng là bản dự thảo, chờ thẩm định chuyên môn.**

## Kết quả kiểm thử tự động
| Bộ kiểm thử | Kết quả |
|---|---|
| Bài giảng | $LEC |
| Tình huống thận | $RN |
| Điện giải, hạ đường huyết, DKA/HHS | $LY |
| H. pylori | $HP |
| Công cụ dịch Dengue | $DEN |
| Bất biến CKD | $INV |

Các bộ này kiểm tra cấu trúc, liên kết, công thức và quy tắc đã lập trình. Chúng **không chứng minh** liều và khuyến cáo là đúng; phần đó cần bác sĩ và dược lâm sàng duyệt.

T
cat BAO-CAO-NOI-DUNG.md; } > "$OUT/$P-5-Bao-cao-kiem-tra.md"
# 3 NAS: gom tất cả
N="$W/nas/NoiTongHop_v$VER"; mkdir -p "$N"; cp "$OUT"/* "$N/"; [ -n "$LIVE" ] && cp "$LIVE" "$N/Ban-dang-chay-de-lui-lai.html"
(cd "$N" && sha256sum * > KIEM-TRA-SHA256.txt)
cat > "$N/HUONG-DAN.txt" <<T
Chép cả thư mục này vào NAS. Mỗi phiên bản một thư mục, không ghi đè bản cũ.
Gồm đủ các tệp của v$VER$([ -n "$LIVE" ] && echo " và bản đang chạy trên trang chính để lùi lại khi cần").
T
(cd "$W/nas" && zip -qr "$OUT/$P-3-Luu-NAS.zip" .)
rm -rf "$W"; ls -la "$OUT"

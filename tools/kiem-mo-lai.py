#!/usr/bin/env python3
"""Kiểm web banhbong sau khi mở lại. Chỉ đọc (GET), không ghi gì.

    python3 tools/kiem-mo-lai.py                          # web thật
    python3 tools/kiem-mo-lai.py http://localhost:3000    # bản dựng trên máy

Thoát mã 0 khi không có LỖI. Dòng NHẮC không làm đỏ.
"""
import datetime
import json
import re
import sys
import urllib.error
import urllib.request

GOC_THAT = "https://www.banhbong.net"
# Link nội bộ từng trả 404 khi dựng không có cơ sở dữ liệu (soát 28/11).
PHAI_SONG = [
    "/competitions/premier-league",
    "/competitions/la-liga",
    "/competitions/serie-a",
    "/competitions/bundesliga",
    "/competitions/ligue-1",
    "/competitions/champions-league",
    "/blog/xem-v-league-2026-27-o-dau-fpt-play",
    "/blog/xem-asian-cup-2027-o-dau-tv360",
]
VN = datetime.timezone(datetime.timedelta(hours=7))


def tai(url):
    """Trả (mã, headers, thân). Mã 0 nghĩa là không kết nối được."""
    req = urllib.request.Request(url, headers={"User-Agent": "kiem-mo-lai/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, r.headers, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.headers, ""
    except OSError as e:
        return 0, {}, str(e)


def the(html, mau):
    m = re.search(mau, html, re.S | re.I)
    return m.group(1).strip() if m else ""


def soi_trang(goc, duong):
    """Trả danh sách lỗi của một trang trong sitemap."""
    ma, headers, html = tai(goc + duong)
    if ma != 200:
        return [f"mã {ma}"], ""
    loi = []
    robots = the(html, r'<meta name="robots" content="([^"]*)"')
    if "noindex" in robots or "noindex" in (headers.get("x-robots-tag") or ""):
        loi.append("noindex")
    canon = the(html, r'<link rel="canonical" href="([^"]*)"')
    if canon.rstrip("/") != (GOC_THAT + duong).rstrip("/"):
        loi.append(f"canonical '{canon}'")
    than = re.sub(r"<script.*?</script>", "", html, flags=re.S)
    so_h1 = len(re.findall(r"<h1[\s>]", than))
    if so_h1 != 1:
        loi.append(f"{so_h1} thẻ h1")
    if not the(html, r"<title>(.*?)</title>"):
        loi.append("thiếu tựa")
    if not the(html, r'<meta name="description" content="([^"]*)"'):
        loi.append("thiếu mô tả")
    # Chỉ tính link trong <main>, bỏ menu và chân trang.
    trong_main = the(than, r"<main[\s>](.*)</main>")
    if duong != "/du-doan" and not re.search(r'href="/du-doan[/"?#]', trong_main):
        loi.append("thân trang không có link /du-doan")
    return loi, html


def dem_tran(html, tu_ngay):
    """Đếm SportsEvent trong JSON-LD có giờ đá (giờ VN) từ tu_ngay trở đi."""
    tong = 0

    def duyet(o):
        nonlocal tong
        if isinstance(o, list):
            for x in o:
                duyet(x)
        elif isinstance(o, dict):
            if o.get("@type") == "SportsEvent" and o.get("startDate"):
                gio = datetime.datetime.fromisoformat(o["startDate"].replace("Z", "+00:00"))
                if gio.tzinfo is None:
                    gio = gio.replace(tzinfo=VN)
                tong += gio.astimezone(VN).date() >= tu_ngay
            for x in o.values():
                duyet(x)

    for khoi in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', html, re.S):
        try:
            duyet(json.loads(khoi))
        except ValueError:
            continue
    return tong


def lay_sitemap(goc):
    """Đọc sitemap index, trả (đường dẫn trong sitemap, lỗi)."""
    ma, _, xml = tai(goc + "/sitemap.xml")
    if ma != 200:
        return [], [f"/sitemap.xml mã {ma}"]
    duong, loi = [], []
    for loc in re.findall(r"<loc>(.*?)</loc>", xml):
        if not loc.endswith(".xml"):
            duong.append(loc.replace(GOC_THAT, "") or "/")
            continue
        con = loc.replace(GOC_THAT, "")
        ma_con, _, than = tai(goc + con)
        urls = re.findall(r"<loc>(.*?)</loc>", than)
        if ma_con != 200 or not urls:
            loi.append(f"{con} mã {ma_con}, {len(urls)} URL")
        duong += [u.replace(GOC_THAT, "") or "/" for u in urls]
    return list(dict.fromkeys(duong)), loi


def main():
    goc = (sys.argv[1] if len(sys.argv) > 1 else GOC_THAT).rstrip("/")
    hom_nay = datetime.datetime.now(VN).date()
    loi, nhac = [], []

    ma, _, robots = tai(goc + "/robots.txt")
    if ma != 200:
        loi.append(f"/robots.txt mã {ma}")
    elif re.search(r"(?mi)^disallow:\s*/\s*$", robots.split("User-Agent: *")[-1].split("User-Agent:")[0]):
        loi.append("/robots.txt đang chặn cả trang")

    duong, loi_sm = lay_sitemap(goc)
    loi += loi_sm
    # Trang chủ và /du-doan luôn kiểm, kể cả khi sitemap hỏng.
    html_du_doan = ""
    for d in dict.fromkeys(["/", "/du-doan", *duong]):
        loi_trang, html = soi_trang(goc, d)
        loi += [f"{d}: {x}" for x in loi_trang]
        if d == "/du-doan":
            html_du_doan = html

    if html_du_doan:
        so_tran = dem_tran(html_du_doan, hom_nay)
        if so_tran == 0:
            loi.append(f"/du-doan không có trận nào từ {hom_nay:%d/%m}: nạp dữ liệu mới")
        else:
            print(f"/du-doan: {so_tran} trận trong dữ liệu cấu trúc từ {hom_nay:%d/%m}")

    for d in PHAI_SONG:
        ma, _, _ = tai(goc + d)
        if ma != 200:
            nhac.append(f"{d}: mã {ma} (link nội bộ phải sống)")

    print(f"Đã soi {len(duong)} URL trong sitemap tại {goc}")
    for x in loi:
        print("LỖI ", x)
    for x in nhac:
        print("NHẮC", x)
    print(f"Tổng: {len(loi)} lỗi, {len(nhac)} nhắc")
    return 1 if loi else 0


if __name__ == "__main__":
    sys.exit(main())

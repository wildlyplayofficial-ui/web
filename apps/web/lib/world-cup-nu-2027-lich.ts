/** Lịch 48 trận vòng bảng World Cup nữ 2027, giờ Việt Nam (lập 13/12/2026).
 *  Đối chiếu ESPN (giờ ET) với Wikipedia (giờ Brazil): cả 48 trận khớp giờ sau khi đổi.
 *  Địa điểm khớp 47 trận; Na Uy – Haiti/Ghana hai nguồn ghi khác sân nên ghi cả hai. */
export const LICH_BANG: Readonly<Record<string, string[][]>> = {
  A: [
    ["02:00 thứ Sáu 25/6", "Brazil – New Zealand", "Rio de Janeiro"],
    ["06:00 thứ Bảy 26/6", "CHDCND Triều Tiên – Áo/El Salvador", "Salvador"],
    ["23:00 thứ Ba 29/6", "New Zealand – Áo/El Salvador", "Recife"],
    ["06:00 thứ Tư 30/6", "Brazil – CHDCND Triều Tiên", "Sao Paulo"],
    ["05:00 thứ Hai 5/7", "Brazil – Áo/El Salvador", "Brasilia"],
    ["05:00 thứ Hai 5/7", "CHDCND Triều Tiên – New Zealand", "Salvador"],
  ],
  B: [
    ["23:00 thứ Sáu 25/6", "Đan Mạch – Colombia", "Brasilia"],
    ["02:00 thứ Bảy 26/6", "Anh – Morocco", "Sao Paulo"],
    ["01:00 thứ Năm 1/7", "Đan Mạch – Morocco", "Porto Alegre"],
    ["04:00 thứ Năm 1/7", "Colombia – Anh", "Belo Horizonte"],
    ["02:00 thứ Ba 6/7", "Anh – Đan Mạch", "Rio de Janeiro"],
    ["02:00 thứ Ba 6/7", "Colombia – Morocco", "Recife"],
  ],
  C: [
    ["01:00 Chủ nhật 27/6", "Tây Ban Nha – Australia", "Belo Horizonte"],
    ["04:00 Chủ nhật 27/6", "Malawi – Argentina", "Porto Alegre"],
    ["07:00 thứ Năm 1/7", "Australia – Argentina", "Rio de Janeiro"],
    ["00:00 thứ Sáu 2/7", "Tây Ban Nha – Malawi", "Brasilia"],
    ["05:00 thứ Ba 6/7", "Argentina – Tây Ban Nha", "Belo Horizonte"],
    ["05:00 thứ Ba 6/7", "Australia – Malawi", "Porto Alegre"],
  ],
  D: [
    ["22:30 thứ Bảy 26/6", "Italy – Venezuela/Nam Phi", "Fortaleza"],
    ["07:00 Chủ nhật 27/6", "Trung Quốc – Canada", "Rio de Janeiro"],
    ["03:00 thứ Sáu 2/7", "Canada – Italy", "Sao Paulo"],
    ["06:00 thứ Sáu 2/7", "Trung Quốc – Venezuela/Nam Phi", "Recife"],
    ["06:00 thứ Tư 7/7", "Italy – Trung Quốc", "Brasilia"],
    ["06:00 thứ Tư 7/7", "Canada – Venezuela/Nam Phi", "Fortaleza"],
  ],
  E: [
    ["22:30 Chủ nhật 27/6", "Đức – Haiti/Ghana", "Recife"],
    ["07:00 thứ Hai 28/6", "Na Uy – Hàn Quốc", "Brasilia"],
    ["02:00 thứ Bảy 3/7", "Hàn Quốc – Đức", "Fortaleza"],
    ["05:00 thứ Bảy 3/7", "Na Uy – Haiti/Ghana", "Recife hoặc Salvador"],
    ["00:00 thứ Năm 8/7", "Đức – Na Uy", "Belo Horizonte"],
    ["00:00 thứ Năm 8/7", "Hàn Quốc – Haiti/Ghana", "Recife"],
  ],
  F: [
    ["01:30 thứ Hai 28/6", "Pháp – Iceland", "Salvador"],
    ["04:00 thứ Hai 28/6", "Cameroon – Jamaica", "Sao Paulo"],
    ["23:00 thứ Sáu 2/7", "Iceland – Jamaica", "Belo Horizonte"],
    ["02:00 Chủ nhật 4/7", "Pháp – Cameroon", "Porto Alegre"],
    ["03:00 thứ Năm 8/7", "Jamaica – Pháp", "Rio de Janeiro"],
    ["03:00 thứ Năm 8/7", "Iceland – Cameroon", "Salvador"],
  ],
  G: [
    ["01:00 thứ Ba 29/6", "Hà Lan – Algeria", "Fortaleza"],
    ["04:00 thứ Ba 29/6", "Mexico – Nhật Bản", "Belo Horizonte"],
    ["23:00 thứ Bảy 3/7", "Mexico – Algeria", "Recife"],
    ["06:00 Chủ nhật 4/7", "Nhật Bản – Hà Lan", "Rio de Janeiro"],
    ["02:00 thứ Sáu 9/7", "Hà Lan – Mexico", "Fortaleza"],
    ["02:00 thứ Sáu 9/7", "Nhật Bản – Algeria", "Sao Paulo"],
  ],
  H: [
    ["07:00 thứ Ba 29/6", "Mỹ – Philippines", "Porto Alegre"],
    ["02:00 thứ Tư 30/6", "Thụy Điển – CH Ireland", "Salvador"],
    ["23:00 Chủ nhật 4/7", "Thụy Điển – Philippines", "Fortaleza"],
    ["02:00 thứ Hai 5/7", "CH Ireland – Mỹ", "Sao Paulo"],
    ["07:00 thứ Sáu 9/7", "Mỹ – Thụy Điển", "Brasilia"],
    ["07:00 thứ Sáu 9/7", "CH Ireland – Philippines", "Porto Alegre"],
  ],
};

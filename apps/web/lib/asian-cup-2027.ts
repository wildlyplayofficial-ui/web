/**
 * Dữ kiện trang /lich-thi-dau-asian-cup-2027 (kiểm lại 17/12/2026: thông cáo Hội đồng FIFA 16/12 không nhắc Asian Cup; chưa thấy tin duyệt lịch mới).
 * Mọi dòng đều có nguồn ở NGUON bên dưới. Mục nào AFC chưa công bố thì ghi CHUA_CONG_BO,
 * KHÔNG suy ra ngày đá từ lịch cũ. AFC ra lịch mới → sửa file này, trang tự đổi theo.
 * Đổi ngày ở đây thì vẽ lại hình lịch: node apps/web/scripts/ve-hinh-lich-2027.mjs (chạy từ gốc repo).
 */
export const CAP_NHAT = "20/12/2026";
export const CAP_NHAT_ISO = "2026-12-20";
export const CHUA_CONG_BO = "Chưa công bố";

export interface MocLich {
  moc: string;
  lichMoi: string;
  lichCu: string;
}

/** Lịch mới: AFC báo 3/11/2026 (chờ FIFA duyệt). Lịch cũ: AFC công bố 26/10/2026, nay đã bỏ. */
export const MOC_LICH: MocLich[] = [
  { moc: "Khai mạc", lichMoi: "23/12/2027", lichCu: "7/1/2027" },
  { moc: "Vòng bảng", lichMoi: CHUA_CONG_BO, lichCu: "7/1 – 20/1/2027" },
  { moc: "Vòng 16 đội", lichMoi: CHUA_CONG_BO, lichCu: "Từ 22/1/2027" },
  { moc: "Tứ kết", lichMoi: CHUA_CONG_BO, lichCu: "28/1 và 29/1/2027" },
  { moc: "Bán kết", lichMoi: CHUA_CONG_BO, lichCu: "1/2 và 2/2/2027" },
  { moc: "Chung kết", lichMoi: "21/1/2028", lichCu: "5/2/2027" },
];

export interface TranVietNam {
  tran: string;
  lichMoi: string;
  lichCu: string;
}

/** 3 trận vòng bảng của Việt Nam. Cặp đấu giữ theo kết quả bốc thăm; ngày giờ mới chưa có. */
export const TRAN_VIET_NAM: TranVietNam[] = [
  { tran: "UAE – Việt Nam", lichMoi: CHUA_CONG_BO, lichCu: "20h30 ngày 11/1/2027" },
  { tran: "Việt Nam – Hàn Quốc", lichMoi: CHUA_CONG_BO, lichCu: "17h30 ngày 15/1/2027" },
  { tran: "Việt Nam – Yemen", lichMoi: CHUA_CONG_BO, lichCu: "20h30 ngày 20/1/2027" },
];

/** Các kỳ Asian Cup Việt Nam đã dự (Wikipedia: Vietnam at the AFC Asian Cup). 1956, 1960 là đội miền Nam Việt Nam. */
export const LICH_SU_VIET_NAM: { nam: string; doi: string; noi: string; ketQua: string }[] = [
  { nam: "1956", doi: "Miền Nam Việt Nam", noi: "Hồng Kông", ketQua: "Hạng 4" },
  { nam: "1960", doi: "Miền Nam Việt Nam", noi: "Hàn Quốc", ketQua: "Hạng 4" },
  { nam: "2007", doi: "Việt Nam", noi: "Việt Nam, Thái Lan, Malaysia, Indonesia đồng đăng cai", ketQua: "Tứ kết" },
  { nam: "2019", doi: "Việt Nam", noi: "UAE", ketQua: "Tứ kết" },
  { nam: "2023", doi: "Việt Nam", noi: "Qatar", ketQua: "Vòng bảng" },
  { nam: "2027", doi: "Việt Nam", noi: "Saudi Arabia", ketQua: "Bảng E, chưa đá" },
];

export const BANG_DAU: { bang: string; doi: string[] }[] = [
  { bang: "A", doi: ["Saudi Arabia (chủ nhà)", "Kuwait", "Oman", "Palestine"] },
  { bang: "B", doi: ["Uzbekistan", "Bahrain", "CHDCND Triều Tiên", "Jordan"] },
  { bang: "C", doi: ["Iran", "Syria", "Kyrgyzstan", "Trung Quốc"] },
  { bang: "D", doi: ["Australia", "Tajikistan", "Iraq", "Singapore"] },
  { bang: "E", doi: ["Hàn Quốc", "UAE", "Việt Nam", "Yemen"] },
  { bang: "F", doi: ["Nhật Bản", "Qatar", "Thái Lan", "Indonesia"] },
];

export const SAN_DAU: { thanhPho: string; san: string[] }[] = [
  {
    thanhPho: "Riyadh",
    san: [
      "King Fahd Sports City",
      "King Saud University",
      "Kingdom Arena",
      "Imam Mohammad Ibn Saud University",
      "Al Shabab",
    ],
  },
  { thanhPho: "Jeddah", san: ["King Abdullah Sports City", "Prince Abdullah Al Faisal Sports City"] },
  { thanhPho: "Al Khobar", san: ["Aramco"] },
];

export const HOI_DAP: { hoi: string; dap: string }[] = [
  {
    hoi: "Asian Cup 2027 đá khi nào?",
    dap: "Từ 23/12/2027 đến 21/1/2028 tại Saudi Arabia. Đây là lịch mới AFC thông báo ngày 3/11/2026, thay cho lịch cũ 7/1 – 5/2/2027, và còn chờ FIFA phê duyệt.",
  },
  {
    hoi: "Vì sao Asian Cup 2027 bị dời?",
    dap: "AFC nêu lý do là tình hình bất ổn trong khu vực Trung Đông làm việc đi lại và hậu cần khó khăn. Quyết định được đưa ra sau khi AFC làm việc với ban tổ chức sở tại và Liên đoàn Bóng đá Saudi Arabia.",
  },
  {
    hoi: "Việt Nam nằm ở bảng nào tại Asian Cup 2027?",
    dap: "Bảng E, cùng Hàn Quốc, UAE và Yemen, theo kết quả bốc thăm ngày 9/5/2026.",
  },
  {
    hoi: "Xem Asian Cup 2027 trên kênh nào ở Việt Nam?",
    dap: "Theo Thanh Niên ngày 27/10/2026, Đài Truyền hình Việt Nam (VTV) sở hữu bản quyền phát sóng giải, còn TV360 công bố phát trọn vẹn các trận đấu. Kênh và giờ phát từng trận theo lịch mới: chưa công bố.",
  },
  {
    hoi: "Việt Nam dự Asian Cup mấy lần?",
    dap: "Asian Cup 2027 là lần thứ 4 của đội tuyển Việt Nam sau 2007, 2019 và 2023. Tính cả đội miền Nam Việt Nam dự 1956 và 1960 thì là lần thứ 6. Thành tích tốt nhất của đội tuyển Việt Nam là tứ kết (2007, 2019).",
  },
  {
    hoi: "Việt Nam đá trận đầu tiên ngày nào?",
    dap: "Chưa công bố. Lịch cũ xếp trận UAE – Việt Nam vào 20h30 ngày 11/1/2027 (giờ Việt Nam), nhưng lịch này đã bị bỏ khi giải dời sang tháng 12/2027.",
  },
  {
    hoi: "FIFA đã duyệt lịch Asian Cup 2027 mới chưa?",
    dap: "Chưa thấy công bố nào, tính đến 17/12/2026. Hội đồng FIFA đã họp tại Doha ngày 16/12/2026, nhưng thông cáo chính thức sau cuộc họp không nhắc đến Asian Cup 2027.",
  },
  {
    hoi: "Trận giao hữu Nhật Bản – Việt Nam ngày 30/12/2026 còn đá không?",
    dap: "Không. Theo VnExpress ngày 13/11/2026, Liên đoàn Bóng đá Nhật Bản đã hủy trận này sau khi Asian Cup 2027 bị hoãn. Trận đấu từng dự kiến đá tại sân Panasonic Suita (Osaka).",
  },
  {
    hoi: "V-League 2026/27 có đổi lịch vì Asian Cup dời không?",
    dap: "Có. Theo Báo Gia Lai ngày 21/11/2026, VPF đã thông báo điều chỉnh và ban hành lịch giai đoạn 2: V.League 1 kết thúc ngày 9/5/2027 thay vì 22/5/2027, Cúp Quốc gia kết thúc ngày 16/5/2027.",
  },
  {
    hoi: "Giải đá vào năm 2028 thì có đổi tên không?",
    dap: "Không. Giải vẫn giữ tên Asian Cup 2027 dù trận chung kết diễn ra ngày 21/1/2028.",
  },
  {
    hoi: "Giờ Saudi Arabia lệch giờ Việt Nam bao nhiêu?",
    dap: "Saudi Arabia chậm hơn Việt Nam 4 tiếng. Trận đá 20h00 ở Riyadh là 0h00 hôm sau theo giờ Việt Nam.",
  },
];

export const NGUON: { ten: string; url: string }[] = [
  { ten: "FIFA, 16/12/2026: thông cáo sau cuộc họp Hội đồng FIFA tại Doha", url: "https://inside.fifa.com/organisation/fifa-council/media-releases/council-important-updates-competitions-major-boost-football-development" },
  { ten: "VnExpress, 3/11/2026: Asian Cup 2027 bị hoãn gần một năm", url: "https://vnexpress.net/asian-cup-2027-bi-hoan-gan-mot-nam-5140191.html" },
  { ten: "Tuổi Trẻ, 3/11/2026: AFC dời lịch Asian Cup 2027 đến tháng 12/2027", url: "https://tuoitre.vn/nong-afc-doi-lich-asian-cup-2027-den-tan-thang-12-2027-100261103132425968.htm" },
  { ten: "VOV, 26/10/2026: lịch thi đấu của đội tuyển Việt Nam (lịch cũ)", url: "https://vov.vn/the-thao/lich-thi-dau-chinh-thuc-cua-dt-viet-nam-tai-asian-cup-2027-post1344743.vov" },
  { ten: "Báo Quốc tế, 3/11/2026: lịch mới sẽ được trình FIFA phê duyệt", url: "https://baoquocte.vn/vong-chung-ket-asian-cup-2027-doi-sang-to-chuc-tu-thang-12-2027-den-1-2028-464089.html" },
  { ten: "Thanh Niên, 2/12/2026: FIFA điều chỉnh mọi vấn đề liên quan đến Asian Cup 2027", url: "https://thanhnien.vn/fifa-dieu-chinh-dac-biet-moi-van-de-lien-quan-den-asian-cup-2027-doi-tuyen-viet-nam-phai-thich-ung-185261202104404102.htm" },
  { ten: "Bóng Đá+, 3/11/2026: Các giải đấu của Việt Nam sẽ được điều chỉnh theo lịch Asian Cup 2027", url: "https://bongdaplus.vn/bong-da-viet-nam/cac-giai-dau-cua-viet-nam-se-duoc-dieu-chinh-theo-lich-asian-cup-2027-5280092611.html" },
  { ten: "Báo Gia Lai, 21/11/2026: VPF điều chỉnh lịch thi đấu các giải chuyên nghiệp mùa 2026/27", url: "https://baogialai.com.vn/vpf-dieu-chinh-lich-thi-dau-cac-giai-bong-da-chuyen-nghiep-quoc-gia-mua-giai-202627-post605606.html" },
  { ten: "Thanh Niên, 27/10/2026: VTV và TV360 phát trực tiếp Asian Cup 2027", url: "https://thanhnien.vn/them-kenh-phat-truc-tiep-asian-cup-2027-co-doi-tuyen-viet-nam-vtv-nhap-cuoc-song-hanh-cung-tv360-185261027191302414.htm" },
  { ten: "VnExpress, 13/11/2026: Hủy trận giao hữu Nhật Bản – Việt Nam", url: "https://vnexpress.net/huy-tran-giao-huu-nhat-ban-viet-nam-5144444.html" },
  { ten: "Thanh Niên, 13/11/2026: hủy trận giao hữu đội tuyển Việt Nam đấu Nhật Bản", url: "https://thanhnien.vn/chinh-thuc-huy-tran-giao-huu-doi-tuyen-viet-nam-dau-nhat-ban-hlv-moriyasu-noi-loi-chia-tay-185261113163959488.htm" },
  { ten: "Wikipedia: Vietnam at the AFC Asian Cup (các kỳ Việt Nam đã dự)", url: "https://en.wikipedia.org/wiki/Vietnam_at_the_AFC_Asian_Cup" },
  { ten: "AFC: trang chính thức Asian Cup Saudi Arabia 2027", url: "https://www.the-afc.com/en/national/afc_asian_cup.html" },
];

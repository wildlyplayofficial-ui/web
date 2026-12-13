/**
 * Dữ kiện trang /sea-games-2027 (19/11/2026, thêm kết quả bóng đá SEA Games 33 ngày 8/12/2026; 13/12 sửa số trận chung kết thua, tính cả 1967 và 1973). Mọi dòng có nguồn ở NGUON.
 * Lịch từng trận bóng đá và quy định độ tuổi chưa có nguồn chính thức: để CHUA_CONG_BO.
 * Đổi ngày ở đây thì vẽ lại hình lịch: node apps/web/scripts/ve-hinh-lich-2027.mjs (chạy từ gốc repo).
 */
import type { DuLieuTrang } from "@/lib/lich-2027-kieu";

export const CAP_NHAT = "13/12/2026";
export const CAP_NHAT_ISO = "2026-12-13";
const CHUA_CONG_BO = "Chưa công bố";

export const DU_LIEU: DuLieuTrang = {
  duong: "/sea-games-2027",
  h1: "SEA Games 2027: tổ chức ở đâu, ngày khai mạc, bóng đá đá ở đâu",
  tua: "SEA Games 2027: ngày khai mạc, địa điểm",
  moTa: "SEA Games 2027 (SEA Games 34) diễn ra 18-29/9/2027 tại Malaysia. Bóng đá đá ở Johor. Lịch từng trận và độ tuổi cầu thủ: chưa công bố.",
  ogPhu: "18 – 29/9/2027 · Malaysia",
  capNhat: CAP_NHAT,
  moDau:
    "SEA Games 2027 (SEA Games 34) diễn ra từ 18 đến 29/9/2027 tại Malaysia, với bóng đá thi đấu ở bang Johor. Lịch từng trận bóng đá nam và nữ, cùng quy định độ tuổi cầu thủ, chưa được công bố; trang này sẽ cập nhật khi có.",
  khoi: [
    {
      id: "moc",
      tieuDe: "18 – 29/9/2027: các mốc SEA Games 2027",
      bang: {
        cot: ["Mốc", "Thông tin"],
        hang: [
          ["Khai mạc", "18/9/2027, sân vận động Sarawak"],
          ["Bế mạc", "29/9/2027, sân vận động quốc gia Bukit Jalil, Kuala Lumpur"],
          ["Bóng đá", "Thi đấu tại Johor"],
          ["Lịch từng trận bóng đá nam, nữ", CHUA_CONG_BO],
          ["Độ tuổi cầu thủ bóng đá", CHUA_CONG_BO],
        ],
      },
    },
    {
      id: "o-dau",
      tieuDe: "Malaysia đăng cai: 4 cụm thi đấu",
      doan: [
        "Theo kế hoạch Malaysia công bố, Đại hội chia thành các cụm: Sarawak (cụm chính, lễ khai mạc và 17 môn), Penang (6 môn), Kuala Lumpur (14 môn, lễ bế mạc) và Johor (trung tâm bóng đá). Bóng đá nam dự kiến ở các sân tại Johor như sân Sultan Ibrahim và sân Pasir Gudang; bóng đá nữ ở các sân như Kulai Mini Stadium.",
        "Số môn thi đấu: Hội đồng Liên đoàn SEA Games duyệt thêm 5 môn hồi tháng 7/2026, nâng tổng lên 43 môn. Danh sách môn và địa điểm có thể còn điều chỉnh.",
      ],
    },
    {
      id: "ky-truoc",
      tieuDe: "SEA Games 33 (2025): Việt Nam là đương kim vô địch bóng đá nam",
      doan: [
        "Ở SEA Games 33 tại Thái Lan, U22 Việt Nam thắng chủ nhà Thái Lan 3-2 sau hiệp phụ trong trận chung kết ngày 18/12/2025 trên sân Rajamangala, Bangkok. Việt Nam bị dẫn 0-2 rồi lội ngược dòng. Vì vậy Việt Nam đến Malaysia với tư cách đương kim vô địch bóng đá nam.",
        "Bóng đá nữ: Philippines thắng Việt Nam 6-5 trên chấm luân lưu ở chung kết ngày 17/12/2025, giành huy chương vàng bóng đá nữ SEA Games đầu tiên. Việt Nam nhận huy chương bạc và mất ngôi vô địch.",
        "Đội chủ nhà 2027 Malaysia vào tới bán kết bóng đá nam năm 2025 và thua Thái Lan. Indonesia, nhà vô địch năm 2023, bị loại trước bán kết. Thái Lan lần đầu tiên không giành huy chương vàng bóng đá nào ở một kỳ SEA Games.",
      ],
      bang: {
        cot: ["Nội dung", "Vô địch", "Chung kết"],
        hang: [
          ["Bóng đá nam 2025", "Việt Nam", "Việt Nam 3-2 Thái Lan (sau hiệp phụ), 18/12/2025"],
          ["Bóng đá nữ 2025", "Philippines", "Philippines thắng Việt Nam 6-5 luân lưu, 17/12/2025"],
          ["Bóng đá nam 2027", CHUA_CONG_BO, "Johor, Malaysia"],
        ],
      },
    },
    {
      id: "viet-nam-vo-dich-may-lan",
      tieuDe: "Việt Nam vô địch SEA Games bóng đá nam mấy lần?",
      doan: [
        "Bóng đá Việt Nam có 4 huy chương vàng bóng đá nam SEA Games: 1959 (đội miền Nam Việt Nam, ở SEAP Games đầu tiên), 2019, 2021 và 2025. Nếu chỉ tính đội tuyển từ sau thống nhất đất nước thì là 3 lần, cả 3 đều từ năm 2019 trở lại đây.",
        "Trước năm 2019, bóng đá nam Việt Nam thua 7 trận chung kết. Đội miền Nam Việt Nam thua Miến Điện 2 lần (1967, 1973). Đội tuyển sau thống nhất thua 5 lần: 4 lần trước Thái Lan (1995, 1999, 2003, 2005) và 1 lần trước Malaysia (2009). Thái Lan vẫn là đội vô địch nhiều nhất với 16 lần, sau đó là Malaysia 6, Myanmar 5, Việt Nam 4 và Indonesia 3.",
      ],
      bang: {
        cot: ["Năm", "Nơi đăng cai", "Chung kết"],
        hang: [
          ["1959", "Bangkok, Thái Lan", "Miền Nam Việt Nam 3-1 Thái Lan"],
          ["2019", "Philippines", "Việt Nam 3-0 Indonesia"],
          ["2021", "Việt Nam (đá năm 2022)", "Việt Nam 1-0 Thái Lan"],
          ["2025", "Thái Lan", "Việt Nam 3-2 Thái Lan (sau hiệp phụ)"],
        ],
      },
    },
    {
      id: "gio",
      tieuDe: "SEA Games 2027 đá mấy giờ theo giờ Việt Nam",
      doan: [
        "Malaysia nhanh hơn Việt Nam 1 tiếng: trận đá 20h00 ở Johor là 19h00 theo giờ Việt Nam. Lịch từng trận bóng đá chưa công bố, nên chưa có giờ cụ thể.",
      ],
    },
  ],
  hoiDap: [
    { hoi: "SEA Games 2027 tổ chức ở đâu?", dap: "Tại Malaysia, ở các bang Sarawak, Penang, Johor và thành phố Kuala Lumpur. Bóng đá thi đấu ở Johor." },
    { hoi: "SEA Games 2027 khai mạc ngày nào?", dap: "18/9/2027 tại sân vận động Sarawak. Lễ bế mạc ngày 29/9/2027 tại sân Bukit Jalil, Kuala Lumpur." },
    { hoi: "SEA Games 2027 là SEA Games thứ mấy?", dap: "SEA Games 34, theo cách gọi của báo chí Việt Nam. Kỳ trước (SEA Games 33) diễn ra năm 2025 tại Thái Lan." },
    { hoi: "Ai vô địch bóng đá nam SEA Games kỳ trước?", dap: "U22 Việt Nam. Ở SEA Games 33, Việt Nam thắng Thái Lan 3-2 sau hiệp phụ trong trận chung kết ngày 18/12/2025." },
    { hoi: "Việt Nam vô địch SEA Games bóng đá nam mấy lần?", dap: "4 lần: 1959 (miền Nam Việt Nam), 2019, 2021 và 2025. Tính từ sau thống nhất là 3 lần. Thái Lan nhiều nhất với 16 lần." },
    { hoi: "Ai vô địch bóng đá nữ SEA Games kỳ trước?", dap: "Philippines. Họ thắng Việt Nam 6-5 trên chấm luân lưu ở chung kết ngày 17/12/2025." },
    { hoi: "Lịch thi đấu bóng đá SEA Games 2027 khi nào có?", dap: "Chưa công bố. Ban tổ chức mới chốt ngày khai mạc, bế mạc và cụm thi đấu." },
    { hoi: "Bóng đá SEA Games 2027 giới hạn tuổi nào?", dap: "Chưa công bố. Trang này không suy ra từ kỳ trước, sẽ cập nhật khi có quy định chính thức." },
  ],
  nguon: [
    { ten: "Wikipedia: 2027 SEA Games (ngày, cụm thi đấu, sân bóng đá)", url: "https://en.wikipedia.org/wiki/2027_SEA_Games" },
    { ten: "New Straits Times, 12/2025: Sarawak, Penang, Johor, KL to host 2027 SEA Games", url: "https://www.nst.com.my/amp/sports/others/2025/12/1330688/sarawak-penang-johor-kl-host-2027-sea-games" },
    { ten: "Lao Động: SEA Games 34 sẽ tổ chức 38 môn vào năm 2027", url: "https://news.laodong.vn/the-thao/sea-games-34-se-to-chuc-38-mon-vao-nam-2027-1621583.ldo" },
    { ten: "VnExpress International, 18/12/2025: Vietnam rally past Thailand 3-2 after extra time to win SEA Games men's football gold", url: "https://e.vnexpress.net/report/football/vietnam-rally-past-thailand-3-2-after-extra-time-to-win-sea-games-men-s-football-gold-4995558.html" },
    { ten: "VnExpress International: Philippines beat Vietnam on penalties to win first-ever SEA Games women's football gold", url: "https://e.vnexpress.net/evolution/football/philippines-beat-vietnam-on-penalties-to-win-first-ever-sea-games-women-s-football-gold-4995130.html" },
    { ten: "Wikipedia: Football at the SEA Games (danh sách chung kết bóng đá nam, bảng huy chương)", url: "https://en.wikipedia.org/wiki/Football_at_the_SEA_Games" },
    { ten: "Thairath, 12/2025: Việt Nam vô địch lần thứ 4 sau 1959, 2019, 2021", url: "https://en.thairath.co.th/sport/others/2902800" },
    { ten: "VnExpress International: Thailand loses all football gold medals at SEA Games for first time in history", url: "https://e.vnexpress.net/news/sports/football/thailand-loses-all-football-gold-medals-at-sea-games-for-first-time-in-history-4996285.html" },
    { ten: "VnExpress International: Thailand beat Malaysia in semis to set up SEA Games football final with Vietnam", url: "https://e.vnexpress.net/news/sports/football/thailand-beat-malaysia-in-semis-to-set-up-sea-games-football-final-showdown-with-vietnam-4994274.html" },
  ],
  lienKetDuDoan: [
    { href: "/du-doan", ten: "Dự đoán bóng đá hôm nay" },
    { href: "/doi/vietnam", ten: "Đội tuyển Việt Nam" },
  ],
};

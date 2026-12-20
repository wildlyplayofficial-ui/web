/**
 * Dữ kiện hub /lich-thi-dau-bong-da-2027 (19/11/2026). Ngày lấy từ các tệp dữ kiện của từng
 * trang sự kiện (cùng nguồn); mục chưa công bố ghi "Chưa công bố".
 * Đổi ngày ở đây thì vẽ lại hình lịch: node apps/web/scripts/ve-hinh-lich-2027.mjs (chạy từ gốc repo).
 */
import type { DuLieuTrang } from "@/lib/lich-2027-kieu";
import { NGUON as NGUON_ASIAN_CUP } from "@/lib/asian-cup-2027";
import { DU_LIEU as C1 } from "@/lib/chung-ket-c1-2027";
import { DU_LIEU as WC_NU } from "@/lib/world-cup-nu-2027";
import { DU_LIEU as SEA } from "@/lib/sea-games-2027";

/** FIFA Days 2027 của đội tuyển nam: [đợt, số trận tối đa mỗi đội]. Trang /doi/vietnam dùng chung. */
export const FIFA_DAYS_2027: string[][] = [
  ["22 – 30/3", "2"],
  ["7 – 15/6", "2"],
  ["20/9 – 5/10", "4"],
  ["8 – 16/11", "2"],
];
export const CAP_NHAT = "20/12/2026";
export const CAP_NHAT_ISO = "2026-12-20";

export const DU_LIEU: DuLieuTrang = {
  duong: "/lich-thi-dau-bong-da-2027",
  h1: "Lịch thi đấu bóng đá 2027: các giải lớn theo thứ tự thời gian",
  tua: "Lịch thi đấu bóng đá 2027: các giải lớn",
  moTa: "Lịch thi đấu bóng đá 2027: chung kết C1 5/6, World Cup nữ 24/6 – 25/7, SEA Games 18 – 29/9 và Asian Cup dời sang 23/12/2027 – 21/1/2028.",
  ogPhu: "C1 · World Cup nữ · SEA Games · Asian Cup",
  capNhat: CAP_NHAT,
  moDau:
    "Lịch thi đấu bóng đá 2027 có bốn mốc lớn: chung kết C1 ngày 5/6, World Cup nữ từ 24/6 đến 25/7, SEA Games từ 18 đến 29/9, và Asian Cup đã dời sang 23/12/2027 – 21/1/2028 (chờ FIFA phê duyệt). Trang này gom ngày chính thức của từng giải, mục nào chưa công bố thì ghi rõ là chưa công bố. Hai cúp còn lại của UEFA cũng đã có ngày chung kết: Europa League 26/5 ở Frankfurt, Conference League 2/6 ở Istanbul.",
  khoi: [
    {
      id: "theo-thoi-gian",
      tieuDe: "Các giải bóng đá lớn năm 2027 theo thứ tự thời gian",
      bang: {
        cot: ["Thời gian", "Sự kiện", "Địa điểm"],
        hang: [
          ["27 – 28/4 và 4 – 5/5/2027", "Bán kết Cúp C1 (lượt đi, lượt về)", "Sân nhà của các đội"],
          ["26/5/2027", "Chung kết Europa League", "Frankfurt, Đức"],
          ["2/6/2027", "Chung kết Conference League", "Istanbul, Thổ Nhĩ Kỳ"],
          ["5/6/2027", "Chung kết Cúp C1", "Sân Metropolitano, Madrid"],
          ["24/6 – 25/7/2027", "World Cup nữ 2027", "Brazil"],
          ["18 – 29/9/2027", "SEA Games 2027 (có bóng đá)", "Malaysia, bóng đá ở Johor"],
          ["23/12/2027 – 21/1/2028", "Asian Cup 2027 (đã dời, chờ FIFA duyệt)", "Saudi Arabia"],
        ],
      },
    },
    {
      id: "c1-knock-out",
      tieuDe: "Cúp C1 2026/27: các vòng knock-out rơi vào năm 2027",
      doan: [
        "Từ tháng 2/2027, C1 chuyển sang knock-out hai lượt, chỉ chung kết đá một trận. 8 đội đầu vòng phân hạng vào thẳng vòng 1/8, đội hạng 9 đến 24 đá play-off. UEFA ghi các ngày này có thể còn đổi.",
      ],
      bang: {
        cot: ["Vòng", "Ngày đá (2027)"],
        hang: [
          ["Play-off knock-out", "16 – 17/2 và 23 – 24/2"],
          ["Vòng 1/8", "9 – 10/3 và 16 – 17/3"],
          ["Tứ kết", "6 – 7/4 và 13 – 14/4"],
          ["Bán kết", "27 – 28/4 và 4 – 5/5"],
          ["Chung kết", "5/6, sân Metropolitano, Madrid"],
        ],
      },
    },
    {
      id: "viet-nam",
      tieuDe: "Bóng đá Việt Nam năm 2027 đá gì, khi nào",
      danhSach: [
        "Asian Cup 2027: Việt Nam ở bảng E cùng Hàn Quốc, UAE, Yemen. Ngày đá từng trận theo lịch mới: chưa công bố.",
        "SEA Games 2027: Việt Nam là đương kim vô địch bóng đá nam (thắng Thái Lan 3-2 sau hiệp phụ ở chung kết SEA Games 33 ngày 18/12/2025). Lịch bóng đá và độ tuổi cầu thủ năm 2027 chưa công bố.",
        "World Cup nữ 2027: đội tuyển nữ Việt Nam không có vé dự vòng chung kết.",
      ],
    },
    {
      id: "fifa-days",
      tieuDe: "Lịch FIFA Days 2027: 4 đợt đá quốc tế của đội tuyển nam",
      doan: [
        "FIFA Days là các đợt dành cho trận đấu giữa các đội tuyển quốc gia. Theo lịch thi đấu quốc tế nam của FIFA (bản tháng 4/2026), năm 2027 có 4 đợt. Riêng đợt tháng 9 – 10 cho mỗi đội đá tối đa 4 trận, và SEA Games (18 – 29/9) trùng một phần thời gian với đợt này.",
        "Bản lịch trên phát hành trước khi AFC dời Asian Cup, nên trong đó Asian Cup vẫn ghi ở tháng 1/2027.",
      ],
      bang: {
        cot: ["Đợt (2027)", "Số trận tối đa mỗi đội"],
        hang: FIFA_DAYS_2027,
      },
    },
    {
      id: "chua-co",
      tieuDe: "Giải nào chưa có trong trang này",
      doan: [
        "Trang chỉ đưa các giải đã có ngày chính thức và nguồn kiểm chứng được. Giải nào đủ thông tin sẽ được thêm vào bảng trên.",
      ],
    },
  ],
  hoiDap: [
    { hoi: "Năm 2027 có những giải bóng đá lớn nào?", dap: "Chung kết Cúp C1 (5/6), World Cup nữ (24/6 – 25/7), SEA Games (18 – 29/9) và Asian Cup (23/12/2027 – 21/1/2028, lịch mới chờ FIFA phê duyệt)." },
    { hoi: "Chung kết Europa League và Conference League 2027 đá ngày nào, ở đâu?", dap: "Europa League: 26/5/2027 ở Frankfurt (Đức). Conference League: 2/6/2027 ở sân Beşiktaş, Istanbul; Liên đoàn Thổ Nhĩ Kỳ có thể xin chuyển sang sân mới ở Ankara nếu sân xây xong kịp. Theo giờ Việt Nam, hai trận rơi vào rạng sáng 27/5 và 3/6." },
    { hoi: "Asian Cup 2027 đá khi nào?", dap: "AFC dời giải sang 23/12/2027 – 21/1/2028 ngày 3/11/2026, còn chờ FIFA phê duyệt. Lịch cũ 7/1 – 5/2/2027 đã bỏ." },
    { hoi: "FIFA Days 2027 rơi vào những ngày nào?", dap: "Theo lịch của FIFA cho đội tuyển nam: 22 – 30/3, 7 – 15/6, 20/9 – 5/10 và 8 – 16/11/2027." },
    { hoi: "Việt Nam có đá World Cup nữ 2027 không?", dap: "Không, đội tuyển nữ Việt Nam không giành vé dự vòng chung kết." },
    { hoi: "Bao giờ có lịch thi đấu chi tiết từng trận?", dap: "Mỗi giải có lịch riêng. Trang World Cup nữ 2027 đã có lịch 48 trận vòng bảng và các mốc vòng loại theo giờ Việt Nam. Lịch từng trận Asian Cup (theo ngày mới) và bóng đá SEA Games chưa công bố." },
  ],
  nguon: [...NGUON_ASIAN_CUP, ...C1.nguon,
    { ten: "FIFA: Men's International Match Calendar 2023-2030, bản tháng 4/2026 (FIFA Days 2027)", url: "https://digitalhub.fifa.com/m/3123d37097318f7f/original/Men-s-International-Match-Calendar-2023-2030_EN.pdf" },
    { ten: "Wikipedia: 2027 UEFA Europa League final (ngày, sân, giờ đá)", url: "https://en.wikipedia.org/wiki/2027_UEFA_Europa_League_final" },
    { ten: "Eintracht Frankfurt, 22/5/2024: Frankfurt đăng cai chung kết Europa League 2027", url: "https://en.eintracht.de/news/zuschlag-fuer-europa-league-endspiel-2027-158972" },
    { ten: "Wikipedia: 2027 UEFA Conference League final (ngày, sân, khả năng đổi sân)", url: "https://en.wikipedia.org/wiki/2027_UEFA_Conference_League_final" },
    ...WC_NU.nguon, ...SEA.nguon],
  lienKetDuDoan: [
    { href: "/du-doan", ten: "Dự đoán bóng đá hôm nay" },
    { href: "/competitions", ten: "Bảng xếp hạng các giải" },
    { href: "/doi/vietnam", ten: "Đội tuyển Việt Nam" },
  ],
};

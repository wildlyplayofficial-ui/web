/**
 * Dữ kiện trang /chung-ket-c1-2027 (19/11/2026, thêm lịch knock-out + 6 chung kết gần nhất 8/12/2026). Mọi dòng có nguồn ở NGUON.
 * Giờ bóng lăn UEFA chưa công bố: để CHUA_CONG_BO, KHÔNG suy ra từ các mùa trước.
 * Đổi ngày ở đây thì vẽ lại hình lịch: node apps/web/scripts/ve-hinh-lich-2027.mjs (chạy từ gốc repo).
 */
import type { DuLieuTrang } from "@/lib/lich-2027-kieu";

export const CAP_NHAT = "14/12/2026";
export const CAP_NHAT_ISO = "2026-12-14";
const CHUA_CONG_BO = "Chưa công bố";

export const DU_LIEU: DuLieuTrang = {
  duong: "/chung-ket-c1-2027",
  h1: "Chung kết C1 2027: ngày nào, đá ở sân nào",
  moTa: "Chung kết C1 2027 đá ngày 5/6/2027 tại sân Metropolitano, Madrid. Bán kết 27-28/4 và 4-5/5/2027. Giờ bóng lăn: chưa công bố.",
  ogPhu: "5/6/2027 · sân Metropolitano, Madrid",
  capNhat: CAP_NHAT,
  moDau:
    "Chung kết C1 2027 (chung kết Champions League mùa 2026/27) đá vào thứ Bảy 5/6/2027 tại sân Metropolitano của Atlético Madrid, thủ đô Madrid, Tây Ban Nha. Giờ bóng lăn UEFA chưa công bố, nên trang này chưa ghi giờ Việt Nam; sẽ điền ngay khi có.",
  khoi: [
    {
      id: "ngay-san",
      tieuDe: "5/6/2027 tại Madrid: ngày và sân chung kết C1 2027",
      doan: [
        "UEFA trao trận chung kết mùa 2026/27 cho sân Metropolitano ở Madrid sau cuộc họp Ủy ban Điều hành tại Tirana. Chỉ có hai hồ sơ đăng cai, Madrid và Baku. Đây là lần thứ hai sân này đăng cai trận chung kết C1, sau trận Liverpool thắng Tottenham 2-0 năm 2019.",
        "Sân có hai tên gọi: UEFA ghi Estadio Metropolitano, còn Atlético Madrid hiện gọi là Riyadh Air Metropolitano theo hợp đồng đặt tên.",
      ],
      bang: {
        cot: ["Mốc", "Ngày"],
        hang: [
          ["Bán kết lượt đi", "27 và 28/4/2027"],
          ["Bán kết lượt về", "4 và 5/5/2027"],
          ["Chung kết", "Thứ Bảy 5/6/2027"],
          ["Giờ bóng lăn chung kết", CHUA_CONG_BO],
          ["Hai đội vào chung kết", CHUA_CONG_BO],
        ],
      },
    },
    {
      id: "lich-knock-out",
      tieuDe: "Đường tới Madrid: lịch vòng knock-out C1 2026/27",
      doan: [
        "Vòng phân hạng (league phase) có 36 đội. 8 đội đầu vào thẳng vòng 1/8. Đội hạng 9 đến 24 đá play-off knock-out để lấy 8 suất còn lại. Đội hạng 25 trở xuống bị loại. UEFA ghi các ngày dưới đây có thể còn đổi.",
      ],
      bang: {
        cot: ["Vòng", "Lượt đi", "Lượt về"],
        hang: [
          ["Play-off knock-out", "16 và 17/2/2027", "23 và 24/2/2027"],
          ["Vòng 1/8", "9 và 10/3/2027", "16 và 17/3/2027"],
          ["Tứ kết", "6 và 7/4/2027", "13 và 14/4/2027"],
          ["Bán kết", "27 và 28/4/2027", "4 và 5/5/2027"],
          ["Chung kết", "5/6/2027 (1 trận)", "Sân Metropolitano, Madrid"],
        ],
      },
    },
    {
      id: "gio-viet-nam",
      tieuDe: "Chung kết C1 2027 đá mấy giờ theo giờ Việt Nam",
      doan: [
        "UEFA chưa công bố giờ bóng lăn riêng cho trận 2027. Từ chung kết 2026, UEFA đã dời giờ đá chung kết từ 21h00 sang 18h00 giờ Trung Âu, để khán giả về nhà sớm hơn. Chung kết 2026 ở Budapest đá 18h00, tức 23h00 giờ Việt Nam.",
        "Tháng 6 Madrid dùng giờ mùa hè, chậm hơn Việt Nam 5 tiếng. Nếu trận 2027 giữ giờ 18h00 thì bóng lăn lúc 23h00 thứ Bảy 5/6/2027 theo giờ Việt Nam. Nếu đá 21h00 như các mùa trước 2026 thì là 2h00 sáng Chủ nhật 6/6. Khi UEFA chốt giờ, trang này sẽ ghi giờ Việt Nam cụ thể.",
      ],
    },
    {
      id: "cac-mua-truoc",
      tieuDe: "6 trận chung kết C1 gần nhất: PSG vô địch 2 mùa liền",
      doan: [
        "PSG là nhà đương kim vô địch. Mùa 2025/26, PSG hòa Arsenal 1-1 ở Budapest: Havertz mở tỷ số phút 6, Dembélé gỡ bằng phạt đền phút 65. Hai đội đá hiệp phụ, lần đầu sau 10 năm, rồi PSG thắng 4-3 trên chấm luân lưu. Vitinha được chọn cầu thủ hay nhất trận. Đây là lần thứ 8 chung kết C1 phải phân định bằng luân lưu từ năm 1992.",
        "Real Madrid giữ kỷ lục 15 lần vô địch. Lần gần nhất Real thắng là năm 2024.",
      ],
      bang: {
        cot: ["Mùa", "Sân", "Kết quả"],
        hang: [
          ["2025/26", "Puskás Aréna, Budapest", "PSG 1-1 Arsenal (luân lưu 4-3)"],
          ["2024/25", "Allianz Arena, Munich", "PSG 5-0 Inter"],
          ["2023/24", "Wembley, London", "Real Madrid 2-0 Dortmund"],
          ["2022/23", "Atatürk Olympic, Istanbul", "Man City 1-0 Inter"],
          ["2021/22", "Stade de France, Paris", "Real Madrid 1-0 Liverpool"],
          ["2020/21", "Estádio do Dragão, Porto", "Chelsea 1-0 Man City"],
        ],
      },
    },
    {
      id: "chung-ket-nu",
      tieuDe: "Chung kết C1 nữ 2027 đá ở Warsaw",
      doan: [
        "Trận chung kết Champions League nữ 2027 được UEFA giao cho sân vận động Quốc gia Warsaw, Ba Lan. Trận đá thứ Bảy 29/5/2027 lúc 18h00 giờ Ba Lan, tức 23h00 cùng ngày theo giờ Việt Nam (theo thông báo ngày 30/10/2026 của Liên đoàn Bóng đá Ba Lan).",
      ],
    },
  ],
  hoiDap: [
    { hoi: "Chung kết C1 2027 đá ngày nào?", dap: "Thứ Bảy 5/6/2027, theo lịch UEFA mà beIN SPORTS đăng ngày 20/8/2026. Giờ bóng lăn chưa công bố." },
    { hoi: "Chung kết C1 2027 đá ở sân nào?", dap: "Sân Metropolitano (Riyadh Air Metropolitano) của Atlético Madrid ở Madrid, Tây Ban Nha. Sức chứa khoảng 70.000 chỗ." },
    { hoi: "Đội nào vào chung kết C1 2027?", dap: "Chưa biết. Mùa 2026/27 còn ở vòng phân hạng (league phase); hai đội vào chung kết chỉ rõ sau bán kết đầu tháng 5/2027." },
    { hoi: "Chung kết C1 2027 đá mấy giờ theo giờ Việt Nam?", dap: "UEFA chưa công bố. Từ năm 2026 chung kết đá 18h00 giờ Trung Âu; nếu giữ giờ này thì là 23h00 thứ Bảy 5/6/2027 theo giờ Việt Nam." },
    { hoi: "Chung kết C1 mùa trước đá ở đâu?", dap: "Ngày 30/5/2026 tại sân Puskás Aréna, Budapest. PSG hòa Arsenal 1-1 rồi thắng 4-3 trên chấm luân lưu, vô địch 2 mùa liền." },
    { hoi: "Vòng 1/8 C1 2026/27 đá khi nào?", dap: "Lượt đi 9-10/3/2027, lượt về 16-17/3/2027. Trước đó là play-off knock-out 16-17/2 và 23-24/2/2027." },
  ],
  nguon: [
    { ten: "PZPN (Liên đoàn Bóng đá Ba Lan), 30/10/2026: UEFA duyệt ngày giờ chung kết Champions League nữ 2027", url: "https://pzpn.pl/federacja/aktualnosci/2026-10-30/uefa-zatwierdzila-termin-finalu-ligi-mistrzyn-kobiet-na-pge-narodowym" },
    { ten: "UEFA: chung kết Champions League nữ 2027 ở Warsaw",url: "https://www.uefa.com/womenschampionsleague/news/02a6-20e1e4d6f37e-6ef742ba5fa3-1000--2027-women-s-champions-league-final-national-stadium-warsaw/" },
    { ten: "Wikipedia: Metropolitano Stadium (sức chứa)", url: "https://en.wikipedia.org/wiki/Metropolitano_Stadium" },
    { ten: "beIN SPORTS, 20/8/2026: When and where will the 2026-27 UEFA Champions League final be played", url: "https://www.beinsports.com/en-us/soccer/uefa-champions-league/articles/when-and-where-will-the-2026-27-uefa-champions-league-final-be-played-2026-08-20" },
    { ten: "ESPN: Metropolitano to host 2027 Champions League final, Warsaw gets women's event", url: "https://global.espn.com/football/story/_/id/46222719/madrid-metropolitano-stadium-host-27-champions-league-final" },
    { ten: "beIN SPORTS, 12/9/2025: Where will be the 2027 Champions League final", url: "https://www.beinsports.com/en-us/soccer/uefa-champions-league/articles/where-will-be-the-2027-champions-league-final-2025-09-12?country=ma" },
    { ten: "UEFA: lịch bóng đá châu Âu 2026 (chung kết 30/5/2026 ở Budapest)", url: "https://www.uefa.com/news-media/news/02a0-1f71bdf70a9a-b6067bd647f2-1000--2026-european-football-calendar-dates-for-all-uefa-competiti/" },
    { ten: "UEFA: 2026/27 Champions League, ngày thi đấu, bốc thăm, thể thức", url: "https://www.uefa.com/uefachampionsleague/news/02a6-20d57cfcd03e-407c22a7f465-1000--2026-27-champions-league-teams-dates-draws-format-final/" },
    { ten: "UEFA: giờ đá chung kết Champions League dời sang 18h00 CET từ 2026", url: "https://www.uefa.com/news-media/news/029c-1e9620d873ad-b9d62ed347c6-1000--uefa-champions-league-final-kick-off-moves-to/" },
    { ten: "UEFA: Paris giữ ngôi vô địch, thắng Arsenal trên chấm luân lưu", url: "https://www.uefa.com/uefachampionsleague/news/02a5-20c02e59f219-15e92acdc717-1000--paris-retain-champions-league-holders-edge-arsenal-on-penalties/" },
  ],
  lienKetDuDoan: [
    { href: "/competitions/champions-league", ten: "Cúp C1: lịch, bảng xếp hạng, dự đoán" },
    { href: "/du-doan", ten: "Dự đoán bóng đá hôm nay" },
  ],
};

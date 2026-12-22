/**
 * Dữ kiện trang /world-cup-nu-2027 (12/12/2026). Mọi dòng có nguồn ở NGUON.
 * Danh sách đội có vé theo ESPN, thêm 4 đội thắng tứ kết Concacaf (27 và 28/11 giờ Mỹ) và 7 đội thắng
 * play-off châu Âu (UEFA 5/12). Còn 3 suất play-off liên lục địa tháng 2–3/2027.
 * 8 bảng theo bốc thăm 11/12: US Soccer, beIN Sports và Netflix Tudum xếp giống nhau.
 * Giờ từng trận (13/12): 48 trận vòng bảng ở world-cup-nu-2027-lich.ts, đối chiếu ESPN với Wikipedia.
 * Trang FIFA không đọc được. Vòng loại trực tiếp mới theo ESPN. Kiểm lại khi gần giải.
 * Đổi ngày ở đây thì vẽ lại hình lịch: node apps/web/scripts/ve-hinh-lich-2027.mjs (chạy từ gốc repo).
 */
import type { DuLieuTrang } from "@/lib/lich-2027-kieu";
import { LICH_BANG } from "@/lib/world-cup-nu-2027-lich";

const COT_LICH = ["Giờ Việt Nam", "Trận", "Thành phố"];

export const CAP_NHAT = "13/12/2026";
export const CAP_NHAT_ISO = "2026-12-13";

export const DU_LIEU: DuLieuTrang = {
  duong: "/world-cup-nu-2027",
  h1: "World Cup nữ 2027: bảng đấu, lịch thi đấu, Việt Nam có dự không",
  tua: "World Cup nữ 2027: bảng đấu, lịch thi đấu",
  moTa: "Lịch 48 trận vòng bảng World Cup nữ 2027 theo giờ Việt Nam, 8 bảng đấu sau bốc thăm. Giải đá 24/6 – 25/7/2027 tại Brazil. Việt Nam không có vé.",
  ogPhu: "24/6 – 25/7/2027 · Brazil · 32 đội",
  capNhat: CAP_NHAT,
  moDau:
    "World Cup nữ 2027 diễn ra từ 24/6 đến 25/7/2027 tại Brazil, lần đầu tiên giải này được tổ chức ở Nam Mỹ. Đội tuyển nữ Việt Nam không có vé dự vòng chung kết. Bốc thăm chia bảng đã xong ngày 11/12/2026 tại Rio de Janeiro; 3 chỗ trong bảng còn chờ play-off liên lục địa.",
  khoi: [
    {
      id: "lich",
      tieuDe: "24/6 – 25/7/2027: các mốc World Cup nữ 2027",
      doan: ["Ngày khai mạc và chung kết do Hội đồng FIFA chốt từ tháng 12/2024, tính theo giờ Brazil. Theo giờ Việt Nam thì lệch sang rạng sáng hôm sau: trận khai mạc Brazil – New Zealand lúc 02:00 thứ Sáu 25/6, chung kết lúc 02:00 thứ Hai 26/7 (theo lịch ESPN đăng ngày 12/12/2026)."],
      bang: {
        cot: ["Mốc", "Thời gian"],
        hang: [
          ["Khai mạc", "Thứ Năm 24/6/2027"],
          ["Chung kết", "Chủ nhật 25/7/2027"],
          ["Play-off liên lục địa (3 suất)", "Tháng 2–3/2027"],
          ["Bốc thăm chia bảng", "Đã xong 11/12/2026"],
          ["Chung kết, giờ VN", "02:00 thứ Hai 26/7"],
        ],
      },
    },
    {
      id: "bang-dau",
      tieuDe: "Kết quả bốc thăm World Cup nữ 2027: 8 bảng đấu",
      doan: [
        "Bốc thăm ngày 11/12/2026. Ba cặp play-off còn lại: Áo – El Salvador (đội thắng vào bảng A), Venezuela – Nam Phi (bảng D), Haiti – Ghana (bảng E).",
      ],
      bang: {
        cot: ["Bảng", "Các đội"],
        hang: [
          ["A", "Brazil, New Zealand, CHDCND Triều Tiên, Áo hoặc El Salvador"],
          ["B", "Anh, Morocco, Colombia, Đan Mạch"],
          ["C", "Tây Ban Nha, Australia, Malawi, Argentina"],
          ["D", "Canada, Trung Quốc, Italy, Venezuela hoặc Nam Phi"],
          ["E", "Đức, Hàn Quốc, Na Uy, Haiti hoặc Ghana"],
          ["F", "Pháp, Iceland, Cameroon, Jamaica"],
          ["G", "Nhật Bản, Mexico, Hà Lan, Algeria"],
          ["H", "Mỹ, Philippines, CH Ireland, Thụy Điển"],
        ],
      },
    },
    {
      id: "bang-h",
      tieuDe: "Lịch bảng H: Philippines, Mỹ, CH Ireland, Thụy Điển (giờ Việt Nam)",
      doan: [
        "Giờ dưới đây đã đổi sang giờ Việt Nam. Cả sáu trận khớp giữa lịch ESPN và Wikipedia; ba trận có đội Mỹ khớp thêm lịch US Soccer công bố ngày 11/12/2026. Lịch còn xa, nên xem lại gần ngày đá.",
      ],
      bang: { cot: COT_LICH, hang: LICH_BANG.H },
    },
    ...["A", "B", "C", "D", "E", "F", "G"].map((bang) => ({
      id: `bang-${bang.toLowerCase()}`,
      tieuDe: `Lịch thi đấu bảng ${bang} World Cup nữ 2027 (giờ Việt Nam)`,
      bang: { cot: COT_LICH, hang: LICH_BANG[bang] },
    })),
    {
      id: "vong-loai",
      tieuDe: "Lịch vòng loại trực tiếp World Cup nữ 2027 (giờ Việt Nam)",
      doan: ["Đổi từ giờ ET trong lịch ESPN đăng ngày 12/12/2026."],
      bang: {
        cot: ["Vòng", "Giờ Việt Nam"],
        hang: [
          ["Vòng 1/8", "Rạng sáng từ 11/7 đến 14/7"],
          ["Tứ kết", "Rạng sáng 17/7 và 18/7"],
          ["Bán kết", "02:00 ngày 21/7 và 22/7"],
          ["Tranh hạng ba", "02:00 ngày 25/7"],
          ["Chung kết", "02:00 ngày 26/7"],
        ],
      },
    },
    {
      id: "viet-nam",
      tieuDe: "Đội tuyển nữ Việt Nam và World Cup nữ 2027",
      doan: [
        "Châu Á có 6 suất, đã chốt sau các trận play-off tháng 3/2026: Australia, Trung Quốc, Nhật Bản, CHDCND Triều Tiên, Hàn Quốc và Philippines. Việt Nam không nằm trong danh sách này và cũng không nằm trong số đội châu Á dự play-off liên lục địa (Đài Bắc Trung Hoa và Uzbekistan, cả hai đã dừng ở vòng đầu). Đại diện Đông Nam Á là Philippines, nằm ở bảng H cùng Mỹ, CH Ireland và Thụy Điển.",
      ],
    },
    {
      id: "doi-co-ve",
      tieuDe: "29 đội đã có vé dự World Cup nữ 2027",
      doan: [
        "Tính đến ngày 5/12/2026 đã có 29 đội: 18 đội trong danh sách của ESPN, Mỹ, Jamaica, Canada và Mexico sau tứ kết Concacaf W Championship ngày 27 và 28/11 (giờ Mỹ), cùng 7 đội châu Âu thắng play-off. Còn 3 suất, chia ở play-off liên lục địa tháng 2–3/2027.",
        "Play-off châu Âu xong ngày 5/12/2026. Theo UEFA, 7 đội giành vé là Anh, Iceland, Italy, Hà Lan, Na Uy, CH Ireland và Thụy Điển. Áo thắng cặp play-off nhưng đi play-off liên lục địa vào tháng 2–3/2027. Châu Âu hiện có 11 đội ở vòng chung kết, và có thể thêm Áo qua play-off liên lục địa.",
        "Play-in Concacaf ngày 2/12 (giờ Mỹ) đã xong: Haiti thắng Panama 6-0; El Salvador hòa Costa Rica 1-1 rồi thắng luân lưu 3-1. Haiti và El Salvador giành quyền dự play-off liên lục địa, chưa phải vé vòng chung kết.",
      ],
      danhSach: [
        "Chủ nhà: Brazil",
        "Châu Âu (11): Đan Mạch, Pháp, Đức, Tây Ban Nha, Anh, Iceland, Italy, Hà Lan, Na Uy, CH Ireland, Thụy Điển",
        "Nam Mỹ (2): Argentina, Colombia",
        "Châu Á (6): Australia, Trung Quốc, Nhật Bản, CHDCND Triều Tiên, Hàn Quốc, Philippines",
        "Châu Phi (4): Algeria, Morocco, Cameroon, Malawi",
        "Châu Đại Dương (1): New Zealand",
        "Bắc, Trung Mỹ và Caribe (4): Mỹ, Jamaica, Canada, Mexico",
      ],
    },
    {
      id: "the-thuc",
      tieuDe: "32 đội chia 8 bảng: thể thức World Cup nữ 2027",
      doan: [
        "Giải có 32 đội chia thành 8 bảng, mỗi bảng 4 đội. Hai đội đứng đầu mỗi bảng vào vòng loại trực tiếp. Danh sách đăng ký tăng từ 23 lên 26 cầu thủ.",
      ],
    },
    {
      id: "san",
      tieuDe: "8 sân ở 8 thành phố của Brazil",
      doan: ["Mỗi thành phố một sân. Trận khai mạc và chung kết đá ở sân Maracana, Rio de Janeiro."],
      danhSach: [
        "Belo Horizonte: Estadio Mineirao",
        "Brasilia: Estadio Nacional",
        "Fortaleza: Arena Castelao",
        "Porto Alegre: Estadio Beira-Rio",
        "Recife: Arena de Pernambuco",
        "Rio de Janeiro: Estadio do Maracana",
        "Salvador: Arena Fonte Nova",
        "Sao Paulo: Arena Itaquera",
      ],
    },
  ],
  hoiDap: [
    { hoi: "World Cup nữ 2027 đá khi nào?", dap: "Từ 24/6 đến 25/7/2027 theo giờ Brazil. Theo giờ Việt Nam, trận khai mạc lúc 02:00 ngày 25/6 và chung kết lúc 02:00 ngày 26/7." },
    { hoi: "World Cup nữ 2027 tổ chức ở đâu?", dap: "Tại Brazil, 8 thành phố. Đây là lần đầu tiên World Cup nữ tổ chức ở Nam Mỹ." },
    { hoi: "Việt Nam có tham dự World Cup nữ 2027 không?", dap: "Không. Việt Nam không nằm trong 6 đội châu Á đã giành vé và không dự play-off liên lục địa." },
    { hoi: "Đội nào đã có vé dự World Cup nữ 2027?", dap: "Tính đến 5/12/2026 có 29 đội: Brazil, Đan Mạch, Pháp, Đức, Tây Ban Nha, Anh, Iceland, Italy, Hà Lan, Na Uy, CH Ireland, Thụy Điển, Argentina, Colombia, Australia, Trung Quốc, Nhật Bản, CHDCND Triều Tiên, Hàn Quốc, Philippines, Algeria, Morocco, Cameroon, Malawi, New Zealand, Mỹ, Jamaica, Canada và Mexico." },
    { hoi: "World Cup nữ 2027 có bao nhiêu đội?", dap: "32 đội, chia 8 bảng. Hai đội đầu mỗi bảng đi tiếp." },
    { hoi: "Bốc thăm chia bảng World Cup nữ 2027 khi nào?", dap: "Đã bốc thăm ngày 11/12/2026 tại Rio de Janeiro, chia 8 bảng từ A đến H." },
    { hoi: "Trận khai mạc World Cup nữ 2027 là trận nào?", dap: "Brazil – New Zealand ở Rio de Janeiro, lúc 02:00 thứ Sáu 25/6/2027 theo giờ Việt Nam." },
    { hoi: "Philippines nằm ở bảng nào World Cup nữ 2027?", dap: "Bảng H, cùng Mỹ, CH Ireland và Thụy Điển." },
    { hoi: "Philippines đá mấy giờ Việt Nam ở World Cup nữ 2027?", dap: "Gặp Mỹ lúc 07:00 ngày 29/6, gặp Thụy Điển lúc 23:00 ngày 4/7 và gặp CH Ireland lúc 07:00 ngày 9/7/2027." },
  ],
  nguon: [
    { ten: "Wikipedia: 2027 FIFA Women's World Cup, lịch từng bảng A–H (giờ Brazil)", url: "https://en.wikipedia.org/wiki/2027_FIFA_Women%27s_World_Cup" },
    { ten: "US Soccer: lịch bảng H của đội Mỹ (11/12/2026)", url: "https://www.ussoccer.com/stories/2026/12/uswnt/us-womens-national-team-learns-group-h-matches-fifa-womens-world-cup-2027-brazil" },
    { ten: "ESPN: lịch từng trận World Cup nữ 2027, giờ ET (12/12/2026)", url: "https://www.espn.com/soccer/story/_/id/50752317/2027-fifa-women-world-cup-fixtures-schedule-match" },
    { ten: "US Soccer: 8 bảng World Cup nữ 2027 sau bốc thăm (11/12/2026)", url: "https://www.ussoccer.com/stories/2026/12/uswnt/all-the-groups-teams-fifa-world-cup-draw-2027-brazil" },
    { ten: "beIN Sports: kết quả bốc thăm và cặp play-off (11/12/2026)", url: "https://www.beinsports.com/en-us/soccer/womens-world-cup/articles/women-s-world-cup-2027-groups-and-must-watch-matches-from-the-draw-2026-12-11" },
    { ten: "FIFA: ngày khai mạc và chung kết World Cup nữ Brazil 2027 (Hội đồng FIFA, 10/12/2024)", url: "https://inside.fifa.com/news/fifa-womens-world-cup-brazil-2027-dates-confirmed" },
    { ten: "ESPN: 2027 Women's World Cup, thể thức, đội đã có vé, sân", url: "https://www.espn.ph/football/story/_/id/48983407/everything-need-know-2027-womens-world-cup-format-qualified-more" },
    { ten: "Tuổi Trẻ: xác định 6 đội nữ châu Á dự World Cup 2027", url: "https://tuoitre.vn/asian-cup-nu.html" },
    { ten: "US Soccer: Mỹ là đội thứ 20 giành vé (27/11/2026)", url: "https://www.ussoccer.com/stories/2026/11/uswnt-vs-el-salvador-match-recap-highlights-concacaf-w-championship" },
    { ten: "ESPN: đội thắng tứ kết Concacaf có vé trực tiếp (27/11/2026)", url: "https://www.espn.com/soccer/report/_/gameId/401870040" },
    { ten: "Concacaf: Canada giành vé sau trận thắng Panama (28/11/2026)", url: "https://concacaf.com/competitions/w-championship/news/canada-secures-spot-in-women-s-world-cup-2027" },
    { ten: "AP/WRAL: Mexico giành vé sau trận thắng Haiti 4-2 (28/11/2026)", url: "https://www.wral.com/news/ap/4a118-ovalle-scores-twice-and-mexico-earns-womens-world-cup-berth-with-4-2-qualifying-win-over-haiti/" },
    { ten: "Concacaf: cặp bán kết và play-in", url: "https://www.concacaf.com/competitions/w-championship/news/2026-concacaf-w-championship-semifinal-and-play-in-matchups-confirmed" },
    { ten: "FIFA: kết quả play-in Concacaf (2/12/2026)", url: "https://www.fifa.com/en/tournaments/womens/womensworldcup/brazil-2027/articles/el-salvador-costa-rica-panama-haiti-play-ins-roundup" },
    { ten: "Concacaf: Haiti thắng Panama ở play-in", url: "https://www.concacaf.com/competitions/w-championship/news/haiti-secures-win-against-panama-in-w-championship-play-in" },
    { ten: "Wikipedia: 2026 Concacaf W Championship, nhánh đấu và play-in", url: "https://en.wikipedia.org/wiki/2026_CONCACAF_W_Championship" },
    { ten: "UEFA: 11 đội châu Âu có vé World Cup nữ 2027, Áo đi play-off liên lục địa (5/12/2026)", url: "https://www.uefa.com/womenseuropeanqualifiers/news/02a4-2075203edbda-e958927830c9-1000--women-s-european-qualifiers-for-2027-fifa-women-s-world-c/" },
  ],
  lienKetDuDoan: [
    { href: "/du-doan", ten: "Dự đoán bóng đá hôm nay" },
    { href: "/doi/vietnam", ten: "Đội tuyển Việt Nam" },
  ],
};

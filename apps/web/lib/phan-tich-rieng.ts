/**
 * Phần phân tích viết tay riêng cho từng trang giải (19/11/2026, thử ở Ngoại hạng Anh).
 * Lý do: 5 trang giải dùng chung một khuôn, Google xếp "đã thu thập, chưa lập chỉ mục".
 * Chỉ giải nào có mục ở đây mới hiện khối; các giải khác không render gì.
 * Số liệu là ảnh chụp tại thời điểm `capNhat`; khi sang vòng mới phải viết lại tay, không sinh tự động.
 */
export interface PhanTichDoan {
  tieuDe: string;
  noiDung: string[];
  /** Đoạn nói về lịch sắp đá: qua mốc này (ISO) thì không hiện nữa. Bỏ trống = luôn hiện. */
  anSau?: string;
}

export interface PhanTichRieng {
  tieuDe: string;
  /** Ngày dữ liệu, dạng hiển thị (giờ Việt Nam). */
  capNhat: string;
  /** Mốc ISO cho thẻ <time>. */
  capNhatIso: string;
  tacGia: string;
  /** Số liệu chụp sau vòng này. */
  sauVong: number;
  doan: PhanTichDoan[];
}

const NGOAI_HANG_ANH: PhanTichRieng = {
  tieuDe: "Nhận định Ngoại hạng Anh sau vòng 17: Arsenal hơn Man City 4 điểm, Aston Villa thắng 4 trong 5 trận gần nhất",
  capNhat: "29/12/2026",
  capNhatIso: "2026-12-29",
  tacGia: "Ban biên tập banhbong.net",
  sauVong: 17,
  doan: [
    {
      tieuDe: "Cuộc đua vô địch: khoảng cách còn 4 điểm",
      noiDung: [
        "Arsenal có 38 điểm sau 17 trận (11 thắng, 5 hòa, 1 thua), hơn Manchester City 4 điểm và hơn Brighton 5 điểm. Năm trận gần nhất Arsenal thắng 2, hòa 3.",
        "Hiệu số xG trừ xGA mỗi trận của Brighton là +0,77, cao nhất giải, Man City đứng ngay sau với +0,76 và Arsenal thứ ba với +0,66. Brighton cũng thủng lưới ít nhất (11 bàn), giữ sạch lưới 11 trong 17 trận và có hiệu số bàn thắng +25, tốt nhất giải. Erling Haaland dẫn đầu danh sách ghi bàn với 16 bàn (xG 13,43).",
      ],
    },
    {
      tieuDe: "Top 4: Aston Villa và Leeds áp sát Liverpool",
      noiDung: [
        "Liverpool đứng thứ 4 với 30 điểm, Aston Villa thứ 5 với 28 điểm, Leeds thứ 6 với 27 điểm, Brentford và Chelsea cùng 26 điểm. Aston Villa có phong độ tốt nhất giải: 13 trên 15 điểm, ghi 15 bàn và thủng 4 trong 5 trận gần nhất. Liverpool lấy 8 điểm trong cùng quãng đó. Ba cầu thủ cùng dẫn đầu kiến tạo với 8 lần là Manzambi (Aston Villa), Gvardiol (Man City) và Wirtz (Liverpool).",
      ],
    },
    {
      tieuDe: "Cuộc chiến trụ hạng: ba đội cuối cùng 13 điểm",
      noiDung: [
        "Fulham, Crystal Palace và Ipswich cùng 13 điểm, Manchester United hạng 17 chỉ hơn 1 điểm. Palace thủng 39 bàn, nhiều nhất giải. Ipswich mới có 1 điểm trong 5 trận gần nhất. Manchester United (3 thắng, 5 hòa, 9 thua) ghi 1,35 bàn mỗi trận trong khi xG là 1,79.",
      ],
    },
    {
      tieuDe: "Vòng 18 nên theo dõi gì",
      anSau: "2026-12-31T06:00:00+07:00",
      noiDung: [
        "Rạng sáng 30/12 (giờ Việt Nam), Man City làm khách trên sân Everton lúc 3h15, còn Tottenham tiếp Brighton lúc 2h30. Rạng sáng 31/12, Aston Villa tiếp Liverpool lúc 3h15 trong cuộc gặp của hạng 5 và hạng 4, cách nhau 2 điểm. Arsenal đá trên sân Fulham lúc 2h30, Manchester United tiếp Sunderland cùng giờ.",
      ],
    },
  ],
};

const LA_LIGA: PhanTichRieng = {
  tieuDe: "Nhận định La Liga sau vòng 17: Barcelona hơn Real Madrid 8 điểm, Málaga chưa thắng trận nào",
  capNhat: "26/12/2026",
  capNhatIso: "2026-12-26",
  tacGia: "Ban biên tập banhbong.net",
  sauVong: 17,
  doan: [
    {
      tieuDe: "Cuộc đua vô địch: Barcelona thắng 17 trong 18 trận",
      noiDung: [
        "Barcelona dẫn đầu với 51 điểm sau 18 trận (17 thắng, 1 thua), ghi 71 bàn và thủng 18. Barcelona, Real Madrid, Atlético Madrid và Real Sociedad đã đá 18 trận, các đội còn lại mới 17. Real Madrid đứng thứ 2 với 43 điểm, Atlético Madrid thứ 3 với 38 điểm. Barcelona thắng cả 5 trận gần nhất, ghi 20 bàn và chỉ thủng 3, hiệu số xG trừ xGA +2,26 mỗi trận cũng cao nhất giải.",
        "Raphinha dẫn đầu danh sách ghi bàn với 24 bàn (xG 17,80). Kylian Mbappé có 17 bàn nhưng xG của anh là 19,20, cao nhất La Liga. Lamine Yamal có 12 bàn và 11 kiến tạo.",
      ],
    },
    {
      tieuDe: "Top 4: Betis giữ hạng 4, Villarreal đang lên",
      noiDung: [
        "Real Betis đứng thứ 4 với 31 điểm sau 17 trận, hơn Sevilla 2 điểm. Betis chỉ có 5 điểm trong 5 trận gần nhất, còn Villarreal (27 điểm, hạng 7) thắng 4 trong 5 trận và có hiệu số xG +0,63, thứ 3 giải. Sevilla và Athletic Club mỗi đội lấy 11 điểm trong giai đoạn này.",
      ],
    },
    {
      tieuDe: "Cuộc chiến trụ hạng: Málaga 5 điểm",
      noiDung: [
        "Málaga đứng cuối với 5 điểm sau 17 trận, chưa thắng trận nào (5 hòa, 12 thua), thua cả 5 trận gần nhất và thủng 43 bàn. Elche (12 điểm) và Levante (13 điểm) cũng nằm trong ba vị trí cuối. Celta Vigo hạng 17 mới có 14 điểm, chỉ 1 điểm trong 5 trận gần nhất.",
      ],
    },
  ],
};

const SERIE_A: PhanTichRieng = {
  tieuDe: "Nhận định Serie A sau vòng 16: Lazio bất bại, hơn Inter 5 điểm",
  capNhat: "26/12/2026",
  capNhatIso: "2026-12-26",
  tacGia: "Ban biên tập banhbong.net",
  sauVong: 16,
  doan: [
    {
      tieuDe: "Cuộc đua vô địch: Lazio chưa thua sau 16 trận",
      noiDung: [
        "Lazio dẫn đầu với 42 điểm (13 thắng, 3 hòa) và mới thủng 15 bàn, chỉ kém Como (14 bàn). Inter đứng thứ 2 với 37 điểm và ghi 48 bàn, nhiều nhất giải. Milan thứ 3 với 35 điểm. Roma và Como cùng 33 điểm.",
        "Số liệu xG chưa nghiêng về đội đầu bảng. Hiệu số xG trừ xGA của Lazio là +0,34 mỗi trận, thứ 6 giải, và họ ghi 2,50 bàn mỗi trận trong khi xG là 1,71. Inter đứng đầu chỉ số này với +1,41. Donyell Malen của Roma dẫn đầu danh sách ghi bàn với 14 bàn, hơn Gustavo Varela (Monza) 1 bàn.",
      ],
    },
    {
      tieuDe: "Top 4: Roma hụt hơi",
      noiDung: [
        "Roma thua 3 trận gần nhất liên tiếp và bị Como bắt kịp về điểm. Monza (hạng 12) lại thắng 4 trong 5 trận gần nhất. Juventus hạng 6 có 27 điểm, giữ sạch lưới 8 trong 16 trận, nhiều nhất giải.",
      ],
    },
    {
      tieuDe: "Cuộc chiến trụ hạng: bốn đội cách nhau 1 điểm",
      noiDung: [
        "Parma và Venezia cùng 11 điểm, Udinese và Fiorentina cùng 12 điểm, Lecce 13 điểm. Parma có hiệu số xG -1,22 mỗi trận, thấp nhất giải. Cagliari (hạng 13, 17 điểm) mới lấy 1 điểm trong 5 trận gần nhất.",
      ],
    },
  ],
};

const BUNDESLIGA: PhanTichRieng = {
  tieuDe: "Nhận định Bundesliga sau vòng 14: Leverkusen dẫn đầu, bốn đội nằm trong 2 điểm",
  capNhat: "26/12/2026",
  capNhatIso: "2026-12-26",
  tacGia: "Ban biên tập banhbong.net",
  sauVong: 14,
  doan: [
    {
      tieuDe: "Cuộc đua vô địch: Leverkusen 31 điểm, Bayern đứng thứ 4",
      noiDung: [
        "Bayer Leverkusen dẫn đầu với 31 điểm (10 thắng, 1 hòa, 3 thua), hơn Freiburg và Borussia Dortmund đúng 1 điểm. Bayern München đứng thứ 4 với 29 điểm, mới thua 1 trận và có hiệu số +21, tốt nhất giải. Leverkusen thắng cả 5 trận gần nhất, ghi 16 bàn và chỉ thủng 3, phong độ tốt nhất Bundesliga lúc này.",
        "Số liệu xG lại nghiêng về Bayern. Hiệu số xG trừ xGA của họ là +1,50 mỗi trận, trên RB Leipzig (+1,08), Leverkusen (+0,94) và Freiburg (+0,62). Dortmund cùng 30 điểm nhưng hiệu số xG âm (-0,24, thứ 12), bù lại giữ sạch lưới 7 trong 14 trận, nhiều nhất giải.",
      ],
    },
    {
      tieuDe: "Leipzig và Augsburg: hai hàng công ghi nhiều",
      noiDung: [
        "RB Leipzig đứng thứ 5 với 25 điểm và ghi 38 bàn, nhiều nhất giải. Antonio Nusa có 8 kiến tạo, ngang Harry Kane. Augsburg đứng thứ 6 với 21 điểm, thắng 4 trong 5 trận gần nhất và ghi 14 bàn trong giai đoạn đó.",
        "Patrik Schick của Leverkusen dẫn đầu danh sách ghi bàn với 14 bàn (xG 11,10), hơn Niclas Füllkrug 3 bàn. Phillip Tietz của Mainz đứng thứ ba với 9 bàn.",
      ],
    },
    {
      tieuDe: "Cuộc chiến trụ hạng: Gladbach và Union Berlin bị bỏ lại",
      noiDung: [
        "Borussia Mönchengladbach đứng cuối với 6 điểm, Union Berlin hạng 17 có 7 điểm và thủng 37 bàn. Union thua cả 5 trận gần nhất, ghi 5 bàn và thủng 16, hiệu số xG -1,38 cũng thấp nhất giải. Schalke 04 (hạng 16) và Paderborn (hạng 15) cùng 13 điểm, hơn Union 6 điểm. Thủ môn Loris Karius của Schalke có 64 pha cứu thua, nhiều nhất Bundesliga.",
      ],
    },
    {
      tieuDe: "Bayern vắng Harry Kane",
      anSau: "2027-01-16T00:00:00+07:00",
      noiDung: [
        "Harry Kane chấn thương mắt cá ở trận gặp Köln ngày 20/11 và đã phẫu thuật, dự kiến nghỉ vài tháng. Giải còn 20 vòng, nên khoảng cách 2 điểm với Leverkusen là điều đáng theo dõi khi bóng lăn trở lại.",
      ],
    },
  ],
};

const LIGUE_1: PhanTichRieng = {
  tieuDe: "Nhận định Ligue 1 sau vòng 14: PSG hơn Marseille 9 điểm, Le Havre đứng cuối",
  capNhat: "26/12/2026",
  capNhatIso: "2026-12-26",
  tacGia: "Ban biên tập banhbong.net",
  sauVong: 14,
  doan: [
    {
      tieuDe: "Cuộc đua vô địch: PSG bỏ xa phần còn lại",
      noiDung: [
        "Paris Saint-Germain có 35 điểm (11 thắng, 2 hòa, 1 thua), hơn Marseille 9 điểm. PSG thắng cả 5 trận gần nhất, ghi 10 bàn, thủng 2, và có hiệu số xG trừ xGA +1,39 mỗi trận, cao nhất giải.",
        "Estéban Lepaul của Rennes dẫn đầu danh sách ghi bàn với 12 bàn, hơn Amine Gouiri (Marseille) 1 bàn. Florian Thauvin của Lens dẫn đầu kiến tạo với 9 lần.",
      ],
    },
    {
      tieuDe: "Cuộc đua top 4: từ hạng 2 đến hạng 6 chỉ cách 3 điểm",
      noiDung: [
        "Marseille đứng thứ 2 với 26 điểm dù hiệu số xG là -0,39 mỗi trận. Paris FC có 24 điểm và hiệu số xG +0,66, đứng thứ hai giải. Lyon, Monaco và Rennes cùng 23 điểm, Lille và Lorient 22 điểm. Lorient giữ sạch lưới 8 trong 14 trận, nhiều nhất giải.",
      ],
    },
    {
      tieuDe: "Cuộc chiến trụ hạng: Le Havre 8 điểm",
      noiDung: [
        "Le Havre đứng cuối với 8 điểm, kém Angers 3 điểm. Họ vừa thắng 2 trận gần nhất sau 3 trận thua. Strasbourg và Auxerre cùng 13 điểm, Troyes 14 điểm. Angers thủng 30 bàn, ngang Rennes, nhiều nhất giải.",
      ],
    },
  ],
};

const CUP_C1: PhanTichRieng = {
  tieuDe: "Nhận định Cúp C1 sau lượt 6 vòng phân hạng: Real Madrid toàn thắng, Slovan đã bị loại",
  capNhat: "26/12/2026",
  capNhatIso: "2026-12-26",
  tacGia: "Ban biên tập banhbong.net",
  sauVong: 6,
  doan: [
    {
      tieuDe: "Cách đọc bảng 36 đội",
      noiDung: [
        "Cúp C1 mùa này dùng thể thức vòng phân hạng: 36 đội xếp chung một bảng, mỗi đội đá 8 trận với 8 đối thủ khác nhau. Sau 8 lượt, top 8 vào thẳng vòng 1/8, các đội hạng 9 đến 24 đá play-off hai lượt, còn hạng 25 trở xuống bị loại. Đã qua 6 lượt, mỗi đội còn 2 trận.",
      ],
    },
    {
      tieuDe: "Nhóm đầu: Real Madrid chắc suất top 8",
      noiDung: [
        "Real Madrid thắng cả 6 trận, có 18 điểm và đã chắc chắn nằm trong top 8. Barcelona đứng thứ 2 với 15 điểm, Paris Saint-Germain thứ 3 với 14 điểm, chưa thua và có hiệu số +15, tốt nhất bảng. Como, Real Betis và Borussia Dortmund cùng 13 điểm, Liverpool có 12 điểm.",
        "Vạch top 8 đang rất sát: Sporting CP (hạng 8) và Arsenal (hạng 9) cùng 11 điểm, chỉ hơn nhau 1 bàn hiệu số. Aston Villa, Manchester City và Galatasaray ngay sau với 10 điểm.",
      ],
    },
    {
      tieuDe: "Vạch hạng 24: tám đội cùng 7 điểm",
      noiDung: [
        "Từ hạng 21 đến hạng 28 là tám đội cùng 7 điểm: Shakhtar Donetsk, LASK, Stuttgart, Viking, Napoli, RB Leipzig, Lille và Bodø/Glimt. Viking đang giữ vị trí cuối cùng được đi tiếp (hạng 24), Napoli đứng ngay dưới. Hai đội tách nhau bằng hiệu số (-2 so với -4).",
        "Bayern München mới có 8 điểm và đứng thứ 18, cùng điểm với Atlético Madrid và Manchester United. Roma và Lens có 6 điểm. Slovan Bratislava thua cả 6 trận, thủng 22 bàn, và không còn cơ hội vào top 24.",
      ],
    },
    {
      tieuDe: "Số liệu cá nhân sau lượt 6",
      noiDung: [
        "Kylian Mbappé dẫn đầu danh sách ghi bàn với 8 bàn. Anastasios Douvikas, Erling Haaland, Nicolò Tresoldi và Luis Suárez cùng có 6 bàn. Nico Paz của Como dẫn đầu kiến tạo với 5. Về xG, Suárez đứng đầu (6,40), sát sau là Mbappé (6,30). Thủ môn Stas Pokatilov của Sabah có 36 pha cứu thua, nhiều nhất.",
      ],
    },
  ],
};

const THEO_GIAI: Record<string, PhanTichRieng> = {
  "premier-league": NGOAI_HANG_ANH,
  "la-liga": LA_LIGA,
  "serie-a": SERIE_A,
  bundesliga: BUNDESLIGA,
  "ligue-1": LIGUE_1,
  "champions-league": CUP_C1,
};

/** Quá hạn này kể từ ngày dữ liệu thì khối phải nói rõ số liệu đã cũ. */
const HAN_SO_LIEU_MS = 14 * 24 * 60 * 60 * 1000;

export function phanTichRieng(slug: string, bayGio: number = Date.now()): (PhanTichRieng & { daCu: boolean }) | null {
  const pt = THEO_GIAI[slug];
  if (!pt) return null;
  return {
    ...pt,
    doan: pt.doan.filter((d) => !d.anSau || Date.parse(d.anSau) > bayGio),
    daCu: bayGio - Date.parse(`${pt.capNhatIso}T00:00:00+07:00`) > HAN_SO_LIEU_MS,
  };
}

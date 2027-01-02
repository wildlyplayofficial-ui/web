/** 28/12: trang theo ngày ISR trả bản cũ cho người vào ĐẦU TIÊN (stale-while-revalidate, `expireTime`
 *  chỉ đổi header). Web ít khách nên bản cũ nằm cả đêm: /du-doan/ngay-mai ghi "ngày mai 28/12" trong
 *  ngày 28/12. Máy chủ tự gọi các trang này để dựng lại trước khi khách hay Google vào. */

const TRANG_THEO_NGAY = [
  "/",
  "/du-doan",
  "/keo-xien",
  "/ca-2-doi-ghi-ban-hom-nay",
  "/ca-2-doi-ghi-ban-ngay-mai",
  "/ca-2-doi-ghi-ban-thang-hom-nay",
  "/ca-2-doi-ghi-ban-thang-ngay-mai",
  "/over-under-hom-nay",
  "/over-under-ngay-mai",
  "/ty-so-hom-nay",
  "/ty-so-ngay-mai",
];
const TAB_NGAY = /href="(\/du-doan\/(?:ngay-mai|thu-[a-z]+|chu-nhat))"/g;
const NHIP_MS = 60 * 60_000;
/** Chạy ở phút 01 mỗi giờ: nhịp 00:01 giờ VN đổi ngày cho cả trang. */
const LECH_MS = 60_000;

export function choToiNhipSau(bayGio: number): number {
  return NHIP_MS - ((bayGio - LECH_MS) % NHIP_MS);
}

type Tai = (url: string) => Promise<Response>;

/** Gọi lần lượt (không song song, đỡ dồn CSDL). Một trang lỗi không chặn trang khác. */
export async function giuNong(goc: string, tai: Tai = fetch): Promise<void> {
  const hang = [...TRANG_THEO_NGAY];
  for (let i = 0; i < hang.length; i++) {
    try {
      const html = await (await tai(goc + hang[i])).text();
      if (hang[i] !== "/du-doan") continue;
      for (const [, tab] of html.matchAll(TAB_NGAY)) if (!hang.includes(tab)) hang.push(tab);
    } catch (e) {
      console.warn(`giu-nong: ${hang[i]} lỗi`, e);
    }
  }
}

export function henGiuNong(goc: string): void {
  const chay = () => {
    void giuNong(goc);
    setTimeout(chay, choToiNhipSau(Date.now())).unref();
  };
  // Sau khi khởi động: bản dựng lúc build mang ngày của lúc build.
  setTimeout(chay, LECH_MS).unref();
}

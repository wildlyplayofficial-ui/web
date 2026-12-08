"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Logo đội; thiếu logo HOẶC ảnh tải lỗi thì vòng tròn chữ cái đầu — không bao giờ để ảnh vỡ.
 * `lop` = lớp cỡ theo màn (vd "h-6 w-6 lg:h-[26px] lg:w-[26px]"); có `lop` thì bỏ cỡ cứng.
 */
export function DoiLogo({ src, ten, size = 28, lop }: { src: string | null; ten: string; size?: number; lop?: string }) {
  const co = lop ? undefined : { width: size, height: size };
  const [loi, setLoi] = useState(false);
  const anh = useRef<HTMLImageElement>(null);
  // Ảnh lỗi TRƯỚC khi React gắn sự kiện (HTML server tải xong sớm) thì onError không
  // chạy — soát lại một lần lúc gắn: tải xong mà rộng 0 là ảnh vỡ.
  useEffect(() => {
    const i = anh.current;
    if (i && i.complete && i.naturalWidth === 0) setLoi(true);
  }, [src]);
  if (src && !loi) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- logo ngoài (flagcdn/Wikimedia), cùng kiểu trang trận
      <img
        ref={anh}
        src={src}
        alt={ten}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setLoi(true)}
        className={`shrink-0 object-contain ${lop ?? ""}`}
        style={co}
      />
    );
  }
  // Thiếu logo: khiên trung tính, màu theo tên đội (hai đội trùng chữ đầu vẫn khác màu), không chữ cái.
  const hue = ([...ten].reduce((a, c) => (a * 131 + c.charCodeAt(0)) % 9973, 7) * 137) % 360;
  return (
    <svg
      role="img"
      aria-label={ten}
      viewBox="0 0 24 28"
      className={`shrink-0 ${lop ?? ""}`}
      style={co}
    >
      <path d="M12 1.5 21.5 4.5v8.2c0 6.2-4 10.6-9.5 13.3C6.5 23.3 2.5 18.9 2.5 12.7V4.5Z" fill={`hsl(${hue} 45% 38%)`} stroke={`hsl(${hue} 55% 62%)`} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 7.5 14 11.7l4.6.5-3.4 3.1 1 4.5L12 17.5l-4.200 2.3 1-4.5-3.4-3.1 4.6-.5Z" fill="rgba(255,255,255,.78)" />
    </svg>
  );
}

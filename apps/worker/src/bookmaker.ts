/**
 * Nhà cái lấy kèo từ odds-api.io. Gói free đổi 12/2026: Bet365 trả 403 ("paid plans"),
 * khoá hiện chỉ có Bwin + 1xbet (GET /v3/bookmakers/selected). Đặt ODDS_BOOKMAKER=1xbet để đổi.
 */
export const oddsBookmaker = (): string => process.env.ODDS_BOOKMAKER?.trim() || 'Bwin';

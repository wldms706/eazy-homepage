// Fixed USD selling prices approved for homepage services, 2026-09-30.
// orders.amount is an integer: PayPal orders store USD cents and explicitly
// carry amount_unit=minor and currency=USD in toss_data. KRW orders are unchanged.
export const PAYPAL_PRICES = {
  'homepage-basic': 40623,
  'homepage-standard': 81246,
} as const;

export function paypalCents(productId: string): number | null {
  return Object.prototype.hasOwnProperty.call(PAYPAL_PRICES, productId)
    ? PAYPAL_PRICES[productId as keyof typeof PAYPAL_PRICES] : null;
}

export function usdCents(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return null;
  const cents = Math.round(value * 100);
  return Number.isSafeInteger(cents) && Math.abs(value * 100 - cents) < 0.000001 ? cents : null;
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
}

export function formatOrderAmount(amount: number, data?: Record<string, unknown> | null): string {
  if (data?.currency === 'USD') return formatUSD(data.amount_unit === 'minor' ? amount / 100 : amount);
  return `${amount.toLocaleString('ko-KR')}원`;
}

export const PAYPAL_COUNTRIES = ('AD AE AG AI AL AM AO AR AT AU AW AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BR BS BT BW BY BZ CA CD CG CH CI CK CL CM CN CO CR CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT LU LV MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SE SG SH SI SJ SK SL SM SN SO SR ST SV SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW').split(' ');

export function validPayPalPayment(payment: Record<string, unknown>, expected: {
  orderId: string; paymentKey: string; cents: number; mid: string;
}): boolean {
  const provider = (payment.easyPay as { provider?: unknown } | undefined)?.provider;
  const isPayPal = typeof provider === 'string' && ['PAYPAL', '페이팔'].includes(provider.toUpperCase());
  return payment.status === 'DONE' && payment.currency === 'USD'
    && payment.orderId === expected.orderId && payment.paymentKey === expected.paymentKey
    && payment.mId === expected.mid && usdCents(payment.totalAmount) === expected.cents
    && isPayPal;
}

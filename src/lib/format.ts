const FA = '۰۱۲۳۴۵۶۷۸۹';

/** 12 -> ۱۲ */
export const toFa = (v: number | string) => String(v).replace(/\d/g, (d) => FA[+d]);

/** tel: href from a free-text phone number (keeps + and digits, converts Persian digits). */
export function telHref(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const latin = phone.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d))).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660));
  const cleaned = latin.replace(/[^\d+]/g, '');
  return cleaned.length >= 5 ? `tel:${cleaned}` : null;
}

/** Only http(s) links from the database are rendered as links. */
export function safeHref(v: string | null | undefined): string | null {
  return v && /^https?:\/\//i.test(v.trim()) ? v.trim() : null;
}

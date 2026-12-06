export type FormState = { error?: string; success?: string } | null;

export const str = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();
export const flag = (fd: FormData, k: string) => (fd.get(k) ? 1 : 0);
export const int = (fd: FormData, k: string, d = 0) => {
  const n = parseInt(String(fd.get(k) ?? ''), 10);
  return Number.isFinite(n) ? n : d;
};
export const file = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return v instanceof File ? v : null;
};

/** Social links: allow empty, add https:// if the admin typed a bare domain/handle URL. */
export function normalizeUrl(v: string): string {
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return ''; // javascript:, data:, etc.
  return `https://${v.replace(/^\/+/, '')}`;
}

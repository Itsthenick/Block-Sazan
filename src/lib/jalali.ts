// Port of the legacy PHP gregorianToJalali()
export function gregorianToJalali(gy: number, gm: number, gd: number): string {
  const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy: number;
  if (gy > 1600) {
    jy = 979;
    gy -= 1600;
  } else {
    jy = 0;
    gy -= 621;
  }
  const gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) -
    80 +
    gd +
    gdm[gm - 1];

  jy += 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let jm: number, jd: number;
  if (days < 186) {
    jm = 1 + Math.floor(days / 31);
    jd = 1 + (days % 31);
  } else {
    jm = 7 + Math.floor((days - 186) / 30);
    jd = 1 + ((days - 186) % 30);
  }
  const p = (n: number, l: number) => String(n).padStart(l, '0');
  return `${p(jy, 4)}/${p(jm, 2)}/${p(jd, 2)}`;
}

/** SQLite datetime('now') is UTC: "YYYY-MM-DD HH:MM:SS" */
export function jalaliFromDb(value: string | null | undefined): string {
  const d = value ? new Date(value.replace(' ', 'T') + 'Z') : new Date();
  const safe = isNaN(d.getTime()) ? new Date() : d;
  return gregorianToJalali(safe.getFullYear(), safe.getMonth() + 1, safe.getDate());
}

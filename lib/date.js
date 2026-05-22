export function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function nowISODate() {
  return toISODate(new Date());
}

export function dateFromISODate(isoDate) {
  const [y, m, d] = String(isoDate).split("-").map((v) => Number(v));
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

export function addDays(isoDate, days) {
  const base = dateFromISODate(isoDate);
  base.setDate(base.getDate() + Number(days || 0));
  return toISODate(base);
}

export function diffDays(aISO, bISO) {
  const a = dateFromISODate(aISO);
  const b = dateFromISODate(bISO);
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (24 * 60 * 60 * 1000));
}

export function toDisplayDate(iso) {
  if (!iso) return "-";
  const d = dateFromISODate(iso);
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}


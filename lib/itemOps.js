import { computeBestBeforeISO } from "./rules.js";
import { clampShelfLifeDays } from "./misc.js";

export function toggleArchived(items, id) {
  return items.map((x) => (x.id === id ? { ...x, archived: !x.archived, updatedAtISO: new Date().toISOString() } : x));
}

export function removeById(items, id) {
  return items.filter((x) => x.id !== id);
}

export function promptEdit(items, id) {
  const it = items.find((x) => x.id === id);
  if (!it) return { ok: false, items };
  const nextPurchase = prompt("购买日期（YYYY-MM-DD）", it.purchasedAtISO || "");
  if (nextPurchase === null) return { ok: false, items };
  const p = String(nextPurchase).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p)) {
    alert("日期格式不正确，需要 YYYY-MM-DD");
    return { ok: false, items };
  }
  const nextShelf = prompt("保质期（天）", String(it.shelfLifeDays ?? ""));
  if (nextShelf === null) return { ok: false, items };
  const shelfDays = clampShelfLifeDays(nextShelf);
  const nextBest = computeBestBeforeISO(p, shelfDays);
  const out = items.map((x) =>
    x.id === id ? { ...x, purchasedAtISO: p, shelfLifeDays: shelfDays, bestBeforeISO: nextBest, updatedAtISO: new Date().toISOString() } : x,
  );
  return { ok: true, items: out };
}


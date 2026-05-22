import { DEFAULT_SHELF_LIFE_BY_CATEGORY } from "../catalog.js";
import { addDays, diffDays } from "./date.js";
import { clampShelfLifeDays, normalizeText } from "./misc.js";

export function computeStatus(todayISO, bestBeforeISO) {
  const delta = diffDays(todayISO, bestBeforeISO);
  if (delta < 0) return { status: "expired", delta };
  if (delta === 0) return { status: "due", delta };
  if (delta === 1) return { status: "warn", delta };
  return { status: "ok", delta };
}

export function resolveShelfLifeDays(settings, name, category) {
  const key = normalizeText(name);
  const byName = settings.defaultShelfLifeByName?.[key];
  if (Number.isFinite(Number(byName))) return clampShelfLifeDays(byName);
  const byCat = settings.defaultShelfLifeByCategory?.[category];
  if (Number.isFinite(Number(byCat))) return clampShelfLifeDays(byCat);
  return clampShelfLifeDays(DEFAULT_SHELF_LIFE_BY_CATEGORY[category] ?? 7);
}

export function computeBestBeforeISO(purchasedAtISO, shelfLifeDays) {
  return addDays(purchasedAtISO, shelfLifeDays);
}


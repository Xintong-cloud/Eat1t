import { DEFAULT_SHELF_LIFE_BY_CATEGORY } from "../catalog.js";
import { safeJsonParse } from "./misc.js";

export const STORAGE_KEYS = {
  items: "ff_items_v1",
  settings: "ff_settings_v1",
};

export function defaultSettings() {
  return {
    theme: "cute",
    defaultShelfLifeByCategory: { ...DEFAULT_SHELF_LIFE_BY_CATEGORY },
    defaultShelfLifeByName: {},
    lastExportAtISO: null,
  };
}

export function loadSettings() {
  const raw = localStorage.getItem(STORAGE_KEYS.settings);
  const parsed = safeJsonParse(raw, null);
  if (!parsed || typeof parsed !== "object") return defaultSettings();
  const base = defaultSettings();
  const out = { ...base, ...parsed };
  out.defaultShelfLifeByCategory = { ...base.defaultShelfLifeByCategory, ...(parsed.defaultShelfLifeByCategory || {}) };
  out.defaultShelfLifeByName = { ...(parsed.defaultShelfLifeByName || {}) };
  return out;
}

export function saveSettings(s) {
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(s));
}

export function loadItems() {
  const raw = localStorage.getItem(STORAGE_KEYS.items);
  const parsed = safeJsonParse(raw, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((x) => x && typeof x === "object" && typeof x.id === "string");
}

export function saveItems(items) {
  localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
}


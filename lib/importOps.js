import { loadSettings } from "./storage.js";

export function applyImported({ currentItems, currentSettings, payloadItems, payloadSettings, mode }) {
  let nextItems;
  if (mode === "merge") {
    const map = new Map(currentItems.map((x) => [x.id, x]));
    for (const it of payloadItems) if (!map.has(it.id)) map.set(it.id, it);
    nextItems = [...map.values()];
  } else {
    nextItems = payloadItems;
  }

  let nextSettings = currentSettings;
  if (payloadSettings && typeof payloadSettings === "object") {
    nextSettings = loadSettings();
    if (payloadSettings.defaultShelfLifeByCategory && typeof payloadSettings.defaultShelfLifeByCategory === "object") {
      nextSettings.defaultShelfLifeByCategory = { ...nextSettings.defaultShelfLifeByCategory, ...payloadSettings.defaultShelfLifeByCategory };
    }
    if (payloadSettings.defaultShelfLifeByName && typeof payloadSettings.defaultShelfLifeByName === "object") {
      nextSettings.defaultShelfLifeByName = { ...payloadSettings.defaultShelfLifeByName };
    }
  }

  return { items: nextItems, settings: nextSettings };
}


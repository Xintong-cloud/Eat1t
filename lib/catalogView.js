import { CATALOG } from "../catalog.js";
import { imgUrl } from "./img.js";
import { normalizeText } from "./misc.js";

export function catalogWithIcons() {
  return CATALOG.map((x) => ({ ...x, iconUrl: imgUrl(x.prompt, "square") }));
}

export function findCatalogEntryByName(name) {
  const key = normalizeText(name);
  return catalogWithIcons().find((x) => normalizeText(x.name) === key) || null;
}


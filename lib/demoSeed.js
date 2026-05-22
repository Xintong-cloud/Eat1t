import { uid } from "./misc.js";
import { imgUrl } from "./img.js";
import { computeBestBeforeISO } from "./rules.js";

export function maybeSeedDemo({ enabled, todayISO, items }) {
  if (!enabled) return { didSeed: false, items };
  if (items.length !== 0) return { didSeed: false, items };

  const make = (name, category, shelf, offset) => ({
    id: uid(),
    name,
    category,
    iconUrl: imgUrl(`cute sticker style ${name}, soft pastel, watercolor texture, realistic, cream background, centered`, "square"),
    purchasedAtISO: todayISO,
    shelfLifeDays: shelf,
    bestBeforeISO: computeBestBeforeISO(todayISO, shelf + offset),
    quantity: null,
    unit: "份",
    status: null,
    archived: false,
    createdAtISO: new Date().toISOString(),
    updatedAtISO: new Date().toISOString(),
  });

  return { didSeed: true, items: [make("牛奶", "蛋奶", 5, -6), make("鸡蛋", "蛋奶", 14, -1), make("番茄", "蔬菜", 5, 3)] };
}


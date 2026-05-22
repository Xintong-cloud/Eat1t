import { computeStatus } from "./rules.js";
import { toDisplayDate } from "./date.js";
import { imgUrl } from "./img.js";
import { CATEGORY_ORDER } from "../catalog.js";

function sortItemsForView(items, todayISO) {
  const rank = (it) => {
    if (it.archived) return 3;
    const { status } = computeStatus(todayISO, it.bestBeforeISO);
    if (status === "expired") return 0;
    if (status === "due") return 1;
    if (status === "warn") return 1;
    return 2;
  };
  return [...items].sort((a, b) => {
    const r = rank(a) - rank(b);
    if (r !== 0) return r;
    const d = a.bestBeforeISO.localeCompare(b.bestBeforeISO);
    if (d !== 0) return d;
    return (a.createdAtISO || "").localeCompare(b.createdAtISO || "");
  });
}

function applyFilter(items, filter, todayISO) {
  if (filter === "archived") return items.filter((x) => x.archived);
  if (filter === "all") return items.filter((x) => !x.archived);
  if (filter === "expired") return items.filter((x) => !x.archived && computeStatus(todayISO, x.bestBeforeISO).status === "expired");
  if (filter === "warn")
    return items.filter((x) => {
      if (x.archived) return false;
      const s = computeStatus(todayISO, x.bestBeforeISO).status;
      return s === "warn" || s === "due";
    });
  return items.filter((x) => !x.archived);
}

export function countChips(items, todayISO) {
  const visible = items.filter((x) => !x.archived);
  let ok = 0;
  let warn = 0;
  let bad = 0;
  for (const it of visible) {
    const s = computeStatus(todayISO, it.bestBeforeISO).status;
    if (s === "expired") bad += 1;
    else if (s === "warn" || s === "due") warn += 1;
    else ok += 1;
  }
  return { ok, warn, bad };
}

function createCard({ it, todayISO, onEdit, onToggleArchived, onRemove }) {
  const { status, delta } = computeStatus(todayISO, it.bestBeforeISO);
  const card = document.createElement("article");
  card.className = `card ${status === "expired" ? "is-bad" : status === "warn" || status === "due" ? "is-warn" : ""}`;

  const img = document.createElement("img");
  img.className = "card__img";
  img.alt = it.name;
  img.loading = "lazy";
  img.src = it.iconUrl || imgUrl(`cute sticker style ${it.name}, soft pastel, watercolor texture, realistic, cream background, centered`, "square");

  const name = document.createElement("div");
  name.className = "card__name";
  name.textContent = it.name;

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = it.category || "其他";
  name.appendChild(badge);

  const meta = document.createElement("div");
  meta.className = "card__meta";
  const line1 = document.createElement("div");
  line1.textContent = `购买：${toDisplayDate(it.purchasedAtISO)} · 建议：${toDisplayDate(it.bestBeforeISO)}`;
  const line2 = document.createElement("div");
  line2.textContent =
    status === "expired"
      ? `已过期 ${Math.abs(delta)} 天`
      : status === "due"
        ? "就是今天要吃掉"
        : status === "warn"
          ? "明天到期（临期提醒）"
          : `还剩 ${delta} 天`;
  meta.appendChild(line1);
  meta.appendChild(line2);

  const big = document.createElement("div");
  big.className = "card__big";
  const bigNum = document.createElement("span");
  bigNum.className = "bigNum";
  bigNum.textContent = status === "expired" ? "!" : `${delta}`;
  const bigUnit = document.createElement("span");
  bigUnit.className = "bigUnit";
  bigUnit.textContent =
    status === "expired" ? "过期" : status === "due" ? "到期" : status === "warn" ? "临期" : it.quantity ? `${it.quantity}${it.unit || ""}` : "天";
  big.appendChild(bigNum);
  big.appendChild(bigUnit);

  const ops = document.createElement("div");
  ops.className = "card__ops";

  const btnEdit = document.createElement("button");
  btnEdit.className = "miniBtn";
  btnEdit.type = "button";
  btnEdit.textContent = "编辑";
  btnEdit.addEventListener("click", () => onEdit(it.id));

  const btnDone = document.createElement("button");
  btnDone.className = "miniBtn";
  btnDone.type = "button";
  btnDone.textContent = it.archived ? "恢复" : "已用完";
  btnDone.addEventListener("click", () => onToggleArchived(it.id));

  const btnDel = document.createElement("button");
  btnDel.className = "miniBtn is-danger";
  btnDel.type = "button";
  btnDel.textContent = "删除";
  btnDel.addEventListener("click", () => onRemove(it.id));

  ops.appendChild(btnEdit);
  ops.appendChild(btnDone);
  ops.appendChild(btnDel);

  const inner = document.createElement("div");
  inner.className = "card__inner";
  const main = document.createElement("div");
  main.className = "card__main";
  main.appendChild(name);
  main.appendChild(meta);
  main.appendChild(big);
  main.appendChild(ops);

  inner.appendChild(img);
  inner.appendChild(main);
  card.appendChild(inner);
  return card;
}

export function renderList({ listEl, hintEl, items, filter, todayISO, onEdit, onToggleArchived, onRemove }) {
  const view = sortItemsForView(applyFilter(items, filter, todayISO), todayISO);
  hintEl.textContent = filter === "archived" ? `已用完：${view.length} 条（按分类分栏）` : `未用完：${view.length} 条（按分类分栏）`;

  listEl.innerHTML = "";
  if (view.length === 0) {
    const empty = document.createElement("div");
    empty.className = "panel__hint";
    empty.style.padding = "12px 8px 18px";
    empty.textContent = filter === "archived" ? "还没有已用完的记录～" : "清单是空的，先从左侧添加一条吧～";
    listEl.appendChild(empty);
    return;
  }

  const groups = new Map();
  for (const it of view) {
    const cat = it.category || "其他";
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(it);
  }

  const orderedCats = [
    ...CATEGORY_ORDER.filter((c) => groups.has(c)),
    ...[...groups.keys()].filter((c) => !CATEGORY_ORDER.includes(c)).sort((a, b) => String(a).localeCompare(String(b), "zh-Hans-CN")),
  ];

  for (const cat of orderedCats) {
    const col = document.createElement("section");
    col.className = "groupCol";

    const title = document.createElement("div");
    title.className = "groupCol__title";
    title.textContent = cat;

    const count = document.createElement("span");
    count.className = "groupCol__count";
    count.textContent = `${groups.get(cat).length}`;
    title.appendChild(count);

    const list = document.createElement("div");
    list.className = "groupCol__list";

    for (const it of groups.get(cat)) {
      list.appendChild(createCard({ it, todayISO, onEdit, onToggleArchived, onRemove }));
    }

    col.appendChild(title);
    col.appendChild(list);
    listEl.appendChild(col);
  }
}

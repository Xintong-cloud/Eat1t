import { CATEGORY_ORDER } from "../catalog.js";
import { catalogWithIcons } from "./catalogView.js";
import { normalizeText } from "./misc.js";

export function createCatalogController({ modalEl, searchEl, chipsEl, gridEl, onChoose }) {
  let category = "全部";

  function renderChips() {
    const chips = ["全部", ...CATEGORY_ORDER];
    chipsEl.innerHTML = "";
    chips.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `chipBtn ${c === category ? "is-on" : ""}`;
      b.textContent = c;
      b.addEventListener("click", () => {
        category = c;
        renderChips();
        renderGrid();
      });
      chipsEl.appendChild(b);
    });
  }

  function renderGrid() {
    const q = normalizeText(searchEl.value);
    const list = catalogWithIcons()
      .filter((x) => (category === "全部" ? true : x.category === category))
      .filter((x) => (q ? normalizeText(x.name).includes(q) : true))
      .slice(0, 60);

    gridEl.innerHTML = "";
    list.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "catItem";
      btn.addEventListener("click", () => {
        modalEl.close();
        onChoose(it);
      });

      const img = document.createElement("img");
      img.className = "catItem__img";
      img.alt = it.name;
      img.loading = "lazy";
      img.src = it.iconUrl;

      const box = document.createElement("div");
      const n = document.createElement("div");
      n.className = "catItem__name";
      n.textContent = it.name;
      const m = document.createElement("div");
      m.className = "catItem__meta";
      m.textContent = `${it.category} · 默认 ${it.shelfLifeDays} 天`;
      box.appendChild(n);
      box.appendChild(m);

      btn.appendChild(img);
      btn.appendChild(box);
      gridEl.appendChild(btn);
    });
  }

  function open() {
    category = "全部";
    searchEl.value = "";
    renderChips();
    renderGrid();
    modalEl.showModal();
    searchEl.focus();
  }

  function setup() {
    searchEl.addEventListener("input", () => renderGrid());
  }

  return { open, setup, renderGrid };
}


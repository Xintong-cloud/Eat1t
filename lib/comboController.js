import { catalogWithIcons } from "./catalogView.js";
import { normalizeText } from "./misc.js";

export function createComboController({ rootEl, inputEl, popEl, toggleBtnEl, onChoose, maxItems = 14 }) {
  let isOpen = false;
  let activeIndex = -1;
  let items = [];

  function render() {
    popEl.innerHTML = "";
    if (!items.length) {
      const div = document.createElement("div");
      div.className = "panel__hint";
      div.style.padding = "10px 10px";
      div.textContent = "没有匹配项，可以直接输入自定义名称";
      popEl.appendChild(div);
      return;
    }

    items.forEach((it, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `comboItem ${idx === activeIndex ? "is-active" : ""}`;
      btn.setAttribute("role", "option");
      btn.addEventListener("click", () => onChoose(it));

      const img = document.createElement("img");
      img.className = "comboItem__img";
      img.alt = it.name;
      img.loading = "lazy";
      img.src = it.iconUrl;

      const box = document.createElement("div");
      const n = document.createElement("div");
      n.className = "comboItem__name";
      n.textContent = it.name;
      const m = document.createElement("div");
      m.className = "comboItem__meta";
      m.textContent = `${it.category} · 默认 ${it.shelfLifeDays} 天`;
      box.appendChild(n);
      box.appendChild(m);

      btn.appendChild(img);
      btn.appendChild(box);
      popEl.appendChild(btn);
    });
  }

  function open() {
    isOpen = true;
    popEl.classList.add("is-open");
  }

  function close() {
    isOpen = false;
    popEl.classList.remove("is-open");
  }

  function refresh() {
    const q = normalizeText(inputEl.value);
    const cat = catalogWithIcons();
    const list = q ? cat.filter((x) => normalizeText(x.name).includes(q) || normalizeText(x.category).includes(q)) : cat;
    items = list.slice(0, maxItems);
    activeIndex = items.length ? 0 : -1;
    render();
  }

  function setup() {
    inputEl.addEventListener("focus", () => {
      refresh();
      open();
    });
    inputEl.addEventListener("input", () => {
      refresh();
      open();
    });
    toggleBtnEl.addEventListener("click", () => {
      refresh();
      isOpen ? close() : open();
      inputEl.focus();
    });
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (!rootEl.contains(target)) close();
    });

    inputEl.addEventListener("keydown", (e) => {
      if (!isOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
        refresh();
        open();
        return;
      }
      if (!isOpen) return;
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = Math.min(items.length - 1, activeIndex + 1);
        render();
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = Math.max(0, activeIndex - 1);
        render();
        return;
      }
      if (e.key === "Enter") {
        const it = items[activeIndex];
        if (it) {
          e.preventDefault();
          onChoose(it);
        }
      }
    });
  }

  return { setup, open, close, refresh };
}


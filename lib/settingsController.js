import { CATEGORY_ORDER } from "../catalog.js";
import { clampShelfLifeDays } from "./misc.js";

export function createSettingsController({ modalEl, gridEl, onCategoryDaysChange }) {
  function render(defaultShelfLifeByCategory) {
    gridEl.innerHTML = "";
    CATEGORY_ORDER.forEach((cat) => {
      const row = document.createElement("div");
      row.className = "settingsRow";

      const k = document.createElement("div");
      k.className = "settingsRow__k";
      k.textContent = cat;

      const input = document.createElement("input");
      input.className = "input settingsRow__v";
      input.type = "number";
      input.min = "0";
      input.step = "1";
      input.value = String(defaultShelfLifeByCategory?.[cat] ?? "");
      input.addEventListener("change", () => onCategoryDaysChange(cat, clampShelfLifeDays(input.value)));

      row.appendChild(k);
      row.appendChild(input);
      gridEl.appendChild(row);
    });
  }

  function open() {
    modalEl.showModal();
  }

  return { open, render };
}


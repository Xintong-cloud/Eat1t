import { CATEGORY_ORDER } from "./catalog.js";
import { nowISODate, dateFromISODate } from "./lib/date.js";
import { uid, clampShelfLifeDays } from "./lib/misc.js";
import { imgUrl } from "./lib/img.js";
import { loadItems, saveItems, loadSettings, saveSettings, defaultSettings, STORAGE_KEYS } from "./lib/storage.js";
import { resolveShelfLifeDays, computeBestBeforeISO } from "./lib/rules.js";
import { findCatalogEntryByName } from "./lib/catalogView.js";
import { exportData, exportMarkdown, importDataFromFile } from "./lib/importExport.js";
import { applyImported } from "./lib/importOps.js";
import { createComboController } from "./lib/comboController.js";
import { createCatalogController } from "./lib/catalogController.js";
import { createSettingsController } from "./lib/settingsController.js";
import { renderList, countChips } from "./lib/listRenderer.js";
import { maybeSeedDemo } from "./lib/demoSeed.js";
import { toggleArchived as toggleArchivedOp, removeById as removeByIdOp, promptEdit } from "./lib/itemOps.js";

const els = {
  todayLine: document.getElementById("todayLine"),
  chipOk: document.getElementById("chipOk"),
  chipWarn: document.getElementById("chipWarn"),
  chipBad: document.getElementById("chipBad"),
  listHint: document.getElementById("listHint"),
  list: document.getElementById("list"),

  addForm: document.getElementById("addForm"),
  nameInput: document.getElementById("nameInput"),
  purchaseInput: document.getElementById("purchaseInput"),
  shelfLifeInput: document.getElementById("shelfLifeInput"),
  qtyInput: document.getElementById("qtyInput"),
  unitInput: document.getElementById("unitInput"),
  categoryInput: document.getElementById("categoryInput"),
  btnQuickClear: document.getElementById("btnQuickClear"),

  combo: document.getElementById("combo"),
  comboPop: document.getElementById("comboPop"),
  btnComboOpen: document.getElementById("btnComboOpen"),

  btnOpenCatalog: document.getElementById("btnOpenCatalog"),
  catalogModal: document.getElementById("catalogModal"),
  catalogSearch: document.getElementById("catalogSearch"),
  catalogChips: document.getElementById("catalogChips"),
  catalogGrid: document.getElementById("catalogGrid"),

  btnOpenSettings: document.getElementById("btnOpenSettings"),
  settingsModal: document.getElementById("settingsModal"),
  settingsGrid: document.getElementById("settingsGrid"),
  btnExport: document.getElementById("btnExport"),
  btnExportMd: document.getElementById("btnExportMd"),
  importFile: document.getElementById("importFile"),
  btnClearAll: document.getElementById("btnClearAll"),
};

let state = {
  todayISO: nowISODate(),
  items: loadItems(),
  settings: loadSettings(),
  filter: "all",
};

function updateTopLine() {
  const d = dateFromISODate(state.todayISO);
  const weekday = "日一二三四五六".charAt(d.getDay());
  els.todayLine.textContent = `今天：${d.getMonth() + 1}月${d.getDate()}日（周${weekday}）`;
}

function updateChips() {
  const { ok, warn, bad } = countChips(state.items, state.todayISO);
  els.chipOk.textContent = `正常 ${ok}`;
  els.chipWarn.textContent = `临期 ${warn}`;
  els.chipBad.textContent = `过期 ${bad}`;
}

function rerender() {
  renderList({
    listEl: els.list,
    hintEl: els.listHint,
    items: state.items,
    filter: state.filter,
    todayISO: state.todayISO,
    onEdit: openEdit,
    onToggleArchived: toggleArchived,
    onRemove: removeItem,
  });
  updateChips();
}

function setFilter(next) {
  state.filter = next;
  document.querySelectorAll(".seg__btn").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === next));
  rerender();
}

function resetAddForm() {
  els.nameInput.value = "";
  els.categoryInput.value = CATEGORY_ORDER[0] || "蔬菜";
  els.shelfLifeInput.value = "";
  els.qtyInput.value = "";
  els.unitInput.value = "份";
  els.purchaseInput.value = state.todayISO;
  combo.refresh();
  combo.close();
}

function chooseEntry(entry) {
  els.nameInput.value = entry.name;
  els.categoryInput.value = entry.category;
  els.shelfLifeInput.value = String(resolveShelfLifeDays(state.settings, entry.name, entry.category));
  combo.close();
}

function addItemFromForm() {
  const name = String(els.nameInput.value || "").trim();
  if (!name) {
    alert("先选一个食材/日用品～");
    return;
  }
  const purchasedAtISO = els.purchaseInput.value || state.todayISO;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(purchasedAtISO)) {
    alert("购买日期不正确");
    return;
  }
  const category = els.categoryInput.value || "其他";
  const shelfLifeDays = clampShelfLifeDays(els.shelfLifeInput.value || resolveShelfLifeDays(state.settings, name, category));
  const bestBeforeISO = computeBestBeforeISO(purchasedAtISO, shelfLifeDays);
  const qty = els.qtyInput.value ? Number(els.qtyInput.value) : null;
  const unit = String(els.unitInput.value || "份");

  const hit = findCatalogEntryByName(name);
  const iconUrl = hit?.iconUrl || imgUrl(`cute sticker style ${name}, soft pastel, watercolor texture, realistic, cream background, centered`, "square");

  const item = {
    id: uid(),
    name,
    category,
    iconUrl,
    purchasedAtISO,
    shelfLifeDays,
    bestBeforeISO,
    quantity: Number.isFinite(qty) ? qty : null,
    unit,
    status: null,
    archived: false,
    createdAtISO: new Date().toISOString(),
    updatedAtISO: new Date().toISOString(),
  };

  state.items = [item, ...state.items];
  saveItems(state.items);
  rerender();
  resetAddForm();
}

function toggleArchived(id) {
  state.items = toggleArchivedOp(state.items, id);
  saveItems(state.items);
  rerender();
}

function removeItem(id) {
  const it = state.items.find((x) => x.id === id);
  if (!it) return;
  const ok = confirm(`要删除「${it.name}」吗？`);
  if (!ok) return;
  state.items = removeByIdOp(state.items, id);
  saveItems(state.items);
  rerender();
}

function openEdit(id) {
  const res = promptEdit(state.items, id);
  if (!res.ok) return;
  state.items = res.items;
  saveItems(state.items);
  rerender();
}

function openCatalog() {
  catalog.open();
}

function openSettings() {
  settings.render(state.settings.defaultShelfLifeByCategory);
  settings.open();
}

function onCategoryDaysChange(cat, days) {
  state.settings.defaultShelfLifeByCategory[cat] = days;
  saveSettings(state.settings);
  rerender();
}

async function handleImportFile() {
  const f = els.importFile.files?.[0];
  els.importFile.value = "";
  if (!f) return;
  try {
    const v = await importDataFromFile(f);
    const mode = confirm("导入方式：确定=合并（保留现有） / 取消=覆盖（替换现有）") ? "merge" : "replace";
    const applied = applyImported({
      currentItems: state.items,
      currentSettings: state.settings,
      payloadItems: v.items,
      payloadSettings: v.settings,
      mode,
    });
    state.items = applied.items;
    state.settings = applied.settings;
    saveItems(state.items);
    saveSettings(state.settings);
    rerender();
  } catch (err) {
    alert(err instanceof Error ? err.message : "导入失败");
  }
}

function clearAllData() {
  const ok = confirm("要清空全部数据吗？这会删除所有记录与设置。");
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEYS.items);
  localStorage.removeItem(STORAGE_KEYS.settings);
  state.items = [];
  state.settings = defaultSettings();
  saveSettings(state.settings);
  rerender();
  resetAddForm();
}

function syncTodayAndRerender() {
  const t = nowISODate();
  if (t === state.todayISO) return;
  state.todayISO = t;
  updateTopLine();
  rerender();
}

const combo = createComboController({
  rootEl: els.combo,
  inputEl: els.nameInput,
  popEl: els.comboPop,
  toggleBtnEl: els.btnComboOpen,
  onChoose: chooseEntry,
});

const catalog = createCatalogController({
  modalEl: els.catalogModal,
  searchEl: els.catalogSearch,
  chipsEl: els.catalogChips,
  gridEl: els.catalogGrid,
  onChoose: (it) => {
    chooseEntry(it);
    els.purchaseInput.focus();
  },
});

const settings = createSettingsController({
  modalEl: els.settingsModal,
  gridEl: els.settingsGrid,
  onCategoryDaysChange,
});

function setup() {
  updateTopLine();
  els.purchaseInput.value = state.todayISO;
  combo.setup();
  catalog.setup();

  document.querySelectorAll(".seg__btn").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.filter || "all")));
  els.addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addItemFromForm();
  });
  els.btnQuickClear.addEventListener("click", () => resetAddForm());
  els.btnOpenCatalog.addEventListener("click", () => openCatalog());
  els.btnOpenSettings.addEventListener("click", () => openSettings());
  els.btnExport.addEventListener("click", () => exportData({ items: state.items, settings: state.settings }));
  els.btnExportMd.addEventListener("click", () => exportMarkdown({ items: state.items, settings: state.settings }));
  els.importFile.addEventListener("change", () => handleImportFile());
  els.btnClearAll.addEventListener("click", () => clearAllData());

  const s = new URLSearchParams(location.search);
  const seeded = maybeSeedDemo({ enabled: s.get("demo") === "1", todayISO: state.todayISO, items: state.items });
  if (seeded.didSeed) {
    state.items = seeded.items;
    saveItems(state.items);
  }

  rerender();
  setInterval(syncTodayAndRerender, 45 * 1000);
}

setup();

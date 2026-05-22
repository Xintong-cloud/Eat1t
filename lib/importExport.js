import { nowISODate } from "./date.js";
import { safeJsonParse } from "./misc.js";

export function exportData({ items, settings }) {
  const payload = {
    version: 1,
    exportedAtISO: new Date().toISOString(),
    todayISO: nowISODate(),
    items,
    settings,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fresh-fridge-backup_${nowISODate()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function mdEscapeCell(s) {
  return String(s ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ");
}

export function exportMarkdown({ items, settings }) {
  const now = new Date();
  const header = [
    `# 保鲜小管家记录`,
    ``,
    `- 导出时间：${now.toISOString()}`,
    `- 默认保质期（按分类）：${Object.entries(settings?.defaultShelfLifeByCategory || {})
      .map(([k, v]) => `${k}=${v}`)
      .join("，")}`,
    ``,
    `| 名称 | 分类 | 购买日期 | 保质期(天) | 建议食用日 | 数量 | 单位 | 已用完 |`,
    `|---|---|---|---:|---|---:|---|---|`,
  ];

  const rows = (items || [])
    .slice()
    .sort((a, b) => String(b.createdAtISO || "").localeCompare(String(a.createdAtISO || "")))
    .map((it) => {
      const qty = it.quantity === null || it.quantity === undefined ? "" : String(it.quantity);
      const unit = it.unit || "";
      const archived = it.archived ? "是" : "否";
      return `| ${mdEscapeCell(it.name)} | ${mdEscapeCell(it.category || "")} | ${mdEscapeCell(it.purchasedAtISO || "")} | ${mdEscapeCell(
        it.shelfLifeDays ?? "",
      )} | ${mdEscapeCell(it.bestBeforeISO || "")} | ${mdEscapeCell(qty)} | ${mdEscapeCell(unit)} | ${archived} |`;
    });

  const text = [...header, ...rows, ""].join("\n");
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fresh-fridge-records_${nowISODate()}.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function validateImportPayload(payload) {
  if (!payload || typeof payload !== "object") return { ok: false, msg: "JSON 不是对象" };
  if (!Array.isArray(payload.items)) return { ok: false, msg: "缺少 items 数组" };
  const items = payload.items.filter((x) => x && typeof x === "object" && typeof x.id === "string");
  const settings = payload.settings && typeof payload.settings === "object" ? payload.settings : null;
  return { ok: true, items, settings };
}

export function importDataFromFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const txt = String(r.result || "");
      const payload = safeJsonParse(txt, null);
      const v = validateImportPayload(payload);
      if (!v.ok) {
        reject(new Error(v.msg));
        return;
      }
      resolve(v);
    };
    r.onerror = () => reject(new Error("读取文件失败"));
    r.readAsText(file);
  });
}

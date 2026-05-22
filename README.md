# 保鲜小管家（静态网页）

这是一个纯前端静态站点（HTML/CSS/JS + localStorage），用于记录食材/日用品的购买日期，并自动计算建议食用日期，临期（前一天）橙色提醒、过期红色提醒。

## 本地运行

在本目录启动静态服务器即可：

```bash
cd fresh-fridge
python3 -m http.server 8088
```

然后打开 `http://localhost:8088/`。

可选：`http://localhost:8088/?demo=1` 会自动塞入 3 条演示数据（仅在首次且本地无数据时）。

## GitHub Pages 部署（推荐新仓库）

方式 A（最简单）：新建一个仓库（比如 `fresh-fridge`），把本目录里的文件放到仓库根目录：

- `index.html`
- `app.css`
- `app.js`
- `catalog.js`
- `lib/`

然后在 GitHub 仓库 Settings → Pages：
- Source 选 `Deploy from a branch`
- Branch 选 `main` / `(root)`

方式 B（放到现有仓库的 /docs）：把本目录整体复制到 `docs/`，并确保 `docs/index.html` 存在，然后在 Pages 里选择 `(root)/docs`。


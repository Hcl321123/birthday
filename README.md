# 生日小屋 · GitHub Pages 部署包

把本文件夹里的**全部内容**原样上传到 GitHub 仓库根目录（或 `docs/` 目录），
在仓库 Settings → Pages 里把 Source 选为 `main` / `root`（或 `main` / `docs`），保存即可。

## 目录内容
- `index.html` / `styles.css` / `app.js` —— 页面主文件
- `assets/` —— 图片、音乐、favicon
  - 回忆卡图 12 张为 WebP 格式（方图 360px、大图长边 900px）
  - 底图 `room_512.png`、角色图集 `girl_atlas.png`、音乐 `99-TizzyT.mp3`（96kbps）

## 备注
- 纯静态站点，无需构建、无需后端。
- 音乐为 `assets/99-TizzyT.mp3`，首次打开需点击页面任意处才会播放（浏览器自动播放策略）。
- 全部为相对路径，部署到任意子路径均可。
- 改文案：回忆卡标题/描述在 `app.js` 顶部的 `MEMORIES`；物件对话在 `app.js` 各 `say(...)`；生日信在 `index.html` 的 `#letter` 区块。
- `_backup/` 为本地修改前的源码与原始音频备份，不属于部署产物，上传时可不带。

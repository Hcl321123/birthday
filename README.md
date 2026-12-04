# 生日小屋 · GitHub Pages 部署包

把本文件夹里的**全部内容**原样上传到 GitHub 仓库根目录（或 `docs/` 目录），
在仓库 Settings → Pages 里把 Source 选为 `main` / `root`（或 `main` / `docs`），保存即可。

## 目录内容
- `index.html` / `styles.css` / `app.js` —— 页面主文件
- `assets/` —— 图片、音乐、favicon

## 备注
- 纯静态站点，无需构建、无需后端。
- 音乐为 `assets/99-TizzyT.mp3`（约 11 MB），首次打开需点击页面任意处才会播放（浏览器自动播放策略）。
- 全部为相对路径，部署到任意子路径均可。
- 若需改文案，改 `app.js` 顶部的 `MEMORIES`（回忆卡标题/描述）与对话文本，再同步更新源文件。

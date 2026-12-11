# Threads Themes

這是一個 Chrome / Edge 擴充套件（Manifest V3），可以把 Threads 換成郵件信箱的外觀。提供兩種主題：**新版 Outlook（深色）** 和 **Gmail（淺色）**，另外還有圖片模糊、老闆鍵（`Esc`）、分頁偽裝等功能。功能說明請看 [threads-outlook-extension/README.md](threads-outlook-extension/README.md)。

- 下載：[最新版本](https://github.com/letaidowaht/threads-themes/releases/latest)
- 安裝頁：GitHub Pages（由 `pages.yml` 部署）

## 專案結構

```
threads-outlook-extension/   擴充套件原始碼（在 Chrome 選「載入未封裝項目」時選這個資料夾）
site/                        安裝說明頁（GitHub Pages）
scripts/                     npm 腳本：檢查、打包、同步版本號（只用 Node 內建模組，不需要安裝套件）
.github/workflows/           CI、自動發佈 release、Pages 部署
```

## 開發

需要 Node.js 22.2 以上，不用執行 `npm install`，因為沒有任何相依套件。

```bash
npm run check   # 檢查 manifest、檔案參照、JS 語法，以及版本號是否一致
npm run build   # 輸出 dist/threads-themes-v<版本>.zip、dist/threads-themes.zip 和 dist/site/
```

## 發佈流程

```bash
npm run release:patch   # 或 release:minor / release:major
npm run deploy          # 推送 main 和 tag
```

- `npm version` 會自動把新版本號寫進 `manifest.json`，然後建立 commit 和 tag。
- 推送到 `main` 之後，**Release** workflow 會檢查並打包。如果這個版本還沒有對應的 GitHub Release，就會自動建立 `v<版本>` 並附上 zip。
- **Deploy install page** workflow 會把 `dist/site` 部署到 GitHub Pages。第一次使用前，要先到 repo 的 Settings → Pages，把 Source 設成「GitHub Actions」。
- 推送到其他分支或開 PR 時，會跑 **CI**（check + build），打包好的 zip 會以 artifact 的形式保留。

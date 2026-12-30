# Cloud Support Roadmap

目標：Cloud Support、Linux 維運、網路工程師、NOC、雲端基礎設施；進階 AWS CSE / SAA。近期年薪目標 70–100 萬元。

540 小時為初始預算，非固定期限。已會的技能直接驗收跳過；現在即可投遞，依市場及面試回饋調整。

- [規格書](SPEC.md)
- [技能路線](ROADMAP.md) · [540 個逐小時任務與來源](tasks/README.md) · [從 L01 開始](labs/L01-plan.md)
- [學習進度](PROGRESS.md)
- [實作紀錄](labs/README.md)
- [市場追蹤](job-market/README.md) · [2026 Q4 抽樣](job-market/2026-12-26.md) · [薪資與面試自述](job-market/experience.md)
- [跨對話規則](AGENTS.md)
- [儀表板設定與 Issues](PROJECTS.md) · [交接紀錄](HANDOFF.md)

每次學習：確認目標 → 實作 → 故障排查 → 獨立驗收 → 留存證據 → 更新進度。AI 提供提示，不代替人工驗證。禁止提交公司資料、帳密及金鑰。

## 高雄 AI 後端與全端求職

開啟 CloudPath 的「AI 求職」分頁（網址加上 `#career`），先選主作品，再開啟任務。每題有十個階段練習，切換題目保留共通技能進度。任務的預估小時可改，實際分鐘另記。通過前請親自驗收並附證據。這條路線獨立於 Cloud Support 的 540 小時預算。

開啟任務可依序練習，完成後先不看範例回答驗收題，再把實際輸出、解釋與缺口記在筆記。搜尋可用步驟或驗收題裡的關鍵字。每個步驟都能獨立勾選和填寫整數分鐘，按「儲存進度」後生效。可搜尋 AI01-01 這類步驟編號。勾滿不會自動通過任務。

任務總分鐘包含每步分鐘與「其他分鐘」。舊紀錄會保留在其他分鐘，例如舊有 90 分鐘，新做 30 分鐘就合計 120 分鐘。若只是把舊時間分配到各步驟，請同步扣減其他分鐘。取消勾選會保留時間。舊版網頁重新編輯會遺失該任務的步驟明細，請先更新頁面再操作。

在「AI 求職」頁匯出 JSON 可備份主作品、預估、狀態、各步驟勾選、實際分鐘和筆記。換裝置後回到同一分頁匯入，會取代該路線的本機資料。兩條路線分開備份，沒有跨裝置自動同步。

### 十階段教材

[AI 求職總計畫與階段驗收](tasks/career/epic.md) · [GitHub Epic #53](https://github.com/jamakuan/cloud-support-roadmap/issues/53)

| 階段 | 教材 | GitHub 追蹤 |
|---|---|---|
| 01 | [Python 與 Git](tasks/career/phase-01.md) | [CLI 重建與資料保存](https://github.com/jamakuan/cloud-support-roadmap/issues/54) |
| 02 | [HTTP 與 FastAPI](tasks/career/phase-02.md) | [請求驗證與排錯](https://github.com/jamakuan/cloud-support-roadmap/issues/55) |
| 03 | [PostgreSQL](tasks/career/phase-03.md) | [資料一致性與查詢效能](https://github.com/jamakuan/cloud-support-roadmap/issues/56) |
| 04 | [權限與業務流程](tasks/career/phase-04.md) | [身分、授權與重送](https://github.com/jamakuan/cloud-support-roadmap/issues/57) |
| 05 | [React 全端介面](tasks/career/phase-05.md) | [表單、狀態與身分切換](https://github.com/jamakuan/cloud-support-roadmap/issues/58) |
| 06 | [AI 應用與評估](tasks/career/phase-06.md) | [檢索、權限與品質比較](https://github.com/jamakuan/cloud-support-roadmap/issues/59) |
| 07 | [快取與背景任務](tasks/career/phase-07.md) | [快取、重試與併發](https://github.com/jamakuan/cloud-support-roadmap/issues/60) |
| 08 | [測試與品質](tasks/career/phase-08.md) | [回歸、審查與 CI](https://github.com/jamakuan/cloud-support-roadmap/issues/61) |
| 09 | [部署與維運](tasks/career/phase-09.md) | [發布、回滾與還原](https://github.com/jamakuan/cloud-support-roadmap/issues/62) |
| 10 | [高雄求職準備](tasks/career/phase-10.md) | [作品展示與答辯](https://github.com/jamakuan/cloud-support-roadmap/issues/63) |

建議先選一個作品。進入 AI01 後，先預測輸出再展開解說，依畫面順序練習。追蹤編號不代表操作順序。搜尋「手繪」、「AI 協作」或「進階選修」可找出相關任務。總步數包含選修，人工驗收不要求完成選修。

Markdown 清單和網頁共用步驟 ID，勾選狀態沒有跨平台同步。舊備份可匯入，已通過的任務不會因增加練習自動重設。新版備份若包含新增步驟，請使用新版頁面還原。

## 每日學習紀錄

兩條路線分別顯示近 16 週熱力圖。按台灣時間換日，本週從週一起算。今天尚未登記時，連續天數從昨天回推。點方格或日期可看當日明細，選任務按「登記時間」或點既有明細更正。輸入的是該日該任務的累計分鐘，按「儲存進度」才生效。

- 新增投入時，填當日累計會同步調整任務的非步驟時間。直接增加步驟或任務分鐘也會記到所選日期。同一段投入只需填一次。若要減少已列在步驟的時間，請改對應步驟。
- 補登原有 90 分鐘時，先選「分配既有時間」，再選日期填入累計分鐘。要移動日期，先減少原日再增加目標日。日期與步驟各自拆分同一總時數。
- 舊備份沒有日期的分鐘保留為未分配。JSON 匯出會包含每日明細，舊版網站重新編輯可能遺失日期資訊。

## 後端同步提案

[架構與部署分期](backend/README.md) · [資料表、API 與舊版備份遷移](backend/contract.md)

現有 Pages 仍只在瀏覽器保存進度。提案中的登入、雙裝置同步與衝突處理尚未實作。

## CloudPath 網頁

[網站原始檔](docs/index.html) · [GitHub Pages 設定](https://github.com/jamakuan/cloud-support-roadmap/settings/pages)

在 Pages 選 Deploy from a branch → `roadmap-540h` → `/docs` → Save。合併後可改用 `main` 的 `/docs`。私人儲存庫須有支援 Pages 的方案，網站可能公開。首次啟用請確認可見範圍。

進度與筆記只存於瀏覽器，可從「進度管理」匯出及匯入 JSON。正式驗收仍記在 PROGRESS 與 labs。請勿把個人備份放入 docs。

更新任務、市場資料、JavaScript 或 CSS 後執行 `python3 scripts/build_web.py`，將產生的資料與 index.html 資源版本一併提交，再以 `python3 scripts/build_web.py --check` 驗證。預覽可用 `python3 -m http.server 8192 --directory docs`。

### 重跑 AI 求職瀏覽器檢查（#41）

使用 Node.js 22、已安裝的 Chromium 與繁中文字型。在 repo 根目錄先啟動本機預覽：

```sh
python3 -m http.server 8192 --bind 127.0.0.1 --directory docs
```

在另一個終端機從相同目錄執行下列指令，將 `CHROMIUM_PATH` 改成瀏覽器執行檔的絕對路徑。如預覽改用其他連接埠，請同步設定 `CLOUDPATH_PORT`。

```sh
qa_dir=$(mktemp -d)
npm install --prefix "$qa_dir" playwright-core@1.66.1
NODE_PATH="$qa_dir/node_modules" CHROMIUM_PATH=/usr/bin/chromium node scripts/check_career.cjs
```

腳本以獨立瀏覽器環境檢查兩種尺寸，逐一選取六個作品並比對摘要和階段練習，驗證空白證據無法通過、編輯後重整保留資料、下載及還原 JSON、雙向拒絕跨路線備份，並量測頁面、主面板與任務抽屜的水平溢出。測試資料只存在暫時環境。

2026-12-30 本機 Chromium 156.0.8078.47 實測。首次在 390 px 寬度發現主視覺裝飾超出容器 11 px，移除負偏移後桌機 1440×900、手機模擬 390×844 均通過。此結果僅涵蓋本機靜態站與上述瀏覽器。

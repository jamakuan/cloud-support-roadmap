# 交接清單 · 2026-12-26

新對話先核對 GitHub main 與待合併 PR，再讀 [協作規則](AGENTS.md)、[規格](SPEC.md)、[索引](README.md)、[路線](ROADMAP.md)、[進度](PROGRESS.md)、[任務表](tasks/README.md)、[實作規則](labs/README.md)、[L01](labs/L01-plan.md) 和[市場紀錄](job-market/README.md)。本輪從 main 的 2140d6e 接續。未合併前，完整內容在 roadmap-540h 分支。

## 2026-12-30 · AI 求職分頁

新增 AI01–AI35。維護 [任務資料](tasks/career.txt) 時依序填 ID、階段編號與名稱、預估小時、主題、目標、最低實作、驗收、來源鍵與延伸用途，以直線分隔。保留 ID，新增來源對照見 [career-sources](tasks/career-sources.txt)。[逐步練習與驗收題](tasks/career-steps.txt)每列填相同 ID、以全形分號分隔的操作（每步以 AI01-01 這類固定 ID 加空格開頭，移動或改字保留原 ID，新步驟用未用過的 ID，不得重編或重用）、獨立驗收題。2026-12-30 核對核心來源的章節或指令與用途，未固定版號的官方文件以當日線上版為準。104 為動態職缺樣本，延伸閱讀另標待查。修改後依 README 重新產生資料。階段順序對應 docs/projects.js 每題十個練習。

十個階段 AI01–AI35 在 [tasks/lessons](tasks/lessons) 補充教學資料。用 Python 3.10 以上執行 `python3 scripts/build_web.py`，再跑 `python3 scripts/build_web.py --check`。網站、教材、Epic 和 Issue 範本一起產生，實際追蹤見 [#53](https://github.com/jamakuan/cloud-support-roadmap/issues/53) 與 #54–#63。更新教材時保留遠端已勾選的進度，請勿直接修改 [tasks/career](tasks/career) 下的產物。每個階段的驗收題放在 `scripts/lessons.py` 的 FINALS。

- `modes` 對應原始步驟順序，`extra` 用未使用過的尾碼、模式、步驟內容新增練習。只在 `order` 調整呈現順序。
- `cases` 依 A–F 各寫一題，`refs` 填文件名稱、用途和 HTTPS 連結。更新範例時用獨立環境執行，SQL 只在可拋棄的練習庫測試。
- 2026-12-30 第一批本機驗證涵蓋六段 Python、四段 PostgreSQL、雙連線隔離與鎖、34 筆核心參考連結。練習和驗收狀態保留給學習者填寫。

靜態網站以 cloudpath-career-v1 保存本機進度。[後端同步設計](backend/README.md)已整理，尚未實作或部署。後續先依第 0 階段驗證兩條路線的舊資料往返，確認身分提供者、站台來源與費用後再規劃上線。這次沒有替學習者登記時數或通過任務。

## 本輪已交付

- [540 列任務](tasks/README.md) 各預估 1h，保留 L01–L07。依序為 Linux 80、網路 70、AWS 120、自動化 90、容器 25、監控資安 45、SAA 70、求職 40。執行 `python3 tasks/build.py --check` 重驗。每次修改同步核對 Issue，勿重排既有 ID。
- 145 筆核心及補充來源已查章節並重取連結，本輪均回應 HTTP 200。來源依各組列於表後。版本以查證日為準。未取得高見龍付費課綱，未指定付費章節。
- [Issues #1–#8](PROJECTS.md) 已讀回核對，540 個待辦未勾選。技術文件驗收不計入學習。未執行個人 VM、AWS 實驗或履歷投遞，未變更學習時數或通過狀態。
- [台灣市場基線](job-market/2026-12-26.md) 收錄 11 筆平台刊登，合併為 10 職，分列初階條件、技能與 AI 要求。[自述與面試](job-market/experience.md) 已複核先前線索。近一年兩筆年薪達目標的自述缺月薪，無法估計新人的實領分布。

## 接續事項

1. 學習先詢問主機 OS、CPU 架構、記憶體、可用空間、虛擬化平台及既有操作經驗。按設備補核 hypervisor 操作文件。從 L01 一次帶一個動作，能獨立重建者直接人工驗收。現為 0h，尚無通過紀錄。
2. 原生個人 Project 建立受 GitHub 整合權限限制，尚無已驗證的儀表板。依 [PROJECTS.md](PROJECTS.md) 復用現有 Issues，完成欄位、Table、Board、Roadmap、Insights 與驗證。
3. 2027-01-09 依[檢索紀錄](job-market/platforms.md)更新市場與真人案例，後續每兩週複核。優先最近 90 天，其次一年，月薪、獎金與年薪分開。保留舊快照並核對仍開放狀態。2026 Q1–Q3 缺同口徑資料，Q4 只有一期，不能推算季變化或 AI 因果。動態查詢另行設定，目前無排程。收到本人面試回饋再調整優先級，不增加總預算。

## CloudPath MVP

靜態站位於 [docs](docs/index.html)，[部署與資料更新](README.md#cloudpath-網頁)。獨立 QA 已在桌機與手機檢查 540 筆任務、篩選、分頁、驗收欄、進度備份與市場頁。測試資料僅限臨時瀏覽器。Pages 啟用因 403 待處理，與 GitHub Projects 權限分開。上線後需另驗正式網址。

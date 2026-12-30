# AI 求職總計畫｜高雄後端與全端

選一個作品，從命令列工具做到可重現的展示。時數和日期自行安排。先做一次 AI32 職缺對照，找出目標職務需要的能力，每兩週依面試回饋調整。

## 彈性時間分配

可先按實際學習時間估計，AI 協作 40%、獨立手寫 25%、閱讀範例 15%、手繪 10%、獨立驗收及面試 10%。這是參考比例，依當週需要調整，不設配額，也不用步數推算時間。除錯時有使用 AI 就計入協作，獨立除錯則依實際活動歸入手寫、閱讀或驗收，同一段時間只計一次。

## 階段追蹤

[GitHub 總計畫 #53](https://github.com/jamakuan/cloud-support-roadmap/issues/53) · 每一階段通過獨立驗收並附上證據後再勾選。

- [ ] Phase 01｜[Python 與 Git](phase-01.md) · AI01–AI03 · 31 步 · [追蹤 #54](https://github.com/jamakuan/cloud-support-roadmap/issues/54) · [清單](phase-01-issue.md)
  - 從乾淨目錄啟動 CLI，新增兩筆、拒絕重複 ID、修改再刪除一筆。重啟後核對剩餘資料，證明損壞的副本未被覆寫。
- [ ] Phase 02｜[HTTP 與 FastAPI](phase-02.md) · AI04–AI06 · 32 步 · [追蹤 #55](https://github.com/jamakuan/cloud-support-roadmap/issues/55) · [清單](phase-02-issue.md)
  - 從用戶端送出合法與缺欄位請求，解讀回應與日誌。畫出 DNS 到路由的過程，利用請求 ID 辨別驗證失敗和等待過久。
- [ ] Phase 03｜[PostgreSQL](phase-03.md) · AI07–AI10 · 40 步 · [追蹤 #56](https://github.com/jamakuan/cloud-support-roadmap/issues/56) · [清單](phase-03-issue.md)
  - 從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。
- [ ] Phase 04｜[權限與業務流程](phase-04.md) · AI11–AI13 · 42 步 · [追蹤 #57](https://github.com/jamakuan/cloud-support-roadmap/issues/57) · [清單](phase-04-issue.md)
  - 用兩個部門的帳號完成一次合法結案，拒絕跨部門下載及跳步操作。重送同一請求，確認只新增一筆稽核事件，解釋身分與授權的差異。
- [ ] Phase 05｜[React 全端介面](phase-05.md) · AI14–AI16 · 36 步 · [追蹤 #58](https://github.com/jamakuan/cloud-support-roadmap/issues/58) · [清單](phase-05-issue.md)
  - 在手機寬度新增資料，從欄位錯誤恢復。模擬斷線再重試，切換身分後確認上一位使用者的資料未殘留。用開發工具指出哪次請求更新了列表。
- [ ] Phase 06｜[AI 應用與評估](phase-06.md) · AI17–AI22 · 69 步 · [追蹤 #59](https://github.com/jamakuan/cloud-support-roadmap/issues/59) · [清單](phase-06-issue.md)
  - 以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。
- [ ] Phase 07｜[快取與背景任務](phase-07.md) · AI23–AI25 · 35 步 · [追蹤 #60](https://github.com/jamakuan/cloud-support-roadmap/issues/60) · [清單](phase-07-issue.md)
  - 在本機練習環境讓 100 筆請求競爭 10 個名額，確認最多 10 筆成功且餘額正確。模擬快取失聯和背景工作重送，比對結果、事件數與第 95 百分位延遲。
- [ ] Phase 08｜[測試與品質](phase-08.md) · AI26–AI28 · 30 步 · [追蹤 #61](https://github.com/jamakuan/cloud-support-roadmap/issues/61) · [清單](phase-08-issue.md)
  - 在練習分支引入一個狀態轉換錯誤，指出哪個測試攔下它。修復後重跑單元、整合及瀏覽器流程，說明 CI 仍未涵蓋的風險。
- [ ] Phase 09｜[部署與維運](phase-09.md) · AI29–AI31 · 37 步 · [追蹤 #62](https://github.com/jamakuan/cloud-support-roadmap/issues/62) · [清單](phase-09-issue.md)
  - 在隔離環境重建服務，以健康檢查和日誌辨識候選版故障，回復穩定版。將備份還原到另一個空庫，核對筆數、關聯、還原時間及資料落差。
- [ ] Phase 10｜[高雄求職準備](phase-10.md) · AI32–AI35 · 35 步 · [追蹤 #63](https://github.com/jamakuan/cloud-support-roadmap/issues/63) · [清單](phase-10-issue.md)
  - 挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。

## 學習與交付

每次先讀懂範例，關閉提示後手寫或手繪。採用 AI 建議前先預測行為，再以反例驗證。保留步驟 ID、實際分鐘、程式或圖、測試結果和待補強事項。選修不影響階段通過。

投遞前請另一人從乾淨環境重建作品，核對權限、資料一致性及 AI 回答品質。履歷只列可重現的成果。勾選與分鐘保存在瀏覽器，GitHub 清單需手動更新。

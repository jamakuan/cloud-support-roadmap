# GitHub Projects 與任務 Issues

2026-12-26 建立前查詢全部開啟與已關閉 Issues，結果為空。按階段建立八張追蹤單，以每小時一個勾選項保留全部 ID。逐張讀回比對內容，共 540 個唯一 ID，均未勾選。這些 Issue 可直接使用，尚未加入原生 Project。

| Issue | Task ID | Estimated hours |
|---|---|---:|
| [#1 Linux](https://github.com/jamakuan/cloud-support-roadmap/issues/1) | L01–L80 | 80 |
| [#2 網路](https://github.com/jamakuan/cloud-support-roadmap/issues/2) | N01–N70 | 70 |
| [#3 AWS](https://github.com/jamakuan/cloud-support-roadmap/issues/3) | A01–A120 | 120 |
| [#4 自動化](https://github.com/jamakuan/cloud-support-roadmap/issues/4) | T01–T90 | 90 |
| [#5 容器](https://github.com/jamakuan/cloud-support-roadmap/issues/5) | C01–C25 | 25 |
| [#6 監控資安](https://github.com/jamakuan/cloud-support-roadmap/issues/6) | M01–M45 | 45 |
| [#7 SAA](https://github.com/jamakuan/cloud-support-roadmap/issues/7) | S01–S70 | 70 |
| [#8 求職](https://github.com/jamakuan/cloud-support-roadmap/issues/8) | J01–J40 | 40 |

## 阻礙與最短補建流程

目前 GitHub 整合可管理 repo 和 Issues。讀取個人 Projects 時 REST 回傳 HTTP 403，GraphQL 在 user.projectsV2 與 createProjectV2 均回傳 Resource not accessible by integration。未取得 Project ID，無法設定或驗證下列欄位與檢視。重新操作前先查同名 Project，避免重建。

1. 用有個人 Projects 寫入權限的帳號開啟 [jamakuan 的 Projects](https://github.com/jamakuan?tab=projects)。若尚無同名項目，選 New project → Table，命名 Cloud Support Roadmap · 540h。在 repo 的 Projects 分頁連結該 Project。
2. 在 [Issues](https://github.com/jamakuan/cloud-support-roadmap/issues) 選取 #1 至 #8，批次加入該 Project。保留原 Issue，不另開同 ID 的單。
3. 在 Table 設定 Status 單選（未開始、進行中、待驗收、通過、需補強），Task ID 和 Evidence 用文字，Estimated hours、Actual hours 和 Acceptance 用數字，Priority 用單選。再加 Start 和 End 兩個日期欄。照上表填 ID 範圍與預算，狀態設未開始。本人尚未排期時日期留空。
4. Board 依 Status 分欄。Roadmap 指定 Start 和 End。Insights 分別以 Acceptance 和 Actual hours 的總和建圖。每張卡的 Acceptance 為已人工驗收通過的 ID 數，Actual hours 為實際分鐘合計除以 60，Evidence 連到實作索引。更新時對照 [PROGRESS](PROGRESS.md) 和勾選項，整個階段都通過才移到通過欄。勾選框不會自動更新數字欄。
5. 驗證 Table 有八張且預算合計 540，Board 可開啟 #1。以臨時草稿測試移欄及日期條，驗證後移除測試草稿。確認 Insights 與人工紀錄相符，不能拿關單數當驗收數。將 Project URL、驗證時間和結果寫回本檔。

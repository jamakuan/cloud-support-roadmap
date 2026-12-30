# 監控資安 · 45h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## M01 起 · 指標基線

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M01 | 1h | 指標基線 | 識別資源壓力 | 選 EC2 CPU 指標 | 命名空間與單位 | [CW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html)、[XCW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html) | CloudWatch Agent 補足記憶體資料 |
| M02 | 1h | 指標基線 | 識別資源壓力 | 固定實例維度畫圖 | 維度與區域 | [CW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html)、[XCW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html) | CloudWatch Agent 補足記憶體資料 |
| M03 | 1h | 指標基線 | 識別資源壓力 | 比較平均與最大 | 尖峰差異 | [CW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html)、[XCW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html) | CloudWatch Agent 補足記憶體資料 |
| M04 | 1h | 指標基線 | 識別資源壓力 | 改變聚合週期 | 資料點數變化 | [CW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html)、[XCW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html) | CloudWatch Agent 補足記憶體資料 |
| M05 | 1h | 指標基線 | 識別資源壓力 | 標出異常窗口 | UTC 起訖與依據 | [CW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html)、[XCW](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html) | CloudWatch Agent 補足記憶體資料 |

- **CW** [AWS Docs 線上版（latest） · Metrics in Amazon CloudWatch › Two metric models ／ Getting started](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html)
- **XCW** [AWS 線上版 · Graph a metric › Creating a graph、Updating a graph，保存同一指標調整前後的圖](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html)

## M06 起 · 日誌查詢

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M06 | 1h | 日誌查詢 | 量化錯誤範圍 | 選短時間測試日誌 | 掃描範圍 | [LOG](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html) | parse 抽取非結構化欄位 |
| M07 | 1h | 日誌查詢 | 量化錯誤範圍 | 取時間及訊息欄 | 去識別樣本 | [LOG](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html) | parse 抽取非結構化欄位 |
| M08 | 1h | 日誌查詢 | 量化錯誤範圍 | 篩選錯誤碼 | 命中反例 | [LOG](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html) | parse 抽取非結構化欄位 |
| M09 | 1h | 日誌查詢 | 量化錯誤範圍 | 按分鐘聚合 | 手算筆數 | [LOG](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html) | parse 抽取非結構化欄位 |
| M10 | 1h | 日誌查詢 | 量化錯誤範圍 | 排序找尖峰 | 可重跑查詢與結果 | [LOG](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html) | parse 抽取非結構化欄位 |

- **LOG** [AWS Docs 線上版（latest） · CloudWatch Logs Insights language query syntax › Logs Insights QL 指令表（fields、filter、stats、sort、limit）](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html)

## M11 起 · 告警

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M11 | 1h | 告警 | 減少誤報 | 建立無動作測試告警 | 指標與閾值 | [ALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html)、[XALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html) | Composite alarms 合併重複事件 |
| M12 | 1h | 告警 | 減少誤報 | 定義評估週期 | 時間窗口 | [ALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html)、[XALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html) | Composite alarms 合併重複事件 |
| M13 | 1h | 告警 | 減少誤報 | 以序列推演三取二 | 逐點狀態 | [ALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html)、[XALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html) | Composite alarms 合併重複事件 |
| M14 | 1h | 告警 | 減少誤報 | 調整缺值處理 | 缺值前後差異 | [ALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html)、[XALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html) | Composite alarms 合併重複事件 |
| M15 | 1h | 告警 | 減少誤報 | 復原門檻並刪除 | 歷史與清理證據 | [ALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html)、[XALARM](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html) | Composite alarms 合併重複事件 |

- **ALARM** [AWS Docs 線上版（latest） · Using Amazon CloudWatch alarms › Common features of CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html)
- **XALARM** [AWS 線上版 · Configuring how CloudWatch alarms treat missing data › How alarm state is evaluated when data is missing，推演缺值時的狀態](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html)

## M16 起 · 稽核

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M16 | 1h | 稽核 | 追溯設定變動 | 查區域管理事件 | 日期範圍 | [TRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)、[XTRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html) | CloudTrail Lake 延長查詢跨度 |
| M17 | 1h | 稽核 | 追溯設定變動 | 按事件名稱過濾 | 事件數 | [TRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)、[XTRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html) | CloudTrail Lake 延長查詢跨度 |
| M18 | 1h | 稽核 | 追溯設定變動 | 檢視呼叫身分 | 身分類型 | [TRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)、[XTRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html) | CloudTrail Lake 延長查詢跨度 |
| M19 | 1h | 稽核 | 追溯設定變動 | 重建變更時間線 | 時間與資源對照 | [TRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)、[XTRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html) | CloudTrail Lake 延長查詢跨度 |
| M20 | 1h | 稽核 | 追溯設定變動 | 找出歷史查詢盲點 | 資料事件與保留限制 | [TRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)、[XTRAIL](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html) | CloudTrail Lake 延長查詢跨度 |

- **TRAIL** [AWS Docs 線上版（latest） · Working with CloudTrail event history › Limitations of Event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)
- **XTRAIL** [AWS 線上版 · Viewing recent management events with the console › Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html)

## M21 起 · 權限診斷

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M21 | 1h | 權限診斷 | 找出拒絕原因 | 列需求動作及 ARN | 測試矩陣 | [POLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | SCP 辨識組織層限制 |
| M22 | 1h | 權限診斷 | 找出拒絕原因 | 模擬缺少 Allow | 隱含拒絕 | [POLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | SCP 辨識組織層限制 |
| M23 | 1h | 權限診斷 | 找出拒絕原因 | 加入最小允許 | 僅目標成功 | [POLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | SCP 辨識組織層限制 |
| M24 | 1h | 權限診斷 | 找出拒絕原因 | 套用拒絕條件 | 明確拒絕 | [POLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | SCP 辨識組織層限制 |
| M25 | 1h | 權限診斷 | 找出拒絕原因 | 推演權限邊界 | 交集圖及模擬限制 | [POLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | SCP 辨識組織層限制 |

- **POLICY** [AWS Docs 線上版（latest） · Policy evaluation logic › Evaluating identity-based policies with resource-based policies ／ Evaluating identity-based policies with permissions boundaries ／ Evaluating identity-based policies with AWS Organizations SCPs or RCPs](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)
- **XPOLICY** [AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html)

## M26 起 · 最小權限

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M26 | 1h | 最小權限 | 降低憑證風險 | 盤點測試身分 | 身分類型表 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | Access Advisor 尋找閒置授權 |
| M27 | 1h | 最小權限 | 降低憑證風險 | 標記長效金鑰 | 僅記年齡區間 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | Access Advisor 尋找閒置授權 |
| M28 | 1h | 最小權限 | 降低憑證風險 | 擬短期替代方案 | 登入與撤銷流程 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | Access Advisor 尋找閒置授權 |
| M29 | 1h | 最小權限 | 降低憑證風險 | 檢查政策萬用字元 | 分析器警示 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | Access Advisor 尋找閒置授權 |
| M30 | 1h | 最小權限 | 降低憑證風險 | 比較縮權前後 | 正負測試結果 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | Access Advisor 尋找閒置授權 |

- **IAM** [AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- **XPOLICY** [AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html)

## M31 起 · 事故準備

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M31 | 1h | 事故準備 | 建立可用手冊 | 定義範例外洩事件 | 影響資源 | [IR](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html) | AWS Security Incident Response Guide 查分工 |
| M32 | 1h | 事故準備 | 建立可用手冊 | 列觸發與嚴重度 | 升級門檻 | [IR](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html) | AWS Security Incident Response Guide 查分工 |
| M33 | 1h | 事故準備 | 建立可用手冊 | 分派模擬角色 | 責任矩陣 | [IR](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html) | AWS Security Incident Response Guide 查分工 |
| M34 | 1h | 事故準備 | 建立可用手冊 | 設計證據保全 | 來源與保存權限 | [IR](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html) | AWS Security Incident Response Guide 查分工 |
| M35 | 1h | 事故準備 | 建立可用手冊 | 列隔離回退條件 | 解除隔離核對表 | [IR](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html) | AWS Security Incident Response Guide 查分工 |

- **IR** [AWS Docs 線上版（latest） · Incident response › Capability intent ／ Common issues to watch for](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html)

## M36 起 · 事故演練

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M36 | 1h | 事故演練 | 協調服務中斷 | 以 5xx 模擬宣告事故 | 宣告依據 | [INC](https://sre.google/sre-book/managing-incidents/) | SRE 第 12 章縮小故障面 |
| M37 | 1h | 事故演練 | 協調服務中斷 | 建立共享狀態頁草稿 | 時間線與負責人 | [INC](https://sre.google/sre-book/managing-incidents/) | SRE 第 12 章縮小故障面 |
| M38 | 1h | 事故演練 | 協調服務中斷 | 寫第一次更新 | 影響和下次時間 | [INC](https://sre.google/sre-book/managing-incidents/) | SRE 第 12 章縮小故障面 |
| M39 | 1h | 事故演練 | 協調服務中斷 | 安排換班交接 | 接手者可續查的問題 | [INC](https://sre.google/sre-book/managing-incidents/) | SRE 第 12 章縮小故障面 |
| M40 | 1h | 事故演練 | 協調服務中斷 | 驗證服務恢復 | 恢復指標與觀察窗 | [INC](https://sre.google/sre-book/managing-incidents/) | SRE 第 12 章縮小故障面 |

- **INC** [Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident](https://sre.google/sre-book/managing-incidents/)

## M41 起 · 事後檢討

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| M41 | 1h | 事後檢討 | 預防同類事故 | 整理演練事實 | 含時區事件表 | [POST](https://sre.google/sre-book/postmortem-culture/) | SRE 第 14 章回查溝通缺口 |
| M42 | 1h | 事後檢討 | 預防同類事故 | 分離假設與證據 | 未解問題 | [POST](https://sre.google/sre-book/postmortem-culture/) | SRE 第 14 章回查溝通缺口 |
| M43 | 1h | 事後檢討 | 預防同類事故 | 重建促成條件 | 無責因果圖 | [POST](https://sre.google/sre-book/postmortem-culture/) | SRE 第 14 章回查溝通缺口 |
| M44 | 1h | 事後檢討 | 預防同類事故 | 指定改善措施 | 責任人及期限 | [POST](https://sre.google/sre-book/postmortem-culture/) | SRE 第 14 章回查溝通缺口 |
| M45 | 1h | 事後檢討 | 預防同類事故 | 設計回歸演練 | 可否證的成功條件 | [POST](https://sre.google/sre-book/postmortem-culture/) | SRE 第 14 章回查溝通缺口 |

- **POST** [Google SRE 線上版 ch.15 Postmortem Culture › Google’s Postmortem Philosophy / Collaborate and Share Knowledge](https://sre.google/sre-book/postmortem-culture/)

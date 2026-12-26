# SAA · 70h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## S01 起 · 考綱盤點

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S01 | 1h | 考綱盤點 | 對齊 SAA-C03 | 讀考試對象 | 能力邊界 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | Exam guide 的服務清單界定範圍 |
| S02 | 1h | 考綱盤點 | 對齊 SAA-C03 | 整理四領域權重 | 合計百分百 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | Exam guide 的服務清單界定範圍 |
| S03 | 1h | 考綱盤點 | 對齊 SAA-C03 | 對照已做任務 | ID 與缺口 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | Exam guide 的服務清單界定範圍 |
| S04 | 1h | 考綱盤點 | 對齊 SAA-C03 | 自擬四題情境 | 每題含限制與理由 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | Exam guide 的服務清單界定範圍 |
| S05 | 1h | 考綱盤點 | 對齊 SAA-C03 | 為弱項排複習順序 | 可核對優先序 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | Exam guide 的服務清單界定範圍 |

- **SAA** [AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html)

## S06 起 · 安全架構

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S06 | 1h | 安全架構 | 跨帳號唯讀存取 | 畫雙帳號信任 | 信任方向 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | STS AssumeRole 查工作階段 |
| S07 | 1h | 安全架構 | 跨帳號唯讀存取 | 定義身分權限 | 資源邊界 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | STS AssumeRole 查工作階段 |
| S08 | 1h | 安全架構 | 跨帳號唯讀存取 | 限制來源條件 | 條件範例 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | STS AssumeRole 查工作階段 |
| S09 | 1h | 安全架構 | 跨帳號唯讀存取 | 推演越權請求 | 拒絕位置 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | STS AssumeRole 查工作階段 |
| S10 | 1h | 安全架構 | 跨帳號唯讀存取 | 比較臨時與固定憑證 | 撤銷與風險表 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | STS AssumeRole 查工作階段 |

- **SEC** [AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)
- **XSEC** [AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html)

## S11 起 · 資料保護

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S11 | 1h | 資料保護 | 保護私有下載 | 標出資料分類 | 敏感度與存取者 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | KMS key policy 釐清使用者權限 |
| S12 | 1h | 資料保護 | 保護私有下載 | 畫傳輸加密路徑 | 終止點 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | KMS key policy 釐清使用者權限 |
| S13 | 1h | 資料保護 | 保護私有下載 | 比較受管與自管金鑰 | 輪替責任 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | KMS key policy 釐清使用者權限 |
| S14 | 1h | 資料保護 | 保護私有下載 | 推演失去解密權 | 拒絕原因 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | KMS key policy 釐清使用者權限 |
| S15 | 1h | 資料保護 | 保護私有下載 | 設計稽核驗證 | 應查事件 | [SEC](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)、[XSEC](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | KMS key policy 釐清使用者權限 |

- **SEC** [AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection](https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html)
- **XSEC** [AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html)

## S16 起 · 韌性設計

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S16 | 1h | 韌性設計 | 符合復原目標 | 設定訂單系統 RTO 與 RPO | 兩個量化目標 | [REL](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html)、[XREL](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html) | DR 策略評估跨區風險 |
| S17 | 1h | 韌性設計 | 符合復原目標 | 列單點故障 | 故障樹 | [REL](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html)、[XREL](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html) | DR 策略評估跨區風險 |
| S18 | 1h | 韌性設計 | 符合復原目標 | 畫多區部署 | 跨區依賴 | [REL](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html)、[XREL](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html) | DR 策略評估跨區風險 |
| S19 | 1h | 韌性設計 | 符合復原目標 | 演算備份還原耗時 | 是否達標算式 | [REL](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html)、[XREL](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html) | DR 策略評估跨區風險 |
| S20 | 1h | 韌性設計 | 符合復原目標 | 比較暖備切換 | 成本與復原差異 | [REL](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html)、[XREL](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html) | DR 策略評估跨區風險 |

- **REL** [AWS Docs 線上版（latest） · Reliability › Workload architecture ／ Change management ／ Failure management](https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html)
- **XREL** [AWS 線上版 · Content Domain 2: Design Resilient Architectures › Task 2.1–2.2，解釋解耦、可用性與容錯的選擇](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html)

## S21 起 · 佇列解耦

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S21 | 1h | 佇列解耦 | 吸收流量突波 | 建測試標準佇列 | 佇列類型 | [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html)、[XSQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | DLQ 隔離持續失敗項 |
| S22 | 1h | 佇列解耦 | 吸收流量突波 | 送含屬性的訊息 | 訊息識別碼 | [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html)、[XSQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | DLQ 隔離持續失敗項 |
| S23 | 1h | 佇列解耦 | 吸收流量突波 | 接收後暫不刪除 | 暫時不可見證據 | [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html)、[XSQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | DLQ 隔離持續失敗項 |
| S24 | 1h | 佇列解耦 | 吸收流量突波 | 逾時後再取 | 重送與冪等設計 | [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html)、[XSQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | DLQ 隔離持續失敗項 |
| S25 | 1h | 佇列解耦 | 吸收流量突波 | 刪訊息並清理 | 清理結果 | [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html)、[XSQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | DLQ 隔離持續失敗項 |

- **SQS** [AWS Docs 線上版（latest） · Common tasks for getting started with Amazon SQS › Configure queues ／ Send a message with attributes ／ Amazon SQS examples](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html)
- **XSQS** [AWS 線上版 · Amazon SQS visibility timeout › Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

## S26 起 · 無伺服器運算

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S26 | 1h | 無伺服器運算 | 處理不定期事件 | 建最小測試函式 | 執行角色範圍 | [LAMBDA](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html) | 並行配額估突波上限 |
| S27 | 1h | 無伺服器運算 | 處理不定期事件 | 傳入合成事件 | 輸入與輸出 | [LAMBDA](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html) | 並行配額估突波上限 |
| S28 | 1h | 無伺服器運算 | 處理不定期事件 | 調整回傳欄位 | 部署後差異 | [LAMBDA](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html) | 並行配額估突波上限 |
| S29 | 1h | 無伺服器運算 | 處理不定期事件 | 測缺欄輸入 | 錯誤紀錄與修正 | [LAMBDA](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html) | 並行配額估突波上限 |
| S30 | 1h | 無伺服器運算 | 處理不定期事件 | 清除函式與專用資源 | 清理清單 | [LAMBDA](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html) | 並行配額估突波上限 |

- **LAMBDA** [AWS Docs 線上版（latest） · Create your first Lambda function › Create a Lambda function with the console ／ Invoke the Lambda function using the console code editor ／ Clean up](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html)

## S31 起 · 效能選型

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S31 | 1h | 效能選型 | 定位延遲來源 | 分解請求延遲 | 各段耗時 | [PERF](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)、[XPERF](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html) | Compute Optimizer 交叉檢查建議 |
| S32 | 1h | 效能選型 | 定位延遲來源 | 比較運算瓶頸 | CPU 與記憶體證據 | [PERF](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)、[XPERF](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html) | Compute Optimizer 交叉檢查建議 |
| S33 | 1h | 效能選型 | 定位延遲來源 | 估算磁碟吞吐 | IOPS 換算 | [PERF](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)、[XPERF](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html) | Compute Optimizer 交叉檢查建議 |
| S34 | 1h | 效能選型 | 定位延遲來源 | 分析快取命中率 | 後端請求量 | [PERF](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)、[XPERF](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html) | Compute Optimizer 交叉檢查建議 |
| S35 | 1h | 效能選型 | 定位延遲來源 | 設計單變量壓測 | p95 判定門檻 | [PERF](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)、[XPERF](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html) | Compute Optimizer 交叉檢查建議 |

- **PERF** [AWS Docs 線上版（latest） · Performance efficiency › Performance requirements ／ Resource selection and configuration ／ Monitor, test, and improve](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)
- **XPERF** [AWS 線上版 · Content Domain 3: Design High-Performing Architectures › Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html)

## S36 起 · 資料存取

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S36 | 1h | 資料存取 | 按查詢設計鍵 | 在 DynamoDB Local 建表 | 鍵結構 | [DDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html)、[XDDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) | GSI 支援另一查詢方向 |
| S37 | 1h | 資料存取 | 按查詢設計鍵 | 寫三筆同分區資料 | 筆數與唯一性 | [DDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html)、[XDDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) | GSI 支援另一查詢方向 |
| S38 | 1h | 資料存取 | 按查詢設計鍵 | 以完整鍵讀取 | 單筆結果 | [DDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html)、[XDDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) | GSI 支援另一查詢方向 |
| S39 | 1h | 資料存取 | 按查詢設計鍵 | 依排序鍵查範圍 | 邊界命中集合 | [DDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html)、[XDDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) | GSI 支援另一查詢方向 |
| S40 | 1h | 資料存取 | 按查詢設計鍵 | 更新後驗證並刪表 | 前後值與清理 | [DDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html)、[XDDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) | GSI 支援另一查詢方向 |

- **DDB** [AWS Docs 線上版（latest） · Getting started with DynamoDB › Topics › Step 1–6（建表、寫、讀、更新、查詢、刪表）](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html)
- **XDDB** [AWS 線上版 · Core components of Amazon DynamoDB › Primary key、Secondary indexes，說明讀取模式與索引選擇](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

## S41 起 · 邊緣快取

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S41 | 1h | 邊緣快取 | 限制來源直連 | 草擬私有桶設定 | 公開封鎖清單 | [CF](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) | 失效請求評估更新成本 |
| S42 | 1h | 邊緣快取 | 限制來源直連 | 畫 CloudFront OAC 流程 | 簽署位置 | [CF](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) | 失效請求評估更新成本 |
| S43 | 1h | 邊緣快取 | 限制來源直連 | 限定來源分發 | 限定政策 | [CF](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) | 失效請求評估更新成本 |
| S44 | 1h | 邊緣快取 | 限制來源直連 | 設計直連與代理測試 | 預期狀態碼及原因 | [CF](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) | 失效請求評估更新成本 |
| S45 | 1h | 邊緣快取 | 限制來源直連 | 推演更新舊快取 | 版本路徑方案 | [CF](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html) | 失效請求評估更新成本 |

- **CF** [AWS Docs 線上版（latest） · Get started with a CloudFront standard distribution › Upload the content to the bucket ／ Create a CloudFront distribution that uses an Amazon S3 origin with OAC ／ Access your content through CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html)

## S46 起 · 成本模型

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S46 | 1h | 成本模型 | 估每千請求費用 | 固定區域與用量 | 附日期價目 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | AWS Pricing Calculator 比對帳單模型 |
| S47 | 1h | 成本模型 | 估每千請求費用 | 估算運算時數 | 機時公式 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | AWS Pricing Calculator 比對帳單模型 |
| S48 | 1h | 成本模型 | 估每千請求費用 | 估儲存與請求 | 分項單位 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | AWS Pricing Calculator 比對帳單模型 |
| S49 | 1h | 成本模型 | 估每千請求費用 | 加入跨區傳輸 | 方向與計價 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | AWS Pricing Calculator 比對帳單模型 |
| S50 | 1h | 成本模型 | 估每千請求費用 | 用兩種負載重算 | 單位成本敏感度 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | AWS Pricing Calculator 比對帳單模型 |

- **COST** [AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)
- **XCOST** [AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html)

## S51 起 · 成本取捨

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S51 | 1h | 成本取捨 | 兼顧服務目標 | 畫尖離峰負載 | 時間分布 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | Savings Plans 查承諾範圍 |
| S52 | 1h | 成本取捨 | 兼顧服務目標 | 拆穩定與彈性容量 | 基線理由 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | Savings Plans 查承諾範圍 |
| S53 | 1h | 成本取捨 | 兼顧服務目標 | 比較按需及承諾 | 同期間報價 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | Savings Plans 查承諾範圍 |
| S54 | 1h | 成本取捨 | 兼顧服務目標 | 計算低利用風險 | 損益平衡點 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | Savings Plans 查承諾範圍 |
| S55 | 1h | 成本取捨 | 兼顧服務目標 | 重算儲存分層效益 | 含取回費比較 | [COST](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)、[XCOST](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | Savings Plans 查承諾範圍 |

- **COST** [AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html)
- **XCOST** [AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html)

## S56 起 · 整合設計

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S56 | 1h | 整合設計 | 設計雙區網站 | 列流量與可用性需求 | 量化限制 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Well-Architected Tool 檢查風險 |
| S57 | 1h | 整合設計 | 設計雙區網站 | 畫公私網邊界 | 安全群組方向 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Well-Architected Tool 檢查風險 |
| S58 | 1h | 整合設計 | 設計雙區網站 | 設計水平擴展 | 觸發指標 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Well-Architected Tool 檢查風險 |
| S59 | 1h | 整合設計 | 設計雙區網站 | 演練資料庫切換 | 故障與回復時間線 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Well-Architected Tool 檢查風險 |
| S60 | 1h | 整合設計 | 設計雙區網站 | 記錄架構決策 | 兩個替代案與取捨 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Well-Architected Tool 檢查風險 |

- **WA** [AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## S61 起 · 架構評審

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S61 | 1h | 架構評審 | 改善既有單機服務 | 盤點單機依賴 | 依賴圖 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Migration Lens 查遷移策略 |
| S62 | 1h | 架構評審 | 改善既有單機服務 | 分離狀態 | 會話與資料去向 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Migration Lens 查遷移策略 |
| S63 | 1h | 架構評審 | 改善既有單機服務 | 規劃漸進遷移 | 切換順序 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Migration Lens 查遷移策略 |
| S64 | 1h | 架構評審 | 改善既有單機服務 | 制定回退門檻 | 可量測停止條件 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Migration Lens 查遷移策略 |
| S65 | 1h | 架構評審 | 改善既有單機服務 | 審核六支柱 | 各柱風險及改善 | [WA](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html) | Migration Lens 查遷移策略 |

- **WA** [AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## S66 起 · 模擬驗收

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| S66 | 1h | 模擬驗收 | 驗證四領域判斷 | 限時解自擬安全題 | 拒絕選項依據 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | 官方樣題熟悉題型 |
| S67 | 1h | 模擬驗收 | 驗證四領域判斷 | 限時解韌性題 | 可用性計算 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | 官方樣題熟悉題型 |
| S68 | 1h | 模擬驗收 | 驗證四領域判斷 | 限時解效能題 | 瓶頸證據 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | 官方樣題熟悉題型 |
| S69 | 1h | 模擬驗收 | 驗證四領域判斷 | 限時解成本題 | 總成本算式 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | 官方樣題熟悉題型 |
| S70 | 1h | 模擬驗收 | 驗證四領域判斷 | 替換限制重答錯題 | 錯因及改選條件 | [SAA](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) | 官方樣題熟悉題型 |

- **SAA** [AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html)

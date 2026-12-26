# AWS 文件查證與實作補充

2026-12-26，AWS Docs 英文線上版（latest），認證範圍為 SAA-C03。以任務的來源代碼查閱 [40 筆核心資料](refs-aws.txt)，同一代碼的各時段共用該章。學習時先核對當下版本與區域，費用與介面可能改變。

## 查證方式

- 逐頁 GET，跟隨重新導向、檢查終點與正文，擷取頁名及小節。40 筆最終網址再次 GET 均為 HTTP 200，兩次的 h1、h2、h3 一致。移往首頁的舊事故指南改用 Well-Architected 的 Incident response。ALARM 採用導向後的正式網址。
- 回查 NAT、R53、RDSBACK、BUDGET、LOG、SQS 的正文、操作步驟或指令表。S3、ASG、SSM、DDB 以頁面列出的步驟號定位，其中 SSM、DDB 是分頁教學目錄。其他代碼以頁名下列出的小節定位。
- [補充資料](refs-extra.txt) 共 39 筆（含下表 17 筆），逐頁核對標題與小節或步驟。再次 GET 確認 HTTP 200 及頁名。XDIG 另查 BIND 9.20.32 的 dig 段落，XSTS、XAZ 為 AWS CLI 2.44.8。XNATPRICE 提供費用構成，實際試算要重查所選區域、閘道類型及資料傳輸單價。查證限於文件內容，未在 AWS 帳戶執行操作，也未驗收學習者能力。

## 依驗收問題補查

| 核心代碼 | AWS 官方章節 | 對照操作或證據 |
|---|---|---|
| SEC | [Content Domain 1: Design Secure Architectures](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html) | Task 1.1–1.3，分辨資源存取、工作負載與資料控制 |
| REL | [Content Domain 2: Design Resilient Architectures](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html) | Task 2.1–2.2，解釋解耦、可用性與容錯的選擇 |
| PERF | [Content Domain 3: Design High-Performing Architectures](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html) | Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸 |
| COST | [Content Domain 4: Design Cost-Optimized Architectures](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html) | Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本 |
| ALARM | [Configuring how CloudWatch alarms treat missing data](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html) | How alarm state is evaluated when data is missing，推演缺值時的狀態 |
| TRAIL | [Viewing recent management events with the console](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html) | Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者 |
| SNAP | [Create a snapshot of an EBS volume](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html) | Snapshots → Create snapshot，核對來源 Volume |
| EBS | [Replace an Amazon EBS volume using a snapshot](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html) | Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID |
| CW | [Graph a metric](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html) | Creating a graph、Updating a graph，保存同一指標調整前後的圖 |
| SQS | [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機 |
| DDB | [Core components of Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html) | Primary key、Secondary indexes，說明讀取模式與索引選擇 |
| SSM | [Start a session](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html) | Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式 |
| FLOW | [Flow log record examples](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html) | Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果 |
| S3VER | [Retrieving object versions from a versioning-enabled bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html) | GET versionId 段，比對最新版本與指定版本的內容 |
| POLICY | [IAM policy testing with the IAM policy simulator](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制 |
| ACL | [Custom network ACLs for your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html) | Ephemeral ports，檢查無狀態規則的回程連接埠 |
| RDSBACK | [Introduction to backups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | Backup storage、Free backup storage allowance，還原演練後查核備份儲存費 |

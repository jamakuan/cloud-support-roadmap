# 動態 Roadmap

## 高雄 AI 後端與全端求職

從[十階段教材與驗收清單](tasks/career/epic.md)選擇任務。[共通任務](tasks/career.txt)搭配[六題作品情境](docs/projects.js)。選一個主題，用同一份模擬資料從 CLI、API、資料庫、權限、前端一路做到 AI 評估、併發、測試、部署與面試。平日可分段練習，假日整合。預估只供拆分工作，沒有固定總時數或截止日。

年後投遞前可先做 AI32 核對高雄職缺。核心流程能展示、權限與資料一致性有測試、AI 回答有評估、其他人能依文件啟動時，就可用 AI33–AI35 準備投遞。每兩週依面試回饋調整待辦。正式紀錄沿用 PROGRESS 與 labs，以 AI 編號辨識。

## Cloud Support

初始預算 540 小時；不以時數判定能力。每項任務須具備主題、目標、最低實作、驗收、核心參考、延伸閱讀。未核實的指定章節標記待查，不假裝已查證。

| 階段 | 預算 | 技能 |
|---|---:|---|
| Linux | 80h | VM、SSH、檔案、管線、權限、程序、systemd、儲存 |
| 網路 | 70h | IP/CIDR、TCP、DNS、HTTP/TLS、路由、防火牆、tcpdump、Nginx |
| AWS | 120h | IAM、EC2、VPC、S3、EBS、ALB、ASG、RDS、Route 53 |
| 自動化 | 90h | Bash、Python、Git、API、CLI、Boto3、測試 |
| 容器 | 25h | Docker、網路、Volume、Compose |
| 監控資安 | 45h | CloudWatch、告警、最小權限、事故處理 |
| SAA | 70h | 安全、韌性、效能、成本、架構整合 |
| 求職 | 40h | 履歷、英文工單、面試、投遞 |

## 第一週與後續

[完整 540 小時任務與驗收](tasks/README.md) 是逐項規格。第一週自 [L01–L07](tasks/L.md) 開始，依序涵蓋 Ubuntu VM、SSH、Git、檔案系統、管線、權限與服務。先讀 [L01 紀錄](labs/L01-plan.md)，確認設備及既有能力後，一次做一個操作。每次人工驗收後更新 [進度](PROGRESS.md)。

每兩週對照[市場資料](job-market/README.md)和本人面試回饋，必要時調整練習順序。每 100 小時用已驗收作品檢視可投遞職缺。保留 ID 與預算，已會者驗收通過即可跳過。

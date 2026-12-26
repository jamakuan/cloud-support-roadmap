# 動態 Roadmap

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

## 第一週初始任務

| ID | 主題 | 目標 | 最低實作 | 驗收 | 核心參考（入口，指定段落待核實） | 延伸閱讀 |
|---|---|---|---|---|---|---|
| L01 | Ubuntu VM | 建立可重建環境 | 建立 VM、安裝、登入、重啟、關機 | 參考文件獨立重建並解釋主機、VM、OS 關係 | [Ubuntu Server](https://documentation.ubuntu.com/server/) | Hypervisor、快照 |
| L02 | SSH | 遠端登入 | 安裝 SSH server、連線 | 獨立登入並定位連線失敗 | Ubuntu Server 文件 | SSH 金鑰 |
| L03 | Git | 保存證據 | clone、branch、commit、push、PR | 獨立提交並說明差異 | [GitHub Skills](https://skills.github.com/) | Review |
| L04 | 檔案系統 | 定位檔案 | ls、cd、find、cp、mv | 獨立搜尋及整理測試檔 | [GNU Coreutils](https://www.gnu.org/software/coreutils/manual/) | FHS |
| L05 | 管線 | 分析日誌 | grep、wc、重導向 | 獨立統計錯誤並輸出報告 | [Bash Manual](https://www.gnu.org/software/bash/manual/) | awk、sed |
| L06 | 權限 | 管理存取 | useradd、chmod、chown | 重現並修復權限錯誤 | GNU Coreutils | sudo |
| L07 | 服務 | 排查服務 | systemctl、journalctl | 重現、定位並修復服務故障 | [systemd](https://www.freedesktop.org/software/systemd/man/latest/) | 程序與資源 |

後續逐項細化至小時級；先驗收既有能力，通過即跳過。參考資料須在開始任務前核對精確章節及適用版本。

# AWS · 120h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## A01 起 · 費用防線

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A01 | 1h | 費用防線 | 控制沙盒風險 | 列出區域與服務單價 | 計價單位表 | [BUDGET](https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html)、[XPRICE](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html)、[XDELAY](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html) | Pricing Calculator 估算跨區費用 |
| A02 | 1h | 費用防線 | 控制沙盒風險 | 估算兩小時上限 | 含流量的算式 | [BUDGET](https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html)、[XPRICE](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html)、[XDELAY](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html) | Pricing Calculator 估算跨區費用 |
| A03 | 1h | 費用防線 | 控制沙盒風險 | 設定實際費用通知 | 收件設定截圖 | [BUDGET](https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html)、[XPRICE](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html)、[XDELAY](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html) | Pricing Calculator 估算跨區費用 |
| A04 | 1h | 費用防線 | 控制沙盒風險 | 加入預測門檻 | 解釋告警延遲與非硬上限 | [BUDGET](https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html)、[XPRICE](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html)、[XDELAY](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html) | Pricing Calculator 估算跨區費用 |
| A05 | 1h | 費用防線 | 控制沙盒風險 | 演練逐區清理 | 殘留資源清單 | [BUDGET](https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html)、[XPRICE](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html)、[XDELAY](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html) | Pricing Calculator 估算跨區費用 |

- **BUDGET** [AWS Docs 線上版（latest） · Creating a cost budget › Set budget amount ／ Set alert threshold（Actual、Forecasted）](https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html)
- **XPRICE** [AWS 線上版 · Create and configure an estimate › Create an estimate ／ Configure a service](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html)
- **XDELAY** [AWS 線上版 · Best practices for AWS Budgets › Understanding the AWS Budgets update frequency ／ Setting budget alerts](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html)

## A06 起 · IAM

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A06 | 1h | IAM | 限制人員存取 | 畫帳號與身分關係 | 信任邊界圖 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | IAM Policy Simulator 讀取判定細節 |
| A07 | 1h | IAM | 限制人員存取 | 列出唯讀所需動作 | 動作對照 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | IAM Policy Simulator 讀取判定細節 |
| A08 | 1h | IAM | 限制人員存取 | 草擬限定資源政策 | ARN 範圍 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | IAM Policy Simulator 讀取判定細節 |
| A09 | 1h | IAM | 限制人員存取 | 模擬允許讀取 | 允許結果 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | IAM Policy Simulator 讀取判定細節 |
| A10 | 1h | IAM | 限制人員存取 | 加入明確拒絕再測 | 拒絕優先的證據 | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[XPOLICY](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html) | IAM Policy Simulator 讀取判定細節 |

- **IAM** [AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- **XPOLICY** [AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html)

## A11 起 · 角色

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A11 | 1h | 角色 | 免長期金鑰授權 | 區分信任與權限政策 | 兩份標註政策 | [ROLE](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html) | STS 了解臨時憑證期限 |
| A12 | 1h | 角色 | 免長期金鑰授權 | 草擬 EC2 信任 | 服務主體 | [ROLE](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html) | STS 了解臨時憑證期限 |
| A13 | 1h | 角色 | 免長期金鑰授權 | 綁定沙盒唯讀政策 | 授權清單 | [ROLE](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html) | STS 了解臨時憑證期限 |
| A14 | 1h | 角色 | 免長期金鑰授權 | 檢查角色工作階段 | 去識別 caller ARN | [ROLE](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html) | STS 了解臨時憑證期限 |
| A15 | 1h | 角色 | 免長期金鑰授權 | 撤回測試權限 | 撤權後拒絕紀錄 | [ROLE](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html) | STS 了解臨時憑證期限 |

- **ROLE** [AWS Docs 線上版（latest） · Use an IAM role to grant permissions to applications running on Amazon EC2 instances › How do roles for Amazon EC2 instances work? ／ Permissions required for using roles with Amazon EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)
- **XSTS** [get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)

## A16 起 · CLI

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A16 | 1h | CLI | 避免操作錯帳號 | 核對 CLI 版本 | 版本輸出 | [CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)、[XAZ](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html) | JMESPath 精簡 JSON |
| A17 | 1h | CLI | 避免操作錯帳號 | 設定短期登入 profile | 遮罩設定 | [CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)、[XAZ](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html) | JMESPath 精簡 JSON |
| A18 | 1h | CLI | 避免操作錯帳號 | 查 caller identity | 帳號比對 | [CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)、[XAZ](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html) | JMESPath 精簡 JSON |
| A19 | 1h | CLI | 避免操作錯帳號 | 指定區域查 AZ | 區域清單 | [CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)、[XAZ](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html) | JMESPath 精簡 JSON |
| A20 | 1h | CLI | 避免操作錯帳號 | 比較錯誤 profile 回應 | 失敗原因與復原 | [CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)、[XSTS](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)、[XAZ](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html) | JMESPath 精簡 JSON |

- **CLI** [AWS Docs 線上版（latest） · Configuring IAM Identity Center authentication with the AWS CLI › Configure your profile with the aws configure sso wizard ／ Sign in to an IAM Identity Center session ／ Run a command with your IAM Identity Center profile ／ Sign out of your IAM Identity Center sessions](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)
- **XSTS** [get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output](https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html)
- **XAZ** [describe-availability-zones — AWS CLI 2.44.8 Command Reference › Examples ／ Output](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html)

## A21 起 · EC2

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A21 | 1h | EC2 | 管理執行個體生命週期 | 比較 AMI 與架構 | 相容性表 | [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)、[XSTATUS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)、[XTERMINATE](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html) | EC2 狀態碼排除啟動異常 |
| A22 | 1h | EC2 | 管理執行個體生命週期 | 規劃磁碟刪除選項 | 保留規則 | [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)、[XSTATUS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)、[XTERMINATE](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html) | EC2 狀態碼排除啟動異常 |
| A23 | 1h | EC2 | 管理執行個體生命週期 | 啟動受限測試機 | 狀態與標籤 | [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)、[XSTATUS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)、[XTERMINATE](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html) | EC2 狀態碼排除啟動異常 |
| A24 | 1h | EC2 | 管理執行個體生命週期 | 檢查系統與執行個體狀態 | 主機及客體檢查差異 | [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)、[XSTATUS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)、[XTERMINATE](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html) | EC2 狀態碼排除啟動異常 |
| A25 | 1h | EC2 | 管理執行個體生命週期 | 停止再終止並查卷 | 無孤卷證據 | [EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)、[XSTATUS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)、[XTERMINATE](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html) | EC2 狀態碼排除啟動異常 |

- **EC2** [AWS Docs 線上版（latest） · Get started with Amazon EC2 › Step 1: Launch an instance ／ Step 2: Connect to your instance ／ Step 3: Clean up your instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)
- **XSTATUS** [AWS 線上版 · Status checks for Amazon EC2 instances › System status checks ／ Instance status checks ／ Attached EBS status checks](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html)
- **XTERMINATE** [AWS 線上版 · Preserve data when an instance is terminated › Default deletion behavior for EBS volumes ／ Check volume persistence settings](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html)

## A26 起 · 安全群組

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A26 | 1h | 安全群組 | 縮小入口 | 畫來源至服務流向 | 五元組 | [SG](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)、[XTRACK](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html) | 連線追蹤解釋舊連線 |
| A27 | 1h | 安全群組 | 縮小入口 | 建立無入站群組 | 規則快照 | [SG](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)、[XTRACK](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html) | 連線追蹤解釋舊連線 |
| A28 | 1h | 安全群組 | 縮小入口 | 僅放行測試端口及來源 | 限定 CIDR | [SG](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)、[XTRACK](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html) | 連線追蹤解釋舊連線 |
| A29 | 1h | 安全群組 | 縮小入口 | 比較合法與其他來源 | 兩組測試 | [SG](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)、[XTRACK](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html) | 連線追蹤解釋舊連線 |
| A30 | 1h | 安全群組 | 縮小入口 | 撤規則重建連線 | 新連線失敗證據 | [SG](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)、[XTRACK](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html) | 連線追蹤解釋舊連線 |

- **SG** [AWS Docs 線上版（latest） · Security group rules › Security group rule basics ／ Components of a security group rule ／ Security group referencing](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)
- **XTRACK** [AWS 線上版 · Amazon EC2 security group connection tracking › Untracked connections ／ Automatically tracked connections](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html)

## A31 起 · 遠端管理

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A31 | 1h | 遠端管理 | 免開 SSH 排障 | 核對 SSM Agent | 版本與服務狀態 | [SSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)、[XSSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html) | VPC 端點減少公開流量 |
| A32 | 1h | 遠端管理 | 免開 SSH 排障 | 檢查實例角色 | 必要權限 | [SSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)、[XSSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html) | VPC 端點減少公開流量 |
| A33 | 1h | 遠端管理 | 免開 SSH 排障 | 確認 HTTPS 出站路徑 | 端點解析 | [SSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)、[XSSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html) | VPC 端點減少公開流量 |
| A34 | 1h | 遠端管理 | 免開 SSH 排障 | 開啟 Session Manager | 無入站登入輸出 | [SSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)、[XSSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html) | VPC 端點減少公開流量 |
| A35 | 1h | 遠端管理 | 免開 SSH 排障 | 結束並查工作階段 | 結束時間 | [SSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)、[XSSM](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html) | VPC 端點減少公開流量 |

- **SSM** [AWS Docs 線上版（latest） · Setting up Session Manager › Topics › Step 1–4（先決條件、執行個體權限、存取及偏好設定）](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)
- **XSSM** [AWS 線上版 · Start a session › Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html)

## A36 起 · VPC

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A36 | 1h | VPC | 切分故障域 | 選不重疊網段 | CIDR 表 | [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)、[XSIZE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) | IPAM 規劃擴充 |
| A37 | 1h | VPC | 切分故障域 | 切兩區公私子網 | AZ 配置 | [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)、[XSIZE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) | IPAM 規劃擴充 |
| A38 | 1h | VPC | 切分故障域 | 算保留位址 | 容量算式 | [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)、[XSIZE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) | IPAM 規劃擴充 |
| A39 | 1h | VPC | 切分故障域 | 建立隔離子網 | 子網屬性 | [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)、[XSIZE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) | IPAM 規劃擴充 |
| A40 | 1h | VPC | 切分故障域 | 核對可用 IP 並清理 | 實測差異 | [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)、[XSIZE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html) | IPAM 規劃擴充 |

- **VPC** [AWS Docs 線上版（latest） · Example: VPC with servers in private subnets and NAT › Routing ／ Security ／ 1. Create the VPC ／ 3. Test your configuration ／ 4. Clean up](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)
- **XSIZE** [AWS 線上版 · Subnet CIDR blocks › Subnet sizing for IPv4](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)

## A41 起 · 路由表

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A41 | 1h | 路由表 | 判定下一跳 | 讀主路由表 | local 範圍 | [ROUTE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html)、[XLONGEST](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) | Reachability Analyzer 檢查路徑 |
| A42 | 1h | 路由表 | 判定下一跳 | 關聯自訂表 | 關聯證據 | [ROUTE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html)、[XLONGEST](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) | Reachability Analyzer 檢查路徑 |
| A43 | 1h | 路由表 | 判定下一跳 | 畫 IGW 路徑 | 公開 IP 前提 | [ROUTE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html)、[XLONGEST](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) | Reachability Analyzer 檢查路徑 |
| A44 | 1h | 路由表 | 判定下一跳 | 加入較精確路由案例 | 最長前綴答案 | [ROUTE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html)、[XLONGEST](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) | Reachability Analyzer 檢查路徑 |
| A45 | 1h | 路由表 | 判定下一跳 | 移除預設路由推演 | 可達性變化 | [ROUTE](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html)、[XLONGEST](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html) | Reachability Analyzer 檢查路徑 |

- **ROUTE** [AWS Docs 線上版（latest） · Subnet route tables › Routes ／ Custom route tables ／ Subnet route table association](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html)
- **XLONGEST** [AWS 線上版 · How route priority works › Longest prefix match](https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html)

## A46 起 · NAT

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A46 | 1h | NAT | 分析私網出站 | 畫公有 NAT 拓撲 | 轉換前後位址 | [NAT](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[XNATPRICE](https://aws.amazon.com/vpc/pricing/) | Gateway endpoint 比較 S3 成本 |
| A47 | 1h | NAT | 分析私網出站 | 填私網預設路由 | 目標 ID 類型 | [NAT](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[XNATPRICE](https://aws.amazon.com/vpc/pricing/) | Gateway endpoint 比較 S3 成本 |
| A48 | 1h | NAT | 分析私網出站 | 填 NAT 所在子網路由 | IGW 下一跳 | [NAT](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[XNATPRICE](https://aws.amazon.com/vpc/pricing/) | Gateway endpoint 比較 S3 成本 |
| A49 | 1h | NAT | 分析私網出站 | 模擬單區中斷 | 失效子網 | [NAT](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[XNATPRICE](https://aws.amazon.com/vpc/pricing/) | Gateway endpoint 比較 S3 成本 |
| A50 | 1h | NAT | 分析私網出站 | 估每區 NAT 費用 | 含每 GB 成本表 | [NAT](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[XNATPRICE](https://aws.amazon.com/vpc/pricing/) | Gateway endpoint 比較 S3 成本 |

- **NAT** [AWS Docs 線上版（latest） · NAT gateways › connectivity types 段落（Public、Private）](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)
- **XNATPRICE** [AWS 線上版 · Amazon VPC pricing › NAT Gateway-hour、1 GB 計價範例及 Regional NAT Gateway Pricing](https://aws.amazon.com/vpc/pricing/)

## A51 起 · 網路 ACL

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A51 | 1h | 網路 ACL | 定位單向阻斷 | 列雙向端口 | 回程暫用端口 | [ACL](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[XACL](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html) | 作業系統 ephemeral port 範圍 |
| A52 | 1h | 網路 ACL | 定位單向阻斷 | 設計編號規則 | 排序表 | [ACL](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[XACL](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html) | 作業系統 ephemeral port 範圍 |
| A53 | 1h | 網路 ACL | 定位單向阻斷 | 推演首條匹配 | 命中編號 | [ACL](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[XACL](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html) | 作業系統 ephemeral port 範圍 |
| A54 | 1h | 網路 ACL | 定位單向阻斷 | 刪回程規則做紙上測試 | 逾時解釋 | [ACL](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[XACL](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html) | 作業系統 ephemeral port 範圍 |
| A55 | 1h | 網路 ACL | 定位單向阻斷 | 對照 SG 修正 | 雙向允許矩陣 | [ACL](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[XACL](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html) | 作業系統 ephemeral port 範圍 |

- **ACL** [AWS Docs 線上版（latest） · Control subnet traffic with network access control lists › Network ACL basics](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)
- **XACL** [AWS 線上版 · Custom network ACLs for your VPC › Ephemeral ports，檢查無狀態規則的回程連接埠](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html)

## A56 起 · 流量紀錄

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A56 | 1h | 流量紀錄 | 用證據界定拒絕 | 選 ENI 與欄位 | 擷取範圍 | [FLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)、[XFLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html) | Athena 查歷史流量 |
| A57 | 1h | 流量紀錄 | 用證據界定拒絕 | 解析一筆 ACCEPT | 方向與時間 | [FLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)、[XFLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html) | Athena 查歷史流量 |
| A58 | 1h | 流量紀錄 | 用證據界定拒絕 | 解析一筆 REJECT | 五元組 | [FLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)、[XFLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html) | Athena 查歷史流量 |
| A59 | 1h | 流量紀錄 | 用證據界定拒絕 | 依來源聚合樣本 | 筆數核對 | [FLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)、[XFLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html) | Athena 查歷史流量 |
| A60 | 1h | 流量紀錄 | 用證據界定拒絕 | 對照規則找待驗假設 | 指出紀錄無法區分的阻斷點 | [FLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)、[XFLOW](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html) | Athena 查歷史流量 |

- **FLOW** [AWS Docs 線上版（latest） · Flow log records › Default format ／ Available fields](https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html)
- **XFLOW** [AWS 線上版 · Flow log record examples › Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html)

## A61 起 · S3

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A61 | 1h | S3 | 管理私有物件 | 建封鎖公開存取的桶 | 公開封鎖設定 | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)、[XBLOCK](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) | 預簽網址評估暫時分享 |
| A62 | 1h | S3 | 管理私有物件 | 上傳合成檔 | 物件鍵 | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)、[XBLOCK](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) | 預簽網址評估暫時分享 |
| A63 | 1h | S3 | 管理私有物件 | 查物件中繼資料 | 大小與類型 | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)、[XBLOCK](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) | 預簽網址評估暫時分享 |
| A64 | 1h | S3 | 管理私有物件 | 下載核對雜湊 | 一致的摘要 | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)、[XBLOCK](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) | 預簽網址評估暫時分享 |
| A65 | 1h | S3 | 管理私有物件 | 測匿名拒絕並清理 | 拒絕及刪除結果 | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)、[XBLOCK](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) | 預簽網址評估暫時分享 |

- **S3** [AWS Docs 線上版（latest） · Getting started with Amazon S3 › Step 1–5（建立 bucket 至清除）](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)
- **XBLOCK** [AWS 線上版 · Blocking public access to your Amazon S3 storage › Block public access settings](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)

## A66 起 · 版本復原

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A66 | 1h | 版本復原 | 還原誤刪資料 | 開啟版本控制 | 狀態 | [S3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)、[XDELETE](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html)、[XS3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html)、[XEMPTY](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html) | 生命週期管理非目前版本 |
| A67 | 1h | 版本復原 | 還原誤刪資料 | 同鍵寫兩版 | 兩個版本 ID | [S3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)、[XDELETE](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html)、[XS3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html)、[XEMPTY](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html) | 生命週期管理非目前版本 |
| A68 | 1h | 版本復原 | 還原誤刪資料 | 刪除目前物件 | 刪除標記 | [S3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)、[XDELETE](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html)、[XS3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html)、[XEMPTY](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html) | 生命週期管理非目前版本 |
| A69 | 1h | 版本復原 | 還原誤刪資料 | 取回舊版 | 還原內容差異 | [S3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)、[XDELETE](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html)、[XS3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html)、[XEMPTY](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html) | 生命週期管理非目前版本 |
| A70 | 1h | 版本復原 | 還原誤刪資料 | 列出並清除所有版本 | 空桶清單 | [S3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)、[XDELETE](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html)、[XS3VER](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html)、[XEMPTY](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html) | 生命週期管理非目前版本 |

- **S3VER** [AWS Docs 線上版（latest） · Retaining multiple versions of objects with S3 Versioning › Unversioned, versioning-enabled, and versioning-suspended buckets ／ Using S3 Versioning with S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
- **XDELETE** [AWS 線上版 · Deleting object versions from a versioning-enabled bucket › Delete request use cases ／ To delete object versions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html)
- **XS3VER** [AWS 線上版 · Retrieving object versions from a versioning-enabled bucket › GET versionId 段，比對最新版本與指定版本的內容](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html)
- **XEMPTY** [AWS 線上版 · Emptying a general purpose bucket › 首兩段（versions、delete markers）](https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html)

## A71 起 · 區塊儲存

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A71 | 1h | 區塊儲存 | 安全掛載資料卷 | 確認實例 AZ | 區域配對 | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)、[XATTACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[XDETACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html) | NVMe 命名避免誤選磁碟 |
| A72 | 1h | 區塊儲存 | 安全掛載資料卷 | 建立同區空卷 | 容量類型 | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)、[XATTACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[XDETACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html) | NVMe 命名避免誤選磁碟 |
| A73 | 1h | 區塊儲存 | 安全掛載資料卷 | 掛載至實例並辨識裝置 | 序號與 lsblk 對照 | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)、[XATTACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[XDETACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html) | NVMe 命名避免誤選磁碟 |
| A74 | 1h | 區塊儲存 | 安全掛載資料卷 | 僅對新空卷建立檔案系統並寫入 | 測試檔讀回 | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)、[XATTACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[XDETACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html) | NVMe 命名避免誤選磁碟 |
| A75 | 1h | 區塊儲存 | 安全掛載資料卷 | 卸載分離清理 | 無殘卷 | [EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)、[XATTACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)、[XDETACH](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html) | NVMe 命名避免誤選磁碟 |

- **EBS** [AWS Docs 線上版（latest） · Make an Amazon EBS volume available for use › Format and mount an attached volume ／ Automatically mount an attached volume after reboot](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html)
- **XATTACH** [AWS 線上版 · Attach an Amazon EBS volume to an Amazon EC2 instance › 同 AZ 限制、Attach volume 操作段](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)
- **XDETACH** [AWS 線上版 · Detach an Amazon EBS volume from an Amazon EC2 instance › Unmount and detach a volume](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html)

## A76 起 · 快照

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A76 | 1h | 快照 | 驗證可還原性 | 寫入校驗檔並停止寫入 | 一致性措施 | [SNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html)、[XSNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html)、[XEBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html) | EBS 加密與跨區複製 |
| A77 | 1h | 快照 | 驗證可還原性 | 建立快照 | 來源關聯 | [SNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html)、[XSNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html)、[XEBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html) | EBS 加密與跨區複製 |
| A78 | 1h | 快照 | 驗證可還原性 | 等待完成後建新卷 | 完成狀態 | [SNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html)、[XSNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html)、[XEBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html) | EBS 加密與跨區複製 |
| A79 | 1h | 快照 | 驗證可還原性 | 唯讀掛載比對 | 相同校驗值 | [SNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html)、[XSNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html)、[XEBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html) | EBS 加密與跨區複製 |
| A80 | 1h | 快照 | 驗證可還原性 | 清理卷與快照 | 清理清單 | [SNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html)、[XSNAP](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html)、[XEBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html) | EBS 加密與跨區複製 |

- **SNAP** [AWS Docs 線上版（latest） · Create Amazon EBS snapshots › Snapshot encryption ／ Considerations for creating snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html)
- **XSNAP** [AWS 線上版 · Create a snapshot of an EBS volume › Snapshots → Create snapshot，核對來源 Volume](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html)
- **XEBS** [AWS 線上版 · Replace an Amazon EBS volume using a snapshot › Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html)

## A81 起 · ALB

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A81 | 1h | ALB | 分流 HTTP 請求 | 畫兩區內部 ALB | 子網與 SG 圖 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)、[XPATHRULE](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html) | Host 規則支援多站台 |
| A82 | 1h | ALB | 分流 HTTP 請求 | 設定目標群組草案 | 協定端口 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)、[XPATHRULE](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html) | Host 規則支援多站台 |
| A83 | 1h | ALB | 分流 HTTP 請求 | 定義監聽器 | 預設行為 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)、[XPATHRULE](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html) | Host 規則支援多站台 |
| A84 | 1h | ALB | 分流 HTTP 請求 | 加路徑規則 | 優先序 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)、[XPATHRULE](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html) | Host 規則支援多站台 |
| A85 | 1h | ALB | 分流 HTTP 請求 | 用三個 URL 推演分流 | 命中結果表 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)、[XPATHRULE](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html) | Host 規則支援多站台 |

- **ALB** [AWS Docs 線上版（latest） · Create an Application Load Balancer › Create the load balancer ／ Test the load balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html)
- **XPATHRULE** [AWS 線上版 · Condition types for listener rules › Path conditions](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html)

## A86 起 · 健康檢查

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A86 | 1h | 健康檢查 | 修復目標離線 | 本機建立健康端點 | 200 回應 | [HEALTH](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) | 目標狀態原因碼辨識逾時 |
| A87 | 1h | 健康檢查 | 修復目標離線 | 設檢查路徑與成功碼 | 探測設定 | [HEALTH](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) | 目標狀態原因碼辨識逾時 |
| A88 | 1h | 健康檢查 | 修復目標離線 | 製造 404 | 失敗存取紀錄 | [HEALTH](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) | 目標狀態原因碼辨識逾時 |
| A89 | 1h | 健康檢查 | 修復目標離線 | 比對失敗門檻 | 估算判離時間 | [HEALTH](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) | 目標狀態原因碼辨識逾時 |
| A90 | 1h | 健康檢查 | 修復目標離線 | 修正後連續探測 | 連續成功時間線 | [HEALTH](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html) | 目標狀態原因碼辨識逾時 |

- **HEALTH** [AWS Docs 線上版（latest） · Health checks for Application Load Balancer target groups › Health check settings ／ Target health status ／ Health check reason codes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)

## A91 起 · ASG

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A91 | 1h | ASG | 維持服務容量 | 草擬啟動範本 | 版本與映像 | [ASG](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html)、[XREFRESH](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html) | Instance refresh 控制更新批次 |
| A92 | 1h | ASG | 維持服務容量 | 選跨區子網 | 兩區配置 | [ASG](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html)、[XREFRESH](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html) | Instance refresh 控制更新批次 |
| A93 | 1h | ASG | 維持服務容量 | 設定最小期望最大值 | 容量不等式 | [ASG](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html)、[XREFRESH](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html) | Instance refresh 控制更新批次 |
| A94 | 1h | ASG | 維持服務容量 | 模擬一台失效 | 替換狀態圖 | [ASG](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html)、[XREFRESH](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html) | Instance refresh 控制更新批次 |
| A95 | 1h | ASG | 維持服務容量 | 規劃更新回滾 | 回復版本及條件 | [ASG](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html)、[XREFRESH](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html) | Instance refresh 控制更新批次 |

- **ASG** [AWS Docs 線上版（latest） · Tutorial: Create your first Auto Scaling group › Step 1–4、6（範本、群組、驗證、終止、清除）](https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html)
- **XREFRESH** [AWS 線上版 · Undo changes with a manual or auto rollback › Manually start a rollback ／ Start an instance refresh with auto rollback](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html)

## A96 起 · 動態擴縮

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A96 | 1h | 動態擴縮 | 避免容量震盪 | 選利用率指標 | 指標隨容量變化理由 | [SCALE](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html) | Step scaling 比較尖峰反應 |
| A97 | 1h | 動態擴縮 | 避免容量震盪 | 定義目標追蹤 | 政策草案 | [SCALE](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html) | Step scaling 比較尖峰反應 |
| A98 | 1h | 動態擴縮 | 避免容量震盪 | 用負載序列推估需求 | 逐時容量表 | [SCALE](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html) | Step scaling 比較尖峰反應 |
| A99 | 1h | 動態擴縮 | 避免容量震盪 | 加入暖機時間 | 暖機中判定 | [SCALE](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html) | Step scaling 比較尖峰反應 |
| A100 | 1h | 動態擴縮 | 避免容量震盪 | 測算達上限情境 | 飽和告警條件 | [SCALE](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html) | Step scaling 比較尖峰反應 |

- **SCALE** [AWS Docs 線上版（latest） · Target tracking scaling policies for Amazon EC2 Auto Scaling › Choose metrics ／ Define target value ／ Define instance warmup time](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

## A101 起 · RDS

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A101 | 1h | RDS | 隔離資料庫 | 設計 DB subnet group | 兩區私網圖 | [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html)、[XRDSNET](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html) | RDS Proxy 管理連線 |
| A102 | 1h | RDS | 隔離資料庫 | 限定應用群組連線 | 來源規則 | [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html)、[XRDSNET](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html) | RDS Proxy 管理連線 |
| A103 | 1h | RDS | 隔離資料庫 | 選引擎與埠 | 連線字串遮罩 | [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html)、[XRDSNET](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html) | RDS Proxy 管理連線 |
| A104 | 1h | RDS | 隔離資料庫 | 用本機資料庫測連線 | 查詢結果 | [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html)、[XRDSNET](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html) | RDS Proxy 管理連線 |
| A105 | 1h | RDS | 隔離資料庫 | 比較認證與網路錯誤 | 錯誤分層表 | [RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html)、[XRDSNET](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html) | RDS Proxy 管理連線 |

- **RDS** [AWS Docs 線上版（latest） · Creating and connecting to a MySQL DB instance › Create a MySQL DB instance ／ Connect to a MySQL DB instance ／ Delete the EC2 instance and DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html)
- **XRDSNET** [AWS 線上版 · Working with a DB instance in a VPC › Working with DB subnet groups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html)

## A106 起 · 資料庫復原

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A106 | 1h | 資料庫復原 | 選擇可復原時間點 | 設定備份保留方案 | 保留天數依據 | [RDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)、[XKEEP](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)、[XRDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | 手動快照保留規則 |
| A107 | 1h | 資料庫復原 | 選擇可復原時間點 | 列誤寫時間線 | UTC 時刻 | [RDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)、[XKEEP](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)、[XRDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | 手動快照保留規則 |
| A108 | 1h | 資料庫復原 | 選擇可復原時間點 | 選 PITR 時刻 | 可復原範圍 | [RDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)、[XKEEP](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)、[XRDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | 手動快照保留規則 |
| A109 | 1h | 資料庫復原 | 選擇可復原時間點 | 草擬還原至新實例指令 | 不同實例名稱 | [RDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)、[XKEEP](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)、[XRDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | 手動快照保留規則 |
| A110 | 1h | 資料庫復原 | 選擇可復原時間點 | 設計切換與回退測試 | 筆數與端點核對表 | [RDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)、[XKEEP](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)、[XRDSBACK](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | 手動快照保留規則 |

- **RDSBACK** [AWS Docs 線上版（latest） · Restoring a DB instance to a specified time for Amazon RDS › To restore a DB instance to a specified time ／ restore-db-instance-to-point-in-time](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)
- **XKEEP** [AWS 線上版 · Backup retention period › 首兩段（建立預設值、保留天數範圍）](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)
- **XRDSBACK** [AWS 線上版 · Introduction to backups › Backup storage、Free backup storage allowance，還原演練後查核備份儲存費](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html)

## A111 起 · DNS

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A111 | 1h | DNS | 診斷委派異常 | 選公開測試網域查 NS | 委派清單 | [DNS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html)、[XDIG](https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility) | 負快取估計修復延遲 |
| A112 | 1h | DNS | 診斷委派異常 | 向權威端查 A | 權威旗標 | [DNS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html)、[XDIG](https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility) | 負快取估計修復延遲 |
| A113 | 1h | DNS | 診斷委派異常 | 查 CNAME 鏈 | 最終位址 | [DNS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html)、[XDIG](https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility) | 負快取估計修復延遲 |
| A114 | 1h | DNS | 診斷委派異常 | 對照遞迴 TTL | 快取倒數 | [DNS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html)、[XDIG](https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility) | 負快取估計修復延遲 |
| A115 | 1h | DNS | 診斷委派異常 | 查不存在名稱 | NXDOMAIN 回應 | [DNS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html)、[XDIG](https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility) | 負快取估計修復延遲 |

- **DNS** [AWS Docs 線上版（latest） · How internet traffic is routed to your website or web application › How Amazon Route 53 routes traffic for your domain](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html)
- **XDIG** [Manual Pages — BIND 9 9.20.32 documentation › dig - DNS lookup utility ／ Query Options](https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility)

## A116 起 · Route 53

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| A116 | 1h | Route 53 | 規劃安全切流 | 草擬託管區記錄 | 名稱與類型 | [R53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html)、[XALIAS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)、[XWEIGHT](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html) | Failover 政策比較主備 |
| A117 | 1h | Route 53 | 規劃安全切流 | 為 ALB 選 Alias | 根域適用理由 | [R53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html)、[XALIAS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)、[XWEIGHT](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html) | Failover 政策比較主備 |
| A118 | 1h | Route 53 | 規劃安全切流 | 設定加權分流案例 | 比例與快取限制 | [R53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html)、[XALIAS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)、[XWEIGHT](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html) | Failover 政策比較主備 |
| A119 | 1h | Route 53 | 規劃安全切流 | 模擬健康失敗 | 可用目標 | [R53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html)、[XALIAS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)、[XWEIGHT](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html) | Failover 政策比較主備 |
| A120 | 1h | Route 53 | 規劃安全切流 | 列回切檢查 | 權威與客戶端複驗 | [R53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html)、[XALIAS](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)、[XWEIGHT](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html) | Failover 政策比較主備 |

- **R53** [AWS Docs 線上版（latest） · Creating records by using the Amazon Route 53 console › 建立記錄步驟及 GetChange 傳播驗證註記](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html)
- **XALIAS** [AWS 線上版 · Choosing between alias and non-alias records › Comparison of alias and CNAME records](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)
- **XWEIGHT** [AWS 線上版 · Weighted routing › Health checks and weighted routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html)

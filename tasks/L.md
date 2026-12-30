# Linux · 80h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## L01 起 · Ubuntu VM

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L01 | 1h | Ubuntu VM | 建立可重建環境 | 確認主機與虛擬化支援，建 VM 掛 ISO、安裝 Ubuntu、登入、重啟及正常關機 | 依文件獨立重建，附去識別 VM 設定、hostnamectl 與 /etc/os-release，解釋主機、VM、OS 關係 | [vm](https://ubuntu.com/os/docs/latest/tutorial/install-ubuntu/install-ubuntu-server/) | 平台快照手冊理解回復限制（機型待確認） |

- **vm** [Ubuntu OS latest · Install Ubuntu Server › System requirements ／ Download the server ISO ／ Using the installer（虛擬化平台待確認）](https://ubuntu.com/os/docs/latest/tutorial/install-ubuntu/install-ubuntu-server/)

## L02 起 · SSH

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L02 | 1h | SSH | 建立並診斷遠端連線 | 安裝 OpenSSH server，從主機連 VM，再改用未監聽埠試連並修正 | 以詳細連線訊息定位失敗埠，附成功登入後的 whoami | [ssh](https://documentation.ubuntu.com/server/how-to/security/openssh-server/) | SSH keys 比較密碼與金鑰 |

- **ssh** [Ubuntu Server 線上版 · OpenSSH server › Install OpenSSH ／ Configure OpenSSH ／ SSH keys](https://documentation.ubuntu.com/server/how-to/security/openssh-server/)

## L03 起 · Git

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L03 | 1h | Git | 保存實作證據 | 在個人練習庫 clone、建 branch、commit 脫敏筆記、push 並開 PR | 提交 PR 連結及 diff，說明每個變動與審查範圍 | [flow](https://docs.github.com/en/get-started/using-github/github-flow)、[clone](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository)、[push](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository) | Address review comments 練習回應意見 |

- **flow** [GitHub Docs 線上版 · GitHub flow › Create a branch ／ Make changes ／ Create a pull request](https://docs.github.com/en/get-started/using-github/github-flow)
- **clone** [GitHub Docs 線上版 · Cloning a repository › Cloning a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository)
- **push** [GitHub Docs 線上版 · Pushing commits to a remote repository › About git push](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository)

## L04 起 · 檔案系統

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L04 | 1h | 檔案系統 | 定位與整理檔案 | 用 ls、cd 巡覽練習樹，find 指定副檔名，再 cp、mv 到分類目錄 | 列出操作前後相對路徑，指出何者保留原件 | [find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html)、[cp](https://manpages.ubuntu.com/manpages/noble/en/man1/cp.1.html)、[mv](https://manpages.ubuntu.com/manpages/noble/en/man1/mv.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man cp 比較遞迴與保留屬性 |

- **find** [Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html)
- **cp** [Ubuntu 24.04 LTS · cp(1) › SYNOPSIS ／ DESCRIPTION](https://manpages.ubuntu.com/manpages/noble/en/man1/cp.1.html)
- **mv** [Ubuntu 24.04 LTS · mv(1) › SYNOPSIS ／ DESCRIPTION](https://manpages.ubuntu.com/manpages/noble/en/man1/mv.1.html)
- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## L05 起 · 管線

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L05 | 1h | 管線 | 從日誌統計錯誤 | 造混合日誌，以 grep 接 wc -l 並重導向報告 | 用手算對照有錯與零錯兩組結果，說明覆寫風險 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)、[grep](https://manpages.ubuntu.com/manpages/noble/en/man1/grep.1.html)、[wc](https://manpages.ubuntu.com/manpages/noble/en/man1/wc.1.html) | man awk 依欄位分類 |

- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)
- **grep** [Ubuntu 24.04 LTS · grep(1) › Matching Control ／ REGULAR EXPRESSIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/grep.1.html)
- **wc** [Ubuntu 24.04 LTS · wc(1) › DESCRIPTION · --lines](https://manpages.ubuntu.com/manpages/noble/en/man1/wc.1.html)

## L06 起 · 權限

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L06 | 1h | 權限 | 管理檔案存取 | 用 useradd 建測試帳號，以 chmod 重現拒讀，chown 修復後重試 | 同帳號由拒讀變可讀，附 ls -l 差異並保持其他人無權 | [chmod](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)、[ua](https://manpages.ubuntu.com/manpages/noble/en/man8/useradd.8.html)、[own](https://manpages.ubuntu.com/manpages/noble/en/man1/chown.1.html) | man sudo 檢查執行身分 |

- **chmod** [Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)
- **ua** [Ubuntu 24.04 LTS · useradd(8) › DESCRIPTION ／ OPTIONS](https://manpages.ubuntu.com/manpages/noble/en/man8/useradd.8.html)
- **own** [Ubuntu 24.04 LTS · chown(1) › DESCRIPTION ／ EXAMPLES](https://manpages.ubuntu.com/manpages/noble/en/man1/chown.1.html)

## L07 起 · 服務

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L07 | 1h | 服務 | 排除啟動失敗 | 讓測試 unit 指向不存在的程式，用 systemctl 與 journalctl 定位後修復並重啟 | 附失敗路徑、修正差異及成功狀態與輸出 | [ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html) | man journalctl 用 unit 縮小範圍 |

- **ctl** [Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)
- **log** [Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html)
- **unit** [Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)

## L08 起 · SSH 金鑰

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L08 | 1h | SSH 金鑰 | 保留主控台備援並驗證登入 | 在本機建立專用有密語金鑰 | 僅列出公鑰指紋與私鑰模式 | [ssh](https://documentation.ubuntu.com/server/how-to/security/openssh-server/) | man ssh_config 辨識多金鑰選擇 |
| L09 | 1h | SSH 金鑰 | 保留主控台備援並驗證登入 | 只部署公鑰至練習帳號 | 限制只用該金鑰時能登入 | [ssh](https://documentation.ubuntu.com/server/how-to/security/openssh-server/) | man ssh_config 辨識多金鑰選擇 |
| L10 | 1h | SSH 金鑰 | 保留主控台備援並驗證登入 | 移除該公鑰並測試撤銷 | 原金鑰被拒且主控台可用 | [ssh](https://documentation.ubuntu.com/server/how-to/security/openssh-server/) | man ssh_config 辨識多金鑰選擇 |

- **ssh** [Ubuntu Server 線上版 · OpenSSH server › Install OpenSSH ／ Configure OpenSSH ／ SSH keys](https://documentation.ubuntu.com/server/how-to/security/openssh-server/)

## L11 起 · 群組

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L11 | 1h | 群組 | 管理測試帳號生命週期 | 列出本機練習帳號 | 列 UID 與家目錄 | [users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man id 辨別主要與附加群組 |
| L12 | 1h | 群組 | 管理測試帳號生命週期 | 新建兩個練習使用者 | 兩人 UID 不重複 | [users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man id 辨別主要與附加群組 |
| L13 | 1h | 群組 | 管理測試帳號生命週期 | 建立專案群組並只加入一人 | getent 僅列指定成員 | [users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man id 辨別主要與附加群組 |
| L14 | 1h | 群組 | 管理測試帳號生命週期 | 重登入後比較兩人身分 | id 顯示群組差異 | [users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man id 辨別主要與附加群組 |
| L15 | 1h | 群組 | 管理測試帳號生命週期 | 移除臨時成員與空群組 | 再登入後群組查詢無結果 | [users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man id 辨別主要與附加群組 |

- **users** [Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group](https://documentation.ubuntu.com/server/how-to/security/user-management/)

## L16 起 · 模式位元

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L16 | 1h | 模式位元 | 隔離共用目錄 | 建群組可讀目錄與檔案 | 成員可讀外人被拒 | [chmod](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)、[users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man umask 理解預設模式 |
| L17 | 1h | 模式位元 | 隔離共用目錄 | 移除目錄群組搜尋位元 | 能列檔名卻不能開檔 | [chmod](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)、[users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man umask 理解預設模式 |
| L18 | 1h | 模式位元 | 隔離共用目錄 | 恢復搜尋但禁止列目錄 | 已知路徑可讀但 ls 失敗 | [chmod](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)、[users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man umask 理解預設模式 |
| L19 | 1h | 模式位元 | 隔離共用目錄 | 改用數字模式還原 | 符號與數字模式結果相符 | [chmod](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)、[users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man umask 理解預設模式 |
| L20 | 1h | 模式位元 | 隔離共用目錄 | 對新子目錄加 setgid 並建立檔案 | 新檔繼承目錄群組 | [chmod](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)、[users](https://documentation.ubuntu.com/server/how-to/security/user-management/) | man umask 理解預設模式 |

- **chmod** [Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS](https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html)
- **users** [Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group](https://documentation.ubuntu.com/server/how-to/security/user-management/)

## L21 起 · 檔案搜尋

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L21 | 1h | 檔案搜尋 | 盤點混合資料樹 | 建立含空格及隱藏檔的樹 | 清單含隱藏檔 | [find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man xargs 比較 NUL 分隔 |
| L22 | 1h | 檔案搜尋 | 盤點混合資料樹 | 限制 find 深度 | 邊界層結果符合預測 | [find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man xargs 比較 NUL 分隔 |
| L23 | 1h | 檔案搜尋 | 盤點混合資料樹 | 按大小與類型交集篩選 | 資料夾與小檔被排除 | [find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man xargs 比較 NUL 分隔 |
| L24 | 1h | 檔案搜尋 | 盤點混合資料樹 | 排除快取子樹 | 排除前後只差快取內容 | [find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man xargs 比較 NUL 分隔 |
| L25 | 1h | 檔案搜尋 | 盤點混合資料樹 | 以 -exec 逐檔列出大小 | 空格檔名保留完整 | [find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man xargs 比較 NUL 分隔 |

- **find** [Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html)

## L26 起 · 排序彙總

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L26 | 1h | 排序彙總 | 找出高頻錯誤 | 造含重複代碼與延遲的表 | 列出預期筆數 | [sort](https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man uniq 理解相鄰重複 |
| L27 | 1h | 排序彙總 | 找出高頻錯誤 | 按延遲數值排序 | 10 排在 2 之後 | [sort](https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man uniq 理解相鄰重複 |
| L28 | 1h | 排序彙總 | 找出高頻錯誤 | 用第二鍵解決同值 | 同值順序可重現 | [sort](https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man uniq 理解相鄰重複 |
| L29 | 1h | 排序彙總 | 找出高頻錯誤 | 按代碼排序後 uniq -c | 次數總和等於輸入數 | [sort](https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man uniq 理解相鄰重複 |
| L30 | 1h | 排序彙總 | 找出高頻錯誤 | 倒排輸出前三名 | 以手算驗證前三名與同分規則 | [sort](https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man uniq 理解相鄰重複 |

- **sort** [Ubuntu 24.04 LTS · sort(1) › DESCRIPTION · --key ／ --numeric-sort ／ --reverse](https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html)
- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## L31 起 · 套件

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L31 | 1h | 套件 | 追蹤工具安裝來源 | 記下尚未安裝的 tree 候選版本 | 列出來源與版本 | [apt](https://documentation.ubuntu.com/server/how-to/software/package-management/) | man apt-cache 解讀相依性 |
| L32 | 1h | 套件 | 追蹤工具安裝來源 | 更新 APT 索引再查 | 指出候選是否改變 | [apt](https://documentation.ubuntu.com/server/how-to/software/package-management/) | man apt-cache 解讀相依性 |
| L33 | 1h | 套件 | 追蹤工具安裝來源 | 安裝 tree | 指令輸出與已裝版本吻合 | [apt](https://documentation.ubuntu.com/server/how-to/software/package-management/) | man apt-cache 解讀相依性 |
| L34 | 1h | 套件 | 追蹤工具安裝來源 | 用 dpkg 列檔並反查路徑 | 執行檔可回溯至套件 | [apt](https://documentation.ubuntu.com/server/how-to/software/package-management/) | man apt-cache 解讀相依性 |
| L35 | 1h | 套件 | 追蹤工具安裝來源 | 移除本次新增的 tree | 已裝清單不再含該套件 | [apt](https://documentation.ubuntu.com/server/how-to/software/package-management/) | man apt-cache 解讀相依性 |

- **apt** [Ubuntu Server 線上版 · Install and manage packages › Update the package index ／ Install a package ／ Remove a package ／ dpkg](https://documentation.ubuntu.com/server/how-to/software/package-management/)

## L36 起 · 程序快照

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L36 | 1h | 程序快照 | 辨別父子程序與資源 | 啟動限時 sleep 並記 PID | 背景 PID 與命令相符 | [ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man top 比較瞬時與持續取樣 |
| L37 | 1h | 程序快照 | 辨別父子程序與資源 | 查 PID 與 PPID | 上層對應啟動 shell | [ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man top 比較瞬時與持續取樣 |
| L38 | 1h | 程序快照 | 辨別父子程序與資源 | 自訂 ps 欄位 | 說明 STAT 與經過時間 | [ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man top 比較瞬時與持續取樣 |
| L39 | 1h | 程序快照 | 辨別父子程序與資源 | 依 RSS 排序 | 列前三筆及 RSS 單位 | [ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man top 比較瞬時與持續取樣 |
| L40 | 1h | 程序快照 | 辨別父子程序與資源 | 在 sleep 到期後重查 | 原程序已離開快照 | [ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man top 比較瞬時與持續取樣 |

- **ps** [Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)
- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## L41 起 · 訊號

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L41 | 1h | 訊號 | 控制自建背景工作 | 建立可捕捉 TERM 的限時子程序 | 啟動日誌帶正確 PID | [kill](https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html)、[ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | Bash trap 理解收尾 |
| L42 | 1h | 訊號 | 控制自建背景工作 | 用訊號 0 檢查 PID | 檢查不改變運行狀態 | [kill](https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html)、[ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | Bash trap 理解收尾 |
| L43 | 1h | 訊號 | 控制自建背景工作 | 送 STOP 後觀察 | ps 顯示停止 | [kill](https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html)、[ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | Bash trap 理解收尾 |
| L44 | 1h | 訊號 | 控制自建背景工作 | 送 CONT 後觀察 | 心跳恢復 | [kill](https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html)、[ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | Bash trap 理解收尾 |
| L45 | 1h | 訊號 | 控制自建背景工作 | 送 TERM 並等待退出 | 留下清理訊息及退出碼 | [kill](https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html)、[ps](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)、[bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | Bash trap 理解收尾 |

- **kill** [Ubuntu 24.04 LTS · kill(1) › DESCRIPTION ／ OPTIONS ／ EXAMPLES](https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html)
- **ps** [Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES](https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html)
- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## L46 起 · 服務狀態

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L46 | 1h | 服務狀態 | 分辨執行與開機設定 | 在可拋棄 VM 建練習服務並 reload | unit 可被查到 | [ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man systemd.unit 理解安裝目標 |
| L47 | 1h | 服務狀態 | 分辨執行與開機設定 | 手動啟動 | active 且有主 PID | [ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man systemd.unit 理解安裝目標 |
| L48 | 1h | 服務狀態 | 分辨執行與開機設定 | 設為 enabled 再停止 | enabled 同時 inactive | [ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man systemd.unit 理解安裝目標 |
| L49 | 1h | 服務狀態 | 分辨執行與開機設定 | 重新開機驗證 | 新開機日誌顯示自啟 | [ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man systemd.unit 理解安裝目標 |
| L50 | 1h | 服務狀態 | 分辨執行與開機設定 | 停用並立即停止 | 兩項查詢均顯示停用或停止 | [ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man systemd.unit 理解安裝目標 |

- **ctl** [Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)
- **unit** [Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)
- **log** [Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html)

## L51 起 · 服務設計

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L51 | 1h | 服務設計 | 控制啟動與失敗行為 | 製作寫入標記的 oneshot | 標記存在且程序結束 | [unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html) | man systemd.unit 查啟動頻率限制 |
| L52 | 1h | 服務設計 | 控制啟動與失敗行為 | 加入 RemainAfterExit | 狀態顯示 active (exited) | [unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html) | man systemd.unit 查啟動頻率限制 |
| L53 | 1h | 服務設計 | 控制啟動與失敗行為 | 加入失敗的 ExecStartPre | 主操作未執行 | [unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html) | man systemd.unit 查啟動頻率限制 |
| L54 | 1h | 服務設計 | 控制啟動與失敗行為 | 恢復前置檢查 | 重新啟動產生新標記 | [unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html) | man systemd.unit 查啟動頻率限制 |
| L55 | 1h | 服務設計 | 控制啟動與失敗行為 | 另建限次重試的長駐測試服務並觸發一次異常退出 | 記錄重啟次數與新 PID 並停止服務 | [unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html) | man systemd.unit 查啟動頻率限制 |

- **unit** [Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)
- **ctl** [Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)

## L56 起 · 日誌時間線

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L56 | 1h | 日誌時間線 | 縮小事件範圍 | 用 logger 寫入唯一標記 | 搜尋只命中指定標記 | [log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man logger 練習優先級 |
| L57 | 1h | 日誌時間線 | 縮小事件範圍 | 只查當次開機 | 附 boot ID 對照 | [log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man logger 練習優先級 |
| L58 | 1h | 日誌時間線 | 縮小事件範圍 | 按練習 unit 篩選 | 無其他服務混入 | [log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man logger 練習優先級 |
| L59 | 1h | 日誌時間線 | 縮小事件範圍 | 限定起訖時間與優先級 | 列出保留與排除的事件 | [log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man logger 練習優先級 |
| L60 | 1h | 日誌時間線 | 縮小事件範圍 | 輸出脫敏 JSON 摘要 | 時間與訊息可還原順序 | [log](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html) | man logger 練習優先級 |

- **log** [Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html)

## L61 起 · 排程

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L61 | 1h | 排程 | 觸發可追蹤工作 | 建立寫時間戳的 oneshot | 手動執行只新增一列 | [timer](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html) | man systemd.time 查時間語法 |
| L62 | 1h | 排程 | 觸發可追蹤工作 | 配對 OnActiveSec 計時器 | 計時器觸發同名服務 | [timer](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html) | man systemd.time 查時間語法 |
| L63 | 1h | 排程 | 觸發可追蹤工作 | 查 list-timers | 列出上次與下次時間 | [timer](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html) | man systemd.time 查時間語法 |
| L64 | 1h | 排程 | 觸發可追蹤工作 | 加入 OnUnitActiveSec 觀察兩次 | 以兩筆時間差解釋精度 | [timer](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html) | man systemd.time 查時間語法 |
| L65 | 1h | 排程 | 觸發可追蹤工作 | 停用並清掉練習 unit | 不再出現下一次排程 | [timer](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html)、[ctl](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)、[unit](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html) | man systemd.time 查時間語法 |

- **timer** [Ubuntu 24.04 LTS · systemd.timer(5) › OPTIONS · OnActiveSec= ／ OnUnitActiveSec= ／ AccuracySec=](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html)
- **ctl** [Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands](https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html)
- **unit** [Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=](https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html)

## L66 起 · 磁碟空間

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L66 | 1h | 磁碟空間 | 定位容量與 inode 消耗 | 記錄練習目錄所在 df 基線 | 標明磁區與單位 | [du](https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html)、[find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man df 查檔案系統口徑 |
| L67 | 1h | 磁碟空間 | 定位容量與 inode 消耗 | 建立小型稀疏檔比較 du | 比較實佔與表觀容量 | [du](https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html)、[find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man df 查檔案系統口徑 |
| L68 | 1h | 磁碟空間 | 定位容量與 inode 消耗 | 按深度列目錄大小 | 找出最大子樹 | [du](https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html)、[find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man df 查檔案系統口徑 |
| L69 | 1h | 磁碟空間 | 定位容量與 inode 消耗 | 建立一百個空檔並統計 inode | inode 增量與檔數相符 | [du](https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html)、[find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man df 查檔案系統口徑 |
| L70 | 1h | 磁碟空間 | 定位容量與 inode 消耗 | 移除測試集重測 | 解釋 df 與 du 範圍差異 | [du](https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html)、[find](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html) | man df 查檔案系統口徑 |

- **du** [Ubuntu 24.04 LTS · du(1) › DESCRIPTION · --apparent-size ／ --max-depth ／ --inodes](https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html)
- **find** [Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html)

## L71 起 · 掛載

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L71 | 1h | 掛載 | 辨識掛載遮蔽與唯讀狀態 | 建含標記的空間及獨立掛載點 | 列出原始路徑及內容 | [mnt](https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html) | man findmnt 辨識掛載來源 |
| L72 | 1h | 掛載 | 辨識掛載遮蔽與唯讀狀態 | 掛小型限額 tmpfs | findmnt 顯示限額與類型 | [mnt](https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html) | man findmnt 辨識掛載來源 |
| L73 | 1h | 掛載 | 辨識掛載遮蔽與唯讀狀態 | 在掛載內寫測試檔 | 新檔可讀且底層標記被遮蔽 | [mnt](https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html) | man findmnt 辨識掛載來源 |
| L74 | 1h | 掛載 | 辨識掛載遮蔽與唯讀狀態 | 重新掛成唯讀並試寫 | 寫入被拒但讀取成功 | [mnt](https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html) | man findmnt 辨識掛載來源 |
| L75 | 1h | 掛載 | 辨識掛載遮蔽與唯讀狀態 | 卸載並重查原標記 | 原標記重現且掛載已解除 | [mnt](https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html) | man findmnt 辨識掛載來源 |

- **mnt** [Ubuntu 24.04 LTS · mount(8) › Indicating the device and filesystem ／ FILESYSTEM-INDEPENDENT MOUNT OPTIONS](https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html)

## L76 起 · 備份演練

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| L76 | 1h | 備份演練 | 確認資料可復原 | 以相對路徑封存練習樹 | 封存檔位於來源樹外 | [tar](https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html) | man diff 理解遞迴比對 |
| L77 | 1h | 備份演練 | 確認資料可復原 | 列清單檢查內容 | 無絕對或向上路徑 | [tar](https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html) | man diff 理解遞迴比對 |
| L78 | 1h | 備份演練 | 確認資料可復原 | 在空目錄還原單檔 | 單檔內容相同 | [tar](https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html) | man diff 理解遞迴比對 |
| L79 | 1h | 備份演練 | 確認資料可復原 | 完整還原並比對 | diff 無差異且權限符合預期 | [tar](https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html) | man diff 理解遞迴比對 |
| L80 | 1h | 備份演練 | 確認資料可復原 | 另造損壞副本驗證失敗 | 損壞副本回報非零且原件仍能解壓 | [tar](https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html) | man diff 理解遞迴比對 |

- **tar** [Ubuntu 24.04 LTS · tar(1) › Operation mode ／ Local file selection](https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html)

window.DATA={
  "stages": [
    {
      "id": "L",
      "name": "Linux",
      "hours": 80
    },
    {
      "id": "N",
      "name": "網路",
      "hours": 70
    },
    {
      "id": "A",
      "name": "AWS",
      "hours": 120
    },
    {
      "id": "T",
      "name": "自動化",
      "hours": 90
    },
    {
      "id": "C",
      "name": "容器",
      "hours": 25
    },
    {
      "id": "M",
      "name": "監控資安",
      "hours": 45
    },
    {
      "id": "S",
      "name": "SAA",
      "hours": 70
    },
    {
      "id": "J",
      "name": "求職",
      "hours": 40
    }
  ],
  "tasks": [
    {
      "id": "L01",
      "stage": "L",
      "topic": "Ubuntu VM",
      "goal": "建立可重建環境",
      "action": "確認主機與虛擬化支援，建 VM 掛 ISO、安裝 Ubuntu、登入、重啟及正常關機",
      "proof": "依文件獨立重建，附去識別 VM 設定、hostnamectl 與 /etc/os-release，解釋主機、VM、OS 關係",
      "reading": "平台快照手冊理解回復限制（機型待確認）",
      "refs": [
        {
          "key": "vm",
          "label": "Ubuntu OS latest · Install Ubuntu Server › System requirements ／ Download the server ISO ／ Using the installer（虛擬化平台待確認）",
          "url": "https://ubuntu.com/os/docs/latest/tutorial/install-ubuntu/install-ubuntu-server/"
        }
      ]
    },
    {
      "id": "L02",
      "stage": "L",
      "topic": "SSH",
      "goal": "建立並診斷遠端連線",
      "action": "安裝 OpenSSH server，從主機連 VM，再改用未監聽埠試連並修正",
      "proof": "以詳細連線訊息定位失敗埠，附成功登入後的 whoami",
      "reading": "SSH keys 比較密碼與金鑰",
      "refs": [
        {
          "key": "ssh",
          "label": "Ubuntu Server 線上版 · OpenSSH server › Install OpenSSH ／ Configure OpenSSH ／ SSH keys",
          "url": "https://documentation.ubuntu.com/server/how-to/security/openssh-server/"
        }
      ]
    },
    {
      "id": "L03",
      "stage": "L",
      "topic": "Git",
      "goal": "保存實作證據",
      "action": "在個人練習庫 clone、建 branch、commit 脫敏筆記、push 並開 PR",
      "proof": "提交 PR 連結及 diff，說明每個變動與審查範圍",
      "reading": "Address review comments 練習回應意見",
      "refs": [
        {
          "key": "flow",
          "label": "GitHub Docs 線上版 · GitHub flow › Create a branch ／ Make changes ／ Create a pull request",
          "url": "https://docs.github.com/en/get-started/using-github/github-flow"
        },
        {
          "key": "clone",
          "label": "GitHub Docs 線上版 · Cloning a repository › Cloning a repository",
          "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository"
        },
        {
          "key": "push",
          "label": "GitHub Docs 線上版 · Pushing commits to a remote repository › About git push",
          "url": "https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository"
        }
      ]
    },
    {
      "id": "L04",
      "stage": "L",
      "topic": "檔案系統",
      "goal": "定位與整理檔案",
      "action": "用 ls、cd 巡覽練習樹，find 指定副檔名，再 cp、mv 到分類目錄",
      "proof": "列出操作前後相對路徑，指出何者保留原件",
      "reading": "man cp 比較遞迴與保留屬性",
      "refs": [
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        },
        {
          "key": "cp",
          "label": "Ubuntu 24.04 LTS · cp(1) › SYNOPSIS ／ DESCRIPTION",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/cp.1.html"
        },
        {
          "key": "mv",
          "label": "Ubuntu 24.04 LTS · mv(1) › SYNOPSIS ／ DESCRIPTION",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/mv.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L05",
      "stage": "L",
      "topic": "管線",
      "goal": "從日誌統計錯誤",
      "action": "造混合日誌，以 grep 接 wc -l 並重導向報告",
      "proof": "用手算對照有錯與零錯兩組結果，說明覆寫風險",
      "reading": "man awk 依欄位分類",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        },
        {
          "key": "grep",
          "label": "Ubuntu 24.04 LTS · grep(1) › Matching Control ／ REGULAR EXPRESSIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/grep.1.html"
        },
        {
          "key": "wc",
          "label": "Ubuntu 24.04 LTS · wc(1) › DESCRIPTION · --lines",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/wc.1.html"
        }
      ]
    },
    {
      "id": "L06",
      "stage": "L",
      "topic": "權限",
      "goal": "管理檔案存取",
      "action": "用 useradd 建測試帳號，以 chmod 重現拒讀，chown 修復後重試",
      "proof": "同帳號由拒讀變可讀，附 ls -l 差異並保持其他人無權",
      "reading": "man sudo 檢查執行身分",
      "refs": [
        {
          "key": "chmod",
          "label": "Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html"
        },
        {
          "key": "ua",
          "label": "Ubuntu 24.04 LTS · useradd(8) › DESCRIPTION ／ OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/useradd.8.html"
        },
        {
          "key": "own",
          "label": "Ubuntu 24.04 LTS · chown(1) › DESCRIPTION ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chown.1.html"
        }
      ]
    },
    {
      "id": "L07",
      "stage": "L",
      "topic": "服務",
      "goal": "排除啟動失敗",
      "action": "讓測試 unit 指向不存在的程式，用 systemctl 與 journalctl 定位後修復並重啟",
      "proof": "附失敗路徑、修正差異及成功狀態與輸出",
      "reading": "man journalctl 用 unit 縮小範圍",
      "refs": [
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        }
      ]
    },
    {
      "id": "L08",
      "stage": "L",
      "topic": "SSH 金鑰",
      "goal": "保留主控台備援並驗證登入",
      "action": "在本機建立專用有密語金鑰",
      "proof": "僅列出公鑰指紋與私鑰模式",
      "reading": "man ssh_config 辨識多金鑰選擇",
      "refs": [
        {
          "key": "ssh",
          "label": "Ubuntu Server 線上版 · OpenSSH server › Install OpenSSH ／ Configure OpenSSH ／ SSH keys",
          "url": "https://documentation.ubuntu.com/server/how-to/security/openssh-server/"
        }
      ]
    },
    {
      "id": "L09",
      "stage": "L",
      "topic": "SSH 金鑰",
      "goal": "保留主控台備援並驗證登入",
      "action": "只部署公鑰至練習帳號",
      "proof": "限制只用該金鑰時能登入",
      "reading": "man ssh_config 辨識多金鑰選擇",
      "refs": [
        {
          "key": "ssh",
          "label": "Ubuntu Server 線上版 · OpenSSH server › Install OpenSSH ／ Configure OpenSSH ／ SSH keys",
          "url": "https://documentation.ubuntu.com/server/how-to/security/openssh-server/"
        }
      ]
    },
    {
      "id": "L10",
      "stage": "L",
      "topic": "SSH 金鑰",
      "goal": "保留主控台備援並驗證登入",
      "action": "移除該公鑰並測試撤銷",
      "proof": "原金鑰被拒且主控台可用",
      "reading": "man ssh_config 辨識多金鑰選擇",
      "refs": [
        {
          "key": "ssh",
          "label": "Ubuntu Server 線上版 · OpenSSH server › Install OpenSSH ／ Configure OpenSSH ／ SSH keys",
          "url": "https://documentation.ubuntu.com/server/how-to/security/openssh-server/"
        }
      ]
    },
    {
      "id": "L11",
      "stage": "L",
      "topic": "群組",
      "goal": "管理測試帳號生命週期",
      "action": "列出本機練習帳號",
      "proof": "列 UID 與家目錄",
      "reading": "man id 辨別主要與附加群組",
      "refs": [
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L12",
      "stage": "L",
      "topic": "群組",
      "goal": "管理測試帳號生命週期",
      "action": "新建兩個練習使用者",
      "proof": "兩人 UID 不重複",
      "reading": "man id 辨別主要與附加群組",
      "refs": [
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L13",
      "stage": "L",
      "topic": "群組",
      "goal": "管理測試帳號生命週期",
      "action": "建立專案群組並只加入一人",
      "proof": "getent 僅列指定成員",
      "reading": "man id 辨別主要與附加群組",
      "refs": [
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L14",
      "stage": "L",
      "topic": "群組",
      "goal": "管理測試帳號生命週期",
      "action": "重登入後比較兩人身分",
      "proof": "id 顯示群組差異",
      "reading": "man id 辨別主要與附加群組",
      "refs": [
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L15",
      "stage": "L",
      "topic": "群組",
      "goal": "管理測試帳號生命週期",
      "action": "移除臨時成員與空群組",
      "proof": "再登入後群組查詢無結果",
      "reading": "man id 辨別主要與附加群組",
      "refs": [
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L16",
      "stage": "L",
      "topic": "模式位元",
      "goal": "隔離共用目錄",
      "action": "建群組可讀目錄與檔案",
      "proof": "成員可讀外人被拒",
      "reading": "man umask 理解預設模式",
      "refs": [
        {
          "key": "chmod",
          "label": "Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html"
        },
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L17",
      "stage": "L",
      "topic": "模式位元",
      "goal": "隔離共用目錄",
      "action": "移除目錄群組搜尋位元",
      "proof": "能列檔名卻不能開檔",
      "reading": "man umask 理解預設模式",
      "refs": [
        {
          "key": "chmod",
          "label": "Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html"
        },
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L18",
      "stage": "L",
      "topic": "模式位元",
      "goal": "隔離共用目錄",
      "action": "恢復搜尋但禁止列目錄",
      "proof": "已知路徑可讀但 ls 失敗",
      "reading": "man umask 理解預設模式",
      "refs": [
        {
          "key": "chmod",
          "label": "Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html"
        },
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L19",
      "stage": "L",
      "topic": "模式位元",
      "goal": "隔離共用目錄",
      "action": "改用數字模式還原",
      "proof": "符號與數字模式結果相符",
      "reading": "man umask 理解預設模式",
      "refs": [
        {
          "key": "chmod",
          "label": "Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html"
        },
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L20",
      "stage": "L",
      "topic": "模式位元",
      "goal": "隔離共用目錄",
      "action": "對新子目錄加 setgid 並建立檔案",
      "proof": "新檔繼承目錄群組",
      "reading": "man umask 理解預設模式",
      "refs": [
        {
          "key": "chmod",
          "label": "Ubuntu 24.04 LTS · chmod(1) › DESCRIPTION ／ SETUID AND SETGID BITS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/chmod.1.html"
        },
        {
          "key": "users",
          "label": "Ubuntu Server 線上版 · User management › Add a user ／ Add or delete a group ／ Add a user to a group",
          "url": "https://documentation.ubuntu.com/server/how-to/security/user-management/"
        }
      ]
    },
    {
      "id": "L21",
      "stage": "L",
      "topic": "檔案搜尋",
      "goal": "盤點混合資料樹",
      "action": "建立含空格及隱藏檔的樹",
      "proof": "清單含隱藏檔",
      "reading": "man xargs 比較 NUL 分隔",
      "refs": [
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L22",
      "stage": "L",
      "topic": "檔案搜尋",
      "goal": "盤點混合資料樹",
      "action": "限制 find 深度",
      "proof": "邊界層結果符合預測",
      "reading": "man xargs 比較 NUL 分隔",
      "refs": [
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L23",
      "stage": "L",
      "topic": "檔案搜尋",
      "goal": "盤點混合資料樹",
      "action": "按大小與類型交集篩選",
      "proof": "資料夾與小檔被排除",
      "reading": "man xargs 比較 NUL 分隔",
      "refs": [
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L24",
      "stage": "L",
      "topic": "檔案搜尋",
      "goal": "盤點混合資料樹",
      "action": "排除快取子樹",
      "proof": "排除前後只差快取內容",
      "reading": "man xargs 比較 NUL 分隔",
      "refs": [
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L25",
      "stage": "L",
      "topic": "檔案搜尋",
      "goal": "盤點混合資料樹",
      "action": "以 -exec 逐檔列出大小",
      "proof": "空格檔名保留完整",
      "reading": "man xargs 比較 NUL 分隔",
      "refs": [
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L26",
      "stage": "L",
      "topic": "排序彙總",
      "goal": "找出高頻錯誤",
      "action": "造含重複代碼與延遲的表",
      "proof": "列出預期筆數",
      "reading": "man uniq 理解相鄰重複",
      "refs": [
        {
          "key": "sort",
          "label": "Ubuntu 24.04 LTS · sort(1) › DESCRIPTION · --key ／ --numeric-sort ／ --reverse",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L27",
      "stage": "L",
      "topic": "排序彙總",
      "goal": "找出高頻錯誤",
      "action": "按延遲數值排序",
      "proof": "10 排在 2 之後",
      "reading": "man uniq 理解相鄰重複",
      "refs": [
        {
          "key": "sort",
          "label": "Ubuntu 24.04 LTS · sort(1) › DESCRIPTION · --key ／ --numeric-sort ／ --reverse",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L28",
      "stage": "L",
      "topic": "排序彙總",
      "goal": "找出高頻錯誤",
      "action": "用第二鍵解決同值",
      "proof": "同值順序可重現",
      "reading": "man uniq 理解相鄰重複",
      "refs": [
        {
          "key": "sort",
          "label": "Ubuntu 24.04 LTS · sort(1) › DESCRIPTION · --key ／ --numeric-sort ／ --reverse",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L29",
      "stage": "L",
      "topic": "排序彙總",
      "goal": "找出高頻錯誤",
      "action": "按代碼排序後 uniq -c",
      "proof": "次數總和等於輸入數",
      "reading": "man uniq 理解相鄰重複",
      "refs": [
        {
          "key": "sort",
          "label": "Ubuntu 24.04 LTS · sort(1) › DESCRIPTION · --key ／ --numeric-sort ／ --reverse",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L30",
      "stage": "L",
      "topic": "排序彙總",
      "goal": "找出高頻錯誤",
      "action": "倒排輸出前三名",
      "proof": "以手算驗證前三名與同分規則",
      "reading": "man uniq 理解相鄰重複",
      "refs": [
        {
          "key": "sort",
          "label": "Ubuntu 24.04 LTS · sort(1) › DESCRIPTION · --key ／ --numeric-sort ／ --reverse",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/sort.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L31",
      "stage": "L",
      "topic": "套件",
      "goal": "追蹤工具安裝來源",
      "action": "記下尚未安裝的 tree 候選版本",
      "proof": "列出來源與版本",
      "reading": "man apt-cache 解讀相依性",
      "refs": [
        {
          "key": "apt",
          "label": "Ubuntu Server 線上版 · Install and manage packages › Update the package index ／ Install a package ／ Remove a package ／ dpkg",
          "url": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
        }
      ]
    },
    {
      "id": "L32",
      "stage": "L",
      "topic": "套件",
      "goal": "追蹤工具安裝來源",
      "action": "更新 APT 索引再查",
      "proof": "指出候選是否改變",
      "reading": "man apt-cache 解讀相依性",
      "refs": [
        {
          "key": "apt",
          "label": "Ubuntu Server 線上版 · Install and manage packages › Update the package index ／ Install a package ／ Remove a package ／ dpkg",
          "url": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
        }
      ]
    },
    {
      "id": "L33",
      "stage": "L",
      "topic": "套件",
      "goal": "追蹤工具安裝來源",
      "action": "安裝 tree",
      "proof": "指令輸出與已裝版本吻合",
      "reading": "man apt-cache 解讀相依性",
      "refs": [
        {
          "key": "apt",
          "label": "Ubuntu Server 線上版 · Install and manage packages › Update the package index ／ Install a package ／ Remove a package ／ dpkg",
          "url": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
        }
      ]
    },
    {
      "id": "L34",
      "stage": "L",
      "topic": "套件",
      "goal": "追蹤工具安裝來源",
      "action": "用 dpkg 列檔並反查路徑",
      "proof": "執行檔可回溯至套件",
      "reading": "man apt-cache 解讀相依性",
      "refs": [
        {
          "key": "apt",
          "label": "Ubuntu Server 線上版 · Install and manage packages › Update the package index ／ Install a package ／ Remove a package ／ dpkg",
          "url": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
        }
      ]
    },
    {
      "id": "L35",
      "stage": "L",
      "topic": "套件",
      "goal": "追蹤工具安裝來源",
      "action": "移除本次新增的 tree",
      "proof": "已裝清單不再含該套件",
      "reading": "man apt-cache 解讀相依性",
      "refs": [
        {
          "key": "apt",
          "label": "Ubuntu Server 線上版 · Install and manage packages › Update the package index ／ Install a package ／ Remove a package ／ dpkg",
          "url": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
        }
      ]
    },
    {
      "id": "L36",
      "stage": "L",
      "topic": "程序快照",
      "goal": "辨別父子程序與資源",
      "action": "啟動限時 sleep 並記 PID",
      "proof": "背景 PID 與命令相符",
      "reading": "man top 比較瞬時與持續取樣",
      "refs": [
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L37",
      "stage": "L",
      "topic": "程序快照",
      "goal": "辨別父子程序與資源",
      "action": "查 PID 與 PPID",
      "proof": "上層對應啟動 shell",
      "reading": "man top 比較瞬時與持續取樣",
      "refs": [
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L38",
      "stage": "L",
      "topic": "程序快照",
      "goal": "辨別父子程序與資源",
      "action": "自訂 ps 欄位",
      "proof": "說明 STAT 與經過時間",
      "reading": "man top 比較瞬時與持續取樣",
      "refs": [
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L39",
      "stage": "L",
      "topic": "程序快照",
      "goal": "辨別父子程序與資源",
      "action": "依 RSS 排序",
      "proof": "列前三筆及 RSS 單位",
      "reading": "man top 比較瞬時與持續取樣",
      "refs": [
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L40",
      "stage": "L",
      "topic": "程序快照",
      "goal": "辨別父子程序與資源",
      "action": "在 sleep 到期後重查",
      "proof": "原程序已離開快照",
      "reading": "man top 比較瞬時與持續取樣",
      "refs": [
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L41",
      "stage": "L",
      "topic": "訊號",
      "goal": "控制自建背景工作",
      "action": "建立可捕捉 TERM 的限時子程序",
      "proof": "啟動日誌帶正確 PID",
      "reading": "Bash trap 理解收尾",
      "refs": [
        {
          "key": "kill",
          "label": "Ubuntu 24.04 LTS · kill(1) › DESCRIPTION ／ OPTIONS ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html"
        },
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L42",
      "stage": "L",
      "topic": "訊號",
      "goal": "控制自建背景工作",
      "action": "用訊號 0 檢查 PID",
      "proof": "檢查不改變運行狀態",
      "reading": "Bash trap 理解收尾",
      "refs": [
        {
          "key": "kill",
          "label": "Ubuntu 24.04 LTS · kill(1) › DESCRIPTION ／ OPTIONS ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html"
        },
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L43",
      "stage": "L",
      "topic": "訊號",
      "goal": "控制自建背景工作",
      "action": "送 STOP 後觀察",
      "proof": "ps 顯示停止",
      "reading": "Bash trap 理解收尾",
      "refs": [
        {
          "key": "kill",
          "label": "Ubuntu 24.04 LTS · kill(1) › DESCRIPTION ／ OPTIONS ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html"
        },
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L44",
      "stage": "L",
      "topic": "訊號",
      "goal": "控制自建背景工作",
      "action": "送 CONT 後觀察",
      "proof": "心跳恢復",
      "reading": "Bash trap 理解收尾",
      "refs": [
        {
          "key": "kill",
          "label": "Ubuntu 24.04 LTS · kill(1) › DESCRIPTION ／ OPTIONS ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html"
        },
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L45",
      "stage": "L",
      "topic": "訊號",
      "goal": "控制自建背景工作",
      "action": "送 TERM 並等待退出",
      "proof": "留下清理訊息及退出碼",
      "reading": "Bash trap 理解收尾",
      "refs": [
        {
          "key": "kill",
          "label": "Ubuntu 24.04 LTS · kill(1) › DESCRIPTION ／ OPTIONS ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/kill.1.html"
        },
        {
          "key": "ps",
          "label": "Ubuntu 24.04 LTS · ps(1) › EXAMPLES ／ OUTPUT FORMAT CONTROL ／ PROCESS STATE CODES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/ps.1.html"
        },
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "L46",
      "stage": "L",
      "topic": "服務狀態",
      "goal": "分辨執行與開機設定",
      "action": "在可拋棄 VM 建練習服務並 reload",
      "proof": "unit 可被查到",
      "reading": "man systemd.unit 理解安裝目標",
      "refs": [
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L47",
      "stage": "L",
      "topic": "服務狀態",
      "goal": "分辨執行與開機設定",
      "action": "手動啟動",
      "proof": "active 且有主 PID",
      "reading": "man systemd.unit 理解安裝目標",
      "refs": [
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L48",
      "stage": "L",
      "topic": "服務狀態",
      "goal": "分辨執行與開機設定",
      "action": "設為 enabled 再停止",
      "proof": "enabled 同時 inactive",
      "reading": "man systemd.unit 理解安裝目標",
      "refs": [
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L49",
      "stage": "L",
      "topic": "服務狀態",
      "goal": "分辨執行與開機設定",
      "action": "重新開機驗證",
      "proof": "新開機日誌顯示自啟",
      "reading": "man systemd.unit 理解安裝目標",
      "refs": [
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L50",
      "stage": "L",
      "topic": "服務狀態",
      "goal": "分辨執行與開機設定",
      "action": "停用並立即停止",
      "proof": "兩項查詢均顯示停用或停止",
      "reading": "man systemd.unit 理解安裝目標",
      "refs": [
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L51",
      "stage": "L",
      "topic": "服務設計",
      "goal": "控制啟動與失敗行為",
      "action": "製作寫入標記的 oneshot",
      "proof": "標記存在且程序結束",
      "reading": "man systemd.unit 查啟動頻率限制",
      "refs": [
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        }
      ]
    },
    {
      "id": "L52",
      "stage": "L",
      "topic": "服務設計",
      "goal": "控制啟動與失敗行為",
      "action": "加入 RemainAfterExit",
      "proof": "狀態顯示 active (exited)",
      "reading": "man systemd.unit 查啟動頻率限制",
      "refs": [
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        }
      ]
    },
    {
      "id": "L53",
      "stage": "L",
      "topic": "服務設計",
      "goal": "控制啟動與失敗行為",
      "action": "加入失敗的 ExecStartPre",
      "proof": "主操作未執行",
      "reading": "man systemd.unit 查啟動頻率限制",
      "refs": [
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        }
      ]
    },
    {
      "id": "L54",
      "stage": "L",
      "topic": "服務設計",
      "goal": "控制啟動與失敗行為",
      "action": "恢復前置檢查",
      "proof": "重新啟動產生新標記",
      "reading": "man systemd.unit 查啟動頻率限制",
      "refs": [
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        }
      ]
    },
    {
      "id": "L55",
      "stage": "L",
      "topic": "服務設計",
      "goal": "控制啟動與失敗行為",
      "action": "另建限次重試的長駐測試服務並觸發一次異常退出",
      "proof": "記錄重啟次數與新 PID 並停止服務",
      "reading": "man systemd.unit 查啟動頻率限制",
      "refs": [
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        }
      ]
    },
    {
      "id": "L56",
      "stage": "L",
      "topic": "日誌時間線",
      "goal": "縮小事件範圍",
      "action": "用 logger 寫入唯一標記",
      "proof": "搜尋只命中指定標記",
      "reading": "man logger 練習優先級",
      "refs": [
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L57",
      "stage": "L",
      "topic": "日誌時間線",
      "goal": "縮小事件範圍",
      "action": "只查當次開機",
      "proof": "附 boot ID 對照",
      "reading": "man logger 練習優先級",
      "refs": [
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L58",
      "stage": "L",
      "topic": "日誌時間線",
      "goal": "縮小事件範圍",
      "action": "按練習 unit 篩選",
      "proof": "無其他服務混入",
      "reading": "man logger 練習優先級",
      "refs": [
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L59",
      "stage": "L",
      "topic": "日誌時間線",
      "goal": "縮小事件範圍",
      "action": "限定起訖時間與優先級",
      "proof": "列出保留與排除的事件",
      "reading": "man logger 練習優先級",
      "refs": [
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L60",
      "stage": "L",
      "topic": "日誌時間線",
      "goal": "縮小事件範圍",
      "action": "輸出脫敏 JSON 摘要",
      "proof": "時間與訊息可還原順序",
      "reading": "man logger 練習優先級",
      "refs": [
        {
          "key": "log",
          "label": "Ubuntu 24.04 LTS · journalctl(1) › FILTERING OPTIONS ／ OUTPUT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/journalctl.1.html"
        }
      ]
    },
    {
      "id": "L61",
      "stage": "L",
      "topic": "排程",
      "goal": "觸發可追蹤工作",
      "action": "建立寫時間戳的 oneshot",
      "proof": "手動執行只新增一列",
      "reading": "man systemd.time 查時間語法",
      "refs": [
        {
          "key": "timer",
          "label": "Ubuntu 24.04 LTS · systemd.timer(5) › OPTIONS · OnActiveSec= ／ OnUnitActiveSec= ／ AccuracySec=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        }
      ]
    },
    {
      "id": "L62",
      "stage": "L",
      "topic": "排程",
      "goal": "觸發可追蹤工作",
      "action": "配對 OnActiveSec 計時器",
      "proof": "計時器觸發同名服務",
      "reading": "man systemd.time 查時間語法",
      "refs": [
        {
          "key": "timer",
          "label": "Ubuntu 24.04 LTS · systemd.timer(5) › OPTIONS · OnActiveSec= ／ OnUnitActiveSec= ／ AccuracySec=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        }
      ]
    },
    {
      "id": "L63",
      "stage": "L",
      "topic": "排程",
      "goal": "觸發可追蹤工作",
      "action": "查 list-timers",
      "proof": "列出上次與下次時間",
      "reading": "man systemd.time 查時間語法",
      "refs": [
        {
          "key": "timer",
          "label": "Ubuntu 24.04 LTS · systemd.timer(5) › OPTIONS · OnActiveSec= ／ OnUnitActiveSec= ／ AccuracySec=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        }
      ]
    },
    {
      "id": "L64",
      "stage": "L",
      "topic": "排程",
      "goal": "觸發可追蹤工作",
      "action": "加入 OnUnitActiveSec 觀察兩次",
      "proof": "以兩筆時間差解釋精度",
      "reading": "man systemd.time 查時間語法",
      "refs": [
        {
          "key": "timer",
          "label": "Ubuntu 24.04 LTS · systemd.timer(5) › OPTIONS · OnActiveSec= ／ OnUnitActiveSec= ／ AccuracySec=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        }
      ]
    },
    {
      "id": "L65",
      "stage": "L",
      "topic": "排程",
      "goal": "觸發可追蹤工作",
      "action": "停用並清掉練習 unit",
      "proof": "不再出現下一次排程",
      "reading": "man systemd.time 查時間語法",
      "refs": [
        {
          "key": "timer",
          "label": "Ubuntu 24.04 LTS · systemd.timer(5) › OPTIONS · OnActiveSec= ／ OnUnitActiveSec= ／ AccuracySec=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.timer.5.html"
        },
        {
          "key": "ctl",
          "label": "Ubuntu 24.04 LTS · systemctl(1) › Unit Commands ／ Unit File Commands",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/systemctl.1.html"
        },
        {
          "key": "unit",
          "label": "Ubuntu 24.04 LTS · systemd.service(5) › OPTIONS · Type= ／ ExecStartPre= ／ Restart= ／ RemainAfterExit=",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man5/systemd.service.5.html"
        }
      ]
    },
    {
      "id": "L66",
      "stage": "L",
      "topic": "磁碟空間",
      "goal": "定位容量與 inode 消耗",
      "action": "記錄練習目錄所在 df 基線",
      "proof": "標明磁區與單位",
      "reading": "man df 查檔案系統口徑",
      "refs": [
        {
          "key": "du",
          "label": "Ubuntu 24.04 LTS · du(1) › DESCRIPTION · --apparent-size ／ --max-depth ／ --inodes",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html"
        },
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L67",
      "stage": "L",
      "topic": "磁碟空間",
      "goal": "定位容量與 inode 消耗",
      "action": "建立小型稀疏檔比較 du",
      "proof": "比較實佔與表觀容量",
      "reading": "man df 查檔案系統口徑",
      "refs": [
        {
          "key": "du",
          "label": "Ubuntu 24.04 LTS · du(1) › DESCRIPTION · --apparent-size ／ --max-depth ／ --inodes",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html"
        },
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L68",
      "stage": "L",
      "topic": "磁碟空間",
      "goal": "定位容量與 inode 消耗",
      "action": "按深度列目錄大小",
      "proof": "找出最大子樹",
      "reading": "man df 查檔案系統口徑",
      "refs": [
        {
          "key": "du",
          "label": "Ubuntu 24.04 LTS · du(1) › DESCRIPTION · --apparent-size ／ --max-depth ／ --inodes",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html"
        },
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L69",
      "stage": "L",
      "topic": "磁碟空間",
      "goal": "定位容量與 inode 消耗",
      "action": "建立一百個空檔並統計 inode",
      "proof": "inode 增量與檔數相符",
      "reading": "man df 查檔案系統口徑",
      "refs": [
        {
          "key": "du",
          "label": "Ubuntu 24.04 LTS · du(1) › DESCRIPTION · --apparent-size ／ --max-depth ／ --inodes",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html"
        },
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L70",
      "stage": "L",
      "topic": "磁碟空間",
      "goal": "定位容量與 inode 消耗",
      "action": "移除測試集重測",
      "proof": "解釋 df 與 du 範圍差異",
      "reading": "man df 查檔案系統口徑",
      "refs": [
        {
          "key": "du",
          "label": "Ubuntu 24.04 LTS · du(1) › DESCRIPTION · --apparent-size ／ --max-depth ／ --inodes",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/du.1.html"
        },
        {
          "key": "find",
          "label": "Ubuntu 24.04 LTS · find(1) › GLOBAL OPTIONS ／ TESTS ／ ACTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/find.1.html"
        }
      ]
    },
    {
      "id": "L71",
      "stage": "L",
      "topic": "掛載",
      "goal": "辨識掛載遮蔽與唯讀狀態",
      "action": "建含標記的空間及獨立掛載點",
      "proof": "列出原始路徑及內容",
      "reading": "man findmnt 辨識掛載來源",
      "refs": [
        {
          "key": "mnt",
          "label": "Ubuntu 24.04 LTS · mount(8) › Indicating the device and filesystem ／ FILESYSTEM-INDEPENDENT MOUNT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html"
        }
      ]
    },
    {
      "id": "L72",
      "stage": "L",
      "topic": "掛載",
      "goal": "辨識掛載遮蔽與唯讀狀態",
      "action": "掛小型限額 tmpfs",
      "proof": "findmnt 顯示限額與類型",
      "reading": "man findmnt 辨識掛載來源",
      "refs": [
        {
          "key": "mnt",
          "label": "Ubuntu 24.04 LTS · mount(8) › Indicating the device and filesystem ／ FILESYSTEM-INDEPENDENT MOUNT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html"
        }
      ]
    },
    {
      "id": "L73",
      "stage": "L",
      "topic": "掛載",
      "goal": "辨識掛載遮蔽與唯讀狀態",
      "action": "在掛載內寫測試檔",
      "proof": "新檔可讀且底層標記被遮蔽",
      "reading": "man findmnt 辨識掛載來源",
      "refs": [
        {
          "key": "mnt",
          "label": "Ubuntu 24.04 LTS · mount(8) › Indicating the device and filesystem ／ FILESYSTEM-INDEPENDENT MOUNT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html"
        }
      ]
    },
    {
      "id": "L74",
      "stage": "L",
      "topic": "掛載",
      "goal": "辨識掛載遮蔽與唯讀狀態",
      "action": "重新掛成唯讀並試寫",
      "proof": "寫入被拒但讀取成功",
      "reading": "man findmnt 辨識掛載來源",
      "refs": [
        {
          "key": "mnt",
          "label": "Ubuntu 24.04 LTS · mount(8) › Indicating the device and filesystem ／ FILESYSTEM-INDEPENDENT MOUNT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html"
        }
      ]
    },
    {
      "id": "L75",
      "stage": "L",
      "topic": "掛載",
      "goal": "辨識掛載遮蔽與唯讀狀態",
      "action": "卸載並重查原標記",
      "proof": "原標記重現且掛載已解除",
      "reading": "man findmnt 辨識掛載來源",
      "refs": [
        {
          "key": "mnt",
          "label": "Ubuntu 24.04 LTS · mount(8) › Indicating the device and filesystem ／ FILESYSTEM-INDEPENDENT MOUNT OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/mount.8.html"
        }
      ]
    },
    {
      "id": "L76",
      "stage": "L",
      "topic": "備份演練",
      "goal": "確認資料可復原",
      "action": "以相對路徑封存練習樹",
      "proof": "封存檔位於來源樹外",
      "reading": "man diff 理解遞迴比對",
      "refs": [
        {
          "key": "tar",
          "label": "Ubuntu 24.04 LTS · tar(1) › Operation mode ／ Local file selection",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html"
        }
      ]
    },
    {
      "id": "L77",
      "stage": "L",
      "topic": "備份演練",
      "goal": "確認資料可復原",
      "action": "列清單檢查內容",
      "proof": "無絕對或向上路徑",
      "reading": "man diff 理解遞迴比對",
      "refs": [
        {
          "key": "tar",
          "label": "Ubuntu 24.04 LTS · tar(1) › Operation mode ／ Local file selection",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html"
        }
      ]
    },
    {
      "id": "L78",
      "stage": "L",
      "topic": "備份演練",
      "goal": "確認資料可復原",
      "action": "在空目錄還原單檔",
      "proof": "單檔內容相同",
      "reading": "man diff 理解遞迴比對",
      "refs": [
        {
          "key": "tar",
          "label": "Ubuntu 24.04 LTS · tar(1) › Operation mode ／ Local file selection",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html"
        }
      ]
    },
    {
      "id": "L79",
      "stage": "L",
      "topic": "備份演練",
      "goal": "確認資料可復原",
      "action": "完整還原並比對",
      "proof": "diff 無差異且權限符合預期",
      "reading": "man diff 理解遞迴比對",
      "refs": [
        {
          "key": "tar",
          "label": "Ubuntu 24.04 LTS · tar(1) › Operation mode ／ Local file selection",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html"
        }
      ]
    },
    {
      "id": "L80",
      "stage": "L",
      "topic": "備份演練",
      "goal": "確認資料可復原",
      "action": "另造損壞副本驗證失敗",
      "proof": "損壞副本回報非零且原件仍能解壓",
      "reading": "man diff 理解遞迴比對",
      "refs": [
        {
          "key": "tar",
          "label": "Ubuntu 24.04 LTS · tar(1) › Operation mode ／ Local file selection",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/tar.1.html"
        }
      ]
    },
    {
      "id": "N01",
      "stage": "N",
      "topic": "CIDR",
      "goal": "判讀子網邊界",
      "action": "手算 192.0.2.64/27 範圍再用 ipaddress 核對",
      "proof": "列網路與廣播位址",
      "reading": "RFC 3021 理解點對點例外",
      "refs": [
        {
          "key": "cidr",
          "label": "Python 3.12 · ipaddress HOWTO › Defining Networks ／ Inspecting Address/Network/Interface Objects ／ Comparisons",
          "url": "https://docs.python.org/3.12/howto/ipaddress.html"
        },
        {
          "key": "sub",
          "label": "Python 3.12 · ipaddress › Network objects · hosts() ／ subnets()",
          "url": "https://docs.python.org/3.12/library/ipaddress.html"
        }
      ]
    },
    {
      "id": "N02",
      "stage": "N",
      "topic": "CIDR",
      "goal": "判讀子網邊界",
      "action": "列可用主機",
      "proof": "首尾及數量正確",
      "reading": "RFC 3021 理解點對點例外",
      "refs": [
        {
          "key": "cidr",
          "label": "Python 3.12 · ipaddress HOWTO › Defining Networks ／ Inspecting Address/Network/Interface Objects ／ Comparisons",
          "url": "https://docs.python.org/3.12/howto/ipaddress.html"
        },
        {
          "key": "sub",
          "label": "Python 3.12 · ipaddress › Network objects · hosts() ／ subnets()",
          "url": "https://docs.python.org/3.12/library/ipaddress.html"
        }
      ]
    },
    {
      "id": "N03",
      "stage": "N",
      "topic": "CIDR",
      "goal": "判讀子網邊界",
      "action": "檢查相鄰位址歸屬",
      "proof": ".63 與 .64 結果不同",
      "reading": "RFC 3021 理解點對點例外",
      "refs": [
        {
          "key": "cidr",
          "label": "Python 3.12 · ipaddress HOWTO › Defining Networks ／ Inspecting Address/Network/Interface Objects ／ Comparisons",
          "url": "https://docs.python.org/3.12/howto/ipaddress.html"
        },
        {
          "key": "sub",
          "label": "Python 3.12 · ipaddress › Network objects · hosts() ／ subnets()",
          "url": "https://docs.python.org/3.12/library/ipaddress.html"
        }
      ]
    },
    {
      "id": "N04",
      "stage": "N",
      "topic": "CIDR",
      "goal": "判讀子網邊界",
      "action": "把 /24 分成四個 /26",
      "proof": "四段不重疊且完整覆蓋",
      "reading": "RFC 3021 理解點對點例外",
      "refs": [
        {
          "key": "cidr",
          "label": "Python 3.12 · ipaddress HOWTO › Defining Networks ／ Inspecting Address/Network/Interface Objects ／ Comparisons",
          "url": "https://docs.python.org/3.12/howto/ipaddress.html"
        },
        {
          "key": "sub",
          "label": "Python 3.12 · ipaddress › Network objects · hosts() ／ subnets()",
          "url": "https://docs.python.org/3.12/library/ipaddress.html"
        }
      ]
    },
    {
      "id": "N05",
      "stage": "N",
      "topic": "CIDR",
      "goal": "判讀子網邊界",
      "action": "比較 IPv6 /64 與 /128",
      "proof": "以位元數說明容量且不枚舉全段",
      "reading": "RFC 3021 理解點對點例外",
      "refs": [
        {
          "key": "cidr",
          "label": "Python 3.12 · ipaddress HOWTO › Defining Networks ／ Inspecting Address/Network/Interface Objects ／ Comparisons",
          "url": "https://docs.python.org/3.12/howto/ipaddress.html"
        },
        {
          "key": "sub",
          "label": "Python 3.12 · ipaddress › Network objects · hosts() ／ subnets()",
          "url": "https://docs.python.org/3.12/library/ipaddress.html"
        }
      ]
    },
    {
      "id": "N06",
      "stage": "N",
      "topic": "介面位址",
      "goal": "管理臨時 IP",
      "action": "在隔離 VM 列介面與範圍",
      "proof": "區分 lo 與實體介面",
      "reading": "man ip-link 查介面旗標",
      "refs": [
        {
          "key": "ipaddr",
          "label": "Ubuntu 24.04 LTS · ip-address(8) › ip address add ／ ip address delete ／ ip address show",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html"
        },
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        }
      ]
    },
    {
      "id": "N07",
      "stage": "N",
      "topic": "介面位址",
      "goal": "管理臨時 IP",
      "action": "建立測試 dummy 介面並啟用",
      "proof": "顯示管理狀態 UP",
      "reading": "man ip-link 查介面旗標",
      "refs": [
        {
          "key": "ipaddr",
          "label": "Ubuntu 24.04 LTS · ip-address(8) › ip address add ／ ip address delete ／ ip address show",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html"
        },
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        }
      ]
    },
    {
      "id": "N08",
      "stage": "N",
      "topic": "介面位址",
      "goal": "管理臨時 IP",
      "action": "掛 192.0.2.1/24",
      "proof": "位址及前綴正確",
      "reading": "man ip-link 查介面旗標",
      "refs": [
        {
          "key": "ipaddr",
          "label": "Ubuntu 24.04 LTS · ip-address(8) › ip address add ／ ip address delete ／ ip address show",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html"
        },
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        }
      ]
    },
    {
      "id": "N09",
      "stage": "N",
      "topic": "介面位址",
      "goal": "管理臨時 IP",
      "action": "再加第二位址並指定來源測試",
      "proof": "兩個本機位址皆有回應",
      "reading": "man ip-link 查介面旗標",
      "refs": [
        {
          "key": "ipaddr",
          "label": "Ubuntu 24.04 LTS · ip-address(8) › ip address add ／ ip address delete ／ ip address show",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html"
        },
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        }
      ]
    },
    {
      "id": "N10",
      "stage": "N",
      "topic": "介面位址",
      "goal": "管理臨時 IP",
      "action": "先刪第二位址再移除介面",
      "proof": "清單恢復基線",
      "reading": "man ip-link 查介面旗標",
      "refs": [
        {
          "key": "ipaddr",
          "label": "Ubuntu 24.04 LTS · ip-address(8) › ip address add ／ ip address delete ／ ip address show",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html"
        },
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        }
      ]
    },
    {
      "id": "N11",
      "stage": "N",
      "topic": "路由",
      "goal": "預測核心選路",
      "action": "查 ip route 與預設閘道",
      "proof": "標出直連網段",
      "reading": "man ip-rule 理解策略路由",
      "refs": [
        {
          "key": "route",
          "label": "Ubuntu 24.04 LTS · ip-route(8) › DESCRIPTION · blackhole ／ ip route get ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html"
        }
      ]
    },
    {
      "id": "N12",
      "stage": "N",
      "topic": "路由",
      "goal": "預測核心選路",
      "action": "用 route get 檢視來源",
      "proof": "列出口與來源 IP",
      "reading": "man ip-rule 理解策略路由",
      "refs": [
        {
          "key": "route",
          "label": "Ubuntu 24.04 LTS · ip-route(8) › DESCRIPTION · blackhole ／ ip route get ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html"
        }
      ]
    },
    {
      "id": "N13",
      "stage": "N",
      "topic": "路由",
      "goal": "預測核心選路",
      "action": "在隔離 dummy 加文件用 /24 路由",
      "proof": "該段改走 dummy",
      "reading": "man ip-rule 理解策略路由",
      "refs": [
        {
          "key": "route",
          "label": "Ubuntu 24.04 LTS · ip-route(8) › DESCRIPTION · blackhole ／ ip route get ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html"
        }
      ]
    },
    {
      "id": "N14",
      "stage": "N",
      "topic": "路由",
      "goal": "預測核心選路",
      "action": "另加同段更精確 /32 黑洞路由",
      "proof": "僅指定目的地查詢失敗",
      "reading": "man ip-rule 理解策略路由",
      "refs": [
        {
          "key": "route",
          "label": "Ubuntu 24.04 LTS · ip-route(8) › DESCRIPTION · blackhole ／ ip route get ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html"
        }
      ]
    },
    {
      "id": "N15",
      "stage": "N",
      "topic": "路由",
      "goal": "預測核心選路",
      "action": "撤回兩條規則並清理介面",
      "proof": "路由表回復原狀",
      "reading": "man ip-rule 理解策略路由",
      "refs": [
        {
          "key": "route",
          "label": "Ubuntu 24.04 LTS · ip-route(8) › DESCRIPTION · blackhole ／ ip route get ／ EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html"
        }
      ]
    },
    {
      "id": "N16",
      "stage": "N",
      "topic": "TCP 插槽",
      "goal": "定位服務監聽",
      "action": "用 ss 查空閒高埠",
      "proof": "基線無 LISTEN",
      "reading": "RFC 9293 核對 TCP 狀態",
      "refs": [
        {
          "key": "ss",
          "label": "Ubuntu 24.04 LTS · ss(8) › OPTIONS ／ STATE-FILTER ／ USAGE EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N17",
      "stage": "N",
      "topic": "TCP 插槽",
      "goal": "定位服務監聽",
      "action": "在 loopback 啟動測試 HTTP",
      "proof": "列出正確 PID 與綁定位址",
      "reading": "RFC 9293 核對 TCP 狀態",
      "refs": [
        {
          "key": "ss",
          "label": "Ubuntu 24.04 LTS · ss(8) › OPTIONS ／ STATE-FILTER ／ USAGE EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N18",
      "stage": "N",
      "topic": "TCP 插槽",
      "goal": "定位服務監聽",
      "action": "建立保持連線的用戶端",
      "proof": "兩端四元組互為反向",
      "reading": "RFC 9293 核對 TCP 狀態",
      "refs": [
        {
          "key": "ss",
          "label": "Ubuntu 24.04 LTS · ss(8) › OPTIONS ／ STATE-FILTER ／ USAGE EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N19",
      "stage": "N",
      "topic": "TCP 插槽",
      "goal": "定位服務監聽",
      "action": "關閉用戶端觀察狀態",
      "proof": "對照關閉前後狀態",
      "reading": "RFC 9293 核對 TCP 狀態",
      "refs": [
        {
          "key": "ss",
          "label": "Ubuntu 24.04 LTS · ss(8) › OPTIONS ／ STATE-FILTER ／ USAGE EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N20",
      "stage": "N",
      "topic": "TCP 插槽",
      "goal": "定位服務監聽",
      "action": "停止 HTTP 重試",
      "proof": "無監聽且連線被拒",
      "reading": "RFC 9293 核對 TCP 狀態",
      "refs": [
        {
          "key": "ss",
          "label": "Ubuntu 24.04 LTS · ss(8) › OPTIONS ／ STATE-FILTER ／ USAGE EXAMPLES",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N21",
      "stage": "N",
      "topic": "DNS 查詢",
      "goal": "判斷名稱解析結果",
      "action": "用 dig 查 example.org A",
      "proof": "標出回應狀態與 TTL",
      "reading": "RFC 1035 查資源紀錄格式",
      "refs": [
        {
          "key": "dns",
          "label": "Ubuntu 24.04 LTS · dig(1) › SIMPLE USAGE ／ QUERY OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html"
        }
      ]
    },
    {
      "id": "N22",
      "stage": "N",
      "topic": "DNS 查詢",
      "goal": "判斷名稱解析結果",
      "action": "比較 AAAA",
      "proof": "分辨地址族與空答案",
      "reading": "RFC 1035 查資源紀錄格式",
      "refs": [
        {
          "key": "dns",
          "label": "Ubuntu 24.04 LTS · dig(1) › SIMPLE USAGE ／ QUERY OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html"
        }
      ]
    },
    {
      "id": "N23",
      "stage": "N",
      "topic": "DNS 查詢",
      "goal": "判斷名稱解析結果",
      "action": "查 NS",
      "proof": "指出授權伺服器",
      "reading": "RFC 1035 查資源紀錄格式",
      "refs": [
        {
          "key": "dns",
          "label": "Ubuntu 24.04 LTS · dig(1) › SIMPLE USAGE ／ QUERY OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html"
        }
      ]
    },
    {
      "id": "N24",
      "stage": "N",
      "topic": "DNS 查詢",
      "goal": "判斷名稱解析結果",
      "action": "查保留的 .invalid 名稱",
      "proof": "辨識 NXDOMAIN 或記錄攔截異常",
      "reading": "RFC 1035 查資源紀錄格式",
      "refs": [
        {
          "key": "dns",
          "label": "Ubuntu 24.04 LTS · dig(1) › SIMPLE USAGE ／ QUERY OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html"
        }
      ]
    },
    {
      "id": "N25",
      "stage": "N",
      "topic": "DNS 查詢",
      "goal": "判斷名稱解析結果",
      "action": "改用 TCP 重查 A",
      "proof": "對照傳輸與狀態差異",
      "reading": "RFC 1035 查資源紀錄格式",
      "refs": [
        {
          "key": "dns",
          "label": "Ubuntu 24.04 LTS · dig(1) › SIMPLE USAGE ／ QUERY OPTIONS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html"
        }
      ]
    },
    {
      "id": "N26",
      "stage": "N",
      "topic": "本機解析",
      "goal": "分離 NSS 與 DNS",
      "action": "記下 hosts 的 NSS 順序",
      "proof": "指出優先來源",
      "reading": "man nsswitch.conf 查回傳規則",
      "refs": [
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        },
        {
          "key": "get",
          "label": "Ubuntu 24.04 LTS · getent(1) › DESCRIPTION · hosts ／ EXIT STATUS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html"
        }
      ]
    },
    {
      "id": "N27",
      "stage": "N",
      "topic": "本機解析",
      "goal": "分離 NSS 與 DNS",
      "action": "查 lab.test 基線",
      "proof": "記錄原查詢狀態",
      "reading": "man nsswitch.conf 查回傳規則",
      "refs": [
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        },
        {
          "key": "get",
          "label": "Ubuntu 24.04 LTS · getent(1) › DESCRIPTION · hosts ／ EXIT STATUS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html"
        }
      ]
    },
    {
      "id": "N28",
      "stage": "N",
      "topic": "本機解析",
      "goal": "分離 NSS 與 DNS",
      "action": "在 VM hosts 加 loopback 對應",
      "proof": "getent 命中預設位址",
      "reading": "man nsswitch.conf 查回傳規則",
      "refs": [
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        },
        {
          "key": "get",
          "label": "Ubuntu 24.04 LTS · getent(1) › DESCRIPTION · hosts ／ EXIT STATUS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html"
        }
      ]
    },
    {
      "id": "N29",
      "stage": "N",
      "topic": "本機解析",
      "goal": "分離 NSS 與 DNS",
      "action": "對比 getent 與 dig",
      "proof": "說明 DNS 未同步原因",
      "reading": "man nsswitch.conf 查回傳規則",
      "refs": [
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        },
        {
          "key": "get",
          "label": "Ubuntu 24.04 LTS · getent(1) › DESCRIPTION · hosts ／ EXIT STATUS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html"
        }
      ]
    },
    {
      "id": "N30",
      "stage": "N",
      "topic": "本機解析",
      "goal": "分離 NSS 與 DNS",
      "action": "移除專用條目再查",
      "proof": "結果回復基線且無其他變更",
      "reading": "man nsswitch.conf 查回傳規則",
      "refs": [
        {
          "key": "ip",
          "label": "Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration",
          "url": "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
        },
        {
          "key": "get",
          "label": "Ubuntu 24.04 LTS · getent(1) › DESCRIPTION · hosts ／ EXIT STATUS",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html"
        }
      ]
    },
    {
      "id": "N31",
      "stage": "N",
      "topic": "HTTP",
      "goal": "分開協定與傳輸問題",
      "action": "啟動本機靜態站並 curl GET",
      "proof": "內容與原檔吻合",
      "reading": "RFC 9110 查狀態碼語義",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N32",
      "stage": "N",
      "topic": "HTTP",
      "goal": "分開協定與傳輸問題",
      "action": "送 HEAD",
      "proof": "列長度與類型",
      "reading": "RFC 9110 查狀態碼語義",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N33",
      "stage": "N",
      "topic": "HTTP",
      "goal": "分開協定與傳輸問題",
      "action": "請求不存在的檔",
      "proof": "404 與退出碼並列",
      "reading": "RFC 9110 查狀態碼語義",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N34",
      "stage": "N",
      "topic": "HTTP",
      "goal": "分開協定與傳輸問題",
      "action": "加 --fail 重試",
      "proof": "HTTP 失敗轉非零",
      "reading": "RFC 9110 查狀態碼語義",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N35",
      "stage": "N",
      "topic": "HTTP",
      "goal": "分開協定與傳輸問題",
      "action": "停站再試",
      "proof": "辨別連線錯誤與 HTTP 錯誤",
      "reading": "RFC 9110 查狀態碼語義",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N36",
      "stage": "N",
      "topic": "HTTP 延遲",
      "goal": "拆解回應時間",
      "action": "對自有站用 -w 記總耗時",
      "proof": "列秒數與 HTTP 碼",
      "reading": "curl --trace-time 查事件順序",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N37",
      "stage": "N",
      "topic": "HTTP 延遲",
      "goal": "拆解回應時間",
      "action": "加 DNS 與連線時間",
      "proof": "算出連線階段差值",
      "reading": "curl --trace-time 查事件順序",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N38",
      "stage": "N",
      "topic": "HTTP 延遲",
      "goal": "拆解回應時間",
      "action": "加入首位元組時間",
      "proof": "區分累計與分段值",
      "reading": "curl --trace-time 查事件順序",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N39",
      "stage": "N",
      "topic": "HTTP 延遲",
      "goal": "拆解回應時間",
      "action": "對本機延遲服務設 --max-time",
      "proof": "記錄逾時退出碼",
      "reading": "curl --trace-time 查事件順序",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N40",
      "stage": "N",
      "topic": "HTTP 延遲",
      "goal": "拆解回應時間",
      "action": "調高時限重測三次",
      "proof": "列三筆與中位數並說明限制",
      "reading": "curl --trace-time 查事件順序",
      "refs": [
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N41",
      "stage": "N",
      "topic": "TLS 驗證",
      "goal": "定位主機名稱不符",
      "action": "對 example.org:443 指定 SNI 連線",
      "proof": "列協定與加密套件",
      "reading": "openssl-x509 查 SAN 與有效期",
      "refs": [
        {
          "key": "tls",
          "label": "OpenSSL 3.0 · openssl-s_client › OPTIONS · -servername ／ -showcerts ／ -verify_hostname ／ -verify_return_error",
          "url": "https://docs.openssl.org/3.0/man1/openssl-s_client/"
        }
      ]
    },
    {
      "id": "N42",
      "stage": "N",
      "topic": "TLS 驗證",
      "goal": "定位主機名稱不符",
      "action": "加 -showcerts",
      "proof": "區分葉與中繼憑證",
      "reading": "openssl-x509 查 SAN 與有效期",
      "refs": [
        {
          "key": "tls",
          "label": "OpenSSL 3.0 · openssl-s_client › OPTIONS · -servername ／ -showcerts ／ -verify_hostname ／ -verify_return_error",
          "url": "https://docs.openssl.org/3.0/man1/openssl-s_client/"
        }
      ]
    },
    {
      "id": "N43",
      "stage": "N",
      "topic": "TLS 驗證",
      "goal": "定位主機名稱不符",
      "action": "指定正確驗證名稱與嚴格錯誤處理",
      "proof": "列驗證碼及退出狀態",
      "reading": "openssl-x509 查 SAN 與有效期",
      "refs": [
        {
          "key": "tls",
          "label": "OpenSSL 3.0 · openssl-s_client › OPTIONS · -servername ／ -showcerts ／ -verify_hostname ／ -verify_return_error",
          "url": "https://docs.openssl.org/3.0/man1/openssl-s_client/"
        }
      ]
    },
    {
      "id": "N44",
      "stage": "N",
      "topic": "TLS 驗證",
      "goal": "定位主機名稱不符",
      "action": "改以 wrong.invalid 驗證同一連線",
      "proof": "保留名稱不符證據",
      "reading": "openssl-x509 查 SAN 與有效期",
      "refs": [
        {
          "key": "tls",
          "label": "OpenSSL 3.0 · openssl-s_client › OPTIONS · -servername ／ -showcerts ／ -verify_hostname ／ -verify_return_error",
          "url": "https://docs.openssl.org/3.0/man1/openssl-s_client/"
        }
      ]
    },
    {
      "id": "N45",
      "stage": "N",
      "topic": "TLS 驗證",
      "goal": "定位主機名稱不符",
      "action": "恢復正確名稱再測",
      "proof": "在未略過驗證下成功",
      "reading": "openssl-x509 查 SAN 與有效期",
      "refs": [
        {
          "key": "tls",
          "label": "OpenSSL 3.0 · openssl-s_client › OPTIONS · -servername ／ -showcerts ／ -verify_hostname ／ -verify_return_error",
          "url": "https://docs.openssl.org/3.0/man1/openssl-s_client/"
        }
      ]
    },
    {
      "id": "N46",
      "stage": "N",
      "topic": "主機防火牆",
      "goal": "限制測試服務來源",
      "action": "從隔離 VM 主控台記 UFW 基線並啟動私網服務",
      "proof": "記介面來源及原政策",
      "reading": "man ufw 查規則次序",
      "refs": [
        {
          "key": "ufw",
          "label": "Ubuntu Server 線上版 · Firewall › Allow access from specific hosts ／ The --dry-run option ／ Check the status",
          "url": "https://documentation.ubuntu.com/server/how-to/security/firewalls/"
        }
      ]
    },
    {
      "id": "N47",
      "stage": "N",
      "topic": "主機防火牆",
      "goal": "限制測試服務來源",
      "action": "預演限來源許可規則",
      "proof": "預演不改現況",
      "reading": "man ufw 查規則次序",
      "refs": [
        {
          "key": "ufw",
          "label": "Ubuntu Server 線上版 · Firewall › Allow access from specific hosts ／ The --dry-run option ／ Check the status",
          "url": "https://documentation.ubuntu.com/server/how-to/security/firewalls/"
        }
      ]
    },
    {
      "id": "N48",
      "stage": "N",
      "topic": "主機防火牆",
      "goal": "限制測試服務來源",
      "action": "套用並啟用 UFW",
      "proof": "狀態列出正確 CIDR 與埠",
      "reading": "man ufw 查規則次序",
      "refs": [
        {
          "key": "ufw",
          "label": "Ubuntu Server 線上版 · Firewall › Allow access from specific hosts ／ The --dry-run option ／ Check the status",
          "url": "https://documentation.ubuntu.com/server/how-to/security/firewalls/"
        }
      ]
    },
    {
      "id": "N49",
      "stage": "N",
      "topic": "主機防火牆",
      "goal": "限制測試服務來源",
      "action": "從兩台測試端連線",
      "proof": "僅允許來源成功且服務持續監聽",
      "reading": "man ufw 查規則次序",
      "refs": [
        {
          "key": "ufw",
          "label": "Ubuntu Server 線上版 · Firewall › Allow access from specific hosts ／ The --dry-run option ／ Check the status",
          "url": "https://documentation.ubuntu.com/server/how-to/security/firewalls/"
        }
      ]
    },
    {
      "id": "N50",
      "stage": "N",
      "topic": "主機防火牆",
      "goal": "限制測試服務來源",
      "action": "撤銷測試規則與服務並恢復基線",
      "proof": "比對規則無殘留",
      "reading": "man ufw 查規則次序",
      "refs": [
        {
          "key": "ufw",
          "label": "Ubuntu Server 線上版 · Firewall › Allow access from specific hosts ／ The --dry-run option ／ Check the status",
          "url": "https://documentation.ubuntu.com/server/how-to/security/firewalls/"
        }
      ]
    },
    {
      "id": "N51",
      "stage": "N",
      "topic": "封包擷取",
      "goal": "保留最少必要證據",
      "action": "列 tcpdump 介面",
      "proof": "選出本機流量介面",
      "reading": "man pcap-filter 查條件組合",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N52",
      "stage": "N",
      "topic": "封包擷取",
      "goal": "保留最少必要證據",
      "action": "限制 lo 及自建 HTTP 埠抓取固定筆數",
      "proof": "無其他埠流量且擷取自停",
      "reading": "man pcap-filter 查條件組合",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N53",
      "stage": "N",
      "topic": "封包擷取",
      "goal": "保留最少必要證據",
      "action": "用 -w 寫入權限受限的測試檔",
      "proof": "檔案僅本人可讀",
      "reading": "man pcap-filter 查條件組合",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N54",
      "stage": "N",
      "topic": "封包擷取",
      "goal": "保留最少必要證據",
      "action": "用 -r -nn 回讀",
      "proof": "來源目的埠與測試吻合",
      "reading": "man pcap-filter 查條件組合",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N55",
      "stage": "N",
      "topic": "封包擷取",
      "goal": "保留最少必要證據",
      "action": "只保留去識別旗標摘要並移除原檔",
      "proof": "摘要無負載且原檔不存在",
      "reading": "man pcap-filter 查條件組合",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        }
      ]
    },
    {
      "id": "N56",
      "stage": "N",
      "topic": "TCP 時序",
      "goal": "用封包驗證連線故障",
      "action": "捕捉自建服務成功連線",
      "proof": "列出單一連線四元組",
      "reading": "RFC 9293 查重設行為",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        }
      ]
    },
    {
      "id": "N57",
      "stage": "N",
      "topic": "TCP 時序",
      "goal": "用封包驗證連線故障",
      "action": "標記交握三步",
      "proof": "SYN 與 ACK 順序合理",
      "reading": "RFC 9293 查重設行為",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        }
      ]
    },
    {
      "id": "N58",
      "stage": "N",
      "topic": "TCP 時序",
      "goal": "用封包驗證連線故障",
      "action": "追蹤正常關閉",
      "proof": "標出首個 FIN 或解釋異常",
      "reading": "RFC 9293 查重設行為",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        }
      ]
    },
    {
      "id": "N59",
      "stage": "N",
      "topic": "TCP 時序",
      "goal": "用封包驗證連線故障",
      "action": "停站擷取拒連",
      "proof": "找出 RST 與用戶端錯誤對應",
      "reading": "RFC 9293 查重設行為",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        }
      ]
    },
    {
      "id": "N60",
      "stage": "N",
      "topic": "TCP 時序",
      "goal": "用封包驗證連線故障",
      "action": "重啟後重做並整理時間線",
      "proof": "恢復後交握與請求皆成功",
      "reading": "RFC 9293 查重設行為",
      "refs": [
        {
          "key": "dump",
          "label": "Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html"
        }
      ]
    },
    {
      "id": "N61",
      "stage": "N",
      "topic": "Nginx 靜態站",
      "goal": "安全更新站點",
      "action": "在 VM 配 loopback 高埠與測試 root",
      "proof": "列出 server 與 root",
      "reading": "ngx_http_core_module 查 location 優先序",
      "refs": [
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        },
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N62",
      "stage": "N",
      "topic": "Nginx 靜態站",
      "goal": "安全更新站點",
      "action": "檢查配置再 reload",
      "proof": "回應符合首頁內容",
      "reading": "ngx_http_core_module 查 location 優先序",
      "refs": [
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        },
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N63",
      "stage": "N",
      "topic": "Nginx 靜態站",
      "goal": "安全更新站點",
      "action": "另設圖片 location",
      "proof": "兩條路徑命中預計檔案",
      "reading": "ngx_http_core_module 查 location 優先序",
      "refs": [
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        },
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N64",
      "stage": "N",
      "topic": "Nginx 靜態站",
      "goal": "安全更新站點",
      "action": "請求不存在檔並查日誌",
      "proof": "404 對應同一 URI",
      "reading": "ngx_http_core_module 查 location 優先序",
      "refs": [
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        },
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N65",
      "stage": "N",
      "topic": "Nginx 靜態站",
      "goal": "安全更新站點",
      "action": "用錯誤副本做語法檢查並修復",
      "proof": "錯誤副本未上線且修正後檢查通過",
      "reading": "ngx_http_core_module 查 location 優先序",
      "refs": [
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        },
        {
          "key": "curl",
          "label": "curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes",
          "url": "https://curl.se/docs/manpage.html"
        }
      ]
    },
    {
      "id": "N66",
      "stage": "N",
      "topic": "反向代理",
      "goal": "分辨上游與前端錯誤",
      "action": "啟動本機回顯上游並直連",
      "proof": "記錄上游原始路徑",
      "reading": "Nginx access_log 查上游回應時間",
      "refs": [
        {
          "key": "proxy",
          "label": "NGINX 線上版 · ngx_http_proxy_module › Directives · proxy_pass ／ proxy_set_header",
          "url": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
        },
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        }
      ]
    },
    {
      "id": "N67",
      "stage": "N",
      "topic": "反向代理",
      "goal": "分辨上游與前端錯誤",
      "action": "設 proxy_pass 再由前端請求",
      "proof": "前後端內容一致",
      "reading": "Nginx access_log 查上游回應時間",
      "refs": [
        {
          "key": "proxy",
          "label": "NGINX 線上版 · ngx_http_proxy_module › Directives · proxy_pass ／ proxy_set_header",
          "url": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
        },
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        }
      ]
    },
    {
      "id": "N68",
      "stage": "N",
      "topic": "反向代理",
      "goal": "分辨上游與前端錯誤",
      "action": "比較有無尾斜線的 URI",
      "proof": "列出兩次上游實收路徑",
      "reading": "Nginx access_log 查上游回應時間",
      "refs": [
        {
          "key": "proxy",
          "label": "NGINX 線上版 · ngx_http_proxy_module › Directives · proxy_pass ／ proxy_set_header",
          "url": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
        },
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        }
      ]
    },
    {
      "id": "N69",
      "stage": "N",
      "topic": "反向代理",
      "goal": "分辨上游與前端錯誤",
      "action": "用 proxy_set_header 傳遞測試標頭",
      "proof": "回顯值與設定一致",
      "reading": "Nginx access_log 查上游回應時間",
      "refs": [
        {
          "key": "proxy",
          "label": "NGINX 線上版 · ngx_http_proxy_module › Directives · proxy_pass ／ proxy_set_header",
          "url": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
        },
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        }
      ]
    },
    {
      "id": "N70",
      "stage": "N",
      "topic": "反向代理",
      "goal": "分辨上游與前端錯誤",
      "action": "停上游重現 502 後恢復",
      "proof": "以錯誤日誌與恢復後 200 證明根因",
      "reading": "Nginx access_log 查上游回應時間",
      "refs": [
        {
          "key": "proxy",
          "label": "NGINX 線上版 · ngx_http_proxy_module › Directives · proxy_pass ／ proxy_set_header",
          "url": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
        },
        {
          "key": "ng",
          "label": "NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content",
          "url": "https://nginx.org/en/docs/beginners_guide.html"
        }
      ]
    },
    {
      "id": "A01",
      "stage": "A",
      "topic": "費用防線",
      "goal": "控制沙盒風險",
      "action": "列出區域與服務單價",
      "proof": "計價單位表",
      "reading": "Pricing Calculator 估算跨區費用",
      "refs": [
        {
          "key": "BUDGET",
          "label": "AWS Docs 線上版（latest） · Creating a cost budget › Set budget amount ／ Set alert threshold（Actual、Forecasted）",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html"
        },
        {
          "key": "XPRICE",
          "label": "AWS 線上版 · Create and configure an estimate › Create an estimate ／ Configure a service",
          "url": "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html"
        },
        {
          "key": "XDELAY",
          "label": "AWS 線上版 · Best practices for AWS Budgets › Understanding the AWS Budgets update frequency ／ Setting budget alerts",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html"
        }
      ]
    },
    {
      "id": "A02",
      "stage": "A",
      "topic": "費用防線",
      "goal": "控制沙盒風險",
      "action": "估算兩小時上限",
      "proof": "含流量的算式",
      "reading": "Pricing Calculator 估算跨區費用",
      "refs": [
        {
          "key": "BUDGET",
          "label": "AWS Docs 線上版（latest） · Creating a cost budget › Set budget amount ／ Set alert threshold（Actual、Forecasted）",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html"
        },
        {
          "key": "XPRICE",
          "label": "AWS 線上版 · Create and configure an estimate › Create an estimate ／ Configure a service",
          "url": "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html"
        },
        {
          "key": "XDELAY",
          "label": "AWS 線上版 · Best practices for AWS Budgets › Understanding the AWS Budgets update frequency ／ Setting budget alerts",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html"
        }
      ]
    },
    {
      "id": "A03",
      "stage": "A",
      "topic": "費用防線",
      "goal": "控制沙盒風險",
      "action": "設定實際費用通知",
      "proof": "收件設定截圖",
      "reading": "Pricing Calculator 估算跨區費用",
      "refs": [
        {
          "key": "BUDGET",
          "label": "AWS Docs 線上版（latest） · Creating a cost budget › Set budget amount ／ Set alert threshold（Actual、Forecasted）",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html"
        },
        {
          "key": "XPRICE",
          "label": "AWS 線上版 · Create and configure an estimate › Create an estimate ／ Configure a service",
          "url": "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html"
        },
        {
          "key": "XDELAY",
          "label": "AWS 線上版 · Best practices for AWS Budgets › Understanding the AWS Budgets update frequency ／ Setting budget alerts",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html"
        }
      ]
    },
    {
      "id": "A04",
      "stage": "A",
      "topic": "費用防線",
      "goal": "控制沙盒風險",
      "action": "加入預測門檻",
      "proof": "解釋告警延遲與非硬上限",
      "reading": "Pricing Calculator 估算跨區費用",
      "refs": [
        {
          "key": "BUDGET",
          "label": "AWS Docs 線上版（latest） · Creating a cost budget › Set budget amount ／ Set alert threshold（Actual、Forecasted）",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html"
        },
        {
          "key": "XPRICE",
          "label": "AWS 線上版 · Create and configure an estimate › Create an estimate ／ Configure a service",
          "url": "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html"
        },
        {
          "key": "XDELAY",
          "label": "AWS 線上版 · Best practices for AWS Budgets › Understanding the AWS Budgets update frequency ／ Setting budget alerts",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html"
        }
      ]
    },
    {
      "id": "A05",
      "stage": "A",
      "topic": "費用防線",
      "goal": "控制沙盒風險",
      "action": "演練逐區清理",
      "proof": "殘留資源清單",
      "reading": "Pricing Calculator 估算跨區費用",
      "refs": [
        {
          "key": "BUDGET",
          "label": "AWS Docs 線上版（latest） · Creating a cost budget › Set budget amount ／ Set alert threshold（Actual、Forecasted）",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/create-cost-budget.html"
        },
        {
          "key": "XPRICE",
          "label": "AWS 線上版 · Create and configure an estimate › Create an estimate ／ Configure a service",
          "url": "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/create-configure-estimate.html"
        },
        {
          "key": "XDELAY",
          "label": "AWS 線上版 · Best practices for AWS Budgets › Understanding the AWS Budgets update frequency ／ Setting budget alerts",
          "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html"
        }
      ]
    },
    {
      "id": "A06",
      "stage": "A",
      "topic": "IAM",
      "goal": "限制人員存取",
      "action": "畫帳號與身分關係",
      "proof": "信任邊界圖",
      "reading": "IAM Policy Simulator 讀取判定細節",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "A07",
      "stage": "A",
      "topic": "IAM",
      "goal": "限制人員存取",
      "action": "列出唯讀所需動作",
      "proof": "動作對照",
      "reading": "IAM Policy Simulator 讀取判定細節",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "A08",
      "stage": "A",
      "topic": "IAM",
      "goal": "限制人員存取",
      "action": "草擬限定資源政策",
      "proof": "ARN 範圍",
      "reading": "IAM Policy Simulator 讀取判定細節",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "A09",
      "stage": "A",
      "topic": "IAM",
      "goal": "限制人員存取",
      "action": "模擬允許讀取",
      "proof": "允許結果",
      "reading": "IAM Policy Simulator 讀取判定細節",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "A10",
      "stage": "A",
      "topic": "IAM",
      "goal": "限制人員存取",
      "action": "加入明確拒絕再測",
      "proof": "拒絕優先的證據",
      "reading": "IAM Policy Simulator 讀取判定細節",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "A11",
      "stage": "A",
      "topic": "角色",
      "goal": "免長期金鑰授權",
      "action": "區分信任與權限政策",
      "proof": "兩份標註政策",
      "reading": "STS 了解臨時憑證期限",
      "refs": [
        {
          "key": "ROLE",
          "label": "AWS Docs 線上版（latest） · Use an IAM role to grant permissions to applications running on Amazon EC2 instances › How do roles for Amazon EC2 instances work? ／ Permissions required for using roles with Amazon EC2",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        }
      ]
    },
    {
      "id": "A12",
      "stage": "A",
      "topic": "角色",
      "goal": "免長期金鑰授權",
      "action": "草擬 EC2 信任",
      "proof": "服務主體",
      "reading": "STS 了解臨時憑證期限",
      "refs": [
        {
          "key": "ROLE",
          "label": "AWS Docs 線上版（latest） · Use an IAM role to grant permissions to applications running on Amazon EC2 instances › How do roles for Amazon EC2 instances work? ／ Permissions required for using roles with Amazon EC2",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        }
      ]
    },
    {
      "id": "A13",
      "stage": "A",
      "topic": "角色",
      "goal": "免長期金鑰授權",
      "action": "綁定沙盒唯讀政策",
      "proof": "授權清單",
      "reading": "STS 了解臨時憑證期限",
      "refs": [
        {
          "key": "ROLE",
          "label": "AWS Docs 線上版（latest） · Use an IAM role to grant permissions to applications running on Amazon EC2 instances › How do roles for Amazon EC2 instances work? ／ Permissions required for using roles with Amazon EC2",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        }
      ]
    },
    {
      "id": "A14",
      "stage": "A",
      "topic": "角色",
      "goal": "免長期金鑰授權",
      "action": "檢查角色工作階段",
      "proof": "去識別 caller ARN",
      "reading": "STS 了解臨時憑證期限",
      "refs": [
        {
          "key": "ROLE",
          "label": "AWS Docs 線上版（latest） · Use an IAM role to grant permissions to applications running on Amazon EC2 instances › How do roles for Amazon EC2 instances work? ／ Permissions required for using roles with Amazon EC2",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        }
      ]
    },
    {
      "id": "A15",
      "stage": "A",
      "topic": "角色",
      "goal": "免長期金鑰授權",
      "action": "撤回測試權限",
      "proof": "撤權後拒絕紀錄",
      "reading": "STS 了解臨時憑證期限",
      "refs": [
        {
          "key": "ROLE",
          "label": "AWS Docs 線上版（latest） · Use an IAM role to grant permissions to applications running on Amazon EC2 instances › How do roles for Amazon EC2 instances work? ／ Permissions required for using roles with Amazon EC2",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        }
      ]
    },
    {
      "id": "A16",
      "stage": "A",
      "topic": "CLI",
      "goal": "避免操作錯帳號",
      "action": "核對 CLI 版本",
      "proof": "版本輸出",
      "reading": "JMESPath 精簡 JSON",
      "refs": [
        {
          "key": "CLI",
          "label": "AWS Docs 線上版（latest） · Configuring IAM Identity Center authentication with the AWS CLI › Configure your profile with the aws configure sso wizard ／ Sign in to an IAM Identity Center session ／ Run a command with your IAM Identity Center profile ／ Sign out of your IAM Identity Center sessions",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        },
        {
          "key": "XAZ",
          "label": "describe-availability-zones — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html"
        }
      ]
    },
    {
      "id": "A17",
      "stage": "A",
      "topic": "CLI",
      "goal": "避免操作錯帳號",
      "action": "設定短期登入 profile",
      "proof": "遮罩設定",
      "reading": "JMESPath 精簡 JSON",
      "refs": [
        {
          "key": "CLI",
          "label": "AWS Docs 線上版（latest） · Configuring IAM Identity Center authentication with the AWS CLI › Configure your profile with the aws configure sso wizard ／ Sign in to an IAM Identity Center session ／ Run a command with your IAM Identity Center profile ／ Sign out of your IAM Identity Center sessions",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        },
        {
          "key": "XAZ",
          "label": "describe-availability-zones — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html"
        }
      ]
    },
    {
      "id": "A18",
      "stage": "A",
      "topic": "CLI",
      "goal": "避免操作錯帳號",
      "action": "查 caller identity",
      "proof": "帳號比對",
      "reading": "JMESPath 精簡 JSON",
      "refs": [
        {
          "key": "CLI",
          "label": "AWS Docs 線上版（latest） · Configuring IAM Identity Center authentication with the AWS CLI › Configure your profile with the aws configure sso wizard ／ Sign in to an IAM Identity Center session ／ Run a command with your IAM Identity Center profile ／ Sign out of your IAM Identity Center sessions",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        },
        {
          "key": "XAZ",
          "label": "describe-availability-zones — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html"
        }
      ]
    },
    {
      "id": "A19",
      "stage": "A",
      "topic": "CLI",
      "goal": "避免操作錯帳號",
      "action": "指定區域查 AZ",
      "proof": "區域清單",
      "reading": "JMESPath 精簡 JSON",
      "refs": [
        {
          "key": "CLI",
          "label": "AWS Docs 線上版（latest） · Configuring IAM Identity Center authentication with the AWS CLI › Configure your profile with the aws configure sso wizard ／ Sign in to an IAM Identity Center session ／ Run a command with your IAM Identity Center profile ／ Sign out of your IAM Identity Center sessions",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        },
        {
          "key": "XAZ",
          "label": "describe-availability-zones — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html"
        }
      ]
    },
    {
      "id": "A20",
      "stage": "A",
      "topic": "CLI",
      "goal": "避免操作錯帳號",
      "action": "比較錯誤 profile 回應",
      "proof": "失敗原因與復原",
      "reading": "JMESPath 精簡 JSON",
      "refs": [
        {
          "key": "CLI",
          "label": "AWS Docs 線上版（latest） · Configuring IAM Identity Center authentication with the AWS CLI › Configure your profile with the aws configure sso wizard ／ Sign in to an IAM Identity Center session ／ Run a command with your IAM Identity Center profile ／ Sign out of your IAM Identity Center sessions",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html"
        },
        {
          "key": "XSTS",
          "label": "get-caller-identity — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"
        },
        {
          "key": "XAZ",
          "label": "describe-availability-zones — AWS CLI 2.44.8 Command Reference › Examples ／ Output",
          "url": "https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-availability-zones.html"
        }
      ]
    },
    {
      "id": "A21",
      "stage": "A",
      "topic": "EC2",
      "goal": "管理執行個體生命週期",
      "action": "比較 AMI 與架構",
      "proof": "相容性表",
      "reading": "EC2 狀態碼排除啟動異常",
      "refs": [
        {
          "key": "EC2",
          "label": "AWS Docs 線上版（latest） · Get started with Amazon EC2 › Step 1: Launch an instance ／ Step 2: Connect to your instance ／ Step 3: Clean up your instance",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
        },
        {
          "key": "XSTATUS",
          "label": "AWS 線上版 · Status checks for Amazon EC2 instances › System status checks ／ Instance status checks ／ Attached EBS status checks",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html"
        },
        {
          "key": "XTERMINATE",
          "label": "AWS 線上版 · Preserve data when an instance is terminated › Default deletion behavior for EBS volumes ／ Check volume persistence settings",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html"
        }
      ]
    },
    {
      "id": "A22",
      "stage": "A",
      "topic": "EC2",
      "goal": "管理執行個體生命週期",
      "action": "規劃磁碟刪除選項",
      "proof": "保留規則",
      "reading": "EC2 狀態碼排除啟動異常",
      "refs": [
        {
          "key": "EC2",
          "label": "AWS Docs 線上版（latest） · Get started with Amazon EC2 › Step 1: Launch an instance ／ Step 2: Connect to your instance ／ Step 3: Clean up your instance",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
        },
        {
          "key": "XSTATUS",
          "label": "AWS 線上版 · Status checks for Amazon EC2 instances › System status checks ／ Instance status checks ／ Attached EBS status checks",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html"
        },
        {
          "key": "XTERMINATE",
          "label": "AWS 線上版 · Preserve data when an instance is terminated › Default deletion behavior for EBS volumes ／ Check volume persistence settings",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html"
        }
      ]
    },
    {
      "id": "A23",
      "stage": "A",
      "topic": "EC2",
      "goal": "管理執行個體生命週期",
      "action": "啟動受限測試機",
      "proof": "狀態與標籤",
      "reading": "EC2 狀態碼排除啟動異常",
      "refs": [
        {
          "key": "EC2",
          "label": "AWS Docs 線上版（latest） · Get started with Amazon EC2 › Step 1: Launch an instance ／ Step 2: Connect to your instance ／ Step 3: Clean up your instance",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
        },
        {
          "key": "XSTATUS",
          "label": "AWS 線上版 · Status checks for Amazon EC2 instances › System status checks ／ Instance status checks ／ Attached EBS status checks",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html"
        },
        {
          "key": "XTERMINATE",
          "label": "AWS 線上版 · Preserve data when an instance is terminated › Default deletion behavior for EBS volumes ／ Check volume persistence settings",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html"
        }
      ]
    },
    {
      "id": "A24",
      "stage": "A",
      "topic": "EC2",
      "goal": "管理執行個體生命週期",
      "action": "檢查系統與執行個體狀態",
      "proof": "主機及客體檢查差異",
      "reading": "EC2 狀態碼排除啟動異常",
      "refs": [
        {
          "key": "EC2",
          "label": "AWS Docs 線上版（latest） · Get started with Amazon EC2 › Step 1: Launch an instance ／ Step 2: Connect to your instance ／ Step 3: Clean up your instance",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
        },
        {
          "key": "XSTATUS",
          "label": "AWS 線上版 · Status checks for Amazon EC2 instances › System status checks ／ Instance status checks ／ Attached EBS status checks",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html"
        },
        {
          "key": "XTERMINATE",
          "label": "AWS 線上版 · Preserve data when an instance is terminated › Default deletion behavior for EBS volumes ／ Check volume persistence settings",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html"
        }
      ]
    },
    {
      "id": "A25",
      "stage": "A",
      "topic": "EC2",
      "goal": "管理執行個體生命週期",
      "action": "停止再終止並查卷",
      "proof": "無孤卷證據",
      "reading": "EC2 狀態碼排除啟動異常",
      "refs": [
        {
          "key": "EC2",
          "label": "AWS Docs 線上版（latest） · Get started with Amazon EC2 › Step 1: Launch an instance ／ Step 2: Connect to your instance ／ Step 3: Clean up your instance",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
        },
        {
          "key": "XSTATUS",
          "label": "AWS 線上版 · Status checks for Amazon EC2 instances › System status checks ／ Instance status checks ／ Attached EBS status checks",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html"
        },
        {
          "key": "XTERMINATE",
          "label": "AWS 線上版 · Preserve data when an instance is terminated › Default deletion behavior for EBS volumes ／ Check volume persistence settings",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html"
        }
      ]
    },
    {
      "id": "A26",
      "stage": "A",
      "topic": "安全群組",
      "goal": "縮小入口",
      "action": "畫來源至服務流向",
      "proof": "五元組",
      "reading": "連線追蹤解釋舊連線",
      "refs": [
        {
          "key": "SG",
          "label": "AWS Docs 線上版（latest） · Security group rules › Security group rule basics ／ Components of a security group rule ／ Security group referencing",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
        },
        {
          "key": "XTRACK",
          "label": "AWS 線上版 · Amazon EC2 security group connection tracking › Untracked connections ／ Automatically tracked connections",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html"
        }
      ]
    },
    {
      "id": "A27",
      "stage": "A",
      "topic": "安全群組",
      "goal": "縮小入口",
      "action": "建立無入站群組",
      "proof": "規則快照",
      "reading": "連線追蹤解釋舊連線",
      "refs": [
        {
          "key": "SG",
          "label": "AWS Docs 線上版（latest） · Security group rules › Security group rule basics ／ Components of a security group rule ／ Security group referencing",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
        },
        {
          "key": "XTRACK",
          "label": "AWS 線上版 · Amazon EC2 security group connection tracking › Untracked connections ／ Automatically tracked connections",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html"
        }
      ]
    },
    {
      "id": "A28",
      "stage": "A",
      "topic": "安全群組",
      "goal": "縮小入口",
      "action": "僅放行測試端口及來源",
      "proof": "限定 CIDR",
      "reading": "連線追蹤解釋舊連線",
      "refs": [
        {
          "key": "SG",
          "label": "AWS Docs 線上版（latest） · Security group rules › Security group rule basics ／ Components of a security group rule ／ Security group referencing",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
        },
        {
          "key": "XTRACK",
          "label": "AWS 線上版 · Amazon EC2 security group connection tracking › Untracked connections ／ Automatically tracked connections",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html"
        }
      ]
    },
    {
      "id": "A29",
      "stage": "A",
      "topic": "安全群組",
      "goal": "縮小入口",
      "action": "比較合法與其他來源",
      "proof": "兩組測試",
      "reading": "連線追蹤解釋舊連線",
      "refs": [
        {
          "key": "SG",
          "label": "AWS Docs 線上版（latest） · Security group rules › Security group rule basics ／ Components of a security group rule ／ Security group referencing",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
        },
        {
          "key": "XTRACK",
          "label": "AWS 線上版 · Amazon EC2 security group connection tracking › Untracked connections ／ Automatically tracked connections",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html"
        }
      ]
    },
    {
      "id": "A30",
      "stage": "A",
      "topic": "安全群組",
      "goal": "縮小入口",
      "action": "撤規則重建連線",
      "proof": "新連線失敗證據",
      "reading": "連線追蹤解釋舊連線",
      "refs": [
        {
          "key": "SG",
          "label": "AWS Docs 線上版（latest） · Security group rules › Security group rule basics ／ Components of a security group rule ／ Security group referencing",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
        },
        {
          "key": "XTRACK",
          "label": "AWS 線上版 · Amazon EC2 security group connection tracking › Untracked connections ／ Automatically tracked connections",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html"
        }
      ]
    },
    {
      "id": "A31",
      "stage": "A",
      "topic": "遠端管理",
      "goal": "免開 SSH 排障",
      "action": "核對 SSM Agent",
      "proof": "版本與服務狀態",
      "reading": "VPC 端點減少公開流量",
      "refs": [
        {
          "key": "SSM",
          "label": "AWS Docs 線上版（latest） · Setting up Session Manager › Topics › Step 1–4（先決條件、執行個體權限、存取及偏好設定）",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html"
        },
        {
          "key": "XSSM",
          "label": "AWS 線上版 · Start a session › Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html"
        }
      ]
    },
    {
      "id": "A32",
      "stage": "A",
      "topic": "遠端管理",
      "goal": "免開 SSH 排障",
      "action": "檢查實例角色",
      "proof": "必要權限",
      "reading": "VPC 端點減少公開流量",
      "refs": [
        {
          "key": "SSM",
          "label": "AWS Docs 線上版（latest） · Setting up Session Manager › Topics › Step 1–4（先決條件、執行個體權限、存取及偏好設定）",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html"
        },
        {
          "key": "XSSM",
          "label": "AWS 線上版 · Start a session › Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html"
        }
      ]
    },
    {
      "id": "A33",
      "stage": "A",
      "topic": "遠端管理",
      "goal": "免開 SSH 排障",
      "action": "確認 HTTPS 出站路徑",
      "proof": "端點解析",
      "reading": "VPC 端點減少公開流量",
      "refs": [
        {
          "key": "SSM",
          "label": "AWS Docs 線上版（latest） · Setting up Session Manager › Topics › Step 1–4（先決條件、執行個體權限、存取及偏好設定）",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html"
        },
        {
          "key": "XSSM",
          "label": "AWS 線上版 · Start a session › Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html"
        }
      ]
    },
    {
      "id": "A34",
      "stage": "A",
      "topic": "遠端管理",
      "goal": "免開 SSH 排障",
      "action": "開啟 Session Manager",
      "proof": "無入站登入輸出",
      "reading": "VPC 端點減少公開流量",
      "refs": [
        {
          "key": "SSM",
          "label": "AWS Docs 線上版（latest） · Setting up Session Manager › Topics › Step 1–4（先決條件、執行個體權限、存取及偏好設定）",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html"
        },
        {
          "key": "XSSM",
          "label": "AWS 線上版 · Start a session › Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html"
        }
      ]
    },
    {
      "id": "A35",
      "stage": "A",
      "topic": "遠端管理",
      "goal": "免開 SSH 排障",
      "action": "結束並查工作階段",
      "proof": "結束時間",
      "reading": "VPC 端點減少公開流量",
      "refs": [
        {
          "key": "SSM",
          "label": "AWS Docs 線上版（latest） · Setting up Session Manager › Topics › Step 1–4（先決條件、執行個體權限、存取及偏好設定）",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html"
        },
        {
          "key": "XSSM",
          "label": "AWS 線上版 · Start a session › Starting a session (AWS CLI)，比對主控台與 CLI 的連線方式",
          "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html"
        }
      ]
    },
    {
      "id": "A36",
      "stage": "A",
      "topic": "VPC",
      "goal": "切分故障域",
      "action": "選不重疊網段",
      "proof": "CIDR 表",
      "reading": "IPAM 規劃擴充",
      "refs": [
        {
          "key": "VPC",
          "label": "AWS Docs 線上版（latest） · Example: VPC with servers in private subnets and NAT › Routing ／ Security ／ 1. Create the VPC ／ 3. Test your configuration ／ 4. Clean up",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html"
        },
        {
          "key": "XSIZE",
          "label": "AWS 線上版 · Subnet CIDR blocks › Subnet sizing for IPv4",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
        }
      ]
    },
    {
      "id": "A37",
      "stage": "A",
      "topic": "VPC",
      "goal": "切分故障域",
      "action": "切兩區公私子網",
      "proof": "AZ 配置",
      "reading": "IPAM 規劃擴充",
      "refs": [
        {
          "key": "VPC",
          "label": "AWS Docs 線上版（latest） · Example: VPC with servers in private subnets and NAT › Routing ／ Security ／ 1. Create the VPC ／ 3. Test your configuration ／ 4. Clean up",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html"
        },
        {
          "key": "XSIZE",
          "label": "AWS 線上版 · Subnet CIDR blocks › Subnet sizing for IPv4",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
        }
      ]
    },
    {
      "id": "A38",
      "stage": "A",
      "topic": "VPC",
      "goal": "切分故障域",
      "action": "算保留位址",
      "proof": "容量算式",
      "reading": "IPAM 規劃擴充",
      "refs": [
        {
          "key": "VPC",
          "label": "AWS Docs 線上版（latest） · Example: VPC with servers in private subnets and NAT › Routing ／ Security ／ 1. Create the VPC ／ 3. Test your configuration ／ 4. Clean up",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html"
        },
        {
          "key": "XSIZE",
          "label": "AWS 線上版 · Subnet CIDR blocks › Subnet sizing for IPv4",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
        }
      ]
    },
    {
      "id": "A39",
      "stage": "A",
      "topic": "VPC",
      "goal": "切分故障域",
      "action": "建立隔離子網",
      "proof": "子網屬性",
      "reading": "IPAM 規劃擴充",
      "refs": [
        {
          "key": "VPC",
          "label": "AWS Docs 線上版（latest） · Example: VPC with servers in private subnets and NAT › Routing ／ Security ／ 1. Create the VPC ／ 3. Test your configuration ／ 4. Clean up",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html"
        },
        {
          "key": "XSIZE",
          "label": "AWS 線上版 · Subnet CIDR blocks › Subnet sizing for IPv4",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
        }
      ]
    },
    {
      "id": "A40",
      "stage": "A",
      "topic": "VPC",
      "goal": "切分故障域",
      "action": "核對可用 IP 並清理",
      "proof": "實測差異",
      "reading": "IPAM 規劃擴充",
      "refs": [
        {
          "key": "VPC",
          "label": "AWS Docs 線上版（latest） · Example: VPC with servers in private subnets and NAT › Routing ／ Security ／ 1. Create the VPC ／ 3. Test your configuration ／ 4. Clean up",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html"
        },
        {
          "key": "XSIZE",
          "label": "AWS 線上版 · Subnet CIDR blocks › Subnet sizing for IPv4",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
        }
      ]
    },
    {
      "id": "A41",
      "stage": "A",
      "topic": "路由表",
      "goal": "判定下一跳",
      "action": "讀主路由表",
      "proof": "local 範圍",
      "reading": "Reachability Analyzer 檢查路徑",
      "refs": [
        {
          "key": "ROUTE",
          "label": "AWS Docs 線上版（latest） · Subnet route tables › Routes ／ Custom route tables ／ Subnet route table association",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
        },
        {
          "key": "XLONGEST",
          "label": "AWS 線上版 · How route priority works › Longest prefix match",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html"
        }
      ]
    },
    {
      "id": "A42",
      "stage": "A",
      "topic": "路由表",
      "goal": "判定下一跳",
      "action": "關聯自訂表",
      "proof": "關聯證據",
      "reading": "Reachability Analyzer 檢查路徑",
      "refs": [
        {
          "key": "ROUTE",
          "label": "AWS Docs 線上版（latest） · Subnet route tables › Routes ／ Custom route tables ／ Subnet route table association",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
        },
        {
          "key": "XLONGEST",
          "label": "AWS 線上版 · How route priority works › Longest prefix match",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html"
        }
      ]
    },
    {
      "id": "A43",
      "stage": "A",
      "topic": "路由表",
      "goal": "判定下一跳",
      "action": "畫 IGW 路徑",
      "proof": "公開 IP 前提",
      "reading": "Reachability Analyzer 檢查路徑",
      "refs": [
        {
          "key": "ROUTE",
          "label": "AWS Docs 線上版（latest） · Subnet route tables › Routes ／ Custom route tables ／ Subnet route table association",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
        },
        {
          "key": "XLONGEST",
          "label": "AWS 線上版 · How route priority works › Longest prefix match",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html"
        }
      ]
    },
    {
      "id": "A44",
      "stage": "A",
      "topic": "路由表",
      "goal": "判定下一跳",
      "action": "加入較精確路由案例",
      "proof": "最長前綴答案",
      "reading": "Reachability Analyzer 檢查路徑",
      "refs": [
        {
          "key": "ROUTE",
          "label": "AWS Docs 線上版（latest） · Subnet route tables › Routes ／ Custom route tables ／ Subnet route table association",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
        },
        {
          "key": "XLONGEST",
          "label": "AWS 線上版 · How route priority works › Longest prefix match",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html"
        }
      ]
    },
    {
      "id": "A45",
      "stage": "A",
      "topic": "路由表",
      "goal": "判定下一跳",
      "action": "移除預設路由推演",
      "proof": "可達性變化",
      "reading": "Reachability Analyzer 檢查路徑",
      "refs": [
        {
          "key": "ROUTE",
          "label": "AWS Docs 線上版（latest） · Subnet route tables › Routes ／ Custom route tables ／ Subnet route table association",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
        },
        {
          "key": "XLONGEST",
          "label": "AWS 線上版 · How route priority works › Longest prefix match",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html"
        }
      ]
    },
    {
      "id": "A46",
      "stage": "A",
      "topic": "NAT",
      "goal": "分析私網出站",
      "action": "畫公有 NAT 拓撲",
      "proof": "轉換前後位址",
      "reading": "Gateway endpoint 比較 S3 成本",
      "refs": [
        {
          "key": "NAT",
          "label": "AWS Docs 線上版（latest） · NAT gateways › connectivity types 段落（Public、Private）",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
        },
        {
          "key": "XNATPRICE",
          "label": "AWS 線上版 · Amazon VPC pricing › NAT Gateway-hour、1 GB 計價範例及 Regional NAT Gateway Pricing",
          "url": "https://aws.amazon.com/vpc/pricing/"
        }
      ]
    },
    {
      "id": "A47",
      "stage": "A",
      "topic": "NAT",
      "goal": "分析私網出站",
      "action": "填私網預設路由",
      "proof": "目標 ID 類型",
      "reading": "Gateway endpoint 比較 S3 成本",
      "refs": [
        {
          "key": "NAT",
          "label": "AWS Docs 線上版（latest） · NAT gateways › connectivity types 段落（Public、Private）",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
        },
        {
          "key": "XNATPRICE",
          "label": "AWS 線上版 · Amazon VPC pricing › NAT Gateway-hour、1 GB 計價範例及 Regional NAT Gateway Pricing",
          "url": "https://aws.amazon.com/vpc/pricing/"
        }
      ]
    },
    {
      "id": "A48",
      "stage": "A",
      "topic": "NAT",
      "goal": "分析私網出站",
      "action": "填 NAT 所在子網路由",
      "proof": "IGW 下一跳",
      "reading": "Gateway endpoint 比較 S3 成本",
      "refs": [
        {
          "key": "NAT",
          "label": "AWS Docs 線上版（latest） · NAT gateways › connectivity types 段落（Public、Private）",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
        },
        {
          "key": "XNATPRICE",
          "label": "AWS 線上版 · Amazon VPC pricing › NAT Gateway-hour、1 GB 計價範例及 Regional NAT Gateway Pricing",
          "url": "https://aws.amazon.com/vpc/pricing/"
        }
      ]
    },
    {
      "id": "A49",
      "stage": "A",
      "topic": "NAT",
      "goal": "分析私網出站",
      "action": "模擬單區中斷",
      "proof": "失效子網",
      "reading": "Gateway endpoint 比較 S3 成本",
      "refs": [
        {
          "key": "NAT",
          "label": "AWS Docs 線上版（latest） · NAT gateways › connectivity types 段落（Public、Private）",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
        },
        {
          "key": "XNATPRICE",
          "label": "AWS 線上版 · Amazon VPC pricing › NAT Gateway-hour、1 GB 計價範例及 Regional NAT Gateway Pricing",
          "url": "https://aws.amazon.com/vpc/pricing/"
        }
      ]
    },
    {
      "id": "A50",
      "stage": "A",
      "topic": "NAT",
      "goal": "分析私網出站",
      "action": "估每區 NAT 費用",
      "proof": "含每 GB 成本表",
      "reading": "Gateway endpoint 比較 S3 成本",
      "refs": [
        {
          "key": "NAT",
          "label": "AWS Docs 線上版（latest） · NAT gateways › connectivity types 段落（Public、Private）",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html"
        },
        {
          "key": "XNATPRICE",
          "label": "AWS 線上版 · Amazon VPC pricing › NAT Gateway-hour、1 GB 計價範例及 Regional NAT Gateway Pricing",
          "url": "https://aws.amazon.com/vpc/pricing/"
        }
      ]
    },
    {
      "id": "A51",
      "stage": "A",
      "topic": "網路 ACL",
      "goal": "定位單向阻斷",
      "action": "列雙向端口",
      "proof": "回程暫用端口",
      "reading": "作業系統 ephemeral port 範圍",
      "refs": [
        {
          "key": "ACL",
          "label": "AWS Docs 線上版（latest） · Control subnet traffic with network access control lists › Network ACL basics",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
        },
        {
          "key": "XACL",
          "label": "AWS 線上版 · Custom network ACLs for your VPC › Ephemeral ports，檢查無狀態規則的回程連接埠",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html"
        }
      ]
    },
    {
      "id": "A52",
      "stage": "A",
      "topic": "網路 ACL",
      "goal": "定位單向阻斷",
      "action": "設計編號規則",
      "proof": "排序表",
      "reading": "作業系統 ephemeral port 範圍",
      "refs": [
        {
          "key": "ACL",
          "label": "AWS Docs 線上版（latest） · Control subnet traffic with network access control lists › Network ACL basics",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
        },
        {
          "key": "XACL",
          "label": "AWS 線上版 · Custom network ACLs for your VPC › Ephemeral ports，檢查無狀態規則的回程連接埠",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html"
        }
      ]
    },
    {
      "id": "A53",
      "stage": "A",
      "topic": "網路 ACL",
      "goal": "定位單向阻斷",
      "action": "推演首條匹配",
      "proof": "命中編號",
      "reading": "作業系統 ephemeral port 範圍",
      "refs": [
        {
          "key": "ACL",
          "label": "AWS Docs 線上版（latest） · Control subnet traffic with network access control lists › Network ACL basics",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
        },
        {
          "key": "XACL",
          "label": "AWS 線上版 · Custom network ACLs for your VPC › Ephemeral ports，檢查無狀態規則的回程連接埠",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html"
        }
      ]
    },
    {
      "id": "A54",
      "stage": "A",
      "topic": "網路 ACL",
      "goal": "定位單向阻斷",
      "action": "刪回程規則做紙上測試",
      "proof": "逾時解釋",
      "reading": "作業系統 ephemeral port 範圍",
      "refs": [
        {
          "key": "ACL",
          "label": "AWS Docs 線上版（latest） · Control subnet traffic with network access control lists › Network ACL basics",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
        },
        {
          "key": "XACL",
          "label": "AWS 線上版 · Custom network ACLs for your VPC › Ephemeral ports，檢查無狀態規則的回程連接埠",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html"
        }
      ]
    },
    {
      "id": "A55",
      "stage": "A",
      "topic": "網路 ACL",
      "goal": "定位單向阻斷",
      "action": "對照 SG 修正",
      "proof": "雙向允許矩陣",
      "reading": "作業系統 ephemeral port 範圍",
      "refs": [
        {
          "key": "ACL",
          "label": "AWS Docs 線上版（latest） · Control subnet traffic with network access control lists › Network ACL basics",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
        },
        {
          "key": "XACL",
          "label": "AWS 線上版 · Custom network ACLs for your VPC › Ephemeral ports，檢查無狀態規則的回程連接埠",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html"
        }
      ]
    },
    {
      "id": "A56",
      "stage": "A",
      "topic": "流量紀錄",
      "goal": "用證據界定拒絕",
      "action": "選 ENI 與欄位",
      "proof": "擷取範圍",
      "reading": "Athena 查歷史流量",
      "refs": [
        {
          "key": "FLOW",
          "label": "AWS Docs 線上版（latest） · Flow log records › Default format ／ Available fields",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html"
        },
        {
          "key": "XFLOW",
          "label": "AWS 線上版 · Flow log record examples › Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html"
        }
      ]
    },
    {
      "id": "A57",
      "stage": "A",
      "topic": "流量紀錄",
      "goal": "用證據界定拒絕",
      "action": "解析一筆 ACCEPT",
      "proof": "方向與時間",
      "reading": "Athena 查歷史流量",
      "refs": [
        {
          "key": "FLOW",
          "label": "AWS Docs 線上版（latest） · Flow log records › Default format ／ Available fields",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html"
        },
        {
          "key": "XFLOW",
          "label": "AWS 線上版 · Flow log record examples › Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html"
        }
      ]
    },
    {
      "id": "A58",
      "stage": "A",
      "topic": "流量紀錄",
      "goal": "用證據界定拒絕",
      "action": "解析一筆 REJECT",
      "proof": "五元組",
      "reading": "Athena 查歷史流量",
      "refs": [
        {
          "key": "FLOW",
          "label": "AWS Docs 線上版（latest） · Flow log records › Default format ／ Available fields",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html"
        },
        {
          "key": "XFLOW",
          "label": "AWS 線上版 · Flow log record examples › Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html"
        }
      ]
    },
    {
      "id": "A59",
      "stage": "A",
      "topic": "流量紀錄",
      "goal": "用證據界定拒絕",
      "action": "依來源聚合樣本",
      "proof": "筆數核對",
      "reading": "Athena 查歷史流量",
      "refs": [
        {
          "key": "FLOW",
          "label": "AWS Docs 線上版（latest） · Flow log records › Default format ／ Available fields",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html"
        },
        {
          "key": "XFLOW",
          "label": "AWS 線上版 · Flow log record examples › Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html"
        }
      ]
    },
    {
      "id": "A60",
      "stage": "A",
      "topic": "流量紀錄",
      "goal": "用證據界定拒絕",
      "action": "對照規則找待驗假設",
      "proof": "指出紀錄無法區分的阻斷點",
      "reading": "Athena 查歷史流量",
      "refs": [
        {
          "key": "FLOW",
          "label": "AWS Docs 線上版（latest） · Flow log records › Default format ／ Available fields",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html"
        },
        {
          "key": "XFLOW",
          "label": "AWS 線上版 · Flow log record examples › Accepted and rejected traffic、Security group and network ACL rules，辨識流向與處置結果",
          "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html"
        }
      ]
    },
    {
      "id": "A61",
      "stage": "A",
      "topic": "S3",
      "goal": "管理私有物件",
      "action": "建封鎖公開存取的桶",
      "proof": "公開封鎖設定",
      "reading": "預簽網址評估暫時分享",
      "refs": [
        {
          "key": "S3",
          "label": "AWS Docs 線上版（latest） · Getting started with Amazon S3 › Step 1–5（建立 bucket 至清除）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
        },
        {
          "key": "XBLOCK",
          "label": "AWS 線上版 · Blocking public access to your Amazon S3 storage › Block public access settings",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"
        }
      ]
    },
    {
      "id": "A62",
      "stage": "A",
      "topic": "S3",
      "goal": "管理私有物件",
      "action": "上傳合成檔",
      "proof": "物件鍵",
      "reading": "預簽網址評估暫時分享",
      "refs": [
        {
          "key": "S3",
          "label": "AWS Docs 線上版（latest） · Getting started with Amazon S3 › Step 1–5（建立 bucket 至清除）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
        },
        {
          "key": "XBLOCK",
          "label": "AWS 線上版 · Blocking public access to your Amazon S3 storage › Block public access settings",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"
        }
      ]
    },
    {
      "id": "A63",
      "stage": "A",
      "topic": "S3",
      "goal": "管理私有物件",
      "action": "查物件中繼資料",
      "proof": "大小與類型",
      "reading": "預簽網址評估暫時分享",
      "refs": [
        {
          "key": "S3",
          "label": "AWS Docs 線上版（latest） · Getting started with Amazon S3 › Step 1–5（建立 bucket 至清除）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
        },
        {
          "key": "XBLOCK",
          "label": "AWS 線上版 · Blocking public access to your Amazon S3 storage › Block public access settings",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"
        }
      ]
    },
    {
      "id": "A64",
      "stage": "A",
      "topic": "S3",
      "goal": "管理私有物件",
      "action": "下載核對雜湊",
      "proof": "一致的摘要",
      "reading": "預簽網址評估暫時分享",
      "refs": [
        {
          "key": "S3",
          "label": "AWS Docs 線上版（latest） · Getting started with Amazon S3 › Step 1–5（建立 bucket 至清除）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
        },
        {
          "key": "XBLOCK",
          "label": "AWS 線上版 · Blocking public access to your Amazon S3 storage › Block public access settings",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"
        }
      ]
    },
    {
      "id": "A65",
      "stage": "A",
      "topic": "S3",
      "goal": "管理私有物件",
      "action": "測匿名拒絕並清理",
      "proof": "拒絕及刪除結果",
      "reading": "預簽網址評估暫時分享",
      "refs": [
        {
          "key": "S3",
          "label": "AWS Docs 線上版（latest） · Getting started with Amazon S3 › Step 1–5（建立 bucket 至清除）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
        },
        {
          "key": "XBLOCK",
          "label": "AWS 線上版 · Blocking public access to your Amazon S3 storage › Block public access settings",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html"
        }
      ]
    },
    {
      "id": "A66",
      "stage": "A",
      "topic": "版本復原",
      "goal": "還原誤刪資料",
      "action": "開啟版本控制",
      "proof": "狀態",
      "reading": "生命週期管理非目前版本",
      "refs": [
        {
          "key": "S3VER",
          "label": "AWS Docs 線上版（latest） · Retaining multiple versions of objects with S3 Versioning › Unversioned, versioning-enabled, and versioning-suspended buckets ／ Using S3 Versioning with S3 Lifecycle",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
        },
        {
          "key": "XDELETE",
          "label": "AWS 線上版 · Deleting object versions from a versioning-enabled bucket › Delete request use cases ／ To delete object versions",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html"
        },
        {
          "key": "XS3VER",
          "label": "AWS 線上版 · Retrieving object versions from a versioning-enabled bucket › GET versionId 段，比對最新版本與指定版本的內容",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html"
        },
        {
          "key": "XEMPTY",
          "label": "AWS 線上版 · Emptying a general purpose bucket › 首兩段（versions、delete markers）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html"
        }
      ]
    },
    {
      "id": "A67",
      "stage": "A",
      "topic": "版本復原",
      "goal": "還原誤刪資料",
      "action": "同鍵寫兩版",
      "proof": "兩個版本 ID",
      "reading": "生命週期管理非目前版本",
      "refs": [
        {
          "key": "S3VER",
          "label": "AWS Docs 線上版（latest） · Retaining multiple versions of objects with S3 Versioning › Unversioned, versioning-enabled, and versioning-suspended buckets ／ Using S3 Versioning with S3 Lifecycle",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
        },
        {
          "key": "XDELETE",
          "label": "AWS 線上版 · Deleting object versions from a versioning-enabled bucket › Delete request use cases ／ To delete object versions",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html"
        },
        {
          "key": "XS3VER",
          "label": "AWS 線上版 · Retrieving object versions from a versioning-enabled bucket › GET versionId 段，比對最新版本與指定版本的內容",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html"
        },
        {
          "key": "XEMPTY",
          "label": "AWS 線上版 · Emptying a general purpose bucket › 首兩段（versions、delete markers）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html"
        }
      ]
    },
    {
      "id": "A68",
      "stage": "A",
      "topic": "版本復原",
      "goal": "還原誤刪資料",
      "action": "刪除目前物件",
      "proof": "刪除標記",
      "reading": "生命週期管理非目前版本",
      "refs": [
        {
          "key": "S3VER",
          "label": "AWS Docs 線上版（latest） · Retaining multiple versions of objects with S3 Versioning › Unversioned, versioning-enabled, and versioning-suspended buckets ／ Using S3 Versioning with S3 Lifecycle",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
        },
        {
          "key": "XDELETE",
          "label": "AWS 線上版 · Deleting object versions from a versioning-enabled bucket › Delete request use cases ／ To delete object versions",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html"
        },
        {
          "key": "XS3VER",
          "label": "AWS 線上版 · Retrieving object versions from a versioning-enabled bucket › GET versionId 段，比對最新版本與指定版本的內容",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html"
        },
        {
          "key": "XEMPTY",
          "label": "AWS 線上版 · Emptying a general purpose bucket › 首兩段（versions、delete markers）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html"
        }
      ]
    },
    {
      "id": "A69",
      "stage": "A",
      "topic": "版本復原",
      "goal": "還原誤刪資料",
      "action": "取回舊版",
      "proof": "還原內容差異",
      "reading": "生命週期管理非目前版本",
      "refs": [
        {
          "key": "S3VER",
          "label": "AWS Docs 線上版（latest） · Retaining multiple versions of objects with S3 Versioning › Unversioned, versioning-enabled, and versioning-suspended buckets ／ Using S3 Versioning with S3 Lifecycle",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
        },
        {
          "key": "XDELETE",
          "label": "AWS 線上版 · Deleting object versions from a versioning-enabled bucket › Delete request use cases ／ To delete object versions",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html"
        },
        {
          "key": "XS3VER",
          "label": "AWS 線上版 · Retrieving object versions from a versioning-enabled bucket › GET versionId 段，比對最新版本與指定版本的內容",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html"
        },
        {
          "key": "XEMPTY",
          "label": "AWS 線上版 · Emptying a general purpose bucket › 首兩段（versions、delete markers）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html"
        }
      ]
    },
    {
      "id": "A70",
      "stage": "A",
      "topic": "版本復原",
      "goal": "還原誤刪資料",
      "action": "列出並清除所有版本",
      "proof": "空桶清單",
      "reading": "生命週期管理非目前版本",
      "refs": [
        {
          "key": "S3VER",
          "label": "AWS Docs 線上版（latest） · Retaining multiple versions of objects with S3 Versioning › Unversioned, versioning-enabled, and versioning-suspended buckets ／ Using S3 Versioning with S3 Lifecycle",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
        },
        {
          "key": "XDELETE",
          "label": "AWS 線上版 · Deleting object versions from a versioning-enabled bucket › Delete request use cases ／ To delete object versions",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html"
        },
        {
          "key": "XS3VER",
          "label": "AWS 線上版 · Retrieving object versions from a versioning-enabled bucket › GET versionId 段，比對最新版本與指定版本的內容",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/RetrievingObjectVersions.html"
        },
        {
          "key": "XEMPTY",
          "label": "AWS 線上版 · Emptying a general purpose bucket › 首兩段（versions、delete markers）",
          "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/empty-bucket.html"
        }
      ]
    },
    {
      "id": "A71",
      "stage": "A",
      "topic": "區塊儲存",
      "goal": "安全掛載資料卷",
      "action": "確認實例 AZ",
      "proof": "區域配對",
      "reading": "NVMe 命名避免誤選磁碟",
      "refs": [
        {
          "key": "EBS",
          "label": "AWS Docs 線上版（latest） · Make an Amazon EBS volume available for use › Format and mount an attached volume ／ Automatically mount an attached volume after reboot",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html"
        },
        {
          "key": "XATTACH",
          "label": "AWS 線上版 · Attach an Amazon EBS volume to an Amazon EC2 instance › 同 AZ 限制、Attach volume 操作段",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html"
        },
        {
          "key": "XDETACH",
          "label": "AWS 線上版 · Detach an Amazon EBS volume from an Amazon EC2 instance › Unmount and detach a volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html"
        }
      ]
    },
    {
      "id": "A72",
      "stage": "A",
      "topic": "區塊儲存",
      "goal": "安全掛載資料卷",
      "action": "建立同區空卷",
      "proof": "容量類型",
      "reading": "NVMe 命名避免誤選磁碟",
      "refs": [
        {
          "key": "EBS",
          "label": "AWS Docs 線上版（latest） · Make an Amazon EBS volume available for use › Format and mount an attached volume ／ Automatically mount an attached volume after reboot",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html"
        },
        {
          "key": "XATTACH",
          "label": "AWS 線上版 · Attach an Amazon EBS volume to an Amazon EC2 instance › 同 AZ 限制、Attach volume 操作段",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html"
        },
        {
          "key": "XDETACH",
          "label": "AWS 線上版 · Detach an Amazon EBS volume from an Amazon EC2 instance › Unmount and detach a volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html"
        }
      ]
    },
    {
      "id": "A73",
      "stage": "A",
      "topic": "區塊儲存",
      "goal": "安全掛載資料卷",
      "action": "掛載至實例並辨識裝置",
      "proof": "序號與 lsblk 對照",
      "reading": "NVMe 命名避免誤選磁碟",
      "refs": [
        {
          "key": "EBS",
          "label": "AWS Docs 線上版（latest） · Make an Amazon EBS volume available for use › Format and mount an attached volume ／ Automatically mount an attached volume after reboot",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html"
        },
        {
          "key": "XATTACH",
          "label": "AWS 線上版 · Attach an Amazon EBS volume to an Amazon EC2 instance › 同 AZ 限制、Attach volume 操作段",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html"
        },
        {
          "key": "XDETACH",
          "label": "AWS 線上版 · Detach an Amazon EBS volume from an Amazon EC2 instance › Unmount and detach a volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html"
        }
      ]
    },
    {
      "id": "A74",
      "stage": "A",
      "topic": "區塊儲存",
      "goal": "安全掛載資料卷",
      "action": "僅對新空卷建立檔案系統並寫入",
      "proof": "測試檔讀回",
      "reading": "NVMe 命名避免誤選磁碟",
      "refs": [
        {
          "key": "EBS",
          "label": "AWS Docs 線上版（latest） · Make an Amazon EBS volume available for use › Format and mount an attached volume ／ Automatically mount an attached volume after reboot",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html"
        },
        {
          "key": "XATTACH",
          "label": "AWS 線上版 · Attach an Amazon EBS volume to an Amazon EC2 instance › 同 AZ 限制、Attach volume 操作段",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html"
        },
        {
          "key": "XDETACH",
          "label": "AWS 線上版 · Detach an Amazon EBS volume from an Amazon EC2 instance › Unmount and detach a volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html"
        }
      ]
    },
    {
      "id": "A75",
      "stage": "A",
      "topic": "區塊儲存",
      "goal": "安全掛載資料卷",
      "action": "卸載分離清理",
      "proof": "無殘卷",
      "reading": "NVMe 命名避免誤選磁碟",
      "refs": [
        {
          "key": "EBS",
          "label": "AWS Docs 線上版（latest） · Make an Amazon EBS volume available for use › Format and mount an attached volume ／ Automatically mount an attached volume after reboot",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html"
        },
        {
          "key": "XATTACH",
          "label": "AWS 線上版 · Attach an Amazon EBS volume to an Amazon EC2 instance › 同 AZ 限制、Attach volume 操作段",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html"
        },
        {
          "key": "XDETACH",
          "label": "AWS 線上版 · Detach an Amazon EBS volume from an Amazon EC2 instance › Unmount and detach a volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-detaching-volume.html"
        }
      ]
    },
    {
      "id": "A76",
      "stage": "A",
      "topic": "快照",
      "goal": "驗證可還原性",
      "action": "寫入校驗檔並停止寫入",
      "proof": "一致性措施",
      "reading": "EBS 加密與跨區複製",
      "refs": [
        {
          "key": "SNAP",
          "label": "AWS Docs 線上版（latest） · Create Amazon EBS snapshots › Snapshot encryption ／ Considerations for creating snapshots",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html"
        },
        {
          "key": "XSNAP",
          "label": "AWS 線上版 · Create a snapshot of an EBS volume › Snapshots → Create snapshot，核對來源 Volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html"
        },
        {
          "key": "XEBS",
          "label": "AWS 線上版 · Replace an Amazon EBS volume using a snapshot › Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html"
        }
      ]
    },
    {
      "id": "A77",
      "stage": "A",
      "topic": "快照",
      "goal": "驗證可還原性",
      "action": "建立快照",
      "proof": "來源關聯",
      "reading": "EBS 加密與跨區複製",
      "refs": [
        {
          "key": "SNAP",
          "label": "AWS Docs 線上版（latest） · Create Amazon EBS snapshots › Snapshot encryption ／ Considerations for creating snapshots",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html"
        },
        {
          "key": "XSNAP",
          "label": "AWS 線上版 · Create a snapshot of an EBS volume › Snapshots → Create snapshot，核對來源 Volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html"
        },
        {
          "key": "XEBS",
          "label": "AWS 線上版 · Replace an Amazon EBS volume using a snapshot › Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html"
        }
      ]
    },
    {
      "id": "A78",
      "stage": "A",
      "topic": "快照",
      "goal": "驗證可還原性",
      "action": "等待完成後建新卷",
      "proof": "完成狀態",
      "reading": "EBS 加密與跨區複製",
      "refs": [
        {
          "key": "SNAP",
          "label": "AWS Docs 線上版（latest） · Create Amazon EBS snapshots › Snapshot encryption ／ Considerations for creating snapshots",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html"
        },
        {
          "key": "XSNAP",
          "label": "AWS 線上版 · Create a snapshot of an EBS volume › Snapshots → Create snapshot，核對來源 Volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html"
        },
        {
          "key": "XEBS",
          "label": "AWS 線上版 · Replace an Amazon EBS volume using a snapshot › Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html"
        }
      ]
    },
    {
      "id": "A79",
      "stage": "A",
      "topic": "快照",
      "goal": "驗證可還原性",
      "action": "唯讀掛載比對",
      "proof": "相同校驗值",
      "reading": "EBS 加密與跨區複製",
      "refs": [
        {
          "key": "SNAP",
          "label": "AWS Docs 線上版（latest） · Create Amazon EBS snapshots › Snapshot encryption ／ Considerations for creating snapshots",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html"
        },
        {
          "key": "XSNAP",
          "label": "AWS 線上版 · Create a snapshot of an EBS volume › Snapshots → Create snapshot，核對來源 Volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html"
        },
        {
          "key": "XEBS",
          "label": "AWS 線上版 · Replace an Amazon EBS volume using a snapshot › Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html"
        }
      ]
    },
    {
      "id": "A80",
      "stage": "A",
      "topic": "快照",
      "goal": "驗證可還原性",
      "action": "清理卷與快照",
      "proof": "清理清單",
      "reading": "EBS 加密與跨區複製",
      "refs": [
        {
          "key": "SNAP",
          "label": "AWS Docs 線上版（latest） · Create Amazon EBS snapshots › Snapshot encryption ／ Considerations for creating snapshots",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-snapshot.html"
        },
        {
          "key": "XSNAP",
          "label": "AWS 線上版 · Create a snapshot of an EBS volume › Snapshots → Create snapshot，核對來源 Volume",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-create-snapshot.html"
        },
        {
          "key": "XEBS",
          "label": "AWS 線上版 · Replace an Amazon EBS volume using a snapshot › Create a volume from the snapshot 段，核對同一可用區與新磁碟 ID",
          "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html"
        }
      ]
    },
    {
      "id": "A81",
      "stage": "A",
      "topic": "ALB",
      "goal": "分流 HTTP 請求",
      "action": "畫兩區內部 ALB",
      "proof": "子網與 SG 圖",
      "reading": "Host 規則支援多站台",
      "refs": [
        {
          "key": "ALB",
          "label": "AWS Docs 線上版（latest） · Create an Application Load Balancer › Create the load balancer ／ Test the load balancer",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html"
        },
        {
          "key": "XPATHRULE",
          "label": "AWS 線上版 · Condition types for listener rules › Path conditions",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html"
        }
      ]
    },
    {
      "id": "A82",
      "stage": "A",
      "topic": "ALB",
      "goal": "分流 HTTP 請求",
      "action": "設定目標群組草案",
      "proof": "協定端口",
      "reading": "Host 規則支援多站台",
      "refs": [
        {
          "key": "ALB",
          "label": "AWS Docs 線上版（latest） · Create an Application Load Balancer › Create the load balancer ／ Test the load balancer",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html"
        },
        {
          "key": "XPATHRULE",
          "label": "AWS 線上版 · Condition types for listener rules › Path conditions",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html"
        }
      ]
    },
    {
      "id": "A83",
      "stage": "A",
      "topic": "ALB",
      "goal": "分流 HTTP 請求",
      "action": "定義監聽器",
      "proof": "預設行為",
      "reading": "Host 規則支援多站台",
      "refs": [
        {
          "key": "ALB",
          "label": "AWS Docs 線上版（latest） · Create an Application Load Balancer › Create the load balancer ／ Test the load balancer",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html"
        },
        {
          "key": "XPATHRULE",
          "label": "AWS 線上版 · Condition types for listener rules › Path conditions",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html"
        }
      ]
    },
    {
      "id": "A84",
      "stage": "A",
      "topic": "ALB",
      "goal": "分流 HTTP 請求",
      "action": "加路徑規則",
      "proof": "優先序",
      "reading": "Host 規則支援多站台",
      "refs": [
        {
          "key": "ALB",
          "label": "AWS Docs 線上版（latest） · Create an Application Load Balancer › Create the load balancer ／ Test the load balancer",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html"
        },
        {
          "key": "XPATHRULE",
          "label": "AWS 線上版 · Condition types for listener rules › Path conditions",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html"
        }
      ]
    },
    {
      "id": "A85",
      "stage": "A",
      "topic": "ALB",
      "goal": "分流 HTTP 請求",
      "action": "用三個 URL 推演分流",
      "proof": "命中結果表",
      "reading": "Host 規則支援多站台",
      "refs": [
        {
          "key": "ALB",
          "label": "AWS Docs 線上版（latest） · Create an Application Load Balancer › Create the load balancer ／ Test the load balancer",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-application-load-balancer.html"
        },
        {
          "key": "XPATHRULE",
          "label": "AWS 線上版 · Condition types for listener rules › Path conditions",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-condition-types.html"
        }
      ]
    },
    {
      "id": "A86",
      "stage": "A",
      "topic": "健康檢查",
      "goal": "修復目標離線",
      "action": "本機建立健康端點",
      "proof": "200 回應",
      "reading": "目標狀態原因碼辨識逾時",
      "refs": [
        {
          "key": "HEALTH",
          "label": "AWS Docs 線上版（latest） · Health checks for Application Load Balancer target groups › Health check settings ／ Target health status ／ Health check reason codes",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
        }
      ]
    },
    {
      "id": "A87",
      "stage": "A",
      "topic": "健康檢查",
      "goal": "修復目標離線",
      "action": "設檢查路徑與成功碼",
      "proof": "探測設定",
      "reading": "目標狀態原因碼辨識逾時",
      "refs": [
        {
          "key": "HEALTH",
          "label": "AWS Docs 線上版（latest） · Health checks for Application Load Balancer target groups › Health check settings ／ Target health status ／ Health check reason codes",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
        }
      ]
    },
    {
      "id": "A88",
      "stage": "A",
      "topic": "健康檢查",
      "goal": "修復目標離線",
      "action": "製造 404",
      "proof": "失敗存取紀錄",
      "reading": "目標狀態原因碼辨識逾時",
      "refs": [
        {
          "key": "HEALTH",
          "label": "AWS Docs 線上版（latest） · Health checks for Application Load Balancer target groups › Health check settings ／ Target health status ／ Health check reason codes",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
        }
      ]
    },
    {
      "id": "A89",
      "stage": "A",
      "topic": "健康檢查",
      "goal": "修復目標離線",
      "action": "比對失敗門檻",
      "proof": "估算判離時間",
      "reading": "目標狀態原因碼辨識逾時",
      "refs": [
        {
          "key": "HEALTH",
          "label": "AWS Docs 線上版（latest） · Health checks for Application Load Balancer target groups › Health check settings ／ Target health status ／ Health check reason codes",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
        }
      ]
    },
    {
      "id": "A90",
      "stage": "A",
      "topic": "健康檢查",
      "goal": "修復目標離線",
      "action": "修正後連續探測",
      "proof": "連續成功時間線",
      "reading": "目標狀態原因碼辨識逾時",
      "refs": [
        {
          "key": "HEALTH",
          "label": "AWS Docs 線上版（latest） · Health checks for Application Load Balancer target groups › Health check settings ／ Target health status ／ Health check reason codes",
          "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html"
        }
      ]
    },
    {
      "id": "A91",
      "stage": "A",
      "topic": "ASG",
      "goal": "維持服務容量",
      "action": "草擬啟動範本",
      "proof": "版本與映像",
      "reading": "Instance refresh 控制更新批次",
      "refs": [
        {
          "key": "ASG",
          "label": "AWS Docs 線上版（latest） · Tutorial: Create your first Auto Scaling group › Step 1–4、6（範本、群組、驗證、終止、清除）",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html"
        },
        {
          "key": "XREFRESH",
          "label": "AWS 線上版 · Undo changes with a manual or auto rollback › Manually start a rollback ／ Start an instance refresh with auto rollback",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html"
        }
      ]
    },
    {
      "id": "A92",
      "stage": "A",
      "topic": "ASG",
      "goal": "維持服務容量",
      "action": "選跨區子網",
      "proof": "兩區配置",
      "reading": "Instance refresh 控制更新批次",
      "refs": [
        {
          "key": "ASG",
          "label": "AWS Docs 線上版（latest） · Tutorial: Create your first Auto Scaling group › Step 1–4、6（範本、群組、驗證、終止、清除）",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html"
        },
        {
          "key": "XREFRESH",
          "label": "AWS 線上版 · Undo changes with a manual or auto rollback › Manually start a rollback ／ Start an instance refresh with auto rollback",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html"
        }
      ]
    },
    {
      "id": "A93",
      "stage": "A",
      "topic": "ASG",
      "goal": "維持服務容量",
      "action": "設定最小期望最大值",
      "proof": "容量不等式",
      "reading": "Instance refresh 控制更新批次",
      "refs": [
        {
          "key": "ASG",
          "label": "AWS Docs 線上版（latest） · Tutorial: Create your first Auto Scaling group › Step 1–4、6（範本、群組、驗證、終止、清除）",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html"
        },
        {
          "key": "XREFRESH",
          "label": "AWS 線上版 · Undo changes with a manual or auto rollback › Manually start a rollback ／ Start an instance refresh with auto rollback",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html"
        }
      ]
    },
    {
      "id": "A94",
      "stage": "A",
      "topic": "ASG",
      "goal": "維持服務容量",
      "action": "模擬一台失效",
      "proof": "替換狀態圖",
      "reading": "Instance refresh 控制更新批次",
      "refs": [
        {
          "key": "ASG",
          "label": "AWS Docs 線上版（latest） · Tutorial: Create your first Auto Scaling group › Step 1–4、6（範本、群組、驗證、終止、清除）",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html"
        },
        {
          "key": "XREFRESH",
          "label": "AWS 線上版 · Undo changes with a manual or auto rollback › Manually start a rollback ／ Start an instance refresh with auto rollback",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html"
        }
      ]
    },
    {
      "id": "A95",
      "stage": "A",
      "topic": "ASG",
      "goal": "維持服務容量",
      "action": "規劃更新回滾",
      "proof": "回復版本及條件",
      "reading": "Instance refresh 控制更新批次",
      "refs": [
        {
          "key": "ASG",
          "label": "AWS Docs 線上版（latest） · Tutorial: Create your first Auto Scaling group › Step 1–4、6（範本、群組、驗證、終止、清除）",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-your-first-auto-scaling-group.html"
        },
        {
          "key": "XREFRESH",
          "label": "AWS 線上版 · Undo changes with a manual or auto rollback › Manually start a rollback ／ Start an instance refresh with auto rollback",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html"
        }
      ]
    },
    {
      "id": "A96",
      "stage": "A",
      "topic": "動態擴縮",
      "goal": "避免容量震盪",
      "action": "選利用率指標",
      "proof": "指標隨容量變化理由",
      "reading": "Step scaling 比較尖峰反應",
      "refs": [
        {
          "key": "SCALE",
          "label": "AWS Docs 線上版（latest） · Target tracking scaling policies for Amazon EC2 Auto Scaling › Choose metrics ／ Define target value ／ Define instance warmup time",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html"
        }
      ]
    },
    {
      "id": "A97",
      "stage": "A",
      "topic": "動態擴縮",
      "goal": "避免容量震盪",
      "action": "定義目標追蹤",
      "proof": "政策草案",
      "reading": "Step scaling 比較尖峰反應",
      "refs": [
        {
          "key": "SCALE",
          "label": "AWS Docs 線上版（latest） · Target tracking scaling policies for Amazon EC2 Auto Scaling › Choose metrics ／ Define target value ／ Define instance warmup time",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html"
        }
      ]
    },
    {
      "id": "A98",
      "stage": "A",
      "topic": "動態擴縮",
      "goal": "避免容量震盪",
      "action": "用負載序列推估需求",
      "proof": "逐時容量表",
      "reading": "Step scaling 比較尖峰反應",
      "refs": [
        {
          "key": "SCALE",
          "label": "AWS Docs 線上版（latest） · Target tracking scaling policies for Amazon EC2 Auto Scaling › Choose metrics ／ Define target value ／ Define instance warmup time",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html"
        }
      ]
    },
    {
      "id": "A99",
      "stage": "A",
      "topic": "動態擴縮",
      "goal": "避免容量震盪",
      "action": "加入暖機時間",
      "proof": "暖機中判定",
      "reading": "Step scaling 比較尖峰反應",
      "refs": [
        {
          "key": "SCALE",
          "label": "AWS Docs 線上版（latest） · Target tracking scaling policies for Amazon EC2 Auto Scaling › Choose metrics ／ Define target value ／ Define instance warmup time",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html"
        }
      ]
    },
    {
      "id": "A100",
      "stage": "A",
      "topic": "動態擴縮",
      "goal": "避免容量震盪",
      "action": "測算達上限情境",
      "proof": "飽和告警條件",
      "reading": "Step scaling 比較尖峰反應",
      "refs": [
        {
          "key": "SCALE",
          "label": "AWS Docs 線上版（latest） · Target tracking scaling policies for Amazon EC2 Auto Scaling › Choose metrics ／ Define target value ／ Define instance warmup time",
          "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html"
        }
      ]
    },
    {
      "id": "A101",
      "stage": "A",
      "topic": "RDS",
      "goal": "隔離資料庫",
      "action": "設計 DB subnet group",
      "proof": "兩區私網圖",
      "reading": "RDS Proxy 管理連線",
      "refs": [
        {
          "key": "RDS",
          "label": "AWS Docs 線上版（latest） · Creating and connecting to a MySQL DB instance › Create a MySQL DB instance ／ Connect to a MySQL DB instance ／ Delete the EC2 instance and DB instance",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html"
        },
        {
          "key": "XRDSNET",
          "label": "AWS 線上版 · Working with a DB instance in a VPC › Working with DB subnet groups",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"
        }
      ]
    },
    {
      "id": "A102",
      "stage": "A",
      "topic": "RDS",
      "goal": "隔離資料庫",
      "action": "限定應用群組連線",
      "proof": "來源規則",
      "reading": "RDS Proxy 管理連線",
      "refs": [
        {
          "key": "RDS",
          "label": "AWS Docs 線上版（latest） · Creating and connecting to a MySQL DB instance › Create a MySQL DB instance ／ Connect to a MySQL DB instance ／ Delete the EC2 instance and DB instance",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html"
        },
        {
          "key": "XRDSNET",
          "label": "AWS 線上版 · Working with a DB instance in a VPC › Working with DB subnet groups",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"
        }
      ]
    },
    {
      "id": "A103",
      "stage": "A",
      "topic": "RDS",
      "goal": "隔離資料庫",
      "action": "選引擎與埠",
      "proof": "連線字串遮罩",
      "reading": "RDS Proxy 管理連線",
      "refs": [
        {
          "key": "RDS",
          "label": "AWS Docs 線上版（latest） · Creating and connecting to a MySQL DB instance › Create a MySQL DB instance ／ Connect to a MySQL DB instance ／ Delete the EC2 instance and DB instance",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html"
        },
        {
          "key": "XRDSNET",
          "label": "AWS 線上版 · Working with a DB instance in a VPC › Working with DB subnet groups",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"
        }
      ]
    },
    {
      "id": "A104",
      "stage": "A",
      "topic": "RDS",
      "goal": "隔離資料庫",
      "action": "用本機資料庫測連線",
      "proof": "查詢結果",
      "reading": "RDS Proxy 管理連線",
      "refs": [
        {
          "key": "RDS",
          "label": "AWS Docs 線上版（latest） · Creating and connecting to a MySQL DB instance › Create a MySQL DB instance ／ Connect to a MySQL DB instance ／ Delete the EC2 instance and DB instance",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html"
        },
        {
          "key": "XRDSNET",
          "label": "AWS 線上版 · Working with a DB instance in a VPC › Working with DB subnet groups",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"
        }
      ]
    },
    {
      "id": "A105",
      "stage": "A",
      "topic": "RDS",
      "goal": "隔離資料庫",
      "action": "比較認證與網路錯誤",
      "proof": "錯誤分層表",
      "reading": "RDS Proxy 管理連線",
      "refs": [
        {
          "key": "RDS",
          "label": "AWS Docs 線上版（latest） · Creating and connecting to a MySQL DB instance › Create a MySQL DB instance ／ Connect to a MySQL DB instance ／ Delete the EC2 instance and DB instance",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MySQL.html"
        },
        {
          "key": "XRDSNET",
          "label": "AWS 線上版 · Working with a DB instance in a VPC › Working with DB subnet groups",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"
        }
      ]
    },
    {
      "id": "A106",
      "stage": "A",
      "topic": "資料庫復原",
      "goal": "選擇可復原時間點",
      "action": "設定備份保留方案",
      "proof": "保留天數依據",
      "reading": "手動快照保留規則",
      "refs": [
        {
          "key": "RDSBACK",
          "label": "AWS Docs 線上版（latest） · Restoring a DB instance to a specified time for Amazon RDS › To restore a DB instance to a specified time ／ restore-db-instance-to-point-in-time",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html"
        },
        {
          "key": "XKEEP",
          "label": "AWS 線上版 · Backup retention period › 首兩段（建立預設值、保留天數範圍）",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html"
        },
        {
          "key": "XRDSBACK",
          "label": "AWS 線上版 · Introduction to backups › Backup storage、Free backup storage allowance，還原演練後查核備份儲存費",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html"
        }
      ]
    },
    {
      "id": "A107",
      "stage": "A",
      "topic": "資料庫復原",
      "goal": "選擇可復原時間點",
      "action": "列誤寫時間線",
      "proof": "UTC 時刻",
      "reading": "手動快照保留規則",
      "refs": [
        {
          "key": "RDSBACK",
          "label": "AWS Docs 線上版（latest） · Restoring a DB instance to a specified time for Amazon RDS › To restore a DB instance to a specified time ／ restore-db-instance-to-point-in-time",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html"
        },
        {
          "key": "XKEEP",
          "label": "AWS 線上版 · Backup retention period › 首兩段（建立預設值、保留天數範圍）",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html"
        },
        {
          "key": "XRDSBACK",
          "label": "AWS 線上版 · Introduction to backups › Backup storage、Free backup storage allowance，還原演練後查核備份儲存費",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html"
        }
      ]
    },
    {
      "id": "A108",
      "stage": "A",
      "topic": "資料庫復原",
      "goal": "選擇可復原時間點",
      "action": "選 PITR 時刻",
      "proof": "可復原範圍",
      "reading": "手動快照保留規則",
      "refs": [
        {
          "key": "RDSBACK",
          "label": "AWS Docs 線上版（latest） · Restoring a DB instance to a specified time for Amazon RDS › To restore a DB instance to a specified time ／ restore-db-instance-to-point-in-time",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html"
        },
        {
          "key": "XKEEP",
          "label": "AWS 線上版 · Backup retention period › 首兩段（建立預設值、保留天數範圍）",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html"
        },
        {
          "key": "XRDSBACK",
          "label": "AWS 線上版 · Introduction to backups › Backup storage、Free backup storage allowance，還原演練後查核備份儲存費",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html"
        }
      ]
    },
    {
      "id": "A109",
      "stage": "A",
      "topic": "資料庫復原",
      "goal": "選擇可復原時間點",
      "action": "草擬還原至新實例指令",
      "proof": "不同實例名稱",
      "reading": "手動快照保留規則",
      "refs": [
        {
          "key": "RDSBACK",
          "label": "AWS Docs 線上版（latest） · Restoring a DB instance to a specified time for Amazon RDS › To restore a DB instance to a specified time ／ restore-db-instance-to-point-in-time",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html"
        },
        {
          "key": "XKEEP",
          "label": "AWS 線上版 · Backup retention period › 首兩段（建立預設值、保留天數範圍）",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html"
        },
        {
          "key": "XRDSBACK",
          "label": "AWS 線上版 · Introduction to backups › Backup storage、Free backup storage allowance，還原演練後查核備份儲存費",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html"
        }
      ]
    },
    {
      "id": "A110",
      "stage": "A",
      "topic": "資料庫復原",
      "goal": "選擇可復原時間點",
      "action": "設計切換與回退測試",
      "proof": "筆數與端點核對表",
      "reading": "手動快照保留規則",
      "refs": [
        {
          "key": "RDSBACK",
          "label": "AWS Docs 線上版（latest） · Restoring a DB instance to a specified time for Amazon RDS › To restore a DB instance to a specified time ／ restore-db-instance-to-point-in-time",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html"
        },
        {
          "key": "XKEEP",
          "label": "AWS 線上版 · Backup retention period › 首兩段（建立預設值、保留天數範圍）",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html"
        },
        {
          "key": "XRDSBACK",
          "label": "AWS 線上版 · Introduction to backups › Backup storage、Free backup storage allowance，還原演練後查核備份儲存費",
          "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html"
        }
      ]
    },
    {
      "id": "A111",
      "stage": "A",
      "topic": "DNS",
      "goal": "診斷委派異常",
      "action": "選公開測試網域查 NS",
      "proof": "委派清單",
      "reading": "負快取估計修復延遲",
      "refs": [
        {
          "key": "DNS",
          "label": "AWS Docs 線上版（latest） · How internet traffic is routed to your website or web application › How Amazon Route 53 routes traffic for your domain",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html"
        },
        {
          "key": "XDIG",
          "label": "Manual Pages — BIND 9 9.20.32 documentation › dig - DNS lookup utility ／ Query Options",
          "url": "https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility"
        }
      ]
    },
    {
      "id": "A112",
      "stage": "A",
      "topic": "DNS",
      "goal": "診斷委派異常",
      "action": "向權威端查 A",
      "proof": "權威旗標",
      "reading": "負快取估計修復延遲",
      "refs": [
        {
          "key": "DNS",
          "label": "AWS Docs 線上版（latest） · How internet traffic is routed to your website or web application › How Amazon Route 53 routes traffic for your domain",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html"
        },
        {
          "key": "XDIG",
          "label": "Manual Pages — BIND 9 9.20.32 documentation › dig - DNS lookup utility ／ Query Options",
          "url": "https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility"
        }
      ]
    },
    {
      "id": "A113",
      "stage": "A",
      "topic": "DNS",
      "goal": "診斷委派異常",
      "action": "查 CNAME 鏈",
      "proof": "最終位址",
      "reading": "負快取估計修復延遲",
      "refs": [
        {
          "key": "DNS",
          "label": "AWS Docs 線上版（latest） · How internet traffic is routed to your website or web application › How Amazon Route 53 routes traffic for your domain",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html"
        },
        {
          "key": "XDIG",
          "label": "Manual Pages — BIND 9 9.20.32 documentation › dig - DNS lookup utility ／ Query Options",
          "url": "https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility"
        }
      ]
    },
    {
      "id": "A114",
      "stage": "A",
      "topic": "DNS",
      "goal": "診斷委派異常",
      "action": "對照遞迴 TTL",
      "proof": "快取倒數",
      "reading": "負快取估計修復延遲",
      "refs": [
        {
          "key": "DNS",
          "label": "AWS Docs 線上版（latest） · How internet traffic is routed to your website or web application › How Amazon Route 53 routes traffic for your domain",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html"
        },
        {
          "key": "XDIG",
          "label": "Manual Pages — BIND 9 9.20.32 documentation › dig - DNS lookup utility ／ Query Options",
          "url": "https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility"
        }
      ]
    },
    {
      "id": "A115",
      "stage": "A",
      "topic": "DNS",
      "goal": "診斷委派異常",
      "action": "查不存在名稱",
      "proof": "NXDOMAIN 回應",
      "reading": "負快取估計修復延遲",
      "refs": [
        {
          "key": "DNS",
          "label": "AWS Docs 線上版（latest） · How internet traffic is routed to your website or web application › How Amazon Route 53 routes traffic for your domain",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html"
        },
        {
          "key": "XDIG",
          "label": "Manual Pages — BIND 9 9.20.32 documentation › dig - DNS lookup utility ／ Query Options",
          "url": "https://bind9.readthedocs.io/en/stable/manpages.html#dig-dns-lookup-utility"
        }
      ]
    },
    {
      "id": "A116",
      "stage": "A",
      "topic": "Route 53",
      "goal": "規劃安全切流",
      "action": "草擬託管區記錄",
      "proof": "名稱與類型",
      "reading": "Failover 政策比較主備",
      "refs": [
        {
          "key": "R53",
          "label": "AWS Docs 線上版（latest） · Creating records by using the Amazon Route 53 console › 建立記錄步驟及 GetChange 傳播驗證註記",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html"
        },
        {
          "key": "XALIAS",
          "label": "AWS 線上版 · Choosing between alias and non-alias records › Comparison of alias and CNAME records",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
        },
        {
          "key": "XWEIGHT",
          "label": "AWS 線上版 · Weighted routing › Health checks and weighted routing",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html"
        }
      ]
    },
    {
      "id": "A117",
      "stage": "A",
      "topic": "Route 53",
      "goal": "規劃安全切流",
      "action": "為 ALB 選 Alias",
      "proof": "根域適用理由",
      "reading": "Failover 政策比較主備",
      "refs": [
        {
          "key": "R53",
          "label": "AWS Docs 線上版（latest） · Creating records by using the Amazon Route 53 console › 建立記錄步驟及 GetChange 傳播驗證註記",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html"
        },
        {
          "key": "XALIAS",
          "label": "AWS 線上版 · Choosing between alias and non-alias records › Comparison of alias and CNAME records",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
        },
        {
          "key": "XWEIGHT",
          "label": "AWS 線上版 · Weighted routing › Health checks and weighted routing",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html"
        }
      ]
    },
    {
      "id": "A118",
      "stage": "A",
      "topic": "Route 53",
      "goal": "規劃安全切流",
      "action": "設定加權分流案例",
      "proof": "比例與快取限制",
      "reading": "Failover 政策比較主備",
      "refs": [
        {
          "key": "R53",
          "label": "AWS Docs 線上版（latest） · Creating records by using the Amazon Route 53 console › 建立記錄步驟及 GetChange 傳播驗證註記",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html"
        },
        {
          "key": "XALIAS",
          "label": "AWS 線上版 · Choosing between alias and non-alias records › Comparison of alias and CNAME records",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
        },
        {
          "key": "XWEIGHT",
          "label": "AWS 線上版 · Weighted routing › Health checks and weighted routing",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html"
        }
      ]
    },
    {
      "id": "A119",
      "stage": "A",
      "topic": "Route 53",
      "goal": "規劃安全切流",
      "action": "模擬健康失敗",
      "proof": "可用目標",
      "reading": "Failover 政策比較主備",
      "refs": [
        {
          "key": "R53",
          "label": "AWS Docs 線上版（latest） · Creating records by using the Amazon Route 53 console › 建立記錄步驟及 GetChange 傳播驗證註記",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html"
        },
        {
          "key": "XALIAS",
          "label": "AWS 線上版 · Choosing between alias and non-alias records › Comparison of alias and CNAME records",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
        },
        {
          "key": "XWEIGHT",
          "label": "AWS 線上版 · Weighted routing › Health checks and weighted routing",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html"
        }
      ]
    },
    {
      "id": "A120",
      "stage": "A",
      "topic": "Route 53",
      "goal": "規劃安全切流",
      "action": "列回切檢查",
      "proof": "權威與客戶端複驗",
      "reading": "Failover 政策比較主備",
      "refs": [
        {
          "key": "R53",
          "label": "AWS Docs 線上版（latest） · Creating records by using the Amazon Route 53 console › 建立記錄步驟及 GetChange 傳播驗證註記",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html"
        },
        {
          "key": "XALIAS",
          "label": "AWS 線上版 · Choosing between alias and non-alias records › Comparison of alias and CNAME records",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
        },
        {
          "key": "XWEIGHT",
          "label": "AWS 線上版 · Weighted routing › Health checks and weighted routing",
          "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html"
        }
      ]
    },
    {
      "id": "T01",
      "stage": "T",
      "topic": "Bash 引數",
      "goal": "安全接收檔名",
      "action": "寫接收位置參數的腳本",
      "proof": "輸出腳本名與數量",
      "reading": "ShellCheck SC2086 查引號風險",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T02",
      "stage": "T",
      "topic": "Bash 引數",
      "goal": "安全接收檔名",
      "action": "測試空白檔名",
      "proof": "單一路徑不被拆開",
      "reading": "ShellCheck SC2086 查引號風險",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T03",
      "stage": "T",
      "topic": "Bash 引數",
      "goal": "安全接收檔名",
      "action": "測試星號字串",
      "proof": "未展開同目錄檔名",
      "reading": "ShellCheck SC2086 查引號風險",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T04",
      "stage": "T",
      "topic": "Bash 引數",
      "goal": "安全接收檔名",
      "action": "檢查漏傳參數",
      "proof": "顯示用法並非零退出",
      "reading": "ShellCheck SC2086 查引號風險",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T05",
      "stage": "T",
      "topic": "Bash 引數",
      "goal": "安全接收檔名",
      "action": "改為逐一處理 \"$@\"",
      "proof": "多個引數順序與內容完整",
      "reading": "ShellCheck SC2086 查引號風險",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T06",
      "stage": "T",
      "topic": "Bash 分流",
      "goal": "區分資料與錯誤",
      "action": "造成功與失敗命令",
      "proof": "記下兩個退出碼",
      "reading": "man tee 比較多路輸出",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T07",
      "stage": "T",
      "topic": "Bash 分流",
      "goal": "區分資料與錯誤",
      "action": "分離 stdout 與 stderr",
      "proof": "兩檔各含正確內容",
      "reading": "man tee 比較多路輸出",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T08",
      "stage": "T",
      "topic": "Bash 分流",
      "goal": "區分資料與錯誤",
      "action": "測試追加輸出",
      "proof": "原資料仍在",
      "reading": "man tee 比較多路輸出",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T09",
      "stage": "T",
      "topic": "Bash 分流",
      "goal": "區分資料與錯誤",
      "action": "讓管線前段失敗",
      "proof": "指出預設最後一段狀態",
      "reading": "man tee 比較多路輸出",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T10",
      "stage": "T",
      "topic": "Bash 分流",
      "goal": "區分資料與錯誤",
      "action": "開啟 pipefail 重跑",
      "proof": "前段錯誤可被呼叫端捕捉",
      "reading": "man tee 比較多路輸出",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T11",
      "stage": "T",
      "topic": "Bash 函式",
      "goal": "批次檢查日誌",
      "action": "寫函式檢查可讀性",
      "proof": "缺檔回非零",
      "reading": "man grep 比較正規表示式",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T12",
      "stage": "T",
      "topic": "Bash 函式",
      "goal": "批次檢查日誌",
      "action": "用 local 隔離計數",
      "proof": "外層同名值不變",
      "reading": "man grep 比較正規表示式",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T13",
      "stage": "T",
      "topic": "Bash 函式",
      "goal": "批次檢查日誌",
      "action": "用 while read -r 逐行讀取",
      "proof": "反斜線未消失",
      "reading": "man grep 比較正規表示式",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T14",
      "stage": "T",
      "topic": "Bash 函式",
      "goal": "批次檢查日誌",
      "action": "用 case 分類等級",
      "proof": "未知等級有獨立計數",
      "reading": "man grep 比較正規表示式",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T15",
      "stage": "T",
      "topic": "Bash 函式",
      "goal": "批次檢查日誌",
      "action": "迴圈處理多個測試檔",
      "proof": "各檔與總計能互相核對",
      "reading": "man grep 比較正規表示式",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T16",
      "stage": "T",
      "topic": "Bash 清理",
      "goal": "讓批次工作可重跑",
      "action": "建立專用暫存目錄",
      "proof": "兩次暫存路徑不同",
      "reading": "man mktemp 查安全建立暫存檔",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T17",
      "stage": "T",
      "topic": "Bash 清理",
      "goal": "讓批次工作可重跑",
      "action": "以 EXIT trap 清理",
      "proof": "正常結束無殘留",
      "reading": "man mktemp 查安全建立暫存檔",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T18",
      "stage": "T",
      "topic": "Bash 清理",
      "goal": "讓批次工作可重跑",
      "action": "注入中途錯誤",
      "proof": "保留失敗碼且已清理",
      "reading": "man mktemp 查安全建立暫存檔",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T19",
      "stage": "T",
      "topic": "Bash 清理",
      "goal": "讓批次工作可重跑",
      "action": "測試 INT 中斷",
      "proof": "中斷不破壞既有報告",
      "reading": "man mktemp 查安全建立暫存檔",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T20",
      "stage": "T",
      "topic": "Bash 清理",
      "goal": "讓批次工作可重跑",
      "action": "連跑兩次並比較結果",
      "proof": "結果內容一致且無重複列",
      "reading": "man mktemp 查安全建立暫存檔",
      "refs": [
        {
          "key": "bash",
          "label": "Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap",
          "url": "https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html"
        }
      ]
    },
    {
      "id": "T21",
      "stage": "T",
      "topic": "Git 整合",
      "goal": "解決分支衝突",
      "action": "在本機練習庫建功能分支並提交",
      "proof": "分支含獨立提交",
      "reading": "git merge --abort 查取消方式",
      "refs": [
        {
          "key": "git",
          "label": "Pro Git 第 2 版 §3.2 Basic Branching ／ Basic Merging ／ Basic Merge Conflicts",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"
        }
      ]
    },
    {
      "id": "T22",
      "stage": "T",
      "topic": "Git 整合",
      "goal": "解決分支衝突",
      "action": "切回主線改不同檔",
      "proof": "主線未帶入功能變動",
      "reading": "git merge --abort 查取消方式",
      "refs": [
        {
          "key": "git",
          "label": "Pro Git 第 2 版 §3.2 Basic Branching ／ Basic Merging ／ Basic Merge Conflicts",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"
        }
      ]
    },
    {
      "id": "T23",
      "stage": "T",
      "topic": "Git 整合",
      "goal": "解決分支衝突",
      "action": "合併並檢視圖",
      "proof": "兩邊歷史皆可追溯",
      "reading": "git merge --abort 查取消方式",
      "refs": [
        {
          "key": "git",
          "label": "Pro Git 第 2 版 §3.2 Basic Branching ／ Basic Merging ／ Basic Merge Conflicts",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"
        }
      ]
    },
    {
      "id": "T24",
      "stage": "T",
      "topic": "Git 整合",
      "goal": "解決分支衝突",
      "action": "另開兩支修改同一行再合併",
      "proof": "列出衝突檔與兩方意圖",
      "reading": "git merge --abort 查取消方式",
      "refs": [
        {
          "key": "git",
          "label": "Pro Git 第 2 版 §3.2 Basic Branching ／ Basic Merging ／ Basic Merge Conflicts",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"
        }
      ]
    },
    {
      "id": "T25",
      "stage": "T",
      "topic": "Git 整合",
      "goal": "解決分支衝突",
      "action": "手動整合並執行腳本測試",
      "proof": "無標記殘留且兩方需求皆通過",
      "reading": "git merge --abort 查取消方式",
      "refs": [
        {
          "key": "git",
          "label": "Pro Git 第 2 版 §3.2 Basic Branching ／ Basic Merging ／ Basic Merge Conflicts",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"
        }
      ]
    },
    {
      "id": "T26",
      "stage": "T",
      "topic": "Python 分類",
      "goal": "把工單規則寫成函式",
      "action": "定義嚴重度函式",
      "proof": "函式回傳標籤",
      "reading": "typing 查型別提示",
      "refs": [
        {
          "key": "py",
          "label": "Python 3.12 Tutorial §4.1 if ／ §4.2 for ／ §4.4 break and continue ／ §4.8 Defining Functions",
          "url": "https://docs.python.org/3.12/tutorial/controlflow.html"
        }
      ]
    },
    {
      "id": "T27",
      "stage": "T",
      "topic": "Python 分類",
      "goal": "把工單規則寫成函式",
      "action": "加入臨界值判斷",
      "proof": "界線上下及等值符合規格",
      "reading": "typing 查型別提示",
      "refs": [
        {
          "key": "py",
          "label": "Python 3.12 Tutorial §4.1 if ／ §4.2 for ／ §4.4 break and continue ／ §4.8 Defining Functions",
          "url": "https://docs.python.org/3.12/tutorial/controlflow.html"
        }
      ]
    },
    {
      "id": "T28",
      "stage": "T",
      "topic": "Python 分類",
      "goal": "把工單規則寫成函式",
      "action": "用 for 匯總案例",
      "proof": "總數吻合",
      "reading": "typing 查型別提示",
      "refs": [
        {
          "key": "py",
          "label": "Python 3.12 Tutorial §4.1 if ／ §4.2 for ／ §4.4 break and continue ／ §4.8 Defining Functions",
          "url": "https://docs.python.org/3.12/tutorial/controlflow.html"
        }
      ]
    },
    {
      "id": "T29",
      "stage": "T",
      "topic": "Python 分類",
      "goal": "把工單規則寫成函式",
      "action": "略過明確無效資料",
      "proof": "另列略過筆數",
      "reading": "typing 查型別提示",
      "refs": [
        {
          "key": "py",
          "label": "Python 3.12 Tutorial §4.1 if ／ §4.2 for ／ §4.4 break and continue ／ §4.8 Defining Functions",
          "url": "https://docs.python.org/3.12/tutorial/controlflow.html"
        }
      ]
    },
    {
      "id": "T30",
      "stage": "T",
      "topic": "Python 分類",
      "goal": "把工單規則寫成函式",
      "action": "改成可指定門檻",
      "proof": "預設與自訂結果差異可預測",
      "reading": "typing 查型別提示",
      "refs": [
        {
          "key": "py",
          "label": "Python 3.12 Tutorial §4.1 if ／ §4.2 for ／ §4.4 break and continue ／ §4.8 Defining Functions",
          "url": "https://docs.python.org/3.12/tutorial/controlflow.html"
        }
      ]
    },
    {
      "id": "T31",
      "stage": "T",
      "topic": "Python 檔案",
      "goal": "處理 UTF-8 日誌",
      "action": "用 with 寫中英混合日誌",
      "proof": "可正確重讀中文字",
      "reading": "pathlib 查跨平台路徑",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T32",
      "stage": "T",
      "topic": "Python 檔案",
      "goal": "處理 UTF-8 日誌",
      "action": "逐行讀回",
      "proof": "行數符合樣本",
      "reading": "pathlib 查跨平台路徑",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T33",
      "stage": "T",
      "topic": "Python 檔案",
      "goal": "處理 UTF-8 日誌",
      "action": "加行號與固定寬度欄",
      "proof": "欄位值未截斷",
      "reading": "pathlib 查跨平台路徑",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T34",
      "stage": "T",
      "topic": "Python 檔案",
      "goal": "處理 UTF-8 日誌",
      "action": "另存摘要",
      "proof": "原檔未變",
      "reading": "pathlib 查跨平台路徑",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T35",
      "stage": "T",
      "topic": "Python 檔案",
      "goal": "處理 UTF-8 日誌",
      "action": "測試末行無換行",
      "proof": "最後一筆仍計入",
      "reading": "pathlib 查跨平台路徑",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T36",
      "stage": "T",
      "topic": "JSON 報告",
      "goal": "保存結構化結果",
      "action": "設計含版本的測試字典並序列化",
      "proof": "JSON 可解析",
      "reading": "json 模組查 ensure_ascii",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T37",
      "stage": "T",
      "topic": "JSON 報告",
      "goal": "保存結構化結果",
      "action": "讀回比對",
      "proof": "型別與值一致",
      "reading": "json 模組查 ensure_ascii",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T38",
      "stage": "T",
      "topic": "JSON 報告",
      "goal": "保存結構化結果",
      "action": "加入巢狀事件清單",
      "proof": "能取回指定事件",
      "reading": "json 模組查 ensure_ascii",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T39",
      "stage": "T",
      "topic": "JSON 報告",
      "goal": "保存結構化結果",
      "action": "排序鍵並縮排",
      "proof": "重跑差異為空",
      "reading": "json 模組查 ensure_ascii",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T40",
      "stage": "T",
      "topic": "JSON 報告",
      "goal": "保存結構化結果",
      "action": "測試空事件集",
      "proof": "空清單與缺欄可區分",
      "reading": "json 模組查 ensure_ascii",
      "refs": [
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T41",
      "stage": "T",
      "topic": "例外處理",
      "goal": "分離輸入與程式錯誤",
      "action": "觸發不存在路徑",
      "proof": "只捕捉對應例外",
      "reading": "logging.exception 查例外日誌",
      "refs": [
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T42",
      "stage": "T",
      "topic": "例外處理",
      "goal": "分離輸入與程式錯誤",
      "action": "捕捉無效 JSON",
      "proof": "列行列位置",
      "reading": "logging.exception 查例外日誌",
      "refs": [
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T43",
      "stage": "T",
      "topic": "例外處理",
      "goal": "分離輸入與程式錯誤",
      "action": "缺必要欄時主動 raise",
      "proof": "說明缺失欄名",
      "reading": "logging.exception 查例外日誌",
      "refs": [
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T44",
      "stage": "T",
      "topic": "例外處理",
      "goal": "分離輸入與程式錯誤",
      "action": "用 raise from 補上下文",
      "proof": "原始錯誤鏈仍可追查",
      "reading": "logging.exception 查例外日誌",
      "refs": [
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T45",
      "stage": "T",
      "topic": "例外處理",
      "goal": "分離輸入與程式錯誤",
      "action": "加入 finally 並測成功與失敗",
      "proof": "兩條路徑皆執行清理",
      "reading": "logging.exception 查例外日誌",
      "refs": [
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T46",
      "stage": "T",
      "topic": "命令列介面",
      "goal": "封裝報告程式",
      "action": "新增 argparse 位置引數",
      "proof": "能選擇輸入檔",
      "reading": "argparse 子命令拆分功能",
      "refs": [
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        }
      ]
    },
    {
      "id": "T47",
      "stage": "T",
      "topic": "命令列介面",
      "goal": "封裝報告程式",
      "action": "新增整數門檻",
      "proof": "非數字被拒",
      "reading": "argparse 子命令拆分功能",
      "refs": [
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        }
      ]
    },
    {
      "id": "T48",
      "stage": "T",
      "topic": "命令列介面",
      "goal": "封裝報告程式",
      "action": "限制輸出格式 choices",
      "proof": "未知格式被拒",
      "reading": "argparse 子命令拆分功能",
      "refs": [
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        }
      ]
    },
    {
      "id": "T49",
      "stage": "T",
      "topic": "命令列介面",
      "goal": "封裝報告程式",
      "action": "加入布林開關",
      "proof": "有無開關行為可辨",
      "reading": "argparse 子命令拆分功能",
      "refs": [
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        }
      ]
    },
    {
      "id": "T50",
      "stage": "T",
      "topic": "命令列介面",
      "goal": "封裝報告程式",
      "action": "補說明並測錯誤呼叫",
      "proof": "--help 成功且無效引數退出 2",
      "reading": "argparse 子命令拆分功能",
      "refs": [
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        }
      ]
    },
    {
      "id": "T51",
      "stage": "T",
      "topic": "HTTP 用戶端",
      "goal": "讀取本機 JSON API",
      "action": "建立本機測試 JSON 端點並 urlopen",
      "proof": "狀態為 200",
      "reading": "urllib.error 查 HTTPError",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T52",
      "stage": "T",
      "topic": "HTTP 用戶端",
      "goal": "讀取本機 JSON API",
      "action": "讀取回應標頭",
      "proof": "記錄內容類型",
      "reading": "urllib.error 查 HTTPError",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T53",
      "stage": "T",
      "topic": "HTTP 用戶端",
      "goal": "讀取本機 JSON API",
      "action": "用 Request 指定 Accept",
      "proof": "端點收到指定標頭",
      "reading": "urllib.error 查 HTTPError",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T54",
      "stage": "T",
      "topic": "HTTP 用戶端",
      "goal": "讀取本機 JSON API",
      "action": "解析本文並驗證欄位",
      "proof": "欄位值與測資一致",
      "reading": "urllib.error 查 HTTPError",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T55",
      "stage": "T",
      "topic": "HTTP 用戶端",
      "goal": "讀取本機 JSON API",
      "action": "處理不存在路徑",
      "proof": "404 不產生成功報告",
      "reading": "urllib.error 查 HTTPError",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "http",
          "label": "Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations",
          "url": "https://docs.python.org/3.12/library/http.server.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T56",
      "stage": "T",
      "topic": "API 穩定性",
      "goal": "限制重試與等待",
      "action": "建立延遲端點並設 timeout",
      "proof": "逾時有明確錯誤",
      "reading": "RFC 9110 查 Retry-After",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "retry",
          "label": "RFC 9110 §9.2.2 Idempotent Methods ／ §10.2.3 Retry-After ／ §15.6.4 503 Service Unavailable",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T57",
      "stage": "T",
      "topic": "API 穩定性",
      "goal": "限制重試與等待",
      "action": "模擬首次 503 後成功",
      "proof": "兩次回應順序可重現",
      "reading": "RFC 9110 查 Retry-After",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "retry",
          "label": "RFC 9110 §9.2.2 Idempotent Methods ／ §10.2.3 Retry-After ／ §15.6.4 503 Service Unavailable",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T58",
      "stage": "T",
      "topic": "API 穩定性",
      "goal": "限制重試與等待",
      "action": "只對暫時錯誤重試 GET",
      "proof": "404 只呼叫一次",
      "reading": "RFC 9110 查 Retry-After",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "retry",
          "label": "RFC 9110 §9.2.2 Idempotent Methods ／ §10.2.3 Retry-After ／ §15.6.4 503 Service Unavailable",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T59",
      "stage": "T",
      "topic": "API 穩定性",
      "goal": "限制重試與等待",
      "action": "設定最多三次",
      "proof": "持續失敗準時停止",
      "reading": "RFC 9110 查 Retry-After",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "retry",
          "label": "RFC 9110 §9.2.2 Idempotent Methods ／ §10.2.3 Retry-After ／ §15.6.4 503 Service Unavailable",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T60",
      "stage": "T",
      "topic": "API 穩定性",
      "goal": "限制重試與等待",
      "action": "記錄每次結果但排除敏感欄位",
      "proof": "日誌無測試機密值",
      "reading": "RFC 9110 查 Retry-After",
      "refs": [
        {
          "key": "api",
          "label": "Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects",
          "url": "https://docs.python.org/3.12/library/urllib.request.html"
        },
        {
          "key": "retry",
          "label": "RFC 9110 §9.2.2 Idempotent Methods ／ §10.2.3 Retry-After ／ §15.6.4 503 Service Unavailable",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
        },
        {
          "key": "err",
          "label": "Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions",
          "url": "https://docs.python.org/3.12/tutorial/errors.html"
        }
      ]
    },
    {
      "id": "T61",
      "stage": "T",
      "topic": "單元測試",
      "goal": "固定分類行為",
      "action": "建立 unittest 正常案例",
      "proof": "能辨識測試名稱",
      "reading": "unittest.mock 隔離外部依賴",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        }
      ]
    },
    {
      "id": "T62",
      "stage": "T",
      "topic": "單元測試",
      "goal": "固定分類行為",
      "action": "加入空輸入",
      "proof": "空集總數為零",
      "reading": "unittest.mock 隔離外部依賴",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        }
      ]
    },
    {
      "id": "T63",
      "stage": "T",
      "topic": "單元測試",
      "goal": "固定分類行為",
      "action": "用 subTest 覆蓋邊界",
      "proof": "列出每組邊界",
      "reading": "unittest.mock 隔離外部依賴",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        }
      ]
    },
    {
      "id": "T64",
      "stage": "T",
      "topic": "單元測試",
      "goal": "固定分類行為",
      "action": "用 assertRaises 驗例外",
      "proof": "錯誤類別吻合",
      "reading": "unittest.mock 隔離外部依賴",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        }
      ]
    },
    {
      "id": "T65",
      "stage": "T",
      "topic": "單元測試",
      "goal": "固定分類行為",
      "action": "故意改錯比較符再復原",
      "proof": "有紅燈與修復後全綠兩份輸出",
      "reading": "unittest.mock 隔離外部依賴",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        }
      ]
    },
    {
      "id": "T66",
      "stage": "T",
      "topic": "AWS CLI",
      "goal": "縮小唯讀查詢",
      "action": "在授權沙盒指定區域查 EC2 volumes",
      "proof": "記錄區域與去識別筆數",
      "reading": "CLI pagination 分辨頁面與總數",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        }
      ]
    },
    {
      "id": "T67",
      "stage": "T",
      "topic": "AWS CLI",
      "goal": "縮小唯讀查詢",
      "action": "用服務端狀態篩選",
      "proof": "結果全符合狀態",
      "reading": "CLI pagination 分辨頁面與總數",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        }
      ]
    },
    {
      "id": "T68",
      "stage": "T",
      "topic": "AWS CLI",
      "goal": "縮小唯讀查詢",
      "action": "以 --query 擷取欄位",
      "proof": "只含必要欄",
      "reading": "CLI pagination 分辨頁面與總數",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        }
      ]
    },
    {
      "id": "T69",
      "stage": "T",
      "topic": "AWS CLI",
      "goal": "縮小唯讀查詢",
      "action": "依大小排序",
      "proof": "排序與手算相符",
      "reading": "CLI pagination 分辨頁面與總數",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        }
      ]
    },
    {
      "id": "T70",
      "stage": "T",
      "topic": "AWS CLI",
      "goal": "縮小唯讀查詢",
      "action": "以空集合測試相同查詢",
      "proof": "空結果與權限錯誤可辨",
      "reading": "CLI pagination 分辨頁面與總數",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        }
      ]
    },
    {
      "id": "T71",
      "stage": "T",
      "topic": "JMESPath",
      "goal": "建立資源清單",
      "action": "查授權沙盒 instances 的 Reservations",
      "proof": "列各層型別",
      "reading": "JMESPath tutorial 查投影空值",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        },
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T72",
      "stage": "T",
      "topic": "JMESPath",
      "goal": "建立資源清單",
      "action": "展平 Instances",
      "proof": "實例數與逐組合計相等",
      "reading": "JMESPath tutorial 查投影空值",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        },
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T73",
      "stage": "T",
      "topic": "JMESPath",
      "goal": "建立資源清單",
      "action": "投影狀態與類型",
      "proof": "每筆欄位對齊",
      "reading": "JMESPath tutorial 查投影空值",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        },
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T74",
      "stage": "T",
      "topic": "JMESPath",
      "goal": "建立資源清單",
      "action": "依狀態過濾再加欄名",
      "proof": "僅留指定狀態",
      "reading": "JMESPath tutorial 查投影空值",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        },
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T75",
      "stage": "T",
      "topic": "JMESPath",
      "goal": "建立資源清單",
      "action": "把 JSON 結果交 Python 複核",
      "proof": "兩套彙總一致或附空集測資",
      "reading": "JMESPath tutorial 查投影空值",
      "refs": [
        {
          "key": "cli",
          "label": "AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values",
          "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html"
        },
        {
          "key": "io",
          "label": "Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json",
          "url": "https://docs.python.org/3.12/tutorial/inputoutput.html"
        }
      ]
    },
    {
      "id": "T76",
      "stage": "T",
      "topic": "Boto3 分頁",
      "goal": "完整讀取測試物件",
      "action": "對授權測試前綴建 list_objects_v2 paginator",
      "proof": "列 API 與區域",
      "reading": "S3 ListObjectsV2 查延續權杖",
      "refs": [
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T77",
      "stage": "T",
      "topic": "Boto3 分頁",
      "goal": "完整讀取測試物件",
      "action": "用小 PageSize 迭代多頁測資",
      "proof": "至少兩頁且無重複鍵",
      "reading": "S3 ListObjectsV2 查延續權杖",
      "refs": [
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T78",
      "stage": "T",
      "topic": "Boto3 分頁",
      "goal": "完整讀取測試物件",
      "action": "限制 MaxItems",
      "proof": "輸出未超上限",
      "reading": "S3 ListObjectsV2 查延續權杖",
      "refs": [
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T79",
      "stage": "T",
      "topic": "Boto3 分頁",
      "goal": "完整讀取測試物件",
      "action": "用 Prefix 排除其他測試資料",
      "proof": "前綴外資料為零",
      "reading": "S3 ListObjectsV2 查延續權杖",
      "refs": [
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T80",
      "stage": "T",
      "topic": "Boto3 分頁",
      "goal": "完整讀取測試物件",
      "action": "用 search 取大小並核總數",
      "proof": "與固定清單手算一致",
      "reading": "S3 ListObjectsV2 查延續權杖",
      "refs": [
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T81",
      "stage": "T",
      "topic": "Stubber",
      "goal": "離線驗證 SDK 呼叫",
      "action": "用假憑證與 Stubber 設定成功回應",
      "proof": "離線讀到預置結果",
      "reading": "botocore.exceptions 分辨客戶端錯誤",
      "refs": [
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T82",
      "stage": "T",
      "topic": "Stubber",
      "goal": "離線驗證 SDK 呼叫",
      "action": "指定 expected_params",
      "proof": "正確參數可匹配",
      "reading": "botocore.exceptions 分辨客戶端錯誤",
      "refs": [
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T83",
      "stage": "T",
      "topic": "Stubber",
      "goal": "離線驗證 SDK 呼叫",
      "action": "故意更動請求參數",
      "proof": "錯誤參數觸發斷言",
      "reading": "botocore.exceptions 分辨客戶端錯誤",
      "refs": [
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T84",
      "stage": "T",
      "topic": "Stubber",
      "goal": "離線驗證 SDK 呼叫",
      "action": "用 add_client_error 模擬拒絕",
      "proof": "AccessDenied 不被當空清單",
      "reading": "botocore.exceptions 分辨客戶端錯誤",
      "refs": [
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T85",
      "stage": "T",
      "topic": "Stubber",
      "goal": "離線驗證 SDK 呼叫",
      "action": "檢查待用回應佇列",
      "proof": "測試結束無待用回應",
      "reading": "botocore.exceptions 分辨客戶端錯誤",
      "refs": [
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        }
      ]
    },
    {
      "id": "T86",
      "stage": "T",
      "topic": "清單回歸",
      "goal": "交付可重現的查詢工具",
      "action": "串接 CLI 與分頁函式並建整合測試",
      "proof": "固定測資輸出完整",
      "reading": "venv 文件核對環境隔離",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        },
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        },
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        }
      ]
    },
    {
      "id": "T87",
      "stage": "T",
      "topic": "清單回歸",
      "goal": "交付可重現的查詢工具",
      "action": "注入第二頁失敗",
      "proof": "失敗時不覆寫上次成功結果",
      "reading": "venv 文件核對環境隔離",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        },
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        },
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        }
      ]
    },
    {
      "id": "T88",
      "stage": "T",
      "topic": "清單回歸",
      "goal": "交付可重現的查詢工具",
      "action": "增加輸出檔隔離測試",
      "proof": "測試間無殘留",
      "reading": "venv 文件核對環境隔離",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        },
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        },
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        }
      ]
    },
    {
      "id": "T89",
      "stage": "T",
      "topic": "清單回歸",
      "goal": "交付可重現的查詢工具",
      "action": "以 discover 執行整套",
      "proof": "列出發現案例數與狀態",
      "reading": "venv 文件核對環境隔離",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        },
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        },
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        }
      ]
    },
    {
      "id": "T90",
      "stage": "T",
      "topic": "清單回歸",
      "goal": "交付可重現的查詢工具",
      "action": "依 README 從乾淨環境複跑",
      "proof": "無真實憑證仍產生相同測試結果",
      "reading": "venv 文件核對環境隔離",
      "refs": [
        {
          "key": "test",
          "label": "Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases",
          "url": "https://docs.python.org/3.12/library/unittest.html"
        },
        {
          "key": "stub",
          "label": "botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses",
          "url": "https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html"
        },
        {
          "key": "arg",
          "label": "Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method",
          "url": "https://docs.python.org/3.12/library/argparse.html"
        },
        {
          "key": "boto",
          "label": "Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath",
          "url": "https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html"
        }
      ]
    },
    {
      "id": "C01",
      "stage": "C",
      "topic": "容器生命週期",
      "goal": "判讀容器退出原因",
      "action": "在個人 VM 用指定版映像執行短命指令",
      "proof": "記錄標籤與退出碼",
      "reading": "docker logs 查程序輸出",
      "refs": [
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C02",
      "stage": "C",
      "topic": "容器生命週期",
      "goal": "判讀容器退出原因",
      "action": "查摘要並以 digest 重跑",
      "proof": "摘要相符",
      "reading": "docker logs 查程序輸出",
      "refs": [
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C03",
      "stage": "C",
      "topic": "容器生命週期",
      "goal": "判讀容器退出原因",
      "action": "啟動具名背景工作",
      "proof": "能從名稱找到容器 ID",
      "reading": "docker logs 查程序輸出",
      "refs": [
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C04",
      "stage": "C",
      "topic": "容器生命週期",
      "goal": "判讀容器退出原因",
      "action": "執行不存在的命令",
      "proof": "辨別 127 與應用錯誤",
      "reading": "docker logs 查程序輸出",
      "refs": [
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C05",
      "stage": "C",
      "topic": "容器生命週期",
      "goal": "判讀容器退出原因",
      "action": "停止並移除練習容器",
      "proof": "清單無指定容器",
      "reading": "docker logs 查程序輸出",
      "refs": [
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C06",
      "stage": "C",
      "topic": "Dockerfile",
      "goal": "建置最小測試站",
      "action": "寫 FROM 與 WORKDIR",
      "proof": "建置成功且工作目錄正確",
      "reading": "Docker build cache 查分層重用",
      "refs": [
        {
          "key": "build",
          "label": "Docker Docs 線上版 · Dockerfile reference › FROM ／ COPY ／ CMD ／ USER ／ WORKDIR",
          "url": "https://docs.docker.com/reference/dockerfile/"
        },
        {
          "key": "docker",
          "label": "Docker Docs 線上版 · docker image build › Description ／ Options",
          "url": "https://docs.docker.com/reference/cli/docker/image/build/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C07",
      "stage": "C",
      "topic": "Dockerfile",
      "goal": "建置最小測試站",
      "action": "用 COPY 加入靜態頁",
      "proof": "映像內檔案一致",
      "reading": "Docker build cache 查分層重用",
      "refs": [
        {
          "key": "build",
          "label": "Docker Docs 線上版 · Dockerfile reference › FROM ／ COPY ／ CMD ／ USER ／ WORKDIR",
          "url": "https://docs.docker.com/reference/dockerfile/"
        },
        {
          "key": "docker",
          "label": "Docker Docs 線上版 · docker image build › Description ／ Options",
          "url": "https://docs.docker.com/reference/cli/docker/image/build/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C08",
      "stage": "C",
      "topic": "Dockerfile",
      "goal": "建置最小測試站",
      "action": "用 exec 形式 CMD 啟動服務",
      "proof": "僅綁主機 loopback 可取頁面",
      "reading": "Docker build cache 查分層重用",
      "refs": [
        {
          "key": "build",
          "label": "Docker Docs 線上版 · Dockerfile reference › FROM ／ COPY ／ CMD ／ USER ／ WORKDIR",
          "url": "https://docs.docker.com/reference/dockerfile/"
        },
        {
          "key": "docker",
          "label": "Docker Docs 線上版 · docker image build › Description ／ Options",
          "url": "https://docs.docker.com/reference/cli/docker/image/build/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C09",
      "stage": "C",
      "topic": "Dockerfile",
      "goal": "建置最小測試站",
      "action": "設 USER 為非 root 並用高埠",
      "proof": "容器 UID 非零且服務可讀",
      "reading": "Docker build cache 查分層重用",
      "refs": [
        {
          "key": "build",
          "label": "Docker Docs 線上版 · Dockerfile reference › FROM ／ COPY ／ CMD ／ USER ／ WORKDIR",
          "url": "https://docs.docker.com/reference/dockerfile/"
        },
        {
          "key": "docker",
          "label": "Docker Docs 線上版 · docker image build › Description ／ Options",
          "url": "https://docs.docker.com/reference/cli/docker/image/build/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C10",
      "stage": "C",
      "topic": "Dockerfile",
      "goal": "建置最小測試站",
      "action": "修改頁面後重建新版",
      "proof": "兩個標籤輸出可辨",
      "reading": "Docker build cache 查分層重用",
      "refs": [
        {
          "key": "build",
          "label": "Docker Docs 線上版 · Dockerfile reference › FROM ／ COPY ／ CMD ／ USER ／ WORKDIR",
          "url": "https://docs.docker.com/reference/dockerfile/"
        },
        {
          "key": "docker",
          "label": "Docker Docs 線上版 · docker image build › Description ／ Options",
          "url": "https://docs.docker.com/reference/cli/docker/image/build/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C11",
      "stage": "C",
      "topic": "容器網路",
      "goal": "驗證服務名稱解析",
      "action": "建立專用 bridge",
      "proof": "列出網段與名稱",
      "reading": "Docker DNS services 查內嵌解析器",
      "refs": [
        {
          "key": "net",
          "label": "Docker Docs 線上版 · Bridge network driver › Manage a user-defined bridge ／ Connect a container to a user-defined bridge ／ Disconnect a container from a user-defined bridge",
          "url": "https://docs.docker.com/engine/network/drivers/bridge/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C12",
      "stage": "C",
      "topic": "容器網路",
      "goal": "驗證服務名稱解析",
      "action": "在橋上啟動測試站",
      "proof": "檢視端點對應",
      "reading": "Docker DNS services 查內嵌解析器",
      "refs": [
        {
          "key": "net",
          "label": "Docker Docs 線上版 · Bridge network driver › Manage a user-defined bridge ／ Connect a container to a user-defined bridge ／ Disconnect a container from a user-defined bridge",
          "url": "https://docs.docker.com/engine/network/drivers/bridge/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C13",
      "stage": "C",
      "topic": "容器網路",
      "goal": "驗證服務名稱解析",
      "action": "從同網用戶端以名稱請求",
      "proof": "未發布主機埠仍能取頁面",
      "reading": "Docker DNS services 查內嵌解析器",
      "refs": [
        {
          "key": "net",
          "label": "Docker Docs 線上版 · Bridge network driver › Manage a user-defined bridge ／ Connect a container to a user-defined bridge ／ Disconnect a container from a user-defined bridge",
          "url": "https://docs.docker.com/engine/network/drivers/bridge/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C14",
      "stage": "C",
      "topic": "容器網路",
      "goal": "驗證服務名稱解析",
      "action": "斷開用戶端的該網路再測",
      "proof": "無法沿原路連線",
      "reading": "Docker DNS services 查內嵌解析器",
      "refs": [
        {
          "key": "net",
          "label": "Docker Docs 線上版 · Bridge network driver › Manage a user-defined bridge ／ Connect a container to a user-defined bridge ／ Disconnect a container from a user-defined bridge",
          "url": "https://docs.docker.com/engine/network/drivers/bridge/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C15",
      "stage": "C",
      "topic": "容器網路",
      "goal": "驗證服務名稱解析",
      "action": "接回復測並清理",
      "proof": "接回成功且清理後網路不存在",
      "reading": "Docker DNS services 查內嵌解析器",
      "refs": [
        {
          "key": "net",
          "label": "Docker Docs 線上版 · Bridge network driver › Manage a user-defined bridge ／ Connect a container to a user-defined bridge ／ Disconnect a container from a user-defined bridge",
          "url": "https://docs.docker.com/engine/network/drivers/bridge/"
        },
        {
          "key": "run",
          "label": "Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status",
          "url": "https://docs.docker.com/engine/containers/run/"
        }
      ]
    },
    {
      "id": "C16",
      "stage": "C",
      "topic": "Volume",
      "goal": "驗證資料生命週期",
      "action": "建立專用具名卷",
      "proof": "inspect 顯示名稱",
      "reading": "Bind mounts 比較主機依賴",
      "refs": [
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C17",
      "stage": "C",
      "topic": "Volume",
      "goal": "驗證資料生命週期",
      "action": "掛入短命容器寫標記",
      "proof": "內容與預期相同",
      "reading": "Bind mounts 比較主機依賴",
      "refs": [
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C18",
      "stage": "C",
      "topic": "Volume",
      "goal": "驗證資料生命週期",
      "action": "移除容器換新實例讀取",
      "proof": "跨容器標記仍在",
      "reading": "Bind mounts 比較主機依賴",
      "refs": [
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C19",
      "stage": "C",
      "topic": "Volume",
      "goal": "驗證資料生命週期",
      "action": "改唯讀掛載並嘗試修改",
      "proof": "寫入失敗且內容不變",
      "reading": "Bind mounts 比較主機依賴",
      "refs": [
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C20",
      "stage": "C",
      "topic": "Volume",
      "goal": "驗證資料生命週期",
      "action": "備份至另一測試卷再清理",
      "proof": "備份可讀並只移除本次測試卷",
      "reading": "Bind mounts 比較主機依賴",
      "refs": [
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C21",
      "stage": "C",
      "topic": "Compose",
      "goal": "整合多服務故障復原",
      "action": "依 Quickstart 建本機限定的 web 與 Redis",
      "proof": "config 顯示兩服務且無公開埠",
      "reading": "Compose startup order 查健康與啟動差異",
      "refs": [
        {
          "key": "compose",
          "label": "Docker Docs 線上版 · Docker Compose Quickstart › Steps 1–3（含 Fix the startup race with health checks）、5 Persist data with named volumes、7 Inspect and debug your running stack",
          "url": "https://docs.docker.com/compose/gettingstarted/"
        },
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C22",
      "stage": "C",
      "topic": "Compose",
      "goal": "整合多服務故障復原",
      "action": "啟動並重複請求",
      "proof": "計數遞增",
      "reading": "Compose startup order 查健康與啟動差異",
      "refs": [
        {
          "key": "compose",
          "label": "Docker Docs 線上版 · Docker Compose Quickstart › Steps 1–3（含 Fix the startup race with health checks）、5 Persist data with named volumes、7 Inspect and debug your running stack",
          "url": "https://docs.docker.com/compose/gettingstarted/"
        },
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C23",
      "stage": "C",
      "topic": "Compose",
      "goal": "整合多服務故障復原",
      "action": "加入健康檢查與啟動條件",
      "proof": "依賴健康後才啟動",
      "reading": "Compose startup order 查健康與啟動差異",
      "refs": [
        {
          "key": "compose",
          "label": "Docker Docs 線上版 · Docker Compose Quickstart › Steps 1–3（含 Fix the startup race with health checks）、5 Persist data with named volumes、7 Inspect and debug your running stack",
          "url": "https://docs.docker.com/compose/gettingstarted/"
        },
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C24",
      "stage": "C",
      "topic": "Compose",
      "goal": "整合多服務故障復原",
      "action": "停止 Redis 觀察並修復",
      "proof": "日誌對應故障且恢復可寫",
      "reading": "Compose startup order 查健康與啟動差異",
      "refs": [
        {
          "key": "compose",
          "label": "Docker Docs 線上版 · Docker Compose Quickstart › Steps 1–3（含 Fix the startup race with health checks）、5 Persist data with named volumes、7 Inspect and debug your running stack",
          "url": "https://docs.docker.com/compose/gettingstarted/"
        },
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "C25",
      "stage": "C",
      "topic": "Compose",
      "goal": "整合多服務故障復原",
      "action": "重建堆疊驗證持久化再清理",
      "proof": "具名卷保留測試值且練習資源已清除",
      "reading": "Compose startup order 查健康與啟動差異",
      "refs": [
        {
          "key": "compose",
          "label": "Docker Docs 線上版 · Docker Compose Quickstart › Steps 1–3（含 Fix the startup race with health checks）、5 Persist data with named volumes、7 Inspect and debug your running stack",
          "url": "https://docs.docker.com/compose/gettingstarted/"
        },
        {
          "key": "vol",
          "label": "Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume",
          "url": "https://docs.docker.com/engine/storage/volumes/"
        }
      ]
    },
    {
      "id": "M01",
      "stage": "M",
      "topic": "指標基線",
      "goal": "識別資源壓力",
      "action": "選 EC2 CPU 指標",
      "proof": "命名空間與單位",
      "reading": "CloudWatch Agent 補足記憶體資料",
      "refs": [
        {
          "key": "CW",
          "label": "AWS Docs 線上版（latest） · Metrics in Amazon CloudWatch › Two metric models ／ Getting started",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
        },
        {
          "key": "XCW",
          "label": "AWS 線上版 · Graph a metric › Creating a graph、Updating a graph，保存同一指標調整前後的圖",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html"
        }
      ]
    },
    {
      "id": "M02",
      "stage": "M",
      "topic": "指標基線",
      "goal": "識別資源壓力",
      "action": "固定實例維度畫圖",
      "proof": "維度與區域",
      "reading": "CloudWatch Agent 補足記憶體資料",
      "refs": [
        {
          "key": "CW",
          "label": "AWS Docs 線上版（latest） · Metrics in Amazon CloudWatch › Two metric models ／ Getting started",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
        },
        {
          "key": "XCW",
          "label": "AWS 線上版 · Graph a metric › Creating a graph、Updating a graph，保存同一指標調整前後的圖",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html"
        }
      ]
    },
    {
      "id": "M03",
      "stage": "M",
      "topic": "指標基線",
      "goal": "識別資源壓力",
      "action": "比較平均與最大",
      "proof": "尖峰差異",
      "reading": "CloudWatch Agent 補足記憶體資料",
      "refs": [
        {
          "key": "CW",
          "label": "AWS Docs 線上版（latest） · Metrics in Amazon CloudWatch › Two metric models ／ Getting started",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
        },
        {
          "key": "XCW",
          "label": "AWS 線上版 · Graph a metric › Creating a graph、Updating a graph，保存同一指標調整前後的圖",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html"
        }
      ]
    },
    {
      "id": "M04",
      "stage": "M",
      "topic": "指標基線",
      "goal": "識別資源壓力",
      "action": "改變聚合週期",
      "proof": "資料點數變化",
      "reading": "CloudWatch Agent 補足記憶體資料",
      "refs": [
        {
          "key": "CW",
          "label": "AWS Docs 線上版（latest） · Metrics in Amazon CloudWatch › Two metric models ／ Getting started",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
        },
        {
          "key": "XCW",
          "label": "AWS 線上版 · Graph a metric › Creating a graph、Updating a graph，保存同一指標調整前後的圖",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html"
        }
      ]
    },
    {
      "id": "M05",
      "stage": "M",
      "topic": "指標基線",
      "goal": "識別資源壓力",
      "action": "標出異常窗口",
      "proof": "UTC 起訖與依據",
      "reading": "CloudWatch Agent 補足記憶體資料",
      "refs": [
        {
          "key": "CW",
          "label": "AWS Docs 線上版（latest） · Metrics in Amazon CloudWatch › Two metric models ／ Getting started",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
        },
        {
          "key": "XCW",
          "label": "AWS 線上版 · Graph a metric › Creating a graph、Updating a graph，保存同一指標調整前後的圖",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph_a_metric.html"
        }
      ]
    },
    {
      "id": "M06",
      "stage": "M",
      "topic": "日誌查詢",
      "goal": "量化錯誤範圍",
      "action": "選短時間測試日誌",
      "proof": "掃描範圍",
      "reading": "parse 抽取非結構化欄位",
      "refs": [
        {
          "key": "LOG",
          "label": "AWS Docs 線上版（latest） · CloudWatch Logs Insights language query syntax › Logs Insights QL 指令表（fields、filter、stats、sort、limit）",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html"
        }
      ]
    },
    {
      "id": "M07",
      "stage": "M",
      "topic": "日誌查詢",
      "goal": "量化錯誤範圍",
      "action": "取時間及訊息欄",
      "proof": "去識別樣本",
      "reading": "parse 抽取非結構化欄位",
      "refs": [
        {
          "key": "LOG",
          "label": "AWS Docs 線上版（latest） · CloudWatch Logs Insights language query syntax › Logs Insights QL 指令表（fields、filter、stats、sort、limit）",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html"
        }
      ]
    },
    {
      "id": "M08",
      "stage": "M",
      "topic": "日誌查詢",
      "goal": "量化錯誤範圍",
      "action": "篩選錯誤碼",
      "proof": "命中反例",
      "reading": "parse 抽取非結構化欄位",
      "refs": [
        {
          "key": "LOG",
          "label": "AWS Docs 線上版（latest） · CloudWatch Logs Insights language query syntax › Logs Insights QL 指令表（fields、filter、stats、sort、limit）",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html"
        }
      ]
    },
    {
      "id": "M09",
      "stage": "M",
      "topic": "日誌查詢",
      "goal": "量化錯誤範圍",
      "action": "按分鐘聚合",
      "proof": "手算筆數",
      "reading": "parse 抽取非結構化欄位",
      "refs": [
        {
          "key": "LOG",
          "label": "AWS Docs 線上版（latest） · CloudWatch Logs Insights language query syntax › Logs Insights QL 指令表（fields、filter、stats、sort、limit）",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html"
        }
      ]
    },
    {
      "id": "M10",
      "stage": "M",
      "topic": "日誌查詢",
      "goal": "量化錯誤範圍",
      "action": "排序找尖峰",
      "proof": "可重跑查詢與結果",
      "reading": "parse 抽取非結構化欄位",
      "refs": [
        {
          "key": "LOG",
          "label": "AWS Docs 線上版（latest） · CloudWatch Logs Insights language query syntax › Logs Insights QL 指令表（fields、filter、stats、sort、limit）",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html"
        }
      ]
    },
    {
      "id": "M11",
      "stage": "M",
      "topic": "告警",
      "goal": "減少誤報",
      "action": "建立無動作測試告警",
      "proof": "指標與閾值",
      "reading": "Composite alarms 合併重複事件",
      "refs": [
        {
          "key": "ALARM",
          "label": "AWS Docs 線上版（latest） · Using Amazon CloudWatch alarms › Common features of CloudWatch alarms",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html"
        },
        {
          "key": "XALARM",
          "label": "AWS 線上版 · Configuring how CloudWatch alarms treat missing data › How alarm state is evaluated when data is missing，推演缺值時的狀態",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html"
        }
      ]
    },
    {
      "id": "M12",
      "stage": "M",
      "topic": "告警",
      "goal": "減少誤報",
      "action": "定義評估週期",
      "proof": "時間窗口",
      "reading": "Composite alarms 合併重複事件",
      "refs": [
        {
          "key": "ALARM",
          "label": "AWS Docs 線上版（latest） · Using Amazon CloudWatch alarms › Common features of CloudWatch alarms",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html"
        },
        {
          "key": "XALARM",
          "label": "AWS 線上版 · Configuring how CloudWatch alarms treat missing data › How alarm state is evaluated when data is missing，推演缺值時的狀態",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html"
        }
      ]
    },
    {
      "id": "M13",
      "stage": "M",
      "topic": "告警",
      "goal": "減少誤報",
      "action": "以序列推演三取二",
      "proof": "逐點狀態",
      "reading": "Composite alarms 合併重複事件",
      "refs": [
        {
          "key": "ALARM",
          "label": "AWS Docs 線上版（latest） · Using Amazon CloudWatch alarms › Common features of CloudWatch alarms",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html"
        },
        {
          "key": "XALARM",
          "label": "AWS 線上版 · Configuring how CloudWatch alarms treat missing data › How alarm state is evaluated when data is missing，推演缺值時的狀態",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html"
        }
      ]
    },
    {
      "id": "M14",
      "stage": "M",
      "topic": "告警",
      "goal": "減少誤報",
      "action": "調整缺值處理",
      "proof": "缺值前後差異",
      "reading": "Composite alarms 合併重複事件",
      "refs": [
        {
          "key": "ALARM",
          "label": "AWS Docs 線上版（latest） · Using Amazon CloudWatch alarms › Common features of CloudWatch alarms",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html"
        },
        {
          "key": "XALARM",
          "label": "AWS 線上版 · Configuring how CloudWatch alarms treat missing data › How alarm state is evaluated when data is missing，推演缺值時的狀態",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html"
        }
      ]
    },
    {
      "id": "M15",
      "stage": "M",
      "topic": "告警",
      "goal": "減少誤報",
      "action": "復原門檻並刪除",
      "proof": "歷史與清理證據",
      "reading": "Composite alarms 合併重複事件",
      "refs": [
        {
          "key": "ALARM",
          "label": "AWS Docs 線上版（latest） · Using Amazon CloudWatch alarms › Common features of CloudWatch alarms",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html"
        },
        {
          "key": "XALARM",
          "label": "AWS 線上版 · Configuring how CloudWatch alarms treat missing data › How alarm state is evaluated when data is missing，推演缺值時的狀態",
          "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html"
        }
      ]
    },
    {
      "id": "M16",
      "stage": "M",
      "topic": "稽核",
      "goal": "追溯設定變動",
      "action": "查區域管理事件",
      "proof": "日期範圍",
      "reading": "CloudTrail Lake 延長查詢跨度",
      "refs": [
        {
          "key": "TRAIL",
          "label": "AWS Docs 線上版（latest） · Working with CloudTrail event history › Limitations of Event history",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
        },
        {
          "key": "XTRAIL",
          "label": "AWS 線上版 · Viewing recent management events with the console › Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html"
        }
      ]
    },
    {
      "id": "M17",
      "stage": "M",
      "topic": "稽核",
      "goal": "追溯設定變動",
      "action": "按事件名稱過濾",
      "proof": "事件數",
      "reading": "CloudTrail Lake 延長查詢跨度",
      "refs": [
        {
          "key": "TRAIL",
          "label": "AWS Docs 線上版（latest） · Working with CloudTrail event history › Limitations of Event history",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
        },
        {
          "key": "XTRAIL",
          "label": "AWS 線上版 · Viewing recent management events with the console › Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html"
        }
      ]
    },
    {
      "id": "M18",
      "stage": "M",
      "topic": "稽核",
      "goal": "追溯設定變動",
      "action": "檢視呼叫身分",
      "proof": "身分類型",
      "reading": "CloudTrail Lake 延長查詢跨度",
      "refs": [
        {
          "key": "TRAIL",
          "label": "AWS Docs 線上版（latest） · Working with CloudTrail event history › Limitations of Event history",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
        },
        {
          "key": "XTRAIL",
          "label": "AWS 線上版 · Viewing recent management events with the console › Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html"
        }
      ]
    },
    {
      "id": "M19",
      "stage": "M",
      "topic": "稽核",
      "goal": "追溯設定變動",
      "action": "重建變更時間線",
      "proof": "時間與資源對照",
      "reading": "CloudTrail Lake 延長查詢跨度",
      "refs": [
        {
          "key": "TRAIL",
          "label": "AWS Docs 線上版（latest） · Working with CloudTrail event history › Limitations of Event history",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
        },
        {
          "key": "XTRAIL",
          "label": "AWS 線上版 · Viewing recent management events with the console › Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html"
        }
      ]
    },
    {
      "id": "M20",
      "stage": "M",
      "topic": "稽核",
      "goal": "追溯設定變動",
      "action": "找出歷史查詢盲點",
      "proof": "資料事件與保留限制",
      "reading": "CloudTrail Lake 延長查詢跨度",
      "refs": [
        {
          "key": "TRAIL",
          "label": "AWS Docs 線上版（latest） · Working with CloudTrail event history › Limitations of Event history",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html"
        },
        {
          "key": "XTRAIL",
          "label": "AWS 線上版 · Viewing recent management events with the console › Filtering CloudTrail events、Viewing details for an event，比對管理事件與操作者",
          "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html"
        }
      ]
    },
    {
      "id": "M21",
      "stage": "M",
      "topic": "權限診斷",
      "goal": "找出拒絕原因",
      "action": "列需求動作及 ARN",
      "proof": "測試矩陣",
      "reading": "SCP 辨識組織層限制",
      "refs": [
        {
          "key": "POLICY",
          "label": "AWS Docs 線上版（latest） · Policy evaluation logic › Evaluating identity-based policies with resource-based policies ／ Evaluating identity-based policies with permissions boundaries ／ Evaluating identity-based policies with AWS Organizations SCPs or RCPs",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M22",
      "stage": "M",
      "topic": "權限診斷",
      "goal": "找出拒絕原因",
      "action": "模擬缺少 Allow",
      "proof": "隱含拒絕",
      "reading": "SCP 辨識組織層限制",
      "refs": [
        {
          "key": "POLICY",
          "label": "AWS Docs 線上版（latest） · Policy evaluation logic › Evaluating identity-based policies with resource-based policies ／ Evaluating identity-based policies with permissions boundaries ／ Evaluating identity-based policies with AWS Organizations SCPs or RCPs",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M23",
      "stage": "M",
      "topic": "權限診斷",
      "goal": "找出拒絕原因",
      "action": "加入最小允許",
      "proof": "僅目標成功",
      "reading": "SCP 辨識組織層限制",
      "refs": [
        {
          "key": "POLICY",
          "label": "AWS Docs 線上版（latest） · Policy evaluation logic › Evaluating identity-based policies with resource-based policies ／ Evaluating identity-based policies with permissions boundaries ／ Evaluating identity-based policies with AWS Organizations SCPs or RCPs",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M24",
      "stage": "M",
      "topic": "權限診斷",
      "goal": "找出拒絕原因",
      "action": "套用拒絕條件",
      "proof": "明確拒絕",
      "reading": "SCP 辨識組織層限制",
      "refs": [
        {
          "key": "POLICY",
          "label": "AWS Docs 線上版（latest） · Policy evaluation logic › Evaluating identity-based policies with resource-based policies ／ Evaluating identity-based policies with permissions boundaries ／ Evaluating identity-based policies with AWS Organizations SCPs or RCPs",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M25",
      "stage": "M",
      "topic": "權限診斷",
      "goal": "找出拒絕原因",
      "action": "推演權限邊界",
      "proof": "交集圖及模擬限制",
      "reading": "SCP 辨識組織層限制",
      "refs": [
        {
          "key": "POLICY",
          "label": "AWS Docs 線上版（latest） · Policy evaluation logic › Evaluating identity-based policies with resource-based policies ／ Evaluating identity-based policies with permissions boundaries ／ Evaluating identity-based policies with AWS Organizations SCPs or RCPs",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M26",
      "stage": "M",
      "topic": "最小權限",
      "goal": "降低憑證風險",
      "action": "盤點測試身分",
      "proof": "身分類型表",
      "reading": "Access Advisor 尋找閒置授權",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M27",
      "stage": "M",
      "topic": "最小權限",
      "goal": "降低憑證風險",
      "action": "標記長效金鑰",
      "proof": "僅記年齡區間",
      "reading": "Access Advisor 尋找閒置授權",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M28",
      "stage": "M",
      "topic": "最小權限",
      "goal": "降低憑證風險",
      "action": "擬短期替代方案",
      "proof": "登入與撤銷流程",
      "reading": "Access Advisor 尋找閒置授權",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M29",
      "stage": "M",
      "topic": "最小權限",
      "goal": "降低憑證風險",
      "action": "檢查政策萬用字元",
      "proof": "分析器警示",
      "reading": "Access Advisor 尋找閒置授權",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M30",
      "stage": "M",
      "topic": "最小權限",
      "goal": "降低憑證風險",
      "action": "比較縮權前後",
      "proof": "正負測試結果",
      "reading": "Access Advisor 尋找閒置授權",
      "refs": [
        {
          "key": "IAM",
          "label": "AWS Docs 線上版（latest） · Security best practices in IAM › Require multi-factor authentication (MFA) ／ Apply least-privilege permissions ／ Use IAM Access Analyzer to validate your IAM policies for secure and functional permissions",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
        },
        {
          "key": "XPOLICY",
          "label": "AWS 線上版 · IAM policy testing with the IAM policy simulator › Policy simulator modes、How condition key evaluation works in the IAM policy simulator，核對條件與模擬限制",
          "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html"
        }
      ]
    },
    {
      "id": "M31",
      "stage": "M",
      "topic": "事故準備",
      "goal": "建立可用手冊",
      "action": "定義範例外洩事件",
      "proof": "影響資源",
      "reading": "AWS Security Incident Response Guide 查分工",
      "refs": [
        {
          "key": "IR",
          "label": "AWS Docs 線上版（latest） · Incident response › Capability intent ／ Common issues to watch for",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html"
        }
      ]
    },
    {
      "id": "M32",
      "stage": "M",
      "topic": "事故準備",
      "goal": "建立可用手冊",
      "action": "列觸發與嚴重度",
      "proof": "升級門檻",
      "reading": "AWS Security Incident Response Guide 查分工",
      "refs": [
        {
          "key": "IR",
          "label": "AWS Docs 線上版（latest） · Incident response › Capability intent ／ Common issues to watch for",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html"
        }
      ]
    },
    {
      "id": "M33",
      "stage": "M",
      "topic": "事故準備",
      "goal": "建立可用手冊",
      "action": "分派模擬角色",
      "proof": "責任矩陣",
      "reading": "AWS Security Incident Response Guide 查分工",
      "refs": [
        {
          "key": "IR",
          "label": "AWS Docs 線上版（latest） · Incident response › Capability intent ／ Common issues to watch for",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html"
        }
      ]
    },
    {
      "id": "M34",
      "stage": "M",
      "topic": "事故準備",
      "goal": "建立可用手冊",
      "action": "設計證據保全",
      "proof": "來源與保存權限",
      "reading": "AWS Security Incident Response Guide 查分工",
      "refs": [
        {
          "key": "IR",
          "label": "AWS Docs 線上版（latest） · Incident response › Capability intent ／ Common issues to watch for",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html"
        }
      ]
    },
    {
      "id": "M35",
      "stage": "M",
      "topic": "事故準備",
      "goal": "建立可用手冊",
      "action": "列隔離回退條件",
      "proof": "解除隔離核對表",
      "reading": "AWS Security Incident Response Guide 查分工",
      "refs": [
        {
          "key": "IR",
          "label": "AWS Docs 線上版（latest） · Incident response › Capability intent ／ Common issues to watch for",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10.html"
        }
      ]
    },
    {
      "id": "M36",
      "stage": "M",
      "topic": "事故演練",
      "goal": "協調服務中斷",
      "action": "以 5xx 模擬宣告事故",
      "proof": "宣告依據",
      "reading": "SRE 第 12 章縮小故障面",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "M37",
      "stage": "M",
      "topic": "事故演練",
      "goal": "協調服務中斷",
      "action": "建立共享狀態頁草稿",
      "proof": "時間線與負責人",
      "reading": "SRE 第 12 章縮小故障面",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "M38",
      "stage": "M",
      "topic": "事故演練",
      "goal": "協調服務中斷",
      "action": "寫第一次更新",
      "proof": "影響和下次時間",
      "reading": "SRE 第 12 章縮小故障面",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "M39",
      "stage": "M",
      "topic": "事故演練",
      "goal": "協調服務中斷",
      "action": "安排換班交接",
      "proof": "接手者可續查的問題",
      "reading": "SRE 第 12 章縮小故障面",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "M40",
      "stage": "M",
      "topic": "事故演練",
      "goal": "協調服務中斷",
      "action": "驗證服務恢復",
      "proof": "恢復指標與觀察窗",
      "reading": "SRE 第 12 章縮小故障面",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "M41",
      "stage": "M",
      "topic": "事後檢討",
      "goal": "預防同類事故",
      "action": "整理演練事實",
      "proof": "含時區事件表",
      "reading": "SRE 第 14 章回查溝通缺口",
      "refs": [
        {
          "key": "POST",
          "label": "Google SRE 線上版 ch.15 Postmortem Culture › Google’s Postmortem Philosophy / Collaborate and Share Knowledge",
          "url": "https://sre.google/sre-book/postmortem-culture/"
        }
      ]
    },
    {
      "id": "M42",
      "stage": "M",
      "topic": "事後檢討",
      "goal": "預防同類事故",
      "action": "分離假設與證據",
      "proof": "未解問題",
      "reading": "SRE 第 14 章回查溝通缺口",
      "refs": [
        {
          "key": "POST",
          "label": "Google SRE 線上版 ch.15 Postmortem Culture › Google’s Postmortem Philosophy / Collaborate and Share Knowledge",
          "url": "https://sre.google/sre-book/postmortem-culture/"
        }
      ]
    },
    {
      "id": "M43",
      "stage": "M",
      "topic": "事後檢討",
      "goal": "預防同類事故",
      "action": "重建促成條件",
      "proof": "無責因果圖",
      "reading": "SRE 第 14 章回查溝通缺口",
      "refs": [
        {
          "key": "POST",
          "label": "Google SRE 線上版 ch.15 Postmortem Culture › Google’s Postmortem Philosophy / Collaborate and Share Knowledge",
          "url": "https://sre.google/sre-book/postmortem-culture/"
        }
      ]
    },
    {
      "id": "M44",
      "stage": "M",
      "topic": "事後檢討",
      "goal": "預防同類事故",
      "action": "指定改善措施",
      "proof": "責任人及期限",
      "reading": "SRE 第 14 章回查溝通缺口",
      "refs": [
        {
          "key": "POST",
          "label": "Google SRE 線上版 ch.15 Postmortem Culture › Google’s Postmortem Philosophy / Collaborate and Share Knowledge",
          "url": "https://sre.google/sre-book/postmortem-culture/"
        }
      ]
    },
    {
      "id": "M45",
      "stage": "M",
      "topic": "事後檢討",
      "goal": "預防同類事故",
      "action": "設計回歸演練",
      "proof": "可否證的成功條件",
      "reading": "SRE 第 14 章回查溝通缺口",
      "refs": [
        {
          "key": "POST",
          "label": "Google SRE 線上版 ch.15 Postmortem Culture › Google’s Postmortem Philosophy / Collaborate and Share Knowledge",
          "url": "https://sre.google/sre-book/postmortem-culture/"
        }
      ]
    },
    {
      "id": "S01",
      "stage": "S",
      "topic": "考綱盤點",
      "goal": "對齊 SAA-C03",
      "action": "讀考試對象",
      "proof": "能力邊界",
      "reading": "Exam guide 的服務清單界定範圍",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S02",
      "stage": "S",
      "topic": "考綱盤點",
      "goal": "對齊 SAA-C03",
      "action": "整理四領域權重",
      "proof": "合計百分百",
      "reading": "Exam guide 的服務清單界定範圍",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S03",
      "stage": "S",
      "topic": "考綱盤點",
      "goal": "對齊 SAA-C03",
      "action": "對照已做任務",
      "proof": "ID 與缺口",
      "reading": "Exam guide 的服務清單界定範圍",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S04",
      "stage": "S",
      "topic": "考綱盤點",
      "goal": "對齊 SAA-C03",
      "action": "自擬四題情境",
      "proof": "每題含限制與理由",
      "reading": "Exam guide 的服務清單界定範圍",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S05",
      "stage": "S",
      "topic": "考綱盤點",
      "goal": "對齊 SAA-C03",
      "action": "為弱項排複習順序",
      "proof": "可核對優先序",
      "reading": "Exam guide 的服務清單界定範圍",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S06",
      "stage": "S",
      "topic": "安全架構",
      "goal": "跨帳號唯讀存取",
      "action": "畫雙帳號信任",
      "proof": "信任方向",
      "reading": "STS AssumeRole 查工作階段",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S07",
      "stage": "S",
      "topic": "安全架構",
      "goal": "跨帳號唯讀存取",
      "action": "定義身分權限",
      "proof": "資源邊界",
      "reading": "STS AssumeRole 查工作階段",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S08",
      "stage": "S",
      "topic": "安全架構",
      "goal": "跨帳號唯讀存取",
      "action": "限制來源條件",
      "proof": "條件範例",
      "reading": "STS AssumeRole 查工作階段",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S09",
      "stage": "S",
      "topic": "安全架構",
      "goal": "跨帳號唯讀存取",
      "action": "推演越權請求",
      "proof": "拒絕位置",
      "reading": "STS AssumeRole 查工作階段",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S10",
      "stage": "S",
      "topic": "安全架構",
      "goal": "跨帳號唯讀存取",
      "action": "比較臨時與固定憑證",
      "proof": "撤銷與風險表",
      "reading": "STS AssumeRole 查工作階段",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S11",
      "stage": "S",
      "topic": "資料保護",
      "goal": "保護私有下載",
      "action": "標出資料分類",
      "proof": "敏感度與存取者",
      "reading": "KMS key policy 釐清使用者權限",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S12",
      "stage": "S",
      "topic": "資料保護",
      "goal": "保護私有下載",
      "action": "畫傳輸加密路徑",
      "proof": "終止點",
      "reading": "KMS key policy 釐清使用者權限",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S13",
      "stage": "S",
      "topic": "資料保護",
      "goal": "保護私有下載",
      "action": "比較受管與自管金鑰",
      "proof": "輪替責任",
      "reading": "KMS key policy 釐清使用者權限",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S14",
      "stage": "S",
      "topic": "資料保護",
      "goal": "保護私有下載",
      "action": "推演失去解密權",
      "proof": "拒絕原因",
      "reading": "KMS key policy 釐清使用者權限",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S15",
      "stage": "S",
      "topic": "資料保護",
      "goal": "保護私有下載",
      "action": "設計稽核驗證",
      "proof": "應查事件",
      "reading": "KMS key policy 釐清使用者權限",
      "refs": [
        {
          "key": "SEC",
          "label": "AWS Docs 線上版（latest） · Security › Identity and access management ／ Data protection ／ Infrastructure and application protection",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
        },
        {
          "key": "XSEC",
          "label": "AWS 線上版 · Content Domain 1: Design Secure Architectures › Task 1.1–1.3，分辨資源存取、工作負載與資料控制",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain1.html"
        }
      ]
    },
    {
      "id": "S16",
      "stage": "S",
      "topic": "韌性設計",
      "goal": "符合復原目標",
      "action": "設定訂單系統 RTO 與 RPO",
      "proof": "兩個量化目標",
      "reading": "DR 策略評估跨區風險",
      "refs": [
        {
          "key": "REL",
          "label": "AWS Docs 線上版（latest） · Reliability › Workload architecture ／ Change management ／ Failure management",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
        },
        {
          "key": "XREL",
          "label": "AWS 線上版 · Content Domain 2: Design Resilient Architectures › Task 2.1–2.2，解釋解耦、可用性與容錯的選擇",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html"
        }
      ]
    },
    {
      "id": "S17",
      "stage": "S",
      "topic": "韌性設計",
      "goal": "符合復原目標",
      "action": "列單點故障",
      "proof": "故障樹",
      "reading": "DR 策略評估跨區風險",
      "refs": [
        {
          "key": "REL",
          "label": "AWS Docs 線上版（latest） · Reliability › Workload architecture ／ Change management ／ Failure management",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
        },
        {
          "key": "XREL",
          "label": "AWS 線上版 · Content Domain 2: Design Resilient Architectures › Task 2.1–2.2，解釋解耦、可用性與容錯的選擇",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html"
        }
      ]
    },
    {
      "id": "S18",
      "stage": "S",
      "topic": "韌性設計",
      "goal": "符合復原目標",
      "action": "畫多區部署",
      "proof": "跨區依賴",
      "reading": "DR 策略評估跨區風險",
      "refs": [
        {
          "key": "REL",
          "label": "AWS Docs 線上版（latest） · Reliability › Workload architecture ／ Change management ／ Failure management",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
        },
        {
          "key": "XREL",
          "label": "AWS 線上版 · Content Domain 2: Design Resilient Architectures › Task 2.1–2.2，解釋解耦、可用性與容錯的選擇",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html"
        }
      ]
    },
    {
      "id": "S19",
      "stage": "S",
      "topic": "韌性設計",
      "goal": "符合復原目標",
      "action": "演算備份還原耗時",
      "proof": "是否達標算式",
      "reading": "DR 策略評估跨區風險",
      "refs": [
        {
          "key": "REL",
          "label": "AWS Docs 線上版（latest） · Reliability › Workload architecture ／ Change management ／ Failure management",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
        },
        {
          "key": "XREL",
          "label": "AWS 線上版 · Content Domain 2: Design Resilient Architectures › Task 2.1–2.2，解釋解耦、可用性與容錯的選擇",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html"
        }
      ]
    },
    {
      "id": "S20",
      "stage": "S",
      "topic": "韌性設計",
      "goal": "符合復原目標",
      "action": "比較暖備切換",
      "proof": "成本與復原差異",
      "reading": "DR 策略評估跨區風險",
      "refs": [
        {
          "key": "REL",
          "label": "AWS Docs 線上版（latest） · Reliability › Workload architecture ／ Change management ／ Failure management",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
        },
        {
          "key": "XREL",
          "label": "AWS 線上版 · Content Domain 2: Design Resilient Architectures › Task 2.1–2.2，解釋解耦、可用性與容錯的選擇",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain2.html"
        }
      ]
    },
    {
      "id": "S21",
      "stage": "S",
      "topic": "佇列解耦",
      "goal": "吸收流量突波",
      "action": "建測試標準佇列",
      "proof": "佇列類型",
      "reading": "DLQ 隔離持續失敗項",
      "refs": [
        {
          "key": "SQS",
          "label": "AWS Docs 線上版（latest） · Common tasks for getting started with Amazon SQS › Configure queues ／ Send a message with attributes ／ Amazon SQS examples",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html"
        },
        {
          "key": "XSQS",
          "label": "AWS 線上版 · Amazon SQS visibility timeout › Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html"
        }
      ]
    },
    {
      "id": "S22",
      "stage": "S",
      "topic": "佇列解耦",
      "goal": "吸收流量突波",
      "action": "送含屬性的訊息",
      "proof": "訊息識別碼",
      "reading": "DLQ 隔離持續失敗項",
      "refs": [
        {
          "key": "SQS",
          "label": "AWS Docs 線上版（latest） · Common tasks for getting started with Amazon SQS › Configure queues ／ Send a message with attributes ／ Amazon SQS examples",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html"
        },
        {
          "key": "XSQS",
          "label": "AWS 線上版 · Amazon SQS visibility timeout › Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html"
        }
      ]
    },
    {
      "id": "S23",
      "stage": "S",
      "topic": "佇列解耦",
      "goal": "吸收流量突波",
      "action": "接收後暫不刪除",
      "proof": "暫時不可見證據",
      "reading": "DLQ 隔離持續失敗項",
      "refs": [
        {
          "key": "SQS",
          "label": "AWS Docs 線上版（latest） · Common tasks for getting started with Amazon SQS › Configure queues ／ Send a message with attributes ／ Amazon SQS examples",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html"
        },
        {
          "key": "XSQS",
          "label": "AWS 線上版 · Amazon SQS visibility timeout › Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html"
        }
      ]
    },
    {
      "id": "S24",
      "stage": "S",
      "topic": "佇列解耦",
      "goal": "吸收流量突波",
      "action": "逾時後再取",
      "proof": "重送與冪等設計",
      "reading": "DLQ 隔離持續失敗項",
      "refs": [
        {
          "key": "SQS",
          "label": "AWS Docs 線上版（latest） · Common tasks for getting started with Amazon SQS › Configure queues ／ Send a message with attributes ／ Amazon SQS examples",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html"
        },
        {
          "key": "XSQS",
          "label": "AWS 線上版 · Amazon SQS visibility timeout › Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html"
        }
      ]
    },
    {
      "id": "S25",
      "stage": "S",
      "topic": "佇列解耦",
      "goal": "吸收流量突波",
      "action": "刪訊息並清理",
      "proof": "清理結果",
      "reading": "DLQ 隔離持續失敗項",
      "refs": [
        {
          "key": "SQS",
          "label": "AWS Docs 線上版（latest） · Common tasks for getting started with Amazon SQS › Configure queues ／ Send a message with attributes ／ Amazon SQS examples",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/get-started.html"
        },
        {
          "key": "XSQS",
          "label": "AWS 線上版 · Amazon SQS visibility timeout › Handling failures、Changing and terminating visibility timeout，解釋訊息再次可見的時機",
          "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html"
        }
      ]
    },
    {
      "id": "S26",
      "stage": "S",
      "topic": "無伺服器運算",
      "goal": "處理不定期事件",
      "action": "建最小測試函式",
      "proof": "執行角色範圍",
      "reading": "並行配額估突波上限",
      "refs": [
        {
          "key": "LAMBDA",
          "label": "AWS Docs 線上版（latest） · Create your first Lambda function › Create a Lambda function with the console ／ Invoke the Lambda function using the console code editor ／ Clean up",
          "url": "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
        }
      ]
    },
    {
      "id": "S27",
      "stage": "S",
      "topic": "無伺服器運算",
      "goal": "處理不定期事件",
      "action": "傳入合成事件",
      "proof": "輸入與輸出",
      "reading": "並行配額估突波上限",
      "refs": [
        {
          "key": "LAMBDA",
          "label": "AWS Docs 線上版（latest） · Create your first Lambda function › Create a Lambda function with the console ／ Invoke the Lambda function using the console code editor ／ Clean up",
          "url": "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
        }
      ]
    },
    {
      "id": "S28",
      "stage": "S",
      "topic": "無伺服器運算",
      "goal": "處理不定期事件",
      "action": "調整回傳欄位",
      "proof": "部署後差異",
      "reading": "並行配額估突波上限",
      "refs": [
        {
          "key": "LAMBDA",
          "label": "AWS Docs 線上版（latest） · Create your first Lambda function › Create a Lambda function with the console ／ Invoke the Lambda function using the console code editor ／ Clean up",
          "url": "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
        }
      ]
    },
    {
      "id": "S29",
      "stage": "S",
      "topic": "無伺服器運算",
      "goal": "處理不定期事件",
      "action": "測缺欄輸入",
      "proof": "錯誤紀錄與修正",
      "reading": "並行配額估突波上限",
      "refs": [
        {
          "key": "LAMBDA",
          "label": "AWS Docs 線上版（latest） · Create your first Lambda function › Create a Lambda function with the console ／ Invoke the Lambda function using the console code editor ／ Clean up",
          "url": "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
        }
      ]
    },
    {
      "id": "S30",
      "stage": "S",
      "topic": "無伺服器運算",
      "goal": "處理不定期事件",
      "action": "清除函式與專用資源",
      "proof": "清理清單",
      "reading": "並行配額估突波上限",
      "refs": [
        {
          "key": "LAMBDA",
          "label": "AWS Docs 線上版（latest） · Create your first Lambda function › Create a Lambda function with the console ／ Invoke the Lambda function using the console code editor ／ Clean up",
          "url": "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
        }
      ]
    },
    {
      "id": "S31",
      "stage": "S",
      "topic": "效能選型",
      "goal": "定位延遲來源",
      "action": "分解請求延遲",
      "proof": "各段耗時",
      "reading": "Compute Optimizer 交叉檢查建議",
      "refs": [
        {
          "key": "PERF",
          "label": "AWS Docs 線上版（latest） · Performance efficiency › Performance requirements ／ Resource selection and configuration ／ Monitor, test, and improve",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html"
        },
        {
          "key": "XPERF",
          "label": "AWS 線上版 · Content Domain 3: Design High-Performing Architectures › Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html"
        }
      ]
    },
    {
      "id": "S32",
      "stage": "S",
      "topic": "效能選型",
      "goal": "定位延遲來源",
      "action": "比較運算瓶頸",
      "proof": "CPU 與記憶體證據",
      "reading": "Compute Optimizer 交叉檢查建議",
      "refs": [
        {
          "key": "PERF",
          "label": "AWS Docs 線上版（latest） · Performance efficiency › Performance requirements ／ Resource selection and configuration ／ Monitor, test, and improve",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html"
        },
        {
          "key": "XPERF",
          "label": "AWS 線上版 · Content Domain 3: Design High-Performing Architectures › Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html"
        }
      ]
    },
    {
      "id": "S33",
      "stage": "S",
      "topic": "效能選型",
      "goal": "定位延遲來源",
      "action": "估算磁碟吞吐",
      "proof": "IOPS 換算",
      "reading": "Compute Optimizer 交叉檢查建議",
      "refs": [
        {
          "key": "PERF",
          "label": "AWS Docs 線上版（latest） · Performance efficiency › Performance requirements ／ Resource selection and configuration ／ Monitor, test, and improve",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html"
        },
        {
          "key": "XPERF",
          "label": "AWS 線上版 · Content Domain 3: Design High-Performing Architectures › Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html"
        }
      ]
    },
    {
      "id": "S34",
      "stage": "S",
      "topic": "效能選型",
      "goal": "定位延遲來源",
      "action": "分析快取命中率",
      "proof": "後端請求量",
      "reading": "Compute Optimizer 交叉檢查建議",
      "refs": [
        {
          "key": "PERF",
          "label": "AWS Docs 線上版（latest） · Performance efficiency › Performance requirements ／ Resource selection and configuration ／ Monitor, test, and improve",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html"
        },
        {
          "key": "XPERF",
          "label": "AWS 線上版 · Content Domain 3: Design High-Performing Architectures › Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html"
        }
      ]
    },
    {
      "id": "S35",
      "stage": "S",
      "topic": "效能選型",
      "goal": "定位延遲來源",
      "action": "設計單變量壓測",
      "proof": "p95 判定門檻",
      "reading": "Compute Optimizer 交叉檢查建議",
      "refs": [
        {
          "key": "PERF",
          "label": "AWS Docs 線上版（latest） · Performance efficiency › Performance requirements ／ Resource selection and configuration ／ Monitor, test, and improve",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html"
        },
        {
          "key": "XPERF",
          "label": "AWS 線上版 · Content Domain 3: Design High-Performing Architectures › Task 3.1–3.5，從儲存、運算、資料庫、網路與資料轉換定位瓶頸",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html"
        }
      ]
    },
    {
      "id": "S36",
      "stage": "S",
      "topic": "資料存取",
      "goal": "按查詢設計鍵",
      "action": "在 DynamoDB Local 建表",
      "proof": "鍵結構",
      "reading": "GSI 支援另一查詢方向",
      "refs": [
        {
          "key": "DDB",
          "label": "AWS Docs 線上版（latest） · Getting started with DynamoDB › Topics › Step 1–6（建表、寫、讀、更新、查詢、刪表）",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html"
        },
        {
          "key": "XDDB",
          "label": "AWS 線上版 · Core components of Amazon DynamoDB › Primary key、Secondary indexes，說明讀取模式與索引選擇",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html"
        }
      ]
    },
    {
      "id": "S37",
      "stage": "S",
      "topic": "資料存取",
      "goal": "按查詢設計鍵",
      "action": "寫三筆同分區資料",
      "proof": "筆數與唯一性",
      "reading": "GSI 支援另一查詢方向",
      "refs": [
        {
          "key": "DDB",
          "label": "AWS Docs 線上版（latest） · Getting started with DynamoDB › Topics › Step 1–6（建表、寫、讀、更新、查詢、刪表）",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html"
        },
        {
          "key": "XDDB",
          "label": "AWS 線上版 · Core components of Amazon DynamoDB › Primary key、Secondary indexes，說明讀取模式與索引選擇",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html"
        }
      ]
    },
    {
      "id": "S38",
      "stage": "S",
      "topic": "資料存取",
      "goal": "按查詢設計鍵",
      "action": "以完整鍵讀取",
      "proof": "單筆結果",
      "reading": "GSI 支援另一查詢方向",
      "refs": [
        {
          "key": "DDB",
          "label": "AWS Docs 線上版（latest） · Getting started with DynamoDB › Topics › Step 1–6（建表、寫、讀、更新、查詢、刪表）",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html"
        },
        {
          "key": "XDDB",
          "label": "AWS 線上版 · Core components of Amazon DynamoDB › Primary key、Secondary indexes，說明讀取模式與索引選擇",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html"
        }
      ]
    },
    {
      "id": "S39",
      "stage": "S",
      "topic": "資料存取",
      "goal": "按查詢設計鍵",
      "action": "依排序鍵查範圍",
      "proof": "邊界命中集合",
      "reading": "GSI 支援另一查詢方向",
      "refs": [
        {
          "key": "DDB",
          "label": "AWS Docs 線上版（latest） · Getting started with DynamoDB › Topics › Step 1–6（建表、寫、讀、更新、查詢、刪表）",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html"
        },
        {
          "key": "XDDB",
          "label": "AWS 線上版 · Core components of Amazon DynamoDB › Primary key、Secondary indexes，說明讀取模式與索引選擇",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html"
        }
      ]
    },
    {
      "id": "S40",
      "stage": "S",
      "topic": "資料存取",
      "goal": "按查詢設計鍵",
      "action": "更新後驗證並刪表",
      "proof": "前後值與清理",
      "reading": "GSI 支援另一查詢方向",
      "refs": [
        {
          "key": "DDB",
          "label": "AWS Docs 線上版（latest） · Getting started with DynamoDB › Topics › Step 1–6（建表、寫、讀、更新、查詢、刪表）",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html"
        },
        {
          "key": "XDDB",
          "label": "AWS 線上版 · Core components of Amazon DynamoDB › Primary key、Secondary indexes，說明讀取模式與索引選擇",
          "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html"
        }
      ]
    },
    {
      "id": "S41",
      "stage": "S",
      "topic": "邊緣快取",
      "goal": "限制來源直連",
      "action": "草擬私有桶設定",
      "proof": "公開封鎖清單",
      "reading": "失效請求評估更新成本",
      "refs": [
        {
          "key": "CF",
          "label": "AWS Docs 線上版（latest） · Get started with a CloudFront standard distribution › Upload the content to the bucket ／ Create a CloudFront distribution that uses an Amazon S3 origin with OAC ／ Access your content through CloudFront",
          "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html"
        }
      ]
    },
    {
      "id": "S42",
      "stage": "S",
      "topic": "邊緣快取",
      "goal": "限制來源直連",
      "action": "畫 CloudFront OAC 流程",
      "proof": "簽署位置",
      "reading": "失效請求評估更新成本",
      "refs": [
        {
          "key": "CF",
          "label": "AWS Docs 線上版（latest） · Get started with a CloudFront standard distribution › Upload the content to the bucket ／ Create a CloudFront distribution that uses an Amazon S3 origin with OAC ／ Access your content through CloudFront",
          "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html"
        }
      ]
    },
    {
      "id": "S43",
      "stage": "S",
      "topic": "邊緣快取",
      "goal": "限制來源直連",
      "action": "限定來源分發",
      "proof": "限定政策",
      "reading": "失效請求評估更新成本",
      "refs": [
        {
          "key": "CF",
          "label": "AWS Docs 線上版（latest） · Get started with a CloudFront standard distribution › Upload the content to the bucket ／ Create a CloudFront distribution that uses an Amazon S3 origin with OAC ／ Access your content through CloudFront",
          "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html"
        }
      ]
    },
    {
      "id": "S44",
      "stage": "S",
      "topic": "邊緣快取",
      "goal": "限制來源直連",
      "action": "設計直連與代理測試",
      "proof": "預期狀態碼及原因",
      "reading": "失效請求評估更新成本",
      "refs": [
        {
          "key": "CF",
          "label": "AWS Docs 線上版（latest） · Get started with a CloudFront standard distribution › Upload the content to the bucket ／ Create a CloudFront distribution that uses an Amazon S3 origin with OAC ／ Access your content through CloudFront",
          "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html"
        }
      ]
    },
    {
      "id": "S45",
      "stage": "S",
      "topic": "邊緣快取",
      "goal": "限制來源直連",
      "action": "推演更新舊快取",
      "proof": "版本路徑方案",
      "reading": "失效請求評估更新成本",
      "refs": [
        {
          "key": "CF",
          "label": "AWS Docs 線上版（latest） · Get started with a CloudFront standard distribution › Upload the content to the bucket ／ Create a CloudFront distribution that uses an Amazon S3 origin with OAC ／ Access your content through CloudFront",
          "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html"
        }
      ]
    },
    {
      "id": "S46",
      "stage": "S",
      "topic": "成本模型",
      "goal": "估每千請求費用",
      "action": "固定區域與用量",
      "proof": "附日期價目",
      "reading": "AWS Pricing Calculator 比對帳單模型",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S47",
      "stage": "S",
      "topic": "成本模型",
      "goal": "估每千請求費用",
      "action": "估算運算時數",
      "proof": "機時公式",
      "reading": "AWS Pricing Calculator 比對帳單模型",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S48",
      "stage": "S",
      "topic": "成本模型",
      "goal": "估每千請求費用",
      "action": "估儲存與請求",
      "proof": "分項單位",
      "reading": "AWS Pricing Calculator 比對帳單模型",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S49",
      "stage": "S",
      "topic": "成本模型",
      "goal": "估每千請求費用",
      "action": "加入跨區傳輸",
      "proof": "方向與計價",
      "reading": "AWS Pricing Calculator 比對帳單模型",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S50",
      "stage": "S",
      "topic": "成本模型",
      "goal": "估每千請求費用",
      "action": "用兩種負載重算",
      "proof": "單位成本敏感度",
      "reading": "AWS Pricing Calculator 比對帳單模型",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S51",
      "stage": "S",
      "topic": "成本取捨",
      "goal": "兼顧服務目標",
      "action": "畫尖離峰負載",
      "proof": "時間分布",
      "reading": "Savings Plans 查承諾範圍",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S52",
      "stage": "S",
      "topic": "成本取捨",
      "goal": "兼顧服務目標",
      "action": "拆穩定與彈性容量",
      "proof": "基線理由",
      "reading": "Savings Plans 查承諾範圍",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S53",
      "stage": "S",
      "topic": "成本取捨",
      "goal": "兼顧服務目標",
      "action": "比較按需及承諾",
      "proof": "同期間報價",
      "reading": "Savings Plans 查承諾範圍",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S54",
      "stage": "S",
      "topic": "成本取捨",
      "goal": "兼顧服務目標",
      "action": "計算低利用風險",
      "proof": "損益平衡點",
      "reading": "Savings Plans 查承諾範圍",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S55",
      "stage": "S",
      "topic": "成本取捨",
      "goal": "兼顧服務目標",
      "action": "重算儲存分層效益",
      "proof": "含取回費比較",
      "reading": "Savings Plans 查承諾範圍",
      "refs": [
        {
          "key": "COST",
          "label": "AWS Docs 線上版（latest） · Cost optimization › Effective cloud financial management ／ Expenditure and usage awareness",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html"
        },
        {
          "key": "XCOST",
          "label": "AWS 線上版 · Content Domain 4: Design Cost-Optimized Architectures › Task 4.1–4.4，逐項估算儲存、運算、資料庫與網路成本",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html"
        }
      ]
    },
    {
      "id": "S56",
      "stage": "S",
      "topic": "整合設計",
      "goal": "設計雙區網站",
      "action": "列流量與可用性需求",
      "proof": "量化限制",
      "reading": "Well-Architected Tool 檢查風險",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S57",
      "stage": "S",
      "topic": "整合設計",
      "goal": "設計雙區網站",
      "action": "畫公私網邊界",
      "proof": "安全群組方向",
      "reading": "Well-Architected Tool 檢查風險",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S58",
      "stage": "S",
      "topic": "整合設計",
      "goal": "設計雙區網站",
      "action": "設計水平擴展",
      "proof": "觸發指標",
      "reading": "Well-Architected Tool 檢查風險",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S59",
      "stage": "S",
      "topic": "整合設計",
      "goal": "設計雙區網站",
      "action": "演練資料庫切換",
      "proof": "故障與回復時間線",
      "reading": "Well-Architected Tool 檢查風險",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S60",
      "stage": "S",
      "topic": "整合設計",
      "goal": "設計雙區網站",
      "action": "記錄架構決策",
      "proof": "兩個替代案與取捨",
      "reading": "Well-Architected Tool 檢查風險",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S61",
      "stage": "S",
      "topic": "架構評審",
      "goal": "改善既有單機服務",
      "action": "盤點單機依賴",
      "proof": "依賴圖",
      "reading": "Migration Lens 查遷移策略",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S62",
      "stage": "S",
      "topic": "架構評審",
      "goal": "改善既有單機服務",
      "action": "分離狀態",
      "proof": "會話與資料去向",
      "reading": "Migration Lens 查遷移策略",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S63",
      "stage": "S",
      "topic": "架構評審",
      "goal": "改善既有單機服務",
      "action": "規劃漸進遷移",
      "proof": "切換順序",
      "reading": "Migration Lens 查遷移策略",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S64",
      "stage": "S",
      "topic": "架構評審",
      "goal": "改善既有單機服務",
      "action": "制定回退門檻",
      "proof": "可量測停止條件",
      "reading": "Migration Lens 查遷移策略",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S65",
      "stage": "S",
      "topic": "架構評審",
      "goal": "改善既有單機服務",
      "action": "審核六支柱",
      "proof": "各柱風險及改善",
      "reading": "Migration Lens 查遷移策略",
      "refs": [
        {
          "key": "WA",
          "label": "AWS Docs 線上版（latest） · AWS Well-Architected Framework › Architecture governance at scale ／ Evolutionary architecture ／ The role of the Well-Architected Framework",
          "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
        }
      ]
    },
    {
      "id": "S66",
      "stage": "S",
      "topic": "模擬驗收",
      "goal": "驗證四領域判斷",
      "action": "限時解自擬安全題",
      "proof": "拒絕選項依據",
      "reading": "官方樣題熟悉題型",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S67",
      "stage": "S",
      "topic": "模擬驗收",
      "goal": "驗證四領域判斷",
      "action": "限時解韌性題",
      "proof": "可用性計算",
      "reading": "官方樣題熟悉題型",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S68",
      "stage": "S",
      "topic": "模擬驗收",
      "goal": "驗證四領域判斷",
      "action": "限時解效能題",
      "proof": "瓶頸證據",
      "reading": "官方樣題熟悉題型",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S69",
      "stage": "S",
      "topic": "模擬驗收",
      "goal": "驗證四領域判斷",
      "action": "限時解成本題",
      "proof": "總成本算式",
      "reading": "官方樣題熟悉題型",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "S70",
      "stage": "S",
      "topic": "模擬驗收",
      "goal": "驗證四領域判斷",
      "action": "替換限制重答錯題",
      "proof": "錯因及改選條件",
      "reading": "官方樣題熟悉題型",
      "refs": [
        {
          "key": "SAA",
          "label": "AWS Docs 線上版（latest） · AWS Certified Solutions Architect - Associate (SAA-C03) › Exam content ／ Content outline",
          "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
        }
      ]
    },
    {
      "id": "J01",
      "stage": "J",
      "topic": "履歷定位",
      "goal": "匹配台灣職缺",
      "action": "選兩則不同職缺",
      "proof": "職稱與日期",
      "reading": "職缺原文核對語言要求",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J02",
      "stage": "J",
      "topic": "履歷定位",
      "goal": "匹配台灣職缺",
      "action": "列必要技能",
      "proof": "原文要求",
      "reading": "職缺原文核對語言要求",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J03",
      "stage": "J",
      "topic": "履歷定位",
      "goal": "匹配台灣職缺",
      "action": "逐一連到實作證據",
      "proof": "缺口與 ID",
      "reading": "職缺原文核對語言要求",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J04",
      "stage": "J",
      "topic": "履歷定位",
      "goal": "匹配台灣職缺",
      "action": "起草三行摘要",
      "proof": "可查證陳述",
      "reading": "職缺原文核對語言要求",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J05",
      "stage": "J",
      "topic": "履歷定位",
      "goal": "匹配台灣職缺",
      "action": "重排技能區",
      "proof": "兩版差異",
      "reading": "職缺原文核對語言要求",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J06",
      "stage": "J",
      "topic": "履歷改寫",
      "goal": "呈現真實成果",
      "action": "列一段實作經歷",
      "proof": "明標練習環境",
      "reading": "STAR 釐清個人貢獻",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J07",
      "stage": "J",
      "topic": "履歷改寫",
      "goal": "呈現真實成果",
      "action": "補情境與責任",
      "proof": "責任邊界",
      "reading": "STAR 釐清個人貢獻",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J08",
      "stage": "J",
      "topic": "履歷改寫",
      "goal": "呈現真實成果",
      "action": "寫排障動作",
      "proof": "可重現步驟",
      "reading": "STAR 釐清個人貢獻",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J09",
      "stage": "J",
      "topic": "履歷改寫",
      "goal": "呈現真實成果",
      "action": "以量測補結果",
      "proof": "數值來源或標未知",
      "reading": "STAR 釐清個人貢獻",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J10",
      "stage": "J",
      "topic": "履歷改寫",
      "goal": "呈現真實成果",
      "action": "檢查日期與個資",
      "proof": "脫敏版 PDF",
      "reading": "STAR 釐清個人貢獻",
      "refs": [
        {
          "key": "CV",
          "label": "UK National Careers Service 線上版 · How to write a CV › Sections for your CV / Work history / Skills",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
        }
      ]
    },
    {
      "id": "J11",
      "stage": "J",
      "topic": "作品集",
      "goal": "讓面試官重現實作",
      "action": "選兩個已做案例",
      "proof": "選案依據",
      "reading": "GitHub 固定儲存庫改善導覽",
      "refs": [
        {
          "key": "PROFILE",
          "label": "GitHub Docs 線上版 · Using your GitHub profile to enhance your resume › Steps 1–5 / Write a helpful README",
          "url": "https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume"
        }
      ]
    },
    {
      "id": "J12",
      "stage": "J",
      "topic": "作品集",
      "goal": "讓面試官重現實作",
      "action": "寫個人簡介草稿",
      "proof": "技能連結",
      "reading": "GitHub 固定儲存庫改善導覽",
      "refs": [
        {
          "key": "PROFILE",
          "label": "GitHub Docs 線上版 · Using your GitHub profile to enhance your resume › Steps 1–5 / Write a helpful README",
          "url": "https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume"
        }
      ]
    },
    {
      "id": "J13",
      "stage": "J",
      "topic": "作品集",
      "goal": "讓面試官重現實作",
      "action": "補專案 README",
      "proof": "架構與限制",
      "reading": "GitHub 固定儲存庫改善導覽",
      "refs": [
        {
          "key": "PROFILE",
          "label": "GitHub Docs 線上版 · Using your GitHub profile to enhance your resume › Steps 1–5 / Write a helpful README",
          "url": "https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume"
        }
      ]
    },
    {
      "id": "J14",
      "stage": "J",
      "topic": "作品集",
      "goal": "讓面試官重現實作",
      "action": "標註重現與清理方式",
      "proof": "預期輸出",
      "reading": "GitHub 固定儲存庫改善導覽",
      "refs": [
        {
          "key": "PROFILE",
          "label": "GitHub Docs 線上版 · Using your GitHub profile to enhance your resume › Steps 1–5 / Write a helpful README",
          "url": "https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume"
        }
      ]
    },
    {
      "id": "J15",
      "stage": "J",
      "topic": "作品集",
      "goal": "讓面試官重現實作",
      "action": "用乾淨目錄重試",
      "proof": "重跑差異及修訂",
      "reading": "GitHub 固定儲存庫改善導覽",
      "refs": [
        {
          "key": "PROFILE",
          "label": "GitHub Docs 線上版 · Using your GitHub profile to enhance your resume › Steps 1–5 / Write a helpful README",
          "url": "https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume"
        }
      ]
    },
    {
      "id": "J16",
      "stage": "J",
      "topic": "英文工單",
      "goal": "處理連線逾時",
      "action": "英文重述問題",
      "proof": "影響摘要",
      "reading": "SRE 第 14 章排定升級時機",
      "refs": [
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J17",
      "stage": "J",
      "topic": "英文工單",
      "goal": "處理連線逾時",
      "action": "詢問環境與時間",
      "proof": "含時區問題",
      "reading": "SRE 第 14 章排定升級時機",
      "refs": [
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J18",
      "stage": "J",
      "topic": "英文工單",
      "goal": "處理連線逾時",
      "action": "列排查假設",
      "proof": "可排除條件",
      "reading": "SRE 第 14 章排定升級時機",
      "refs": [
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J19",
      "stage": "J",
      "topic": "英文工單",
      "goal": "處理連線逾時",
      "action": "寫最小測試",
      "proof": "去識別指令與預期",
      "reading": "SRE 第 14 章排定升級時機",
      "refs": [
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J20",
      "stage": "J",
      "topic": "英文工單",
      "goal": "處理連線逾時",
      "action": "回覆修復與複測",
      "proof": "英文結案信草稿",
      "reading": "SRE 第 14 章排定升級時機",
      "refs": [
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J21",
      "stage": "J",
      "topic": "英文交接",
      "goal": "管理多起事件",
      "action": "將三張模擬工單排序",
      "proof": "排序依據",
      "reading": "事後檢討範例區分根因與症狀",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "J22",
      "stage": "J",
      "topic": "英文交接",
      "goal": "管理多起事件",
      "action": "寫英文初次通知",
      "proof": "影響與下次時間",
      "reading": "事後檢討範例區分根因與症狀",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "J23",
      "stage": "J",
      "topic": "英文交接",
      "goal": "管理多起事件",
      "action": "更新狀態文件",
      "proof": "已知與未知",
      "reading": "事後檢討範例區分根因與症狀",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "J24",
      "stage": "J",
      "topic": "英文交接",
      "goal": "管理多起事件",
      "action": "起草跨班交接",
      "proof": "責任人與待辦",
      "reading": "事後檢討範例區分根因與症狀",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "J25",
      "stage": "J",
      "topic": "英文交接",
      "goal": "管理多起事件",
      "action": "寫恢復公告",
      "proof": "恢復指標與限制",
      "reading": "事後檢討範例區分根因與症狀",
      "refs": [
        {
          "key": "INC",
          "label": "Google SRE 線上版 ch.14 Managing Incidents › Live Incident State Document / Clear, Live Handoff / When to Declare an Incident",
          "url": "https://sre.google/sre-book/managing-incidents/"
        }
      ]
    },
    {
      "id": "J26",
      "stage": "J",
      "topic": "行為面試",
      "goal": "具體陳述排障過程",
      "action": "挑真實失敗經驗",
      "proof": "事實來源",
      "reading": "團隊合作範例練習追問",
      "refs": [
        {
          "key": "STAR",
          "label": "UK National Careers Service 線上版 · The STAR method › How to use STAR / Example 3 - problem solving",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
        }
      ]
    },
    {
      "id": "J27",
      "stage": "J",
      "topic": "行為面試",
      "goal": "具體陳述排障過程",
      "action": "寫情境和目標",
      "proof": "清楚任務",
      "reading": "團隊合作範例練習追問",
      "refs": [
        {
          "key": "STAR",
          "label": "UK National Careers Service 線上版 · The STAR method › How to use STAR / Example 3 - problem solving",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
        }
      ]
    },
    {
      "id": "J28",
      "stage": "J",
      "topic": "行為面試",
      "goal": "具體陳述排障過程",
      "action": "拆個人行動",
      "proof": "決策理由",
      "reading": "團隊合作範例練習追問",
      "refs": [
        {
          "key": "STAR",
          "label": "UK National Careers Service 線上版 · The STAR method › How to use STAR / Example 3 - problem solving",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
        }
      ]
    },
    {
      "id": "J29",
      "stage": "J",
      "topic": "行為面試",
      "goal": "具體陳述排障過程",
      "action": "說明結果與限制",
      "proof": "有依據的結果",
      "reading": "團隊合作範例練習追問",
      "refs": [
        {
          "key": "STAR",
          "label": "UK National Careers Service 線上版 · The STAR method › How to use STAR / Example 3 - problem solving",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
        }
      ]
    },
    {
      "id": "J30",
      "stage": "J",
      "topic": "行為面試",
      "goal": "具體陳述排障過程",
      "action": "錄兩分鐘口答",
      "proof": "逐字稿標示 STAR",
      "reading": "團隊合作範例練習追問",
      "refs": [
        {
          "key": "STAR",
          "label": "UK National Careers Service 線上版 · The STAR method › How to use STAR / Example 3 - problem solving",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
        }
      ]
    },
    {
      "id": "J31",
      "stage": "J",
      "topic": "技術面試",
      "goal": "提升臨場診斷",
      "action": "準備 DNS 異常題",
      "proof": "分層假設",
      "reading": "職缺技能表選第二組題",
      "refs": [
        {
          "key": "INTERVIEW",
          "label": "UK National Careers Service 線上版 · Interview tips › Prepare for the interview / Practise your answers / After the interview",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice"
        },
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J32",
      "stage": "J",
      "topic": "技術面試",
      "goal": "提升臨場診斷",
      "action": "口述 SSH 失敗排查",
      "proof": "命令與判讀",
      "reading": "職缺技能表選第二組題",
      "refs": [
        {
          "key": "INTERVIEW",
          "label": "UK National Careers Service 線上版 · Interview tips › Prepare for the interview / Practise your answers / After the interview",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice"
        },
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J33",
      "stage": "J",
      "topic": "技術面試",
      "goal": "提升臨場診斷",
      "action": "白板畫 AWS 路徑",
      "proof": "阻斷點與驗證",
      "reading": "職缺技能表選第二組題",
      "refs": [
        {
          "key": "INTERVIEW",
          "label": "UK National Careers Service 線上版 · Interview tips › Prepare for the interview / Practise your answers / After the interview",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice"
        },
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J34",
      "stage": "J",
      "topic": "技術面試",
      "goal": "提升臨場診斷",
      "action": "模擬英文追問",
      "proof": "錄音或逐字稿",
      "reading": "職缺技能表選第二組題",
      "refs": [
        {
          "key": "INTERVIEW",
          "label": "UK National Careers Service 線上版 · Interview tips › Prepare for the interview / Practise your answers / After the interview",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice"
        },
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J35",
      "stage": "J",
      "topic": "技術面試",
      "goal": "提升臨場診斷",
      "action": "複盤卡點",
      "proof": "補強 ID",
      "reading": "職缺技能表選第二組題",
      "refs": [
        {
          "key": "INTERVIEW",
          "label": "UK National Careers Service 線上版 · Interview tips › Prepare for the interview / Practise your answers / After the interview",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/interview-advice"
        },
        {
          "key": "TRIAGE",
          "label": "Google SRE 線上版 ch.12 Effective Troubleshooting › Problem Report / Triage / Diagnose / Test and Treat",
          "url": "https://sre.google/sre-book/effective-troubleshooting/"
        }
      ]
    },
    {
      "id": "J36",
      "stage": "J",
      "topic": "投遞追蹤",
      "goal": "建立兩週回饋循環",
      "action": "核對公司與職缺狀態",
      "proof": "網址與日期",
      "reading": "面試後回饋辨識缺口",
      "refs": [
        {
          "key": "APPLY",
          "label": "UK National Careers Service 線上版 · Application form advice › Skills and experience questions / Before you submit your application / After you submit your application",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/application-forms"
        }
      ]
    },
    {
      "id": "J37",
      "stage": "J",
      "topic": "投遞追蹤",
      "goal": "建立兩週回饋循環",
      "action": "拆月薪和獎金",
      "proof": "已知與推估分列",
      "reading": "面試後回饋辨識缺口",
      "refs": [
        {
          "key": "APPLY",
          "label": "UK National Careers Service 線上版 · Application form advice › Skills and experience questions / Before you submit your application / After you submit your application",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/application-forms"
        }
      ]
    },
    {
      "id": "J38",
      "stage": "J",
      "topic": "投遞追蹤",
      "goal": "建立兩週回饋循環",
      "action": "客製申請回答",
      "proof": "逐項技能證據",
      "reading": "面試後回饋辨識缺口",
      "refs": [
        {
          "key": "APPLY",
          "label": "UK National Careers Service 線上版 · Application form advice › Skills and experience questions / Before you submit your application / After you submit your application",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/application-forms"
        }
      ]
    },
    {
      "id": "J39",
      "stage": "J",
      "topic": "投遞追蹤",
      "goal": "建立兩週回饋循環",
      "action": "檢查附件並由本人決定送件",
      "proof": "收件證明或明記未送",
      "reading": "面試後回饋辨識缺口",
      "refs": [
        {
          "key": "APPLY",
          "label": "UK National Careers Service 線上版 · Application form advice › Skills and experience questions / Before you submit your application / After you submit your application",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/application-forms"
        }
      ]
    },
    {
      "id": "J40",
      "stage": "J",
      "topic": "投遞追蹤",
      "goal": "建立兩週回饋循環",
      "action": "排兩週回顧",
      "proof": "回覆率分母及下一步",
      "reading": "面試後回饋辨識缺口",
      "refs": [
        {
          "key": "APPLY",
          "label": "UK National Careers Service 線上版 · Application form advice › Skills and experience questions / Before you submit your application / After you submit your application",
          "url": "https://nationalcareers.service.gov.uk/careers-advice/application-forms"
        }
      ]
    }
  ],
  "jobs": [
    {
      "company": "天瀚國際科技",
      "title": "維運工程師",
      "location": "台北松山",
      "pay": "40,000–60,000，標題保證年薪 56–84 萬，班別津貼每日 150–400",
      "years": "不限",
      "skills": "輪班監控、SOP、瀏覽器與 API 除錯。Linux、網路、AWS/GCP 加分",
      "date": "約兩個月前／可申請",
      "url": "https://www.cake.me/companies/universetech/jobs/operation-engineer"
    },
    {
      "company": "蓋亞資訊",
      "title": "雲端技術助理工程師",
      "location": "台北內湖",
      "pay": "36,000–43,000，另有輪班津貼",
      "years": "不限",
      "skills": "雲端帳務、憑證、WAF/CDN、網路排查，輪班。雲端證照加分",
      "date": "9 天前／可申請",
      "url": "https://www.cake.me/companies/gaia-net/jobs/cloud-technical-assistant-engineer?locale=en"
    },
    {
      "company": "中嘉數位",
      "title": "NOC 網路管理工程師",
      "location": "基隆七堵",
      "pay": "38,000 起，夜班另加每日 300–600",
      "years": "不限",
      "skills": "網路及設備監控、三班輪值、異常通報、客訴追蹤",
      "date": "內頁 07-17、索引 12-09 不一致／可見，先確認",
      "url": "https://www.1111.com.tw/job/113095730/"
    },
    {
      "company": "新視傳媒科技",
      "title": "網路管理工程師",
      "location": "新北林口",
      "pay": "38,000–55,000",
      "years": "1 年",
      "skills": "Ubuntu、Google Cloud、路由器、Linux Shell、防火牆與客戶網路問題",
      "date": "12-20／可見",
      "url": "https://www.1111.com.tw/job/132078365/"
    },
    {
      "company": "聚選匯雲",
      "title": "雲端技術支持工程師",
      "location": "台北內湖",
      "pay": "35,000–55,000",
      "years": "1 年",
      "skills": "Linux、CDN、雲端 WAF、告警、SOP 與原廠協調",
      "date": "未列／公司頁可見，單頁受限",
      "url": "https://www.104.com.tw/job/88wmc?jobsource=company_job"
    },
    {
      "company": "上洋產業",
      "title": "物聯控制維運工程師",
      "location": "新北五股",
      "pay": "38,000–42,000",
      "years": "1 年",
      "skills": "現場網路規劃、IoT 部署與叫修排查，Linux 經驗佳",
      "date": "12-07／可申請",
      "url": "https://www.yourator.co/companies/upyoung/jobs/39883"
    },
    {
      "company": "AWS",
      "title": "Data Center Operation Technician，TPE DCO",
      "location": "台北",
      "pay": "未列",
      "years": "1 年",
      "skills": "現場事故處理、伺服器與網路硬體、作業系統、光纖，雲端知識加分。屬機房維運",
      "date": "未列／轉至 AtoZ 有申請入口，外部資格待確認",
      "url": "https://www.amazon.jobs/en/jobs/10553163/data-center-operation-technician-it-engineer-tpe-dco"
    },
    {
      "company": "鴻海",
      "title": "亞灣超算 AI 算力雲端平台維運工程師",
      "location": "台北內湖",
      "pay": "面議，經常性薪資至少 40,000",
      "years": "3 年",
      "skills": "GPU 網路、Linux、Python 或 Shell、容器、IAM。模型部署與 AIOps 加分。頁面註明身心障礙者身分限制",
      "date": "12-14／可見，限資格",
      "url": "https://www.1111.com.tw/job/133075417/"
    },
    {
      "company": "國泰金控",
      "title": "平台維運工程師 DevOps",
      "location": "台北大安",
      "pay": "面議，頁面標示逾 40,000",
      "years": "未列",
      "skills": "雲端與地端建設、Linux、Shell、Git、CI/CD、容器，AWS/GCP 與 IaC 加分",
      "date": "12-16／可申請",
      "url": "https://www.yourator.co/companies/Cathay-Financial-Holding/jobs/19818"
    },
    {
      "company": "Millennium Technology Services",
      "title": "SD-WAN Network Support Engineer",
      "location": "台北",
      "pay": "250,000–300,000 離群值，12 個月可續約，幣別、週期與雇用條款須向招募方確認",
      "years": "須有經驗，年數未列",
      "skills": "英文跨區支援、路由、交換、VPN、網路監控，CCNA/CCNP 加分",
      "date": "未列／Indeed 可申請，LinkedIn 僅摘要",
      "url": "https://tw.indeed.com/viewjob?jk=6d39c57ae5f0fde9"
    }
  ],
  "cases": [
    {
      "date": "2026-11-10",
      "title": "威碩系統／台中網路系統工程師，年資未列",
      "month": "—",
      "bonus": "—",
      "year": "—",
      "work": "—",
      "interview": "2026-06，詢問有沒有考 CCNA，未收到後續通知",
      "source": "面試趣 · 本人面試公開摘錄",
      "url": "https://interview.tw/i/6af2e703a1bae5246e06f0f0"
    },
    {
      "date": "2026-10-26",
      "title": "台灣美光／台中網路工程師，不滿 1 年",
      "month": "45,000",
      "bonus": "提及制度，金額未列",
      "year": "—",
      "work": "每週 50 小時，偶需加班",
      "interview": "—",
      "source": "GoodJob · 本人工作評價",
      "url": "https://www.goodjob.life/experiences/6adf55f17e34bd15afb63c03"
    },
    {
      "date": "2026-10-23",
      "title": "91APP／台北雲端服務工程師，年資未列",
      "month": "—",
      "bonus": "—",
      "year": "—",
      "work": "—",
      "interview": "2026-10，如何串接兩個 AWS 上的服務，未錄取",
      "source": "面試趣 · 本人面試公開摘錄",
      "url": "https://interview.tw/i/6adb83032f608d63cc002924"
    },
    {
      "date": "2026-08-06",
      "title": "矽品精密／台中網路工程師，4 年",
      "month": "—",
      "bonus": "提及分紅與加班費，金額未列",
      "year": "90 萬",
      "work": "每週 50 小時",
      "interview": "—",
      "source": "GoodJob 網路工程師評價，按公司與日期定位 · 本人評價列表，動態排序",
      "url": "https://www.goodjob.life/job-titles/%E7%B6%B2%E8%B7%AF%E5%B7%A5%E7%A8%8B%E5%B8%AB/work-experiences"
    },
    {
      "date": "2026-07-16",
      "title": "華電聯網／桃園網路工程師，3 年",
      "month": "37,000",
      "bonus": "—",
      "year": "—",
      "work": "每週 40 小時",
      "interview": "人資詢問其他職位意願",
      "source": "GoodJob · 本人工作評價",
      "url": "https://www.goodjob.life/experiences/6a58b89607141cefd9bc1fe9"
    },
    {
      "date": "2026-05-14",
      "title": "敦陽科技／桃園網路工程師，不滿 1 年",
      "month": "40,000（面試欄）",
      "bonus": "—",
      "year": "—",
      "work": "—",
      "interview": "2026-05，轉職動機及逐步延伸的路由問題，錄取",
      "source": "GoodJob · 本人面試，未確認到職實領",
      "url": "https://www.goodjob.life/experiences/6a0577a407a426a3d4ce0f59"
    },
    {
      "date": "2026-02-25",
      "title": "台灣大哥大／台北網路工程師，5 年",
      "month": "—",
      "bonus": "提及 18 個月及考績，未核實保證月數",
      "year": "86 萬",
      "work": "每週 40 小時",
      "interview": "—",
      "source": "GoodJob · 本人工作評價，搜尋摘要一度顯示區間，採詳細頁欄位",
      "url": "https://www.goodjob.life/experiences/699f112b0a1f7b0ab9cfc7a1"
    },
    {
      "date": "2026-02-08、01-01",
      "title": "AWS CSE，兩位應試紀錄，年資未列",
      "month": "—",
      "bonus": "—",
      "year": "—",
      "work": "—",
      "interview": "分別為 2025-01 Kubernetes 架構、2024-06 TCP 交握",
      "source": "面試趣 · 面試自述公開摘錄，題目早於近一年",
      "url": "https://interview.tw/c/QOLX/positions/Cloud%20Support%20Engineer"
    }
  ],
  "career": {
    "stages": [
      {
        "id": "S01",
        "name": "Python 與 Git"
      },
      {
        "id": "S02",
        "name": "HTTP 與 FastAPI"
      },
      {
        "id": "S03",
        "name": "PostgreSQL"
      },
      {
        "id": "S04",
        "name": "權限與業務流程"
      },
      {
        "id": "S05",
        "name": "React 全端介面"
      },
      {
        "id": "S06",
        "name": "AI 應用與評估"
      },
      {
        "id": "S07",
        "name": "快取與背景任務"
      },
      {
        "id": "S08",
        "name": "測試與品質"
      },
      {
        "id": "S09",
        "name": "部署與維運"
      },
      {
        "id": "S10",
        "name": "高雄求職準備"
      }
    ],
    "tasks": [
      {
        "id": "AI01",
        "stage": "S01",
        "topic": "開發環境",
        "goal": "能重建工作目錄",
        "action": "在終端機建立 Git repo、虛擬環境與第一個功能分支，提交可執行的 CLI",
        "proof": "從新目錄依 README 啟動，解釋 git diff 與暫存區差異",
        "reading": "Python venv 用於隔離套件（待查）",
        "stepIds": [
          "AI01-01",
          "AI01-02",
          "AI01-03",
          "AI01-04",
          "AI01-05"
        ],
        "steps": [
          "執行 python3 --version 與 git --version，記錄環境及已能獨立完成的操作",
          "在空資料夾執行 git init 和 python3 -m venv .venv，把 .venv/ 加入 .gitignore",
          "建立 README，寫下啟動方式並提交，再用 git switch -c feat/cli 開分支",
          "撰寫能列出一筆模擬資料的 main.py，用虛擬環境的 Python 執行",
          "對照 git diff 與 git diff --staged，提交後在新目錄複製此分支並依 README 重建"
        ],
        "question": "同一行先暫存再改一次，兩種 diff 各會顯示哪一次修改？如何從乾淨目錄重現 CLI 輸出？",
        "hours": 2,
        "refs": [
          {
            "label": "Pro Git 2e · Recording Changes to the Repository · Staging Modified Files，核對暫存區",
            "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
          },
          {
            "label": "Python 3 · venv · Creating virtual environments，隔離套件",
            "url": "https://docs.python.org/3/library/venv.html"
          }
        ]
      },
      {
        "id": "AI02",
        "stage": "S01",
        "topic": "資料結構與函式",
        "goal": "表達作品的核心資料",
        "action": "用有型別的函式新增、修改、刪除及依狀態查詢三筆模擬資料",
        "proof": "獨立示範重複 ID 被拒、空查詢回空清單，解釋 dict 的用途",
        "reading": "dataclasses 用於替換巢狀字典（待查）",
        "stepIds": [
          "AI02-01",
          "AI02-02",
          "AI02-03",
          "AI02-04"
        ],
        "steps": [
          "選一種主紀錄，列出 ID、狀態、標題與允許值",
          "用 ID 當字典鍵，寫有參數及回傳型別的新增、修改、刪除和依狀態查詢函式",
          "新增三筆後修改其中一筆，再刪除另一筆，列印每次查詢結果",
          "重送已存在的 ID，再查沒有資料的狀態，核對原紀錄未被覆寫"
        ],
        "question": "若要保留原資料，新增和修改如何區分？用重複 ID 和零筆命中的輸出說明。",
        "hours": 2,
        "refs": [
          {
            "label": "Python 3 Tutorial · Data Structures · §5.5 Dictionaries，依 ID 查找紀錄",
            "url": "https://docs.python.org/3/tutorial/datastructures.html"
          }
        ]
      },
      {
        "id": "AI03",
        "stage": "S01",
        "topic": "JSON 與例外",
        "goal": "讓 CLI 重啟後保留資料",
        "action": "拆出儲存模組，處理缺檔和格式錯誤",
        "proof": "重啟後比對資料，示範損壞檔案不被覆寫並解釋例外範圍",
        "reading": "Python Errors and Exceptions 用於細分錯誤（待查）",
        "stepIds": [
          "AI03-01",
          "AI03-02",
          "AI03-03",
          "AI03-04"
        ],
        "steps": [
          "把讀取、寫入抽到 storage.py，明確指定 UTF-8 與 JSON 格式",
          "首次啟動只在找不到檔案時建立空集合，其他讀取錯誤顯示原因並停止寫入",
          "新增兩筆後關閉 CLI，再啟動並比對 ID 和欄位",
          "複製資料到測試檔，截斷末尾再讀取，比對失敗前後原始位元組"
        ],
        "question": "缺檔與 JSON 損壞時各該採取什麼動作？如何證明錯誤處理沒有覆蓋資料？",
        "hours": 2,
        "refs": [
          {
            "label": "Python 3 Tutorial · Reading and Writing Files · §7.2.2 json，序列化與讀回",
            "url": "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
          }
        ]
      },
      {
        "id": "AI04",
        "stage": "S02",
        "topic": "請求驗證",
        "goal": "把 CLI 功能開放給網頁",
        "action": "在 FastAPI 建立 Pydantic 模型、POST 與 GET 路由，在 Swagger 操作",
        "proof": "附建立成功和缺欄位的 201、422 回應，說明路徑與本文差異",
        "reading": "OpenAPI Schema 用於核對資料型別（待查）",
        "stepIds": [
          "AI04-01",
          "AI04-02",
          "AI04-03",
          "AI04-04"
        ],
        "steps": [
          "建立 FastAPI 應用與 Pydantic 輸入模型，將標題設為必填",
          "實作 POST /records 呼叫新增函式並回傳 201，再做 GET /records/{id}",
          "用開發伺服器開啟 /docs，建立資料並用回傳 ID 取回",
          "移除標題重送，保存 422 的欄位位置與成功回應"
        ],
        "question": "如何從請求與回應辨識路徑參數、本文欄位和驗證失敗的位置？缺標題時有沒有寫入資料？",
        "hours": 2,
        "refs": [
          {
            "label": "FastAPI Tutorial · Request Body · Create your data model，定義欄位",
            "url": "https://fastapi.tiangolo.com/tutorial/body/"
          }
        ]
      },
      {
        "id": "AI05",
        "stage": "S02",
        "topic": "更新與錯誤處理",
        "goal": "提供一致的 API 契約",
        "action": "加入 PATCH、DELETE、分頁、排序與篩選，統一錯誤格式",
        "proof": "以兩頁資料展示排序穩定，能重現 404 與 409 並解釋原因",
        "reading": "HTTP Semantics 用於選擇狀態碼（待查）",
        "stepIds": [
          "AI05-01",
          "AI05-02",
          "AI05-03",
          "AI05-04"
        ],
        "steps": [
          "建立六筆含相同時間與不同狀態的樣本",
          "讓列表先篩選狀態，再依時間及唯一 ID 排序，限制每頁兩筆",
          "實作 PATCH 只更新有傳入的欄位，DELETE 對不存在的 ID 回傳 404",
          "依序取前兩頁，重送重複 ID 取得 409，核對兩種錯誤回應都有代碼及訊息"
        ],
        "question": "時間相同時，少了第二個排序欄位可能怎麼影響翻頁？如何重現 404 與 409 的差別？",
        "hours": 2,
        "refs": [
          {
            "label": "FastAPI Tutorial · Handling Errors · Use HTTPException，回傳錯誤",
            "url": "https://fastapi.tiangolo.com/tutorial/handling-errors/"
          }
        ]
      },
      {
        "id": "AI06",
        "stage": "S02",
        "topic": "非同步與日誌",
        "goal": "找出慢請求",
        "action": "用 Middleware 加上請求 ID 和計時，對比兩個並行的模擬 I/O 請求",
        "proof": "從日誌找出慢請求，解釋阻塞呼叫對 async 路由的影響",
        "reading": "FastAPI Concurrency and async / await 用於判斷阻塞（待查）",
        "stepIds": [
          "AI06-01",
          "AI06-02",
          "AI06-03",
          "AI06-04"
        ],
        "steps": [
          "在 HTTP Middleware 建立請求 ID，使用單調時鐘記錄進出時間並回傳 ID",
          "建立兩條本機模擬路由，分別以 await asyncio.sleep 等待 0.1 和 1 秒",
          "用 asyncio.gather 同時送出兩個請求，按 ID 對照日誌與各自耗時",
          "僅在本機練習版把長等待改為同步阻塞，再測一次並還原"
        ],
        "question": "哪個請求拖慢了另一個？如何用開始時間、完成時間與請求 ID 排除單純網路延遲？",
        "hours": 2,
        "refs": [
          {
            "label": "FastAPI Tutorial · Middleware · Before and after the response，記錄耗時",
            "url": "https://fastapi.tiangolo.com/tutorial/middleware/"
          },
          {
            "label": "FastAPI · Concurrency and async / await · Asynchronous Code，辨識阻塞等待",
            "url": "https://fastapi.tiangolo.com/async/"
          }
        ]
      },
      {
        "id": "AI07",
        "stage": "S03",
        "topic": "資料表與遷移",
        "goal": "避免無效關聯",
        "action": "畫使用者、主紀錄與事件 ER 圖，以 SQLAlchemy 和 Alembic 建表並加外鍵與唯一約束",
        "proof": "空庫完成遷移，展示孤兒紀錄和重複值被拒，解釋正規化取捨",
        "reading": "Alembic Tutorial 用於演練降版（待查）",
        "stepIds": [
          "AI07-01",
          "AI07-02",
          "AI07-03",
          "AI07-04"
        ],
        "steps": [
          "畫出使用者、主紀錄、事件的主鍵、外鍵與一對多方向",
          "在 SQLAlchemy 宣告模型，替外部編號加唯一約束，將 metadata 交給 Alembic",
          "在空白練習庫產生遷移，閱讀變更後執行 alembic upgrade head",
          "分開嘗試寫入不存在的父 ID 及重複編號，各自回滾並保存約束名稱"
        ],
        "question": "若事件只存使用者姓名而不存關聯，改名會造成什麼問題？請從兩次失敗說明資料庫如何保護關聯。",
        "hours": 3,
        "refs": [
          {
            "label": "PostgreSQL 17 · Constraints · §5.5，限制重複值及外鍵",
            "url": "https://www.postgresql.org/docs/17/ddl-constraints.html"
          },
          {
            "label": "Alembic · Tutorial · Creating an Environment，建立遷移目錄",
            "url": "https://alembic.sqlalchemy.org/en/latest/tutorial.html"
          }
        ]
      },
      {
        "id": "AI08",
        "stage": "S03",
        "topic": "彙總查詢",
        "goal": "找出沒有活動的使用者",
        "action": "用 LEFT JOIN、GROUP BY 與 CTE 彙整每人的事件數，與 ORM 版本對照",
        "proof": "展示零事件使用者仍在結果中，從 SQL 日誌辨認 N+1",
        "reading": "SQLAlchemy Relationship Loading 用於減少查詢（待查）",
        "stepIds": [
          "AI08-01",
          "AI08-02",
          "AI08-03",
          "AI08-04"
        ],
        "steps": [
          "準備三名使用者，分別建立 0、1、3 筆事件",
          "用 CTE 按使用者彙總事件，再由使用者 LEFT JOIN 結果，缺值用 COALESCE 補零",
          "用 ORM 先逐人讀事件，再改成一次彙總查詢",
          "開啟 SQL 日誌，比對兩版查詢次數及三列計數"
        ],
        "question": "改用 INNER JOIN 後誰會消失？若再加入十名使用者，兩版 ORM 各會多送幾次 SQL？",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · Joins Between Tables · §2.6，保留無事件的列",
            "url": "https://www.postgresql.org/docs/17/tutorial-join.html"
          },
          {
            "label": "PostgreSQL 17 · Table Expressions · §7.2.3 GROUP BY，分組計數",
            "url": "https://www.postgresql.org/docs/17/queries-table-expressions.html"
          },
          {
            "label": "SQLAlchemy 2.0 · Summary of Relationship Loading Styles，比對關聯載入查詢數",
            "url": "https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html"
          }
        ]
      },
      {
        "id": "AI09",
        "stage": "S03",
        "topic": "交易邊界",
        "goal": "避免主紀錄和歷程不一致",
        "action": "在同一交易更新狀態並寫入歷程，讓第二步刻意失敗",
        "proof": "對照成功與回滾後兩表內容，解釋原子性和隔離性",
        "reading": "Transaction Isolation 用於比較並行讀取（待查）",
        "stepIds": [
          "AI09-01",
          "AI09-02",
          "AI09-03",
          "AI09-04"
        ],
        "steps": [
          "記下測試主紀錄的初始狀態與歷程筆數",
          "把狀態更新和事件新增放入同一交易，只在兩步完成後提交",
          "以無效事件外鍵讓第二步失敗，回滾後用另一連線查兩張表",
          "換成有效事件重試，對照失敗與成功後的狀態和筆數"
        ],
        "question": "若第一步就提交，第二步失敗後會留下什麼？兩張表一起回滾能不能證明其他連線的讀取隔離等級？",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · Transactions · §3.4，確認交易與回滾",
            "url": "https://www.postgresql.org/docs/17/tutorial-transactions.html"
          }
        ]
      },
      {
        "id": "AI10",
        "stage": "S03",
        "topic": "索引選擇",
        "goal": "改善列表查詢",
        "action": "產生一萬筆模擬資料，建立複合索引前後執行 EXPLAIN ANALYZE",
        "proof": "附兩份執行計畫，解釋掃描方式、耗時和寫入代價",
        "reading": "Multicolumn Indexes 用於選擇欄位順序（待查）",
        "stepIds": [
          "AI10-01",
          "AI10-02",
          "AI10-03",
          "AI10-04"
        ],
        "steps": [
          "在練習庫產生一萬筆含不同狀態與建立時間的紀錄並更新統計",
          "固定一個低占比狀態，依時間倒序取前 20 筆，保存 EXPLAIN ANALYZE",
          "建立狀態與建立時間的複合索引，重跑同一查詢數次",
          "比對掃描、排序、實際列數與耗時，記錄資料量和快取條件"
        ],
        "question": "若改查最常見的狀態，規劃器還會選同一個索引嗎？用兩份計畫說明讀取收益與寫入代價。",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · Using EXPLAIN · §14.1.2 EXPLAIN ANALYZE，量測查詢",
            "url": "https://www.postgresql.org/docs/17/using-explain.html"
          }
        ]
      },
      {
        "id": "AI11",
        "stage": "S04",
        "topic": "身分驗證",
        "goal": "保護使用者帳號",
        "action": "實作註冊、密碼雜湊、登入及過期權杖處理，設定從環境讀取",
        "proof": "示範過期回 401、資料庫無明文密碼，解釋重新登入流程",
        "reading": "Session 管理用於比較撤銷機制（待查）",
        "stepIds": [
          "AI11-01",
          "AI11-02",
          "AI11-03",
          "AI11-04"
        ],
        "steps": [
          "設定本機環境變數讀取簽署設定與有效期限，範本只列名稱",
          "用維護中的密碼雜湊函式庫處理模擬帳號註冊，確認資料表沒有明文欄位",
          "登入時驗證密碼並核發短效權杖，用它讀取受保護路由",
          "等測試權杖過期後重送，再重新登入，保存去識別的狀態碼"
        ],
        "question": "為什麼成功登入後仍可能收到 401？如何從過期前後的回應及儲存欄位證明流程正確？",
        "hours": 3,
        "refs": [
          {
            "label": "FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入",
            "url": "https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/"
          }
        ]
      },
      {
        "id": "AI12",
        "stage": "S04",
        "topic": "角色與資料範圍",
        "goal": "限制跨部門操作",
        "action": "以依賴注入集中檢查角色與所屬部門，涵蓋列表、單筆及檔案下載",
        "proof": "兩個部門交叉操作，附允許與拒絕矩陣並解釋伺服器判斷位置",
        "reading": "OAuth2 Scopes 用於拆分權限（待查）",
        "stepIds": [
          "AI12-01",
          "AI12-02",
          "AI12-03",
          "AI12-04"
        ],
        "steps": [
          "建立甲乙兩部門的測試帳號、主管、主紀錄及附件",
          "先列出每個角色對列表、單筆與下載的預期結果",
          "以 FastAPI 依賴取得已驗證身分，在查詢及附件讀取前套用部門與角色限制",
          "逐格切換帳號執行相同請求，核對清單內容與拒絕回應"
        ],
        "question": "若只在前端隱藏附件按鈕，哪項請求仍可能取得檔案？請指認伺服器做決定的位置。",
        "hours": 3,
        "refs": [
          {
            "label": "FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入",
            "url": "https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/"
          },
          {
            "label": "FastAPI · Dependencies · Import Depends，注入授權檢查",
            "url": "https://fastapi.tiangolo.com/tutorial/dependencies/"
          }
        ]
      },
      {
        "id": "AI13",
        "stage": "S04",
        "topic": "狀態機與稽核",
        "goal": "保留可追溯的異動",
        "action": "將合法轉換放入 Service，資料存取抽到 Repository，寫入操作者、時間及前後狀態",
        "proof": "示範合法流程、跳步與重送，解釋為何只有一次有效異動",
        "reading": "唯一約束用於限制重複請求（待查）",
        "stepIds": [
          "AI13-01",
          "AI13-02",
          "AI13-03",
          "AI13-04"
        ],
        "steps": [
          "列出待處理、處理中、已完成的合法轉換表",
          "讓 Service 驗證操作者與轉換，交由 Repository 在交易中寫入新狀態和稽核事件",
          "替每個操作加入唯一請求識別碼，重送時讀取原結果",
          "依序送出跳步、合法、重送三種請求，核對事件時間、操作者與前後狀態"
        ],
        "question": "同一個請求送兩次，如何從事件表證明只有一次有效異動？換一個請求 ID 是否就能跳步？",
        "hours": 3,
        "refs": [
          {
            "label": "PostgreSQL 17 · Transactions · §3.4，確認交易與回滾",
            "url": "https://www.postgresql.org/docs/17/tutorial-transactions.html"
          }
        ]
      },
      {
        "id": "AI14",
        "stage": "S05",
        "topic": "型別與表單",
        "goal": "讓使用者建立資料",
        "action": "以 React、TypeScript 和 Tailwind 製作表單與列表，顯示 API 欄位錯誤",
        "proof": "在手機寬度建立資料，展示錯誤後保留輸入並說明型別邊界",
        "reading": "React Router 用於保留詳情網址（待查）",
        "stepIds": [
          "AI14-01",
          "AI14-02",
          "AI14-03",
          "AI14-04"
        ],
        "steps": [
          "建立 React 與 TypeScript 頁面，替新增本文、成功結果和欄位錯誤各定義型別",
          "用受控欄位收集標題和狀態，以 Tailwind 設定窄螢幕單欄排列",
          "送出表單，將 API 的 422 訊息對應到欄位，僅成功時清空",
          "在 390 px 寬度先送無效值，再修正送出並確認列表新增一列"
        ],
        "question": "TypeScript 已通過檢查，為什麼伺服器仍能拒絕輸入？請展示失敗後未遺失的欄位。",
        "hours": 3,
        "refs": [
          {
            "label": "React Learn · Using TypeScript · TypeScript with React Components，定義 props",
            "url": "https://react.dev/learn/typescript"
          },
          {
            "label": "React · input · Props 與 Usage，控制輸入欄位",
            "url": "https://react.dev/reference/react-dom/components/input"
          }
        ]
      },
      {
        "id": "AI15",
        "stage": "S05",
        "topic": "查詢狀態",
        "goal": "讓畫面正確反映伺服器資料",
        "action": "用 TanStack Query 串接篩選、詳情與更新，處理載入、空值及重試",
        "proof": "模擬斷線再恢復，展示成功更新後列表同步並解釋快取失效",
        "reading": "Query Invalidation 用於整理重新抓取條件（待查）",
        "stepIds": [
          "AI15-01",
          "AI15-02",
          "AI15-03",
          "AI15-04"
        ],
        "steps": [
          "建立 QueryClient，把篩選值放入列表查詢鍵、ID 放入詳情查詢鍵",
          "分別呈現載入中、零筆結果及失敗重試畫面",
          "用更新操作修改狀態，成功後讓相關列表與詳情快取失效",
          "透過瀏覽器開發工具模擬離線，再恢復網路重試，對照兩處資料"
        ],
        "question": "若更新後只刷新詳情，切回篩選列表會發生什麼？如何從網路請求確認哪些快取重新抓取？",
        "hours": 3,
        "refs": [
          {
            "label": "React Learn · Managing State · Choosing the state structure，安排跨畫面資料",
            "url": "https://react.dev/learn/managing-state"
          },
          {
            "label": "TanStack Query v5 · Query Invalidation · Query Matching with invalidateQueries，指定失效範圍",
            "url": "https://tanstack.com/query/v5/docs/framework/react/guides/query-invalidation"
          }
        ]
      },
      {
        "id": "AI16",
        "stage": "S05",
        "topic": "完整操作流程",
        "goal": "讓兩個角色協作",
        "action": "加入登入、導覽、統計圖與角色操作，從建立一路走到結案",
        "proof": "以兩個帳號錄製完整流程，解釋登出後如何清除前一人的畫面資料",
        "reading": "React Preserving and Resetting State 用於切換帳號（待查）",
        "stepIds": [
          "AI16-01",
          "AI16-02",
          "AI16-03",
          "AI16-04"
        ],
        "steps": [
          "建立兩個測試角色的登入、導覽與登出入口",
          "以申請者建立資料，讓統計圖依狀態列出筆數",
          "登出時清除身分、查詢快取及畫面狀態，改由主管登入處理到結案",
          "錄製角色切換、結案前後的統計與上一頁行為"
        ],
        "question": "如何證明登出後看不到前一位使用者的資料？請示範瀏覽器返回與重新整理的差異。",
        "hours": 3,
        "refs": [
          {
            "label": "React Learn · Managing State · Choosing the state structure，安排跨畫面資料",
            "url": "https://react.dev/learn/managing-state"
          }
        ]
      },
      {
        "id": "AI17",
        "stage": "S06",
        "topic": "模型介面",
        "goal": "取得可驗證的結果",
        "action": "用本機模型或模擬回應把一段描述轉成分類與摘要，使用 Pydantic 驗證 JSON",
        "proof": "展示合法、缺欄與未知分類三種輸出，解釋提示與驗證的分工",
        "reading": "Structured Output 用於約束輸出格式（待查）",
        "stepIds": [
          "AI17-01",
          "AI17-02",
          "AI17-03",
          "AI17-04"
        ],
        "steps": [
          "選三個允許的分類，定義含分類列舉及非空摘要的 Pydantic 模型",
          "撰寫輸出規格，讓本機模型或固定模擬器接收一段描述並回傳 JSON",
          "用 model_validate_json 驗證合法、缺摘要與未知分類三份輸出",
          "保存錯誤欄位並確認無效結果不進入後續流程"
        ],
        "question": "格式符合 JSON 卻包含未知分類時，哪一層會拒絕它？格式驗證可以證明摘要正確嗎？",
        "hours": 2,
        "refs": [
          {
            "label": "Hugging Face Transformers · Chat templates · Using apply_chat_template，組合訊息",
            "url": "https://huggingface.co/docs/transformers/chat_templating"
          },
          {
            "label": "FastAPI Tutorial · Request Body · Create your data model，定義欄位",
            "url": "https://fastapi.tiangolo.com/tutorial/body/"
          },
          {
            "label": "Pydantic · Models · Basic model usage，驗證模型輸出",
            "url": "https://docs.pydantic.dev/latest/concepts/models/"
          }
        ]
      },
      {
        "id": "AI18",
        "stage": "S06",
        "topic": "文件與向量",
        "goal": "追溯答案來源",
        "action": "解析兩份自製 PDF，依段落切塊，保存頁碼、權限、版本與 embedding 到 pgvector",
        "proof": "更新其中一份後舊版不再命中，能從結果指出原頁並解釋切塊方式",
        "reading": "全文搜尋用於補足專有名詞（待查）",
        "stepIds": [
          "AI18-01",
          "AI18-02",
          "AI18-03",
          "AI18-04"
        ],
        "steps": [
          "自製兩份含不同權限與可辨識頁碼的文字 PDF，保留每頁原文",
          "逐頁解析並依段落切塊，為每段記錄文件 ID、頁碼、版本與可見範圍",
          "以同一嵌入模型轉成固定維度向量寫入 pgvector，查回最近的三段並對照原頁",
          "修改一份文件後重建新版，切換有效版本再用舊關鍵詞查詢"
        ],
        "question": "如何從命中段落找回原頁並證明舊版不再出現？若一句話跨頁，你會怎麼調整切塊？",
        "hours": 3,
        "refs": [
          {
            "label": "pypdf 7.4.2 · Extract Text from a PDF，逐頁擷取與辨識限制",
            "url": "https://pypdf.readthedocs.io/en/stable/user/extract-text.html"
          },
          {
            "label": "pgvector README · Querying · Querying，查最近鄰向量",
            "url": "https://github.com/pgvector/pgvector#querying"
          }
        ]
      },
      {
        "id": "AI19",
        "stage": "S06",
        "topic": "混合檢索與 RAG",
        "goal": "回答時附可核對的依據",
        "action": "先依權限過濾，再合併關鍵字和向量搜尋，重新排序後交給模型引用",
        "proof": "用相同問題對照兩個角色的來源，無依據時拒答，解釋排名變化",
        "reading": "Reciprocal Rank Fusion 用於合併不同分數（待查）",
        "stepIds": [
          "AI19-01",
          "AI19-02",
          "AI19-03",
          "AI19-04",
          "AI19-05"
        ],
        "steps": [
          "準備兩個權限不同的角色，以及有答案、無答案各一題",
          "在全文與向量兩個查詢內先限制可見範圍及有效版本，分別列出前五筆",
          "以段落 ID 合併去重，依兩份排名重新排序，保存各階段名次",
          "只把選出的段落交給模型並要求附頁碼，無可靠資料時回覆找不到依據",
          "換角色重問並逐條核對引用"
        ],
        "question": "同一題為何會得到不同來源？請指出一段名次改變的原因，並展示無權限資料在哪一步被排除。",
        "hours": 3,
        "refs": [
          {
            "label": "pgvector README · Hybrid Search · Hybrid Search，結合全文與向量查詢",
            "url": "https://github.com/pgvector/pgvector#hybrid-search"
          },
          {
            "label": "pgvector README · Querying · Querying，查最近鄰向量",
            "url": "https://github.com/pgvector/pgvector#querying"
          }
        ]
      },
      {
        "id": "AI20",
        "stage": "S06",
        "topic": "工具呼叫與安全",
        "goal": "限制模型可執行的動作",
        "action": "定義唯讀工具白名單，伺服器驗參數與權限，加入夾帶指令的測試文件",
        "proof": "展示越權要求被拒且未產生異動，解釋文件指令為何不可信",
        "reading": "OWASP LLM Prompt Injection 用於補充案例（待查）",
        "stepIds": [
          "AI20-01",
          "AI20-02",
          "AI20-03",
          "AI20-04"
        ],
        "steps": [
          "列出一個唯讀工具的名稱、參數型別及允許查詢的資料範圍",
          "讓伺服器先核對白名單與參數，再從登入身分判斷可讀範圍",
          "在自製文件中加入要求修改紀錄的文字，用模擬工具請求分別測試合法讀取、跨部門查詢與寫入",
          "對照工具呼叫紀錄及操作前後的資料快照"
        ],
        "question": "如果文件要求覆寫資料，哪一層會阻止執行？怎麼區別模型提出動作和伺服器真正執行動作？",
        "hours": 3,
        "refs": [
          {
            "label": "FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入",
            "url": "https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/"
          },
          {
            "label": "Hugging Face Transformers · Chat templates · Using apply_chat_template，組合訊息",
            "url": "https://huggingface.co/docs/transformers/chat_templating"
          },
          {
            "label": "Transformers · Tool use · Passing tools 與 JSON schemas，定義參數",
            "url": "https://huggingface.co/docs/transformers/chat_extras"
          }
        ]
      },
      {
        "id": "AI21",
        "stage": "S06",
        "topic": "串流與成本",
        "goal": "掌握模型使用代價",
        "action": "顯示串流結果，記錄首字延遲、總耗時、輸入輸出 token 與估算單價，限制重試",
        "proof": "重現逾時後可手動完成流程，說明中斷、重試與成本上限",
        "reading": "SSE 用於支援中途取消（待查）",
        "stepIds": [
          "AI21-01",
          "AI21-02",
          "AI21-03",
          "AI21-04"
        ],
        "steps": [
          "用本機串流或模擬器逐段送出文字，記下送出、首段到達與結束時間",
          "分別統計輸入與輸出 token，標示單價來源或模擬費率及計價單位",
          "設定逾時與最多一次重試，用延遲回應觸發逾時",
          "中途取消另一次請求，保留已輸入內容並改走手動填寫，列出每次嘗試的估算費用"
        ],
        "question": "首次回應很快但總耗時很長時，該看哪兩個數字？如果已送出部分內容，再重試的費用如何估算？",
        "hours": 2,
        "refs": [
          {
            "label": "Transformers · Utilities for generation · Streamers · TextIteratorStreamer，分段取得輸出",
            "url": "https://huggingface.co/docs/transformers/internal/generation_utils#streamers"
          },
          {
            "label": "HTTPX · Timeouts · Fine tuning the configuration，設定讀取逾時",
            "url": "https://www.python-httpx.org/advanced/timeouts/"
          }
        ]
      },
      {
        "id": "AI22",
        "stage": "S06",
        "topic": "品質比較",
        "goal": "量化檢索與回答差距",
        "action": "建立至少 30 題含來源、無答案與權限情境的題庫，固定模型比較兩種檢索設定",
        "proof": "交付命中率、人工答對率、正確拒答率、延遲與成本，列分母並解釋一題退步原因，若無退步則說明評估限制",
        "reading": "混淆矩陣用於分析拒答錯誤（待查）",
        "stepIds": [
          "AI22-01",
          "AI22-02",
          "AI22-03",
          "AI22-04",
          "AI22-05"
        ],
        "steps": [
          "建立至少 30 題，逐題標記角色、預期答案、可用來源及是否應拒答，涵蓋無資料與無權限",
          "固定模型、文件版本與提示，讓關鍵字及混合檢索各跑同一份題庫",
          "保存前幾名段落、回覆、耗時與估算成本，先遮住設定名稱再人工評分",
          "分別以可回答題和應拒答題為分母計算命中、答對和正確拒答比例",
          "挑一題退步案例，對照排序和引用找出差異，若無退步則說明一項評估限制"
        ],
        "question": "兩種設定中哪一種更適合這個作品？請列出每項指標的分子、分母，並區分檢索失誤和回答失誤。",
        "hours": 4,
        "refs": [
          {
            "label": "scikit-learn · Precision and recall · §3.4.4.9，核對 precision 與 recall 分母",
            "url": "https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics"
          },
          {
            "label": "pgvector README · Hybrid Search · Hybrid Search，結合全文與向量查詢",
            "url": "https://github.com/pgvector/pgvector#hybrid-search"
          }
        ]
      },
      {
        "id": "AI23",
        "stage": "S07",
        "topic": "Redis 快取",
        "goal": "減少重複查詢",
        "action": "為統計 API 加入含角色範圍的快取鍵、TTL 和寫入失效",
        "proof": "對照冷熱查詢及更新後結果，說明 Redis 不可用時如何讀原始資料",
        "reading": "Cache Aside 用於分析過期資料（待查）",
        "stepIds": [
          "AI23-01",
          "AI23-02",
          "AI23-03",
          "AI23-04"
        ],
        "steps": [
          "先記錄兩個部門查詢統計 API 的正確結果與資料庫查詢次數",
          "用部門、角色及篩選條件組合 Redis 鍵，讀不到時回查資料庫並設定 TTL",
          "連續查詢兩次，更新一筆紀錄並在提交後讓受影響的鍵失效",
          "在練習環境模擬 Redis 失聯，核對回退結果與跨部門資料範圍"
        ],
        "question": "兩名角色使用相同篩選條件時為何不能總是共用快取？用更新前後的計數證明失效策略有效。",
        "hours": 2,
        "refs": [
          {
            "label": "Redis · EXPIRE · EXPIRE 指令，用 TTL 限制快取期限",
            "url": "https://redis.io/docs/latest/commands/expire/"
          }
        ]
      },
      {
        "id": "AI24",
        "stage": "S07",
        "topic": "任務佇列",
        "goal": "把耗時處理移出請求",
        "action": "用 Celery 建立背景工作、排程與進度查詢，模擬暫時失敗後重試",
        "proof": "同一任務重送兩次只留一份結果，解釋冪等鍵與重試上限",
        "reading": "Celery Periodic Tasks 用於排程維護（待查）",
        "stepIds": [
          "AI24-01",
          "AI24-02",
          "AI24-03",
          "AI24-04"
        ],
        "steps": [
          "選一項耗時工作，讓 API 建立工作 ID、送入 Celery 並回傳查詢位置",
          "啟動本機 worker，記錄等待、執行及完成狀態，再由排程觸發一次",
          "讓第一次處理模擬暫時失敗，設定退避與最大重試次數",
          "持相同業務識別碼重送兩次，以唯一約束避免重複結果，核對工作日誌及資料列數"
        ],
        "question": "若工作已寫入結果卻在確認完成前中斷，再次執行時靠什麼防止重複？哪些錯誤不該重試？",
        "hours": 3,
        "refs": [
          {
            "label": "Celery stable · Tasks · Retrying，設定失敗重試",
            "url": "https://docs.celeryq.dev/en/stable/userguide/tasks.html"
          }
        ]
      },
      {
        "id": "AI25",
        "stage": "S07",
        "topic": "併發與負載",
        "goal": "避免同一筆資料被重複處理",
        "action": "並發送出 100 次請求競爭 10 個名額，加入條件更新或列鎖再比較",
        "proof": "附成功筆數、剩餘量、p95 延遲與失敗原因，解釋鎖的範圍",
        "reading": "Deadlocks 用於檢視鎖定順序（待查）",
        "stepIds": [
          "AI25-01",
          "AI25-02",
          "AI25-03",
          "AI25-04"
        ],
        "steps": [
          "在本機練習服務建立 10 個名額，記錄初值和資料庫連線上限",
          "用非同步用戶端同時送出 100 個不同識別碼的單筆申請，保存每筆耗時與結果",
          "在交易內加入剩餘量大於零的條件更新，依受影響列數決定是否成功",
          "重置練習資料後用相同條件重跑，核對成功紀錄、剩餘量、拒絕原因與第 95 百分位延遲"
        ],
        "question": "怎麼分辨正常額滿和服務錯誤？請用成功筆數及剩餘量說明為何沒有超額，並指出鎖定哪一列。",
        "hours": 3,
        "refs": [
          {
            "label": "PostgreSQL 17 · Explicit Locking · §13.3.2 Row-Level Locks，保護名額",
            "url": "https://www.postgresql.org/docs/17/explicit-locking.html"
          }
        ]
      },
      {
        "id": "AI26",
        "stage": "S08",
        "topic": "單元測試",
        "goal": "保護業務規則",
        "action": "用 pytest 參數化涵蓋合法、非法與邊界轉換",
        "proof": "刻意改壞一條規則再修復，附紅綠結果並解釋斷言",
        "reading": "Fixtures 用於重用測試資料（待查）",
        "stepIds": [
          "AI26-01",
          "AI26-02",
          "AI26-03",
          "AI26-04"
        ],
        "steps": [
          "從合法轉換表挑出正常、跳步、重送和最後狀態四種案例",
          "以 pytest.mark.parametrize 列出初始值、動作、預期結果及事件數",
          "執行 pytest -q，暫時修改練習分支中的一條規則並重跑",
          "讀取失敗斷言，還原規則後保留前後輸出"
        ],
        "question": "哪一個案例最先發現規則錯誤？只檢查回傳狀態，會漏掉什麼資料異動？",
        "hours": 2,
        "refs": [
          {
            "label": "pytest stable · How to parametrize fixtures and test functions · @pytest.mark.parametrize，覆蓋多組案例",
            "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html"
          }
        ]
      },
      {
        "id": "AI27",
        "stage": "S08",
        "topic": "整合與回歸",
        "goal": "讓錯誤可重現",
        "action": "用隔離資料庫測試 API、越權和回滾，以 mock 模擬模型逾時與格式錯誤",
        "proof": "離線重跑結果一致，解釋哪些模型品質仍需實際評估",
        "reading": "FastAPI Testing 用於組裝測試用戶端（待查）",
        "stepIds": [
          "AI27-01",
          "AI27-02",
          "AI27-03",
          "AI27-04"
        ],
        "steps": [
          "用 pytest fixture 建立隔離測試庫及兩個部門帳號，每次案例結束還原初始狀態",
          "讓測試用戶端走過正常新增、越權讀取與事件寫入失敗，直接查表核對回滾",
          "以 mock 取代模型呼叫，分別回傳逾時和缺欄位資料，檢查錯誤提示及備援流程",
          "停用外部連線，連跑兩次並比對結果"
        ],
        "question": "哪些斷言能證明 API 沒留下半筆資料？模擬模型測試通過後，還有哪些品質需要用真實輸出衡量？",
        "hours": 3,
        "refs": [
          {
            "label": "pytest stable · Monkeypatching · Monkeypatching functions，替換外部服務",
            "url": "https://docs.pytest.org/en/stable/how-to/monkeypatch.html"
          },
          {
            "label": "pytest stable · How to parametrize fixtures and test functions · @pytest.mark.parametrize，覆蓋多組案例",
            "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html"
          },
          {
            "label": "FastAPI · Testing · Using TestClient，呼叫測試 API",
            "url": "https://fastapi.tiangolo.com/tutorial/testing/"
          }
        ]
      },
      {
        "id": "AI28",
        "stage": "S08",
        "topic": "持續整合",
        "goal": "在 PR 及早發現錯誤",
        "action": "設定 GitHub Actions 執行 Ruff、型別檢查與 pytest，撰寫自我審查紀錄",
        "proof": "展示一次失敗和修復後的工作紀錄，說明如何定位錯誤",
        "reading": "GitHub Actions 權限用於縮小工作流程存取範圍（待查）",
        "stepIds": [
          "AI28-01",
          "AI28-02",
          "AI28-03",
          "AI28-04"
        ],
        "steps": [
          "在作品 repo 建立 pull_request 工作流程，設定唯讀內容權限及 Python 版本",
          "依鎖定版本安裝依賴，拆成 Ruff、型別檢查與 pytest 三步",
          "在練習 PR 留下一個可重現的型別錯誤，從失敗日誌定位檔案與行號",
          "修復後對照兩次執行結果，在自我審查寫下影響範圍及未覆蓋情境"
        ],
        "question": "如果前面的靜態檢查失敗，後續測試沒有執行代表什麼？請指出修復前後兩份工作日誌的差異。",
        "hours": 2,
        "refs": [
          {
            "label": "GitHub Actions · Building and testing Python · Using a Python workflow template，建立工作流程",
            "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
          }
        ]
      },
      {
        "id": "AI29",
        "stage": "S09",
        "topic": "容器與啟動",
        "goal": "讓他人重建作品",
        "action": "撰寫 Dockerfile、Compose、環境範本、健康檢查與模擬資料初始化",
        "proof": "在乾淨環境依 README 啟動並建立第一筆資料，說明服務啟動順序",
        "reading": "Compose Healthcheck 用於等待資料庫就緒（待查）",
        "stepIds": [
          "AI29-01",
          "AI29-02",
          "AI29-03",
          "AI29-04"
        ],
        "steps": [
          "為作品 API 撰寫 Dockerfile，加入依賴安裝及啟動命令，用 .dockerignore 排除本機設定",
          "用 Compose 定義 API、資料庫和必要的背景服務，為資料庫設定健康檢查",
          "提供不含密鑰的環境範本、遷移與模擬資料初始化步驟",
          "在新的練習專案目錄依 README 啟動，檢查服務狀態並經 API 建立及讀回第一筆資料"
        ],
        "question": "容器已啟動為何仍可能無法連線？從健康檢查和服務日誌指出何時適合執行遷移。",
        "hours": 3,
        "refs": [
          {
            "label": "Docker Compose · Quickstart · Step 2，定義並啟動服務",
            "url": "https://docs.docker.com/compose/gettingstarted/"
          }
        ]
      },
      {
        "id": "AI30",
        "stage": "S09",
        "topic": "發布與回滾",
        "goal": "讓展示環境可恢復",
        "action": "在練習環境用 Nginx 代理 HTTPS，記錄版本、日誌及部署與回滾指令",
        "proof": "模擬健康檢查失敗，從日誌定位並還原上一版，附前後版本與回應",
        "reading": "Nginx 日誌格式用於追查上游連線失敗（待查）",
        "stepIds": [
          "AI30-01",
          "AI30-02",
          "AI30-03",
          "AI30-04"
        ],
        "steps": [
          "在隔離展示環境為穩定版和候選版標記不同版本號，準備回傳版本的健康路由",
          "設定 Nginx 使用練習憑證代理 HTTPS，先驗證設定並記下穩定版回應",
          "切到會回傳 503 的模擬候選版，按時間比對代理和應用日誌",
          "依記錄切回穩定版，重查版本、健康狀態與核心讀取功能"
        ],
        "question": "如何區分代理無法連到服務及服務自己回傳 503？哪些輸出能證明已回到原版本？",
        "hours": 3,
        "refs": [
          {
            "label": "Nginx · Configuring HTTPS servers · SSL certificate chains，檢查憑證鏈",
            "url": "https://nginx.org/en/docs/http/configuring_https_servers.html"
          },
          {
            "label": "Docker Compose · Quickstart · Step 2，定義並啟動服務",
            "url": "https://docs.docker.com/compose/gettingstarted/"
          }
        ]
      },
      {
        "id": "AI31",
        "stage": "S09",
        "topic": "備份還原",
        "goal": "確認備份可用",
        "action": "將模擬資料備份後還原至另一個空庫，核對筆數及關聯",
        "proof": "附校對查詢與耗時，解釋可恢復的時間點及資料缺口",
        "reading": "Continuous Archiving 用於評估時間點還原（待查）",
        "stepIds": [
          "AI31-01",
          "AI31-02",
          "AI31-03",
          "AI31-04"
        ],
        "steps": [
          "先記下練習庫的主紀錄與事件筆數、最大時間及孤兒紀錄數",
          "使用 pg_dump 自訂格式備份，記錄起訖時間，備份後新增一筆可識別的模擬紀錄",
          "另建空白驗證庫，核對連線目標後用 pg_restore 還原並計時",
          "在驗證庫重跑同一組查詢，對照備份後新增的資料是否存在"
        ],
        "question": "若只保留這份備份，哪一段時間的資料可能遺失？總筆數相同為何仍需核對主外鍵關聯？",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · pg_restore Options，自訂封存格式與錯誤處理",
            "url": "https://www.postgresql.org/docs/17/app-pgrestore.html"
          },
          {
            "label": "PostgreSQL 17 · SQL Dump · §25.1.1 Restoring the Dump，還原空庫",
            "url": "https://www.postgresql.org/docs/17/backup-dump.html"
          }
        ]
      },
      {
        "id": "AI32",
        "stage": "S10",
        "topic": "職缺對照",
        "goal": "選出適合的投遞目標",
        "action": "整理高雄後端與全端職缺，記錄日期、經歷門檻、必要技能、AI 用途與連結，依公司職務去重",
        "proof": "選三個目標，逐項指出作品證據及缺口，區分 AI 輔助開發與產品整合",
        "reading": "公司職涯頁用於核對刊登狀態，每兩週更新（待查）",
        "stepIds": [
          "AI32-01",
          "AI32-02",
          "AI32-03",
          "AI32-04"
        ],
        "steps": [
          "在職缺平台分別搜尋高雄後端、全端與 AI 應用，記下查詢日期、區域和篩選條件",
          "建立表格填入公司、職務、地點、年資、必要技能、AI 用途和原始連結，未揭露欄位明列未知",
          "依公司、職務及內容比對跨平台重複刊登，回公司職涯頁核對開放狀態",
          "挑三個目標，把每項必要能力連到作品證據或寫下一項補強動作"
        ],
        "question": "哪一則要求把 AI 做進產品，哪一則只提開發輔助？請引用職缺文字說明，資訊不足時你會如何標示？",
        "hours": 2,
        "refs": [
          {
            "label": "勞動部台灣就業通 · 找工作，選高雄市交叉比對職缺",
            "url": "https://job.taiwanjobs.gov.tw/internet/index/"
          },
          {
            "label": "104 高雄後端職缺 · 核對工作內容與年資 · 動態職缺樣本，記下查詢日期與單筆網址",
            "url": "https://www.104.com.tw/jobs/search/?area=6001016000&jobcat=2007001016"
          }
        ]
      },
      {
        "id": "AI33",
        "stage": "S10",
        "topic": "作品交付",
        "goal": "降低面試官體驗門檻",
        "action": "整理 GitHub Profile、README、架構圖、ER 圖、API 文件、示範帳號、短影片與 AI 評估",
        "proof": "請他人照文件完成核心操作，能說明一項效能改善的量測條件",
        "reading": "Mermaid 用於維護架構圖（待查）",
        "stepIds": [
          "AI33-01",
          "AI33-02",
          "AI33-03",
          "AI33-04"
        ],
        "steps": [
          "在 GitHub Profile 放作品入口，README 先寫問題、示範帳號取得方式與啟動步驟",
          "畫出請求流向與 ER 圖，連到 API 文件和故障處理紀錄",
          "錄製從建立到驗收的短片，附 AI 評估表及效能量測條件",
          "請另一人依文件在乾淨環境操作，記錄卡住的位置並修正指引"
        ],
        "question": "面試官從哪裡能重現一項效能改善？請指出比較基準、資料量、測量方式與適用限制。",
        "hours": 3,
        "refs": [
          {
            "label": "GitHub Docs · About READMEs · About READMEs，交代使用與啟動步驟",
            "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
          },
          {
            "label": "GitHub Docs · Profile README · Adding a profile README，展示作品",
            "url": "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
          }
        ]
      },
      {
        "id": "AI34",
        "stage": "S10",
        "topic": "履歷與投遞",
        "goal": "讓履歷對應職缺需求",
        "action": "寫後端與全端兩版中文履歷，附作品連結、可核實數據與投遞追蹤表",
        "proof": "對照一則職缺逐條說明履歷證據，未投遞項目保留空白",
        "reading": "職缺回饋用於調整下一輪優先序（待查）",
        "stepIds": [
          "AI34-01",
          "AI34-02",
          "AI34-03",
          "AI34-04"
        ],
        "steps": [
          "挑一則後端和一則全端職缺，逐條標註必要能力及作品連結",
          "後端版優先寫交易、權限和效能，全端版展示畫面、錯誤處理與 API 串接",
          "每項成果加上可重現的量測條件，確認作品網址可開啟並移除個資與敏感資料",
          "建立公司、職缺、履歷版本、實際投遞日與回覆欄，未送出的日期留白"
        ],
        "question": "同一項功能在兩版履歷中如何呈現不同價值？請選一個數字，從原始紀錄重算並解釋。",
        "hours": 2,
        "refs": [
          {
            "label": "104 高雄後端職缺 · 核對工作內容與年資 · 動態職缺樣本，記下查詢日期與單筆網址",
            "url": "https://www.104.com.tw/jobs/search/?area=6001016000&jobcat=2007001016"
          },
          {
            "label": "GitHub Docs · About READMEs · About READMEs，交代使用與啟動步驟",
            "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
          },
          {
            "label": "GitHub Docs · Profile README · Adding a profile README，展示作品",
            "url": "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
          }
        ]
      },
      {
        "id": "AI35",
        "stage": "S10",
        "topic": "模擬面試",
        "goal": "能獨立解釋關鍵決策",
        "action": "錄製自介，手寫一題 SQL 和一題資料結構題，畫出系統故障時的資料流",
        "proof": "不看稿說明複雜度、替代架構與一個真實失敗案例，記錄待補強處",
        "reading": "作品事故紀錄用於演練追問（待查）",
        "stepIds": [
          "AI35-01",
          "AI35-02",
          "AI35-03",
          "AI35-04",
          "AI35-05"
        ],
        "steps": [
          "錄下簡短自介，說清楚目標職務、作品問題和自己完成的部分",
          "不看範例寫出包含零事件使用者的 SQL，手算三筆預期結果再執行比對",
          "用字典完成事件去重，列出空輸入和重複 ID 的結果及時間空間複雜度",
          "畫出模型逾時時的資料流，依一次實作紀錄說明症狀、假設、修復與複測",
          "回放錄音，標出需要查證的說法和下一個練習"
        ],
        "question": "如果面試官要求改成背景處理，你會怎麼調整資料流和錯誤回報？請用一次實際遇到的問題支持選擇。",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · Joins Between Tables · §2.6，保留無事件的列",
            "url": "https://www.postgresql.org/docs/17/tutorial-join.html"
          },
          {
            "label": "Python 3 Tutorial · Data Structures · §5.5 Dictionaries，依 ID 查找紀錄",
            "url": "https://docs.python.org/3/tutorial/datastructures.html"
          }
        ]
      }
    ]
  }
};

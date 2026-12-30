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
          "AI01-06",
          "AI01-10",
          "AI01-07",
          "AI01-03",
          "AI01-04",
          "AI01-08",
          "AI01-05",
          "AI01-09"
        ],
        "steps": [
          "執行 python3 --version 與 git --version，記錄環境及已能獨立完成的操作",
          "在空資料夾執行 git init 和 python3 -m venv .venv，把 .venv/ 加入 .gitignore",
          "用 pwd、ls -a、cd 找到練習目錄，將範例存成 where.py，比較 python3 與 .venv/bin/python 的輸出。",
          "從上一層目錄啟動 where.py，分別記錄找不到腳本和直譯器選錯時的症狀。改用正確相對路徑重試。",
          "用變數保存一筆編號、名稱與整數數量，以 f-string 印出摘要。使用 .venv/bin/python -m pip --version 確認套件路徑。",
          "建立 README，寫下啟動方式並提交，再用 git switch -c feat/cli 開分支",
          "撰寫能列出一筆模擬資料的 main.py，用虛擬環境的 Python 執行",
          "畫工作目錄、暫存區、提交紀錄三格。標上 git add 和 git commit 的方向。",
          "對照 git diff 與 git diff --staged，提交後在新目錄複製此分支並依 README 重建",
          "請 AI 扮演首次下載者，找出 README 遺漏的指令。自行驗證後草擬 GitHub PR 說明，僅保留本機草稿。"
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
          },
          {
            "label": "Python · Path.cwd，確認目前路徑",
            "url": "https://docs.python.org/3/library/pathlib.html#pathlib.Path.cwd"
          }
        ],
        "lesson": {
          "before": "會建立資料夾即可。先準備 Python 3.10 以上、Git 與文字編輯器。以下指令使用 Linux 或 WSL。",
          "lesson": "終端機會從目前目錄尋找相對路徑。先用 pwd 和 ls 確認位置。虛擬環境隔離套件，Git 記錄程式。git add 只暫存當下的內容，之後的修改留在工作目錄。 例如 count = 2 是整數，name = \"工單\" 是字串，print(f\"{name} 共 {count} 筆\") 會印出「工單 共 2 筆」。",
          "code": "from pathlib import Path\nimport sys\n\nprint(Path.cwd().name)\nprint(sys.prefix != sys.base_prefix)",
          "explain": "第一行輸出所在資料夾名稱。第二行比較執行中的 Python 與基底環境，使用 venv 時預期得到 True。試著從上一層啟動同一支程式，預測哪一行會變。",
          "interview": "為何不提交 .venv？換一台機器時，哪些檔案足以重建環境？",
          "evidence": "附 README、提交短碼、重建指令及兩種 diff 的差異。換目錄可執行且能指出直譯器位置才通過。",
          "cases": {
            "A": "列出一張報修單與設備編號",
            "B": "印出訂單編號與品項數",
            "C": "列出文件代碼與版本",
            "D": "印出客服單號與優先序",
            "E": "列出請購單號與金額",
            "F": "顯示事故編號與嚴重度"
          },
          "final": "從乾淨目錄啟動 CLI，新增兩筆、拒絕重複 ID、修改再刪除一筆。重啟後核對剩餘資料，證明損壞的副本未被覆寫。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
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
          "AI02-11",
          "AI02-05",
          "AI02-06",
          "AI02-07",
          "AI02-08",
          "AI02-02",
          "AI02-03",
          "AI02-04",
          "AI02-09",
          "AI02-10"
        ],
        "steps": [
          "選一種主紀錄，列出 ID、狀態、標題與允許值",
          "先用紙筆列出三筆 (編號, 狀態)，再用 for 迴圈和 if 算出各狀態筆數。加入未知編號後，區分查不到和數量為零。",
          "逐行追蹤範例，寫出每輪 key、state、seen、result，再執行核對。",
          "畫出讀下一筆、比對狀態、判斷重複、加入結果、回到迴圈與結束的路徑。",
          "關閉範例與 AI，改寫成依指定狀態篩選的函式。自行測試空清單、全重複及先關閉後開啟。",
          "在練習副本把 seen.add 移到 if 前，將副本存成 debug_rows.py，執行 python3 -m pdb debug_rows.py。用 n 到 print 呼叫那行，再用 s 進入 first_open。用 n 執行到 seen 建立後，以 p seen 逐輪檢查並修正。",
          "用 ID 當字典鍵，寫有參數及回傳型別的新增、修改、刪除和依狀態查詢函式",
          "新增三筆後修改其中一筆，再刪除另一筆，列印每次查詢結果",
          "重送已存在的 ID，再查沒有資料的狀態，核對原紀錄未被覆寫",
          "請 AI 將一筆紀錄改寫成 dataclass。指出屬性與方法的差異，自己寫一個結案方法，驗證重複結案不改資料。",
          "獨立處理未知狀態並證明錯誤輸入未寫入。比較用 list 和 set 去重的查找成本。"
        ],
        "question": "若要保留原資料，新增和修改如何區分？用重複 ID 和零筆命中的輸出說明。",
        "hours": 2,
        "refs": [
          {
            "label": "Python 3 Tutorial · Data Structures · §5.5 Dictionaries，依 ID 查找紀錄",
            "url": "https://docs.python.org/3/tutorial/datastructures.html"
          },
          {
            "label": "Python · Control Flow，迴圈與函式",
            "url": "https://docs.python.org/3/tutorial/controlflow.html"
          },
          {
            "label": "Python · Classes，實例與方法",
            "url": "https://docs.python.org/3/tutorial/classes.html"
          },
          {
            "label": "Python · pdb，逐行除錯",
            "url": "https://docs.python.org/3/library/pdb.html"
          }
        ],
        "lesson": {
          "before": "能從終端機執行 main.py，會修改變數並讀懂輸出。",
          "lesson": "list 保留順序和重複值，set 用來查是否看過，tuple 適合固定欄位的組合，dict 用 ID 找一筆資料。先手算每一輪，再動手寫。型別提示方便閱讀，輸入仍要自行驗證。 def 宣告函式，for 每輪取一組編號和狀態，if 只執行符合條件的縮排區塊。return 放在迴圈外，才能處理所有資料。",
          "code": "def first_open(rows: list[tuple[str, str]]) -> list[str]:\n    seen = set()\n    result = []\n    for key, state in rows:\n        if state == 'open' and key not in seen:\n            result.append(key)\n            seen.add(key)\n    return result\n\nprint(first_open([('A','closed'), ('B','open'), ('A','open'), ('B','open')]))",
          "explain": "只在符合 open 時才記住 ID，所以 A 的第一筆不會擋掉後面的有效紀錄。結果應為 ['B', 'A']。每筆只掃一次，集合查找平均為常數時間，整體平均 O(n)，額外空間 O(k)，k 為符合條件的不同 ID 數。",
          "interview": "同設備第二次報修會被去重嗎？說清楚選哪個欄位當鍵，以及換成 list 後的成本。",
          "evidence": "附手繪圖、CRUD 程式、三組輸入與實際輸出、一次除錯紀錄。換一組資料仍能保序、拒絕重複新增且不覆寫原值。",
          "cases": {
            "A": "按設備查未結案工單，同設備可有多張單",
            "B": "按訂單號拒絕重複新增，查待出貨清單",
            "C": "用文件代碼與版本組成鍵，同文件允許不同版",
            "D": "按客服單號去重，查未回覆清單",
            "E": "按請購單號查待審資料，拒絕負金額",
            "F": "按事件 ID 去重，列出未復原事故"
          },
          "final": "從乾淨目錄啟動 CLI，新增兩筆、拒絕重複 ID、修改再刪除一筆。重啟後核對剩餘資料，證明損壞的副本未被覆寫。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI03-05",
          "AI03-06",
          "AI03-02",
          "AI03-07",
          "AI03-03",
          "AI03-04",
          "AI03-08",
          "AI03-09",
          "AI03-10"
        ],
        "steps": [
          "把讀取、寫入抽到 storage.py，明確指定 UTF-8 與 JSON 格式",
          "比較缺檔、空檔、{}、[] 的執行結果，指出哪兩種會回傳空字典。",
          "畫出讀取、解析、驗證、修改、儲存的流程，圈出禁止寫入的分支。",
          "首次啟動只在找不到檔案時建立空集合，其他讀取錯誤顯示原因並停止寫入",
          "自己寫 save，使用 json.dumps、ensure_ascii=False 和 UTF-8。讀回時逐筆檢查必要欄位及狀態。",
          "新增兩筆後關閉 CLI，再啟動並比對 ID 和欄位",
          "複製資料到測試檔，截斷末尾再讀取，比對失敗前後原始位元組",
          "把測試副本換成合法 JSON 但缺狀態的紀錄，確認顯示原因，檔案內容不變。",
          "解釋為什麼廣泛捕捉所有例外後回傳空字典可能造成資料遺失，列出重現與修復證據。",
          "在練習目錄把寫入拆成同目錄暫存檔與 Path.replace。模擬替換前失敗，比較舊檔內容並說明此做法的限制。"
        ],
        "question": "缺檔與 JSON 損壞時各該採取什麼動作？如何證明錯誤處理沒有覆蓋資料？",
        "hours": 2,
        "refs": [
          {
            "label": "Python 3 Tutorial · Reading and Writing Files · §7.2.2 json，序列化與讀回",
            "url": "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
          },
          {
            "label": "Python · Errors and Exceptions，例外處理",
            "url": "https://docs.python.org/3/tutorial/errors.html"
          },
          {
            "label": "Python · Path.replace，替換檔案",
            "url": "https://docs.python.org/3/library/pathlib.html#pathlib.Path.replace"
          }
        ],
        "lesson": {
          "before": "能用函式管理多筆資料，知道空集合和無效資料的差別。",
          "lesson": "把終端機互動放在 main.py，讀寫放在 storage.py。只在檔案不存在時當成首次啟動。語法正確的 JSON 也可能有錯誤結構，寫入前要檢查。",
          "code": "import json\nfrom pathlib import Path\n\ndef load(path: Path) -> dict:\n    try:\n        data = json.loads(path.read_text(encoding='utf-8'))\n    except FileNotFoundError:\n        return {}\n    if not isinstance(data, dict):\n        raise ValueError('預期以 ID 為鍵的物件')\n    return data\n\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    file = Path(folder) / \"records.json\"\n    print(load(file))\n    file.write_text('{\"A\": \"open\"}', encoding=\"utf-8\")\n    print(load(file))\n    file.write_text(\"[]\", encoding=\"utf-8\")\n    try:\n        load(file)\n    except ValueError as exc:\n        print(exc)",
          "explain": "這段只負責讀取和確認最外層型別。JSONDecodeError 會傳到呼叫端，CLI 應提示原因並結束，不能接著儲存。先捕捉 JSONDecodeError 再處理較廣的 ValueError。 預期依序看到空字典、含 A 的字典與型別錯誤提示。",
          "interview": "讀到空檔、缺檔和權限不足，哪些情況可以建立新資料？如何證明沒有誤寫？",
          "evidence": "附重啟前後輸出、損壞測試副本的位元組比較及錯誤訊息。語法或欄位錯誤時必須停止寫入。",
          "cases": {
            "A": "重啟後查回同設備兩張工單",
            "B": "重啟後比對待出貨數量",
            "C": "重載後同文件兩個版本都存在",
            "D": "重載後保留中文對話摘要",
            "E": "重載後比對金額和核准狀態",
            "F": "重啟後區分已復原與未復原事故"
          },
          "final": "從乾淨目錄啟動 CLI，新增兩筆、拒絕重複 ID、修改再刪除一筆。重啟後核對剩餘資料，證明損壞的副本未被覆寫。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI04-05",
          "AI04-06",
          "AI04-07",
          "AI04-01",
          "AI04-02",
          "AI04-08",
          "AI04-03",
          "AI04-04",
          "AI04-09",
          "AI04-10",
          "AI04-11",
          "AI04-12"
        ],
        "steps": [
          "從 https://example.org/records/1 畫出 DNS、IP、TCP 443、TLS、HTTP 往返。圈出本機 http://127.0.0.1:8000 不需要的 DNS 查詢和 TLS 握手。",
          "辨認 POST /records、Content-Type: application/json、{\"title\":\"巡檢\"} 各自位於請求哪裡。先預測範例三次呼叫後 rows 有幾筆。",
          "在虛擬環境執行 python -m pip install fastapi \"pydantic>=2,<3\" uvicorn httpx。將範例存成 practice.py，以 python practice.py 核對預測。",
          "建立 FastAPI 應用與 Pydantic 輸入模型，將標題設為必填",
          "實作 POST /records 呼叫新增函式並回傳 201，再做 GET /records/{id}",
          "將自己的服務存為 api.py，啟動 python -m uvicorn api:app --host 127.0.0.1 --port 8000。另開終端機用 curl -i http://127.0.0.1:8000/docs 查看狀態與 Content-Type。",
          "用開發伺服器開啟 /docs，建立資料並用回傳 ID 取回",
          "移除標題重送，保存 422 的欄位位置與成功回應",
          "在本機練習回應設定一個無敏感內容的 Cookie，例如 demo=blue。用同一個 TestClient 再次請求，對照第一次 response.headers.get(\"set-cookie\") 與第二次 response.request.headers.get(\"cookie\")。",
          "先停掉本機服務，再用 curl -i 讀取剛才的網址。重啟後查詢一條不存在的路徑。比對連線遭拒與 HTTP 404，指出哪一次已抵達應用程式。",
          "請 AI 產生純空白、缺欄位、錯誤型別三組 JSON。自己決定標題規則，先去除首尾空白再檢查長度，逐筆核對非預期資料沒有寫入。",
          "以 Postman 桌面版在本機重送有效的 POST，透過 GET 取回資料。將狀態碼及本文與 Swagger 的結果對照，不使用真實憑證。"
        ],
        "question": "如何從請求與回應辨識路徑參數、本文欄位和驗證失敗的位置？缺標題時有沒有寫入資料？",
        "hours": 2,
        "refs": [
          {
            "label": "FastAPI Tutorial · Request Body · Create your data model，定義欄位",
            "url": "https://fastapi.tiangolo.com/tutorial/body/"
          },
          {
            "label": "MDN · How browsers work · DNS lookup、TCP handshake、TLS negotiation，核對連線圖",
            "url": "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work"
          },
          {
            "label": "FastAPI · Testing · Using TestClient，在程式內驗證請求",
            "url": "https://fastapi.tiangolo.com/tutorial/testing/"
          },
          {
            "label": "MDN · Using HTTP cookies · Set-Cookie 與 Cookie，辨識往返方向",
            "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
          }
        ],
        "lesson": {
          "before": "能執行 Phase 01 的新增函式、辨識 JSON 物件。啟用練習用虛擬環境，安裝 FastAPI、Pydantic 2、Uvicorn 與 HTTPX，準備 curl。範例只用模擬資料。",
          "lesson": "第一次以 HTTPS 連到新站台時，以 HTTP/1.1 為例，瀏覽器先查 DNS 取得 IP，再連到主機的 TCP 連接埠，透過 TLS 驗證站台並建立加密連線，才交換 HTTP 訊息。REST 常用名詞表示資源，例如 POST /records 新增，GET /records/1 讀取。Header 描述資料格式，本文承載 JSON，路徑的 1 指定資源。先用 TestClient 在程式內測試路由，再用 curl 檢查真正的本機連線。",
          "code": "from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nrows = []\n\nclass NewRecord(BaseModel):\n    title: str = Field(min_length=1)\n\n@app.post(\"/records\", status_code=201)\ndef create(item: NewRecord):\n    rows.append(item.title)\n    return {\"id\": len(rows), \"title\": item.title}\n\nif __name__ == \"__main__\":\n    with TestClient(app) as client:\n        for body in [{\"title\": \"例行檢查\"}, {}, {\"title\": \"\"}]:\n            r = client.post(\"/records\", json=body)\n            print(r.status_code, r.json())\n        assert rows == [\"例行檢查\"]",
          "explain": "預期依序得到 201、422、422，只有第一次會執行 create。少了 title 與傳入空字串是兩種錯誤，查看 detail 中的 loc 和 type。min_length 不會排除全空白。示範用清單長度編號，只適用於此單次新增實驗。整合作品時沿用 Phase 01 的唯一 ID，避免刪除後重複編號。",
          "interview": "如果瀏覽器回報憑證名稱不符，會看到 FastAPI 的 422 嗎？從連線順序解釋。TestClient 成功又能排除哪些問題？",
          "evidence": "保留連線圖、有效資料的 POST 和 GET 結果、422 欄位及失敗前後筆數。獨立示範停止服務與錯誤路徑的差異，日誌遮蔽 Cookie 值。",
          "cases": {
            "A": "用同一設備 ID 建立兩張不同報修單，第三張缺少故障描述應回 422。",
            "B": "建立庫存預留，限制數量必須為正整數。查回有效預留並驗證零件數為零時拒絕寫入。",
            "C": "提交文件名稱及格式，限制為 PDF 或 TXT。查回處理狀態，未知格式應被拒絕。",
            "D": "送出客服訊息並依序號查回，空白訊息不得入列。",
            "E": "新增報價版本，查回幣別與金額，移除幣別再送出應得到 422。",
            "F": "建立健康檢查與告警接收路由，保留服務名稱缺漏時的欄位位置。"
          },
          "final": "從用戶端送出合法與缺欄位請求，解讀回應與日誌。畫出 DNS 到路由的過程，利用請求 ID 辨別驗證失敗和等待過久。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI05-05",
          "AI05-01",
          "AI05-02",
          "AI05-06",
          "AI05-07",
          "AI05-08",
          "AI05-03",
          "AI05-09",
          "AI05-04",
          "AI05-10"
        ],
        "steps": [
          "手算範例每頁的起點及結束位置。說明如果先切頁再過濾狀態，為什麼第一頁可能不足兩筆。",
          "建立六筆含相同時間與不同狀態的樣本",
          "讓列表先篩選狀態，再依時間及唯一 ID 排序，限制每頁兩筆",
          "暫時拿掉 ID 排序條件，先跑反轉輸入的斷言，再比較原始與反轉資料的分頁結果。找出造成差異的同時刻資料並還原。",
          "用 FastAPI 的 Query(ge=1) 限制頁碼，驗證 page=0 回 422，超出最後一頁時回 200 和空清單。",
          "用 Pydantic 的 model_dump(exclude_unset=True) 取得 PATCH 有提供的欄位。比較 {}、{\"title\":null} 與只改標題三種結果，明確拒絕將必填標題設為 null。",
          "實作 PATCH 只更新有傳入的欄位，DELETE 對不存在的 ID 回傳 404",
          "請 AI 草擬一份錯誤格式，自己以 HTTPException 的 detail 放入 code 與 message。實作重複 ID 的 409，核對原紀錄仍在。",
          "依序取前兩頁，重送重複 ID 取得 409，核對兩種錯誤回應都有代碼及訊息",
          "不看解答，向同一筆資料連送兩次 DELETE。依本題規格核對第一次刪除成功、第二次 404，並用 GET 驗證最終狀態。"
        ],
        "question": "時間相同時，少了第二個排序欄位可能怎麼影響翻頁？如何重現 404 與 409 的差別？",
        "hours": 2,
        "refs": [
          {
            "label": "FastAPI Tutorial · Handling Errors · Use HTTPException，回傳錯誤",
            "url": "https://fastapi.tiangolo.com/tutorial/handling-errors/"
          },
          {
            "label": "FastAPI · Body Updates · Using Pydantic’s exclude_unset parameter，保留未傳欄位",
            "url": "https://fastapi.tiangolo.com/tutorial/body-updates/"
          }
        ],
        "lesson": {
          "before": "能從 AI04 的服務新增和查回資料。準備可重設的練習資料，確認新增 API 可接收自訂唯一編號。",
          "lesson": "查詢參數決定要看哪一批資料，例如 /records?state=open&page=2。先篩選，再固定排序，最後切頁。PATCH 只修改明示的欄位，未傳值和明確傳入 null 意義不同。用 404 表示找不到指定資源，409 表示請求和現有資料衝突，例如新增已存在的編號。",
          "code": "def page(rows, number):\n    if number < 1:\n        raise ValueError(\"頁碼從 1 開始\")\n    matches = [r for r in rows if r[\"state\"] == \"open\"]\n    matches.sort(key=lambda r: (r[\"time\"], r[\"id\"]))\n    start = (number - 1) * 2\n    return [r[\"id\"] for r in matches[start:start + 2]]\n\nrows = [{\"id\": n, \"state\": \"closed\" if n == 3 else \"open\",\n         \"time\": \"09:00\"} for n in [4, 3, 1, 2]]\nprint(page(rows, 1), page(rows, 2), page(rows, 3))\nassert page(rows[::-1], 1) == [1, 2]",
          "explain": "預期是 [1, 2]、[4]、[]。相同時間要用唯一 ID 打破平手。拿掉 ID 後，反轉輸入再測會使結果依賴原始順序。這裡的時間是同日固定格式，實際跨日資料要用完整時間戳。分頁期間若有新增或刪除，固定排序仍無法保證頁碼不漂移。",
          "interview": "第二次 DELETE 的狀態碼和第一次不同，為什麼仍可能符合冪等性？翻頁之間若插入一筆較早的資料，原本的第二頁可能如何改變？",
          "evidence": "附固定資料集的兩頁 ID、反轉前後的比較、PATCH 前後差異，以及 404、409 回應。獨立說明未傳欄位與 null 的差異並驗證失敗不改原值。",
          "cases": {
            "A": "依狀態分頁查報修單，PATCH 故障描述後核對設備編號不變。",
            "B": "用預留 ID 測試重複建立與取消，確認第二次取消沒有重複釋放庫存。",
            "C": "依文件篩選版本，用相同上傳時間測試分頁。重複版本應回 409。",
            "D": "查詢指定序號之後的對話，連取兩頁，核對接續時沒有重複或遺漏。",
            "E": "只更新報價備註，保留原幣別和金額。重複建立同一報價版本應回 409。",
            "F": "分頁查未復原事件，變更單筆狀態後確認它已離開清單。"
          },
          "final": "從用戶端送出合法與缺欄位請求，解讀回應與日誌。畫出 DNS 到路由的過程，利用請求 ID 辨別驗證失敗和等待過久。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI06-05",
          "AI06-06",
          "AI06-01",
          "AI06-02",
          "AI06-07",
          "AI06-03",
          "AI06-04",
          "AI06-08",
          "AI06-09",
          "AI06-10"
        ],
        "steps": [
          "將範例存成 waits.py，用 python waits.py 執行。比較印出順序、回傳順序和自己的預測。",
          "在同一條時間軸標出慢、快請求送出、進入 Middleware、離開、收到回應四個位置，畫出等待能重疊的區段。",
          "在 HTTP Middleware 建立請求 ID，使用單調時鐘記錄進出時間並回傳 ID",
          "建立兩條本機模擬路由，分別以 await asyncio.sleep 等待 0.1 和 1 秒",
          "用 httpx.AsyncClient 對本機路由發送請求。用 time.perf_counter 在送出前後計時，保存路徑、狀態、回應的 X-Request-ID 與總毫秒數。",
          "用 asyncio.gather 同時送出兩個請求，按 ID 對照日誌與各自耗時",
          "僅在本機練習版把長等待改為同步阻塞，再測一次並還原",
          "在練習 API 加入 CORSMiddleware，只允許 http://localhost:5173 與 GET。以 OPTIONS /records 搭配 Origin 和 Access-Control-Request-Method: GET，分別用 5173、5174 兩個來源測試，核對 Access-Control-Allow-Origin。",
          "請 AI 根據去識別化的計時表提出兩個慢請求假設。親自重跑三輪，以請求 ID 核對時間軸，指出哪些延遲無法只靠服務端耗時解釋。",
          "模擬面試，不看稿口頭說明瀏覽器跨來源讀取失敗與服務端阻塞的差別。附成功的普通 GET、失敗的預檢及一次恢復非同步後的測量。"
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
          },
          {
            "label": "FastAPI · CORS preflight requests，辨認 OPTIONS 預檢",
            "url": "https://fastapi.tiangolo.com/tutorial/cors/"
          },
          {
            "label": "Python 3 · asyncio.gather，對照輸入與回傳順序",
            "url": "https://docs.python.org/3/library/asyncio-task.html#asyncio.gather"
          },
          {
            "label": "Python 3 · time.perf_counter，量測經過時間",
            "url": "https://docs.python.org/3/library/time.html#time.perf_counter"
          }
        ],
        "lesson": {
          "before": "能用 curl 檢查本機回應，能閱讀 Python 函式與日誌。以單一 Uvicorn worker 測試，所有延遲皆用本機模擬。",
          "lesson": "async def 宣告協程函式，await 讓協程等待結果。當它等待尚未完成的非同步 I/O，事件迴圈就有機會處理其他工作。若直接在同一事件迴圈執行 time.sleep，其他請求也會被拖住。Middleware 包住路由處理過程，讓你用同一個請求 ID 比對進出時間，區分用戶端等待與服務端處理。",
          "code": "import asyncio\nfrom time import perf_counter\n\nasync def wait_for_job(key, delay):\n    start = perf_counter()\n    await asyncio.sleep(delay)\n    print(key, round(perf_counter() - start, 3))\n    return key\n\nasync def main():\n    keys = await asyncio.gather(wait_for_job(\"slow\", 0.2),\n                                wait_for_job(\"fast\", 0.02))\n    print(keys)\n    assert keys == [\"slow\", \"fast\"]\n\nasyncio.run(main())",
          "explain": "通常先看到 fast，再看到 slow。gather 回傳的清單依輸入順序排列，因此最後仍是 ['slow', 'fast']。實測秒數會波動。範例量測協程內部耗時，若協程尚未開始，排隊時間不會算進去，所以還要從用戶端量測整趟請求。",
          "interview": "為何 curl 能讀取資料，但瀏覽器的跨來源 JavaScript 無法讀取？若快請求在 Middleware 內只花 5 毫秒，用戶端卻等了 1 秒，還要蒐集哪些證據？",
          "evidence": "附請求 ID、兩端計時、阻塞與還原後的比較表，以及兩種來源的預檢結果。說明 CORS 由瀏覽器執行，不能取代 API 授權。不可記錄原始 Cookie 或權杖。",
          "cases": {
            "A": "讓設備歷史查詢延遲，同時送出快速報修查詢，依請求 ID 比對。",
            "B": "讓盤點統計延遲，觀察查詢預留狀態的回應是否一起變慢。",
            "C": "模擬讀取文件延遲，同時查詢處理狀態，保留兩筆日誌。",
            "D": "同時模擬慢速查詢對話歷史與讀取最新訊息，找出延遲來源。",
            "E": "模擬報價匯整等待，量測單筆請購查詢的用戶端耗時。",
            "F": "讓事故彙總延遲，觀察健康檢查受到的影響並比較修正前後。"
          },
          "final": "從用戶端送出合法與缺欄位請求，解讀回應與日誌。畫出 DNS 到路由的過程，利用請求 ID 辨別驗證失敗和等待過久。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI07-05",
          "AI07-06",
          "AI07-07",
          "AI07-01",
          "AI07-08",
          "AI07-02",
          "AI07-09",
          "AI07-03",
          "AI07-04",
          "AI07-10"
        ],
        "steps": [
          "在 psql 執行 SELECT current_database(), current_user, version()，確認連到專用練習庫，再逐行執行範例。",
          "關閉範例，在暫存表插入三筆資料。先用 SELECT 和 WHERE 核對目標，沿用條件分別修改、刪除一筆，用 RETURNING 檢查各自影響的列。",
          "把重複出現的姓名拆到使用者表，標出改名前後要更新幾列。再指出若要保留當時姓名，哪些欄位應另存快照。",
          "畫出使用者、主紀錄、事件的主鍵、外鍵與一對多方向",
          "在已啟用的虛擬環境用 python -m pip install SQLAlchemy alembic 'psycopg[binary]'，執行 alembic init migrations。請 AI 解讀 env.py，自己以環境變數指定練習庫連線，核對資料庫名稱，勿貼出連線字串。",
          "在 SQLAlchemy 宣告模型，替外部編號加唯一約束，將 metadata 交給 Alembic",
          "閱讀 alembic revision --help，找到 --autogenerate 的用途。先寫下預期的升版和降版順序，下一步用 alembic revision --autogenerate -m initial 產生遷移後再核對。",
          "在空白練習庫產生遷移，閱讀變更後執行 alembic upgrade head",
          "分開嘗試寫入不存在的父 ID 及重複編號，各自回滾並保存約束名稱",
          "在另一個空白練習庫只用遷移檔重建，用 alembic current 核對版本，再以 psql 的 \\d 檢查主鍵、外鍵與唯一約束。"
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
          },
          {
            "label": "PostgreSQL 17 · 第 6 章 Data Manipulation，練習新增、修改、刪除與 RETURNING",
            "url": "https://www.postgresql.org/docs/17/dml.html"
          }
        ],
        "lesson": {
          "before": "能說明 API 裡的一筆 JSON 紀錄有哪些欄位。準備可建立資料表的本機 PostgreSQL 練習庫、psql 及 Python 虛擬環境。用獨立連線執行每段 SQL，先確認目前沒有其他未提交的工作。",
          "lesson": "每張表描述一種事物，每列是一個實例。主鍵識別這一列，外鍵指向另一張表的鍵。把姓名放在使用者表，工單只存負責人的 ID，改名時只需更新一列。外部單號加上 NOT NULL 和 UNIQUE，才能同時拒絕缺值和重複。先用暫存表練習，再把設計寫成可追蹤的遷移檔。",
          "code": "BEGIN;\nCREATE TEMP TABLE owners (id int PRIMARY KEY, name text NOT NULL);\nCREATE TEMP TABLE jobs (\n  id int PRIMARY KEY,\n  ticket text NOT NULL UNIQUE,\n  owner_id int NOT NULL REFERENCES owners(id),\n  state text NOT NULL CHECK (state IN ('open', 'done'))\n);\nINSERT INTO owners VALUES (1, '小安');\nINSERT INTO jobs VALUES (10, 'A1', 1, 'open'), (11, 'A2', 1, 'open');\nUPDATE jobs SET state = 'done' WHERE id = 10 RETURNING ticket, state;\nDELETE FROM jobs WHERE id = 11 RETURNING ticket;\nSELECT ticket, state FROM jobs ORDER BY id;\nROLLBACK;",
          "explain": "UPDATE 只把 A1 改成 done，DELETE 回傳 A2。最後查到一列 A1、done。ROLLBACK 會撤銷這次交易裡的建表與資料異動。若要改寫範例，請在 ROLLBACK 前插入你的指令。",
          "interview": "為什麼程式已經先查過單號，資料庫仍需要 UNIQUE？請用兩個同時送出的請求解釋。",
          "evidence": "附 ER 圖、CRUD 輸出、遷移版本及兩次約束錯誤。可從空庫重建並指出每次寫入失敗的原因才通過。",
          "cases": {
            "A": "設備可有多張工單，領料明細分別參照工單和零件。測試不存在的工單會被拒絕。",
            "B": "讓倉庫和品號組合唯一，用檢查約束限制預留量介於零與實際量之間。",
            "C": "讓同一文件可有多個版本，拒絕同一版本出現重複的段落序號。",
            "D": "用對話和成員的組合鍵保存已讀序號，驗證同一人能加入不同對話。",
            "E": "讓明細指向確切的報價版本，確認建立新版時舊版明細仍可查。",
            "F": "用服務和來源事件編號組成唯一約束，驗證不同服務可使用相同編號。"
          },
          "final": "從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。",
          "language": "sql"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI08-05",
          "AI08-02",
          "AI08-06",
          "AI08-07",
          "AI08-08",
          "AI08-09",
          "AI08-03",
          "AI08-04",
          "AI08-10"
        ],
        "steps": [
          "準備三名使用者，分別建立 0、1、3 筆事件",
          "畫出三人和四筆事件的配對。先預測 INNER JOIN 和 LEFT JOIN 在分組前各產生幾列，再實際核對。",
          "用 CTE 按使用者彙總事件，再由使用者 LEFT JOIN 結果，缺值用 COALESCE 補零",
          "改用 WHERE NOT EXISTS 搭配關聯子查詢找出零事件使用者。保留外層使用者 ID 和內層 owner_id 的比對條件。",
          "把彙總改到 LEFT JOIN 之後，同時列出 COUNT(*) 和 COUNT(e.id)，找出有差異的那一列並修正。",
          "保留範例的 events，改寫查詢，使用 ROW_NUMBER() OVER (PARTITION BY owner_id ORDER BY id DESC) 排名。外層只取第一名，預期得到 11 和 14。",
          "請 AI 預測逐人查詢會送出幾次 SQL。先寫下自己的估計，使用全新的 ORM Session 排除舊物件快取，再比較。",
          "用 ORM 先逐人讀事件，再改成一次彙總查詢",
          "開啟 SQL 日誌，比對兩版查詢次數及三列計數",
          "加一位沒有事件的人和一筆屬於第二人的事件，獨立重算四列並執行兩版查詢。核對結果為 0、2、3、0。"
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
          },
          {
            "label": "PostgreSQL 17 · §7.8 WITH Queries，拆解彙總查詢",
            "url": "https://www.postgresql.org/docs/17/queries-with.html"
          },
          {
            "label": "PostgreSQL 17 · §3.5 Window Functions，比較逐列排名與分組",
            "url": "https://www.postgresql.org/docs/17/tutorial-window.html"
          }
        ],
        "lesson": {
          "before": "能用主鍵找出一筆紀錄，也能沿著外鍵指出事件屬於誰。先拿紙列出三人的預期筆數。",
          "lesson": "先決定結果每列代表誰。GROUP BY 把同一人的事件合併成一列，WITH 幫這段子查詢取名。從完整使用者名單做 LEFT JOIN 可以保留沒有事件的人，COALESCE 把缺少的計數換成零。想保留每一筆原始事件並替它排名時，再用視窗函式。",
          "code": "WITH people(id) AS (VALUES (1), (2), (3)),\nevents(id, owner_id) AS (VALUES (11,2), (12,3), (13,3), (14,3)),\ntotals AS (\n  SELECT owner_id, COUNT(*) AS n\n  FROM events GROUP BY owner_id\n)\nSELECT p.id, COALESCE(t.n, 0) AS event_count\nFROM people AS p LEFT JOIN totals AS t ON p.id = t.owner_id\nORDER BY p.id;",
          "explain": "三列依序為 (1,0)、(2,1)、(3,3)。totals 只計算事件表本身，所以 COUNT(*) 正確。若改成先 LEFT JOIN 再分組，使用者 1 的補空列也會被 COUNT(*) 算進去，應改用 COUNT(e.id) 計算非空事件鍵。",
          "interview": "取得一份名單後又對每個人各查一次，總共會執行幾次 SQL？若只需要筆數，載入完整事件會多傳哪些資料？",
          "evidence": "附手算表、修正前後的 SQL 和去識別化查詢日誌。兩版筆數必須相同，彙總版新增使用者後仍只執行一次查詢。",
          "cases": {
            "A": "統計每台設備近一個月的報修數，保留零筆設備，再篩出至少兩次的設備。",
            "B": "按倉庫和品號計算實際量減預留量，確認沒有預留紀錄時仍保留全部庫存。",
            "C": "先限制租戶與可見範圍，再找每份文件可讀的最高版本，核對段落數。",
            "D": "比對各成員已讀序號與訊息序號，列出每位客服的未讀數，包含零筆。",
            "E": "找出最新版仍待覆核的請購單，避免多筆明細讓同一單重複計數。",
            "F": "依服務彙總五分鐘內的告警，保留未發生告警的服務。"
          },
          "final": "從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。",
          "language": "sql"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI09-05",
          "AI09-01",
          "AI09-02",
          "AI09-03",
          "AI09-04",
          "AI09-06",
          "AI09-07",
          "AI09-08",
          "AI09-09",
          "AI09-10"
        ],
        "steps": [
          "先遮住解說，預測兩次 SELECT 的狀態與筆數。指出最後一個 ROLLBACK 和 ROLLBACK TO 的差異。",
          "記下測試主紀錄的初始狀態與歷程筆數",
          "把狀態更新和事件新增放入同一交易，只在兩步完成後提交",
          "以無效事件外鍵讓第二步失敗，回滾後用另一連線查兩張表",
          "換成有效事件重試，對照失敗與成功後的狀態和筆數",
          "畫 A、B 兩條時間線，標上交易開始、寫入、讀取、提交和回滾，預測另一條連線在哪一步看見新值。",
          "B 執行 BEGIN ISOLATION LEVEL READ COMMITTED 並讀取一列。A 開始交易修改該列，B 在 A 提交前後各查一次，記錄何時看見新值，再結束 B 的交易。",
          "將 B 換成 REPEATABLE READ。先查一次建立快照，A 再修改並提交。比較 B 在同一交易內和開新交易後的結果。",
          "A 在交易內以 SELECT … FOR UPDATE 鎖住同一列，B 在交易內用 FOR UPDATE NOWAIT 查該列。記錄拒絕原因，回滾 B 及 A，再由 B 重試並結束交易。",
          "用實測輸出分別解釋原子性、隔離性和列鎖。說明為何這些測試無法單獨驗證斷電後的持久性。"
        ],
        "question": "若第一步就提交，第二步失敗後會留下什麼？兩張表一起回滾能不能證明其他連線的讀取隔離等級？",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · Transactions · §3.4，確認交易與回滾",
            "url": "https://www.postgresql.org/docs/17/tutorial-transactions.html"
          },
          {
            "label": "PostgreSQL 17 · §13.2 Transaction Isolation，對照兩種交易快照",
            "url": "https://www.postgresql.org/docs/17/transaction-iso.html"
          },
          {
            "label": "PostgreSQL 17 · §13.3 Explicit Locking，辨識列鎖衝突",
            "url": "https://www.postgresql.org/docs/17/explicit-locking.html"
          }
        ],
        "lesson": {
          "before": "會讀外鍵錯誤並查詢兩張關聯表。先在單一連線執行暫存表示範，再準備兩個連向同一練習庫的 psql 視窗 A 和 B。雙連線實驗使用 AI07 建立的共用表，暫存表只在原連線可見。",
          "lesson": "ACID 分別關注全部成功或撤銷、維持資料規則、並行交易能看見哪些異動，以及提交後的持久性。BEGIN 開始交易，COMMIT 確認，ROLLBACK 撤銷。儲存點可以只撤銷指定位置之後的操作。若狀態和歷程必須一致，就要把儲存點放在兩次寫入之前。",
          "code": "BEGIN;\nCREATE TEMP TABLE tickets (id int PRIMARY KEY, state text);\nCREATE TEMP TABLE history (ticket_id int REFERENCES tickets(id));\nINSERT INTO tickets VALUES (1, 'open');\nSAVEPOINT before_change;\nUPDATE tickets SET state = 'done' WHERE id = 1;\nINSERT INTO history VALUES (1);\nSELECT state, (SELECT count(*) FROM history) FROM tickets;\nROLLBACK TO before_change;\nSELECT state, (SELECT count(*) FROM history) FROM tickets;\nROLLBACK;",
          "explain": "第一次查到 done 和 1，回到儲存點後查到 open 和 0。這裡主動撤銷成功的操作。練習外鍵錯誤時，交易進入錯誤狀態，先執行 ROLLBACK 或回到先前的儲存點，再發下一筆查詢。",
          "interview": "為何同一個交易連續兩次 SELECT 可能看到不同資料？需要一致報表時，你會如何決定交易範圍？",
          "evidence": "附成功與失敗時兩張表的狀態、兩種隔離等級的讀取時間線和列鎖重試結果。實驗最後確認兩個視窗都已結束交易。",
          "cases": {
            "A": "同一交易扣庫存並新增領料明細。用不存在的工單讓新增失敗，確認庫存復原。",
            "B": "把預留量增加和預留單新增綁在一起，讓重複單號觸發回滾。",
            "C": "同時發布文件版本與段落，故意提供無效段落，確認讀者仍看到舊版。",
            "D": "同時寫入回覆與客服單狀態，讓回覆寫入失敗後檢查案件是否仍待處理。",
            "E": "兩位主管同時嘗試簽核，讓其中一人持有列鎖，另一人重試前先重讀狀態。",
            "F": "同步記錄事故復原與時間軸事件，事件失敗時確認事故仍為處理中。"
          },
          "final": "從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。",
          "language": "sql"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI10-05",
          "AI10-02",
          "AI10-06",
          "AI10-03",
          "AI10-07",
          "AI10-04",
          "AI10-08",
          "AI10-09",
          "AI10-10"
        ],
        "steps": [
          "在練習庫產生一萬筆含不同狀態與建立時間的紀錄並更新統計",
          "用 GROUP BY state 和 COUNT(*) 核對兩種狀態的比例，手算最新三筆 open 的 ID。",
          "固定一個低占比狀態，依時間倒序取前 20 筆，保存 EXPLAIN ANALYZE",
          "建立索引前，先讀第一次計畫的掃描與排序節點。單獨執行相同的 SELECT，依序保存 20 個 ID。範例時間每筆相差一分鐘，若自備資料有相同時間，兩次查詢都用 ORDER BY created_at DESC, id DESC。",
          "建立狀態與建立時間的複合索引，重跑同一查詢數次",
          "維持同一批資料，建立索引後再執行 AI10-06 的原始 SELECT，逐一比對先前保存的 20 個 ID 和順序。範例應由 10000 每次減 100 到 8100。",
          "比對掃描、排序、實際列數與耗時，記錄資料量和快取條件",
          "把去識別的兩份計畫交給 AI 解讀。自行對照節點和實際列數，找出一個有證據的判斷與一個仍需量測的假設。",
          "把條件改為 done，再分別保留及移除 LIMIT 20。比較掃描方式，解釋取得少量已排序資料和讀取大部分資料的成本差別。",
          "記錄 SELECT pg_size_pretty(pg_relation_size('requests_recent')) 的結果，說明每次新增或更動索引鍵時的維護成本，提出保留或移除索引的理由。"
        ],
        "question": "若改查最常見的狀態，規劃器還會選同一個索引嗎？用兩份計畫說明讀取收益與寫入代價。",
        "hours": 2,
        "refs": [
          {
            "label": "PostgreSQL 17 · Using EXPLAIN · §14.1.2 EXPLAIN ANALYZE，量測查詢",
            "url": "https://www.postgresql.org/docs/17/using-explain.html"
          },
          {
            "label": "PostgreSQL 17 · §11.3 Multicolumn Indexes，判斷複合索引欄位順序",
            "url": "https://www.postgresql.org/docs/17/indexes-multicolumn.html"
          }
        ],
        "lesson": {
          "before": "會使用 WHERE、ORDER BY、LIMIT。範例在同一個練習連線一次執行，先將兩份計畫保存下來。要加做比較，將查詢放在最後的 ROLLBACK 之前。",
          "lesson": "B-tree 複合索引依欄位順序排列。查某一狀態最新的紀錄時，先依狀態定位，再按時間取前幾筆。EXPLAIN 顯示預估計畫，ANALYZE 選項會真的執行查詢。讀取計畫時先找掃描和排序，再比較預估列數、實際列數及執行時間。",
          "code": "BEGIN;\nCREATE TEMP TABLE requests AS\nSELECT n AS id, CASE WHEN n % 100 = 0 THEN 'open' ELSE 'done' END AS state,\n       timestamp '2026-01-01' + n * interval '1 minute' AS created_at\nFROM generate_series(1, 10000) AS g(n);\nANALYZE requests;\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM requests WHERE state = 'open' ORDER BY created_at DESC LIMIT 20;\nCREATE INDEX requests_recent ON requests (state, created_at DESC);\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM requests WHERE state = 'open' ORDER BY created_at DESC LIMIT 20;\nROLLBACK;",
          "explain": "每 100 筆有一筆 open，共 100 筆。查詢應選出 ID 10000、9900，依此遞減到 8100。EXPLAIN ANALYZE 只顯示計畫，要看 ID 請單獨執行 SELECT。規劃器會考量成本和資料分布，沒有使用索引也要記錄實際結果。",
          "interview": "如果兩筆紀錄的建立時間相同，如何讓前 20 筆穩定重現？新增 ID 作為排序條件後，你會重新檢查哪些計畫節點？",
          "evidence": "附資料分布、相同查詢前後的執行計畫、結果 ID 和多次量測紀錄。指出排序或掃描改變的原因及一項寫入代價，不用單次耗時判定成敗。",
          "cases": {
            "A": "按設備查最近 20 張工單，測試設備編號與報修時間的複合索引。",
            "B": "按倉庫和出貨狀態查最舊待出庫訂單，比對排序節點是否改變。",
            "C": "按租戶和文件編號查最新三版，檢查索引欄位順序是否符合查詢。",
            "D": "按對話編號查指定序號後的 20 則訊息，確認續傳順序不變。",
            "E": "按覆核狀態及提交時間取最早的 20 張請購單，分別測試常見和少見狀態。",
            "F": "以服務名稱和時間範圍查事故前後各五分鐘的事件，比對掃描列數與耗時。"
          },
          "final": "從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。",
          "language": "sql"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI11-05",
          "AI11-06",
          "AI11-01",
          "AI11-07",
          "AI11-02",
          "AI11-08",
          "AI11-09",
          "AI11-03",
          "AI11-10",
          "AI11-04",
          "AI11-11",
          "AI11-12",
          "AI11-13",
          "AI11-14"
        ],
        "steps": [
          "執行範例，替未知 Session ID 補一個斷言，說明驗證失敗時為何不能直接取出 user。",
          "畫註冊、登入、讀取受保護資源三趟請求，標出資料庫保存的欄位與回應中必須排除的欄位。",
          "設定本機環境變數讀取簽署設定與有效期限，範本只列名稱",
          "用測試設定取消一個必要環境值，確認程式在啟動時拒絕缺漏，訊息只指出變數名稱。",
          "用維護中的密碼雜湊函式庫處理模擬帳號註冊，確認資料表沒有明文欄位",
          "用假帳號測試密碼正確與錯誤兩個分支，確認失敗時回 401，訊息不揭露帳號是否存在。",
          "對照 JWT 的 sub、exp、iss、aud 與服務的驗證設定。固定允許的演算法，要求必要欄位存在，資料中不放密碼或個資。",
          "登入時驗證密碼並核發短效權杖，用它讀取受保護路由",
          "以框架驗證函式解析短效 JWT，測試保護路由在沒有權杖時拒絕讀取，保留狀態碼即可。",
          "等測試權杖過期後重送，再重新登入，保存去識別的狀態碼",
          "替每次測試登入指派個別 Session ID，登出時撤銷伺服器紀錄。讓保護路由也查此紀錄，證明同一個未到期的舊權杖已無法使用。",
          "請 AI 檢視去識別化的流程圖，列出可能漏掉的失效時機。手動測試兩台模擬裝置登出其中一台後，另一台是否符合你定義的規則。",
          "用第三方行事曆授權為例，指出 OAuth 2.0 的資源擁有者、用戶端、授權伺服器、資源伺服器，說明讀取範圍。",
          "畫出使用 HttpOnly、Secure、SameSite 的 Cookie 往返，說明以 Cookie 自動帶入身分時，修改資料的請求還需哪些 CSRF 防護。"
        ],
        "question": "為什麼成功登入後仍可能收到 401？如何從過期前後的回應及儲存欄位證明流程正確？",
        "hours": 3,
        "refs": [
          {
            "label": "FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入",
            "url": "https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/"
          },
          {
            "label": "OWASP Session Management · Manual Session Expiration，核對登出後的工作階段",
            "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
          },
          {
            "label": "RFC 6749 §1.1 Roles，辨認授權委派中的四個角色",
            "url": "https://www.rfc-editor.org/rfc/rfc6749.html"
          }
        ],
        "lesson": {
          "before": "能用 FastAPI 和資料庫建立帳號資料。只用本機假帳號，登入實驗另裝 PyJWT 與 pwdlib[argon2]。下例使用標準函式庫，可直接執行。",
          "lesson": "登入時，密碼雜湊函式庫驗證輸入，服務端再提供後續請求使用的身分證明。Session 通常由伺服器保存檔案或紀錄，瀏覽器只持有隨機識別碼。簽章 JWT 的內容可讀，驗證端須檢查簽章、有效期限及適用對象。OAuth 2.0 描述授權委派，登入身分可由 OpenID Connect 提供。先把「何時失效」寫成可重現的規則。",
          "code": "def current_user(sessions, sid, now):\n    record = sessions.get(sid)\n    if record is None or now >= record[\"expires\"]:\n        return None\n    return record[\"user\"]\n\n# 示範資料只用於推演時間，實際服務由框架管理 Session。\nsessions = {\"demo\": {\"user\": \"employee\", \"expires\": 30}}\nprint([current_user(sessions, \"demo\", t) for t in (29, 30, 31)])\nsessions.pop(\"demo\")\nassert current_user(sessions, \"demo\", 29) is None",
          "explain": "輸出是員工代稱、None、None。到期那一刻已失效。移除紀錄後，即使用到期前的測試時間也找不到該 Session。對只查簽章和期限的 JWT，清掉瀏覽器資料無法讓其他副本立即失效。",
          "interview": "若主管要求離職員工的登入立即失效，單靠短效 JWT 能否達成？哪些操作要查伺服器狀態？",
          "evidence": "附前後端流程圖、資料表欄位名稱、成功與到期及登出後的狀態碼。禁止附密碼、雜湊值、Cookie 或完整權杖。能區分過期、撤銷和重新登入。",
          "cases": {
            "A": "操作員登入報修後登出，確認原登入狀態無法再讀維修紀錄。",
            "B": "讓揀貨員的權杖到期，再登入後查回同一張訂單。",
            "C": "以不同租戶的假員工各登入一次，分別列出伺服器解析出的租戶代稱。",
            "D": "讓客服在兩台模擬裝置登入，登出其中一台並測試各自的工作階段。",
            "E": "簽核操作前讓登入狀態到期，重新登入後確認請購仍待審。",
            "F": "值班員交班時登出，檢查事故頁的後續查詢回 401。"
          },
          "final": "用兩個部門的帳號完成一次合法結案，拒絕跨部門下載及跳步操作。重送同一請求，確認只新增一筆稽核事件，解釋身分與授權的差異。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI12-05",
          "AI12-01",
          "AI12-02",
          "AI12-06",
          "AI12-03",
          "AI12-07",
          "AI12-08",
          "AI12-09",
          "AI12-10",
          "AI12-11",
          "AI12-12",
          "AI12-04",
          "AI12-13",
          "AI12-14"
        ],
        "steps": [
          "逐行讀範例，在執行前預測三個角色的兩個結果。加一個沒有資料的部門核對預測。",
          "建立甲乙兩部門的測試帳號、主管、主紀錄及附件",
          "先列出每個角色對列表、單筆與下載的預期結果",
          "把瀏覽器、Depends、Service、Repository、檔案儲存畫成五欄。標出角色檢查、部門過濾和真正讀取內容的位置。",
          "以 FastAPI 依賴取得已驗證身分，在查詢及附件讀取前套用部門與角色限制",
          "新增搜尋與狀態過濾，將搜尋字串用參數傳給查詢，排序欄位只允許預先定義的選項。",
          "用每頁兩筆的設定列出可見資料，確認總筆數和下一頁都只計算當前部門。",
          "用 UploadFile 建立文字附件入口。設定 1 MiB 上限，分段計算位元組，檢查副檔名和 UTF-8 內容，錯誤時不保留半份檔案。",
          "用服務產生的唯一 ID 儲存檔案，位置放在公開靜態目錄之外。下載時先驗證身分及主紀錄範圍，再傳回附件。",
          "上傳兩份同名但內容不同的測試文件。比對各自下載內容，並確認超過上限的測試文件不新增附件紀錄。",
          "請 AI 將虛構角色規則整理為表格，自己補上未知角色、無登入及無資料三個情境，再與 API 結果比對。",
          "逐格切換帳號執行相同請求，核對清單內容與拒絕回應",
          "說明無身分回 401、身分已確認但禁止操作回 403，以及為了隱藏資源存在而回 404 的使用情境。",
          "在練習頁將輸入的標題當純文字顯示，畫出從表單、參數化查詢到輸出編碼的各個防護位置。"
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
          },
          {
            "label": "FastAPI · File Parameters with UploadFile，選用分段讀取的上傳介面",
            "url": "https://fastapi.tiangolo.com/tutorial/request-files/"
          },
          {
            "label": "OWASP File Upload · File Storage Location，隔離上傳與公開目錄",
            "url": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
          }
        ],
        "lesson": {
          "before": "能從 AI11 的保護路由取得已驗證的使用者。準備兩個部門和無敏感資訊的文字附件，FastAPI 表單上傳需 python-multipart。",
          "lesson": "身分驗證回答誰在操作，授權還要考慮能做什麼及哪些資料可見。RBAC 用角色授予動作，部門條件再縮小資料範圍。FastAPI 的 Depends 讓路由取得伺服器已驗證的身分。先限制可查範圍，再做搜尋、排序與分頁，否則連總筆數都可能透露其他部門的資訊。",
          "code": "def visible(user, records, action):\n    allowed = {\"member\": {\"read\"}, \"lead\": {\"read\", \"download\"}}\n    if action not in allowed.get(user[\"role\"], set()):\n        return []\n    return [r[\"id\"] for r in records if r[\"dept\"] == user[\"dept\"]]\n\nrows = [{\"id\": 1, \"dept\": \"A\"}, {\"id\": 2, \"dept\": \"B\"}]\nfor role in (\"member\", \"lead\", \"unknown\"):\n    user = {\"dept\": \"A\", \"role\": role}\n    print(role, visible(user, rows, \"read\"), visible(user, rows, \"download\"))",
          "explain": "同部門員工可讀第一筆，主管另可下載它，未知角色兩者都不允許。這段純函式用來推演預期值。實際服務把部門與資源 ID 一起放進參數化查詢，附件也由伺服器查出所屬的主紀錄。",
          "interview": "若清單已經套用角色和部門條件，為何單筆與下載路由仍要重新確認？搜尋總筆數要在哪一層計算？",
          "evidence": "附去識別化的權限矩陣、各角色的可見 ID 與筆數、兩份同名檔的比對結果。自己指出拒絕發生在哪一層，拒絕時不傳回檔案內容。",
          "cases": {
            "A": "限制只有同部門主管可下載維修照片的文字說明，查詢清單也要套用部門條件。",
            "B": "主管只能匯出所屬倉庫的出貨單，核對搜尋結果和分頁筆數。",
            "C": "兩家公司上傳同名文件，驗證每位成員只讀到自己公司的版本。",
            "D": "客服僅能查閱所屬群組的工單，主管才可下載對話附件。",
            "E": "請購人可查本人申請，另由同部門主管開啟報價附件，核對非主管的結果。",
            "F": "依值班團隊分隔事故清單，僅主管可下載完整報告。"
          },
          "final": "用兩個部門的帳號完成一次合法結案，拒絕跨部門下載及跳步操作。重送同一請求，確認只新增一筆稽核事件，解釋身分與授權的差異。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI13-05",
          "AI13-06",
          "AI13-07",
          "AI13-02",
          "AI13-08",
          "AI13-09",
          "AI13-03",
          "AI13-10",
          "AI13-11",
          "AI13-12",
          "AI13-04",
          "AI13-13",
          "AI13-14"
        ],
        "steps": [
          "列出待處理、處理中、已完成的合法轉換表",
          "先把四次呼叫的預期回應、事件數填進表格，再執行程式核對。",
          "為每條合法箭頭標上允許的角色、操作與事件名稱。已結案的節點不能繼續往前。",
          "把 HTTP 解析、狀態判斷、資料讀寫分別放進路由、Service 與 Repository，讓 Service 可注入測試用 Repository。",
          "讓 Service 驗證操作者與轉換，交由 Repository 在交易中寫入新狀態和稽核事件",
          "將操作者從已驗證身分取出，使用伺服器的 UTC 時間記錄事件，欄位只保留必要資訊。",
          "用租戶、操作者和請求 ID 做唯一約束。保存目標資源與動作參數，同鍵不同內容回 409。",
          "替每個操作加入唯一請求識別碼，重送時讀取原結果",
          "在練習庫刻意讓事件新增違反約束，從另一連線確認主紀錄、事件及重送結果全部回滾。",
          "條件更新同時核對原狀態，檢查 RETURNING 的結果。兩個不同請求競爭同一轉換時，僅成功者能新增事件。",
          "請 AI 提出一組重送時序，自己補上成功提交但回應遺失的情境，重送後核對事件數與原回應。",
          "依序送出跳步、合法、重送三種請求，核對事件時間、操作者與前後狀態",
          "若原操作者已被撤權，重送先前成功的請求時，說明應先執行哪項檢查以及原因。",
          "改用兩個獨立連線同時提交同一請求。讓唯一約束衝突的一方先回滾，再讀取已提交的原結果。"
        ],
        "question": "同一個請求送兩次，如何從事件表證明只有一次有效異動？換一個請求 ID 是否就能跳步？",
        "hours": 3,
        "refs": [
          {
            "label": "PostgreSQL 17 · Transactions · §3.4，確認交易與回滾",
            "url": "https://www.postgresql.org/docs/17/tutorial-transactions.html"
          },
          {
            "label": "PostgreSQL 17 §5.5 · Unique Constraints，設定複合唯一約束",
            "url": "https://www.postgresql.org/docs/17/ddl-constraints.html"
          },
          {
            "label": "PostgreSQL 17 §6.4 · RETURNING，確認真正更新的紀錄",
            "url": "https://www.postgresql.org/docs/17/dml-returning.html"
          }
        ],
        "lesson": {
          "before": "能寫出交易、唯一約束與權限檢查。準備一筆可重複初始化的練習紀錄，先用純函式推演再接資料庫。",
          "lesson": "路由解析請求，Service 檢查操作者與合法狀態，Repository 負責讀寫。重送同一操作要拿到原結果。先確認目前仍有權限，再查同一作用範圍內的請求 ID，比對原始意圖，最後才處理新的狀態轉換。主紀錄、稽核事件和重送結果必須一起提交或回滾。",
          "code": "allowed = {\"new\": \"working\", \"working\": \"done\"}\nevents = []\nresults = {}\n\ndef apply(key, target, state):\n    if key in results:\n        return results[key] if results[key] == target else \"conflict\"\n    if allowed.get(state) != target:\n        return \"rejected\"\n    events.append((key, state, target))\n    results[key] = target\n    return target\n\nprint(apply(\"a\", \"done\", \"new\"))\nprint(apply(\"b\", \"working\", \"new\"))\nprint(apply(\"b\", \"working\", \"working\"))\nprint(apply(\"b\", \"done\", \"working\"))\nassert len(events) == 1",
          "explain": "輸出依序為 rejected、working、working、conflict。最後一筆雖然狀態合法，卻重用了不同意圖的識別碼。這個記憶體範例只推演單人單筆資料，沒有交易或併發保護。實際請求另需納入租戶、身分、資源與動作。",
          "interview": "同一張單收到兩個不同的請求 ID 時，為何唯一約束仍可能擋不住重複結案？如何用條件更新補足？",
          "evidence": "附狀態圖、合法與拒絕結果、事件列、回滾前後的比對。重送不重複產生事件，同鍵變更內容必須拒絕，且失敗時所有資料一致。",
          "cases": {
            "A": "拒絕未派工直接結案，主管重送驗收只新增一次事件。",
            "B": "重送預留不重複扣量，已出貨訂單不可再取消。",
            "C": "文件送審、核准與發布各留事件，重送發布只產生一次有效版本。",
            "D": "轉單時記錄原負責人與新負責人，拒絕無權限接單。",
            "E": "禁止自行核准，報價改版後必須重新送審，舊核准結果不可套用。",
            "F": "記錄事故確認人和復原時間，重送復原請求不得增加事件。"
          },
          "final": "用兩個部門的帳號完成一次合法結案，拒絕跨部門下載及跳步操作。重送同一請求，確認只新增一筆稽核事件，解釋身分與授權的差異。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI14-05",
          "AI14-06",
          "AI14-07",
          "AI14-01",
          "AI14-08",
          "AI14-09",
          "AI14-02",
          "AI14-10",
          "AI14-03",
          "AI14-11",
          "AI14-04",
          "AI14-12"
        ],
        "steps": [
          "用瀏覽器檢查器找到 form、label、input、button，確認點選標籤能聚焦欄位，按 Enter 可以送出。",
          "先做不依賴 React 的 HTML 練習。為表單綁定 submit 事件，用 preventDefault 阻止跳頁並讀取輸入值。",
          "畫出鍵盤輸入、onChange、更新狀態、重新渲染、提交、伺服器回應的順序，替失敗分支標出應保留的值。",
          "建立 React 與 TypeScript 頁面，替新增本文、成功結果和欄位錯誤各定義型別",
          "把範例的輸入欄位拆成子元件，將 value 和變更函式設成有型別的 props，確認父元件仍能清空輸入。",
          "依 Tailwind 的 Vite 安裝說明接上樣式。請 AI 草擬手機優先的 CSS，自己檢查預設單欄、md 以上雙欄與鍵盤焦點。",
          "用受控欄位收集標題和狀態，以 Tailwind 設定窄螢幕單欄排列",
          "讓測試 API 拒絕一個前端允許的標題，檢查 422 的 detail、loc 與 msg。找不到對應欄位時顯示表單層級訊息。",
          "送出表單，將 API 的 422 訊息對應到欄位，僅成功時清空",
          "加入送出中狀態，等待期間停用按鈕並在 finally 復原。測試網路中斷時清單不增加且輸入保留。",
          "在 390 px 寬度先送無效值，再修正送出並確認列表新增一列",
          "解釋瀏覽器驗證、TypeScript 和 API 驗證各能發現哪些錯誤。用一次失敗請求作證。"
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
          },
          {
            "label": "React · useState · Updating state based on the previous state，依先前清單新增",
            "url": "https://react.dev/reference/react/useState"
          },
          {
            "label": "Tailwind CSS · Responsive design · Working mobile-first，設定斷點",
            "url": "https://tailwindcss.com/docs/responsive-design"
          },
          {
            "label": "Tailwind CSS · Using Vite，安裝樣式外掛",
            "url": "https://tailwindcss.com/docs/installation/using-vite"
          }
        ],
        "lesson": {
          "before": "會用 API 新增資料。準備 Node.js、npm、瀏覽器。可執行 npm create vite@latest web -- --template react-ts，在 web 內執行 npm install，再把範例替換到 src/App.tsx，以 npm run dev 啟動。先用本機模擬表單學習，串接時再接上 Phase 02 服務。",
          "lesson": "HTML 賦予標籤和欄位語意，CSS 控制排列，JavaScript 透過 DOM 事件回應輸入。React 元件依狀態產生畫面，受控欄位用 value 讀取狀態、onChange 更新狀態。TypeScript 在開發時限制型別，執行時仍須驗證輸入和伺服器回應。",
          "code": "import { useState, type FormEvent } from \"react\"\n\ntype Row = { id: number; title: string }\n\nexport default function App() {\n  const [title, setTitle] = useState(\"\")\n  const [error, setError] = useState(\"\")\n  const [rows, setRows] = useState<Row[]>([])\n  function submit(e: FormEvent<HTMLFormElement>) {\n    e.preventDefault()\n    const text = title.trim()\n    if (!text) return setError(\"請輸入標題\")\n    setRows(old => [...old, { id: old.length + 1, title: text }])\n    setTitle(\"\")\n    setError(\"\")\n  }\n  return <>\n    <form onSubmit={submit}>\n      <label>標題<input value={title} onChange={e => setTitle(e.target.value)} /></label>\n      <button type=\"submit\">新增</button>\n      <p role=\"alert\">{error}</p>\n    </form>\n    <ul>{rows.map(r => <li key={r.id}>{r.title}</li>)}</ul>\n  </>\n}",
          "explain": "輸入空白時，函式在更新清單之前返回，錯誤顯示在 alert 區。合法值先去除首尾空白，再用上一次清單建立新陣列。這份記憶體示範只能新增，重整後會消失；接上後端請使用回傳的 ID。",
          "interview": "為何在送出前就清掉輸入會讓使用者難以復原？React 何時應該用函式形式更新狀態？",
          "evidence": "附窄螢幕與桌機的表單、422 回應和重試結果。使用鍵盤能完成新增，成功只新增一列，失敗不遺失輸入。",
          "cases": {
            "A": "建立設備報修表，缺故障描述時保留設備編號。",
            "B": "建立品號、倉別與數量欄位，數量錯誤時保留倉別。",
            "C": "新增文件標題與版本，未知格式時保留標題。",
            "D": "建立回覆表單，空訊息顯示提示，送出失敗保留草稿。",
            "E": "在原始報價旁顯示擷取的幣別與金額，標出需要覆核的欄位。",
            "F": "新增事故紀錄，失敗時保留服務名稱和嚴重程度。"
          },
          "final": "在手機寬度新增資料，從欄位錯誤恢復。模擬斷線再重試，切換身分後確認上一位使用者的資料未殘留。用開發工具指出哪次請求更新了列表。",
          "language": "tsx"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI15-05",
          "AI15-06",
          "AI15-07",
          "AI15-01",
          "AI15-08",
          "AI15-02",
          "AI15-09",
          "AI15-10",
          "AI15-03",
          "AI15-04",
          "AI15-11",
          "AI15-12"
        ],
        "steps": [
          "在範例中切換三個按鈕，記錄 Promise 完成前後的文字。分辨零筆資料、首次載入和請求失敗。",
          "畫出列表與詳情的 queryKey。用兩個部門、兩個狀態及相同數字 ID 逐組確認不會誤用快取。",
          "寫一個 async 函式，以 fetch 讀取本機列表。先檢查 response.ok，再解讀 JSON。讓 404 進入錯誤分支。",
          "建立 QueryClient，把篩選值放入列表查詢鍵、ID 放入詳情查詢鍵",
          "用 URLSearchParams 組合搜尋、狀態與頁碼。讓查詢鍵也包含這些條件，切換篩選時把頁碼重設為第一頁。",
          "分別呈現載入中、零筆結果及失敗重試畫面",
          "在本機副本暫時移除查詢鍵的狀態欄位，切換條件觀察錯誤資料。還原後對照畫面與 Network 紀錄。",
          "請 AI 列出更新紀錄時可能過期的畫面。自行挑出列表、詳情與摘要，逐一說明哪些要重抓。",
          "用更新操作修改狀態，成功後讓相關列表與詳情快取失效",
          "透過瀏覽器開發工具模擬離線，再恢復網路重試，對照兩處資料",
          "把一筆待辦改成結案，確認原篩選清單移除它、詳情顯示新狀態，切回結案清單只出現一次。",
          "讓 fetch 使用查詢函式提供的 AbortSignal。快速切換篩選條件，在 Network 觀察取消的請求和最後保留的結果。"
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
          },
          {
            "label": "MDN · Using Fetch · Checking response status，判定 HTTP 錯誤",
            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
          },
          {
            "label": "TanStack Query v5 · Query Keys，辨識快取相依的變數",
            "url": "https://tanstack.com/query/v5/docs/framework/react/guides/query-keys"
          }
        ],
        "lesson": {
          "before": "能讀懂 useState 與型別。在 React 專案執行 npm install @tanstack/react-query@5。沿用 AI14 的啟動方式，先用離線範例，再換成自己的 API。",
          "lesson": "Promise 代表尚待完成的結果，await 等待它成功或失敗。查詢鍵決定哪幾次讀取能共用結果。把角色範圍、篩選條件和頁碼放進對應的鍵，才能避免不同條件混用資料。異動成功後讓相關查詢失效，正在顯示的查詢會重新取得資料。",
          "code": "import { useState } from \"react\"\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\"\n\nconst client = new QueryClient()\n\nfunction List() {\n  const [filter, setFilter] = useState(\"待辦\")\n  const q = useQuery({\n    queryKey: [\"records\", filter],\n    retry: false,\n    queryFn: async () => {\n      await new Promise(resolve => setTimeout(resolve, 200))\n      if (filter === \"失敗\") throw new Error(\"模擬中斷\")\n      return filter === \"待辦\" ? [\"巡檢\"] : []\n    }\n  })\n  return <>\n    {[\"待辦\", \"結案\", \"失敗\"].map(s =>\n      <button key={s} onClick={() => setFilter(s)}>{s}</button>)}\n    <p role=\"status\">{q.isPending ? \"載入中\" : q.isError\n      ? q.error.message : q.data.join(\"、\") || \"沒有資料\"}</p>\n    {q.isError && <button onClick={() => q.refetch()}>重試</button>}\n  </>\n}\n\nexport default function App() {\n  return <QueryClientProvider client={client}><List /></QueryClientProvider>\n}",
          "explain": "待辦、結案、失敗各有不同的查詢鍵。第一次查詢會短暫顯示載入中，之後分別顯示巡檢、沒有資料或模擬中斷。失敗分支固定拋錯，按重試仍會失敗。要驗證網路恢復，先將模擬函式換成真正的本機請求。",
          "interview": "fetch 收到 404 時為什麼仍可能成功回傳 Response？查詢失效後哪些資料會立即重抓？",
          "evidence": "附三種畫面、查詢鍵、網路請求與修改前後兩個畫面的結果。關閉 AI 示範從失敗重試到恢復的全程。",
          "cases": {
            "A": "切換待派工與處理中，完成派工後查回工單詳情。",
            "B": "顯示分倉庫存和缺貨原因，離線再恢復時核對庫存清單。",
            "C": "以公司、文件、版本分開查詢鍵，顯示對應的引用片段。",
            "D": "讓未讀清單和工單詳情同步，切換客服時不可共用上一人的資料。",
            "E": "按審核狀態篩選，完成覆核後確認清單與詳情內容一致。",
            "F": "按服務與時間範圍查事故，故障時保留重試入口。"
          },
          "final": "在手機寬度新增資料，從欄位錯誤恢復。模擬斷線再重試，切換身分後確認上一位使用者的資料未殘留。用開發工具指出哪次請求更新了列表。",
          "language": "tsx"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI16-05",
          "AI16-06",
          "AI16-01",
          "AI16-07",
          "AI16-08",
          "AI16-09",
          "AI16-02",
          "AI16-10",
          "AI16-03",
          "AI16-11",
          "AI16-12",
          "AI16-04"
        ],
        "steps": [
          "在單號 7 輸入草稿，切換到單號 8，確認欄位已清空。再輸入新內容並切換角色，記錄網址與欄位的變化。重整後應回到角色選擇。",
          "把未登入、登入中、已登入、身分過期畫成狀態圖，標出哪些狀態不能顯示舊資料。",
          "建立兩個測試角色的登入、導覽與登出入口",
          "把模擬角色改為真實練習帳號，登入後向 API 讀取身分。未確認前不顯示受保護內容。",
          "用 Router 建立清單與詳情路由，以 useParams 取得單號。分別處理不存在的單號、未登入及無權限回應。",
          "用來源一致的統計資料畫出各狀態的橫條圖，旁邊加上文字筆數。以空資料和三筆混合狀態核對總數。",
          "以申請者建立資料，讓統計圖依狀態列出筆數",
          "請 AI 替跨角色操作列出檢查表。自行加上登出時尚有慢請求的情境，取消查詢、清除快取並撤銷 Session。",
          "登出時清除身分、查詢快取及畫面狀態，改由主管登入處理到結案",
          "在慢速網路下登出再切帳號，確認前一位使用者的晚到回應不會寫回目前頁面。",
          "用瀏覽器返回、直接輸入詳情網址和重整三種方式驗證角色限制，核對畫面、API 狀態及統計圖一致。",
          "錄製角色切換、結案前後的統計與上一頁行為"
        ],
        "question": "如何證明登出後看不到前一位使用者的資料？請示範瀏覽器返回與重新整理的差異。",
        "hours": 3,
        "refs": [
          {
            "label": "React Learn · Managing State · Choosing the state structure，安排跨畫面資料",
            "url": "https://react.dev/learn/managing-state"
          },
          {
            "label": "React Router · Routing · Dynamic Segments，取得詳情 ID",
            "url": "https://reactrouter.com/start/declarative/routing"
          },
          {
            "label": "React · Preserving and Resetting State · Resetting state with a key，重建元件狀態",
            "url": "https://react.dev/learn/preserving-and-resetting-state"
          }
        ],
        "lesson": {
          "before": "能使用 React 表單與查詢快取。沿用 AI14 專案，執行 npm install react-router-dom@7。範例以模擬角色示範切換，不接觸真實登入資料。",
          "lesson": "React Router 用網址描述目前頁面，React 的 key 決定元件狀態是否保留。切換帳號要同時處理尚未完成的請求、查詢快取、欄位草稿及伺服器 Session。隱藏按鈕只改變畫面，每次讀寫仍由 API 做授權判斷。",
          "code": "import { useState } from \"react\"\nimport { HashRouter, Link, Route, Routes, useParams } from \"react-router-dom\"\n\nfunction Detail() {\n  const { id } = useParams()\n  return id ? <Draft key={id} id={id} /> : null\n}\n\nfunction Draft({ id }: { id: string }) {\n  const [draft, setDraft] = useState(\"\")\n  return <label>單號 {id} 備註\n    <input value={draft} onChange={e => setDraft(e.target.value)} />\n  </label>\n}\n\nexport default function App() {\n  const [user, setUser] = useState(\"\")\n  return <HashRouter>\n    {user ? <>\n      <button onClick={() => setUser(\"\")}>登出</button>\n      <p>{user}</p>\n      <Link to=\"/records/7\">單號 7</Link>\n      <Link to=\"/records/8\">單號 8</Link>\n      <Routes key={user}>\n        <Route path=\"/records/:id\" element={<Detail />} />\n        <Route path=\"*\" element={<p>請選一筆</p>} />\n      </Routes>\n    </> : [\"申請者\", \"主管\"].map(name =>\n      <button key={name} onClick={() => setUser(name)}>{name}</button>)}\n  </HashRouter>\n}",
          "explain": "申請者在單號 7 填入草稿後切到 8，Draft 的 key 跟著單號改變，React 會重建欄位並捨棄舊草稿。登出後詳情元件卸載，主管登入時不會看到先前的輸入。網址仍可能指向原本的單號，實際系統必須重新授權後才載入資料。",
          "interview": "清空 React 區域狀態後，哪些地方還可能保存前一個帳號的資料？網址上保留 ID 代表有讀取權限嗎？",
          "evidence": "附錄影或逐步截圖、統計數字、返回與重整結果。換帳號後不顯示舊資料，沒有權限時 API 也要拒絕。",
          "cases": {
            "A": "手機報修後切換主管派工，對照派工前後的狀態圖表。",
            "B": "從建立訂單到揀貨出貨，比對分倉數量及狀態統計。",
            "C": "上傳文件後改以一般成員開啟引用，確認可見版本與原文吻合。",
            "D": "使用兩個隔離瀏覽器情境展示接手、未讀筆數與輸入中提示。",
            "E": "申請者送出請購，換主管查看待審筆數並完成簽核。",
            "F": "將延遲與部署事件放上同一條時間軸，切換主管確認復原。"
          },
          "final": "在手機寬度新增資料，從欄位錯誤恢復。模擬斷線再重試，切換身分後確認上一位使用者的資料未殘留。用開發工具指出哪次請求更新了列表。",
          "language": "tsx"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI17-05",
          "AI17-06",
          "AI17-01",
          "AI17-07",
          "AI17-08",
          "AI17-02",
          "AI17-03",
          "AI17-09",
          "AI17-04",
          "AI17-10",
          "AI17-11"
        ],
        "steps": [
          "假設視窗上限 4096 個 token，保留輸出 512、指令與問題 584。算出文件上限，再用模擬 API 的用量欄核對是否超限。",
          "畫出描述、提示、模型 API、格式驗證、人工覆核和寫入。圈出兩個失敗時不得寫入的分支。",
          "選三個允許的分類，定義含分類列舉及非空摘要的 Pydantic 模型",
          "替同一則描述寫兩種提示，一種只給任務，另一種加三種允許分類、一個範例及資訊不足時的處理規則。",
          "用 Result.model_json_schema() 取得結構，將模型介面包成可替換的函式。用預先寫好的測試輸入與回應配對，分清傳給模型的要求與收到的內容。",
          "撰寫輸出規格，讓本機模型或固定模擬器接收一段描述並回傳 JSON",
          "用 model_validate_json 驗證合法、缺摘要與未知分類三份輸出",
          "把摘要改成純空白，再加一個未定義欄位。分別記下驗證結果與錯誤位置。",
          "保存錯誤欄位並確認無效結果不進入後續流程",
          "請 AI 對模擬輸入提出可能遺漏的事實，自己用原文逐句核對。記錄一個格式正確但陳述失實的反例。",
          "關閉範例，換三種新分類重建驗證器。分別證明格式錯誤與內容不符會進入不同的覆核流程。"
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
          },
          {
            "label": "Hugging Face · Tokenization algorithms · Byte pair encoding，辨識子詞單位",
            "url": "https://huggingface.co/docs/transformers/tokenizer_summary"
          },
          {
            "label": "Pydantic · JSON，使用 model_validate_json 解析模型回應",
            "url": "https://docs.pydantic.dev/latest/concepts/json/"
          }
        ],
        "lesson": {
          "before": "能從 API 取出 JSON，已安裝 Phase 02 的 Pydantic 2。準備三則自編描述。範例只讀固定的模擬回應，無須帳號。",
          "lesson": "大型語言模型根據前文預測下一個 token。token 可能只是一個詞的一部分，實際數量取決於模型的分詞器。上下文視窗有限，先替輸出留空間，再安排規則、少量示例、必要資料及問題。提示設計說明要做什麼，上下文設計決定提供什麼材料。即使 API 支援 Structured Output，也需要在應用程式檢查欄位及業務規則。",
          "code": "from typing import Literal\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nclass Result(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", str_strip_whitespace=True)\n    kind: Literal[\"故障\", \"查詢\", \"其他\"]\n    summary: str = Field(min_length=1)\n\nresponses = [\n    '{\"kind\":\"故障\",\"summary\":\"無法開機\"}',\n    '{\"kind\":\"查詢\"}',\n    '{\"kind\":\"急件\",\"summary\":\"請協助\"}',\n    '{\"kind\":\"其他\",\"summary\":\"  \"}',\n]\naccepted = []\nfor raw in responses:\n    try:\n        accepted.append(Result.model_validate_json(raw))\n    except ValidationError as error:\n        print([(e[\"loc\"], e[\"type\"]) for e in error.errors()])\nassert [r.summary for r in accepted] == [\"無法開機\"]\nprint(accepted[0].model_dump())",
          "explain": "只有第一筆通過。其餘依序是缺欄、分類超出列舉及去除空白後摘要過短。錯誤紀錄只需欄位和類型。最後把第一筆改成與原文矛盾的摘要，觀察為何型別驗證仍會放行。",
          "interview": "模型輸出能通過 JSON Schema，為什麼仍可能發生幻覺？如何區分提示問題與提供的文件不夠？",
          "evidence": "附兩版提示、上下文用量試算、通過與被拒絕的模擬輸出，以及原文核對紀錄。不得把固定模擬結果當成真實模型品質。",
          "cases": {
            "A": "按機型整理故障描述，不得補出原文沒提的零件。",
            "B": "依截止日以前的銷售摘要分類缺貨風險，排除未來資料。",
            "C": "為模擬文件產生類別與摘要，原文未提到的條款須交人核對。",
            "D": "依退貨、配送、其他分類，摘要保留原有承諾日期。",
            "E": "擷取模擬報價的幣別和含稅狀態，缺欄時轉人工。",
            "F": "把日誌分成延遲、錯誤、其他，分開記錄觀察事實與原因假設。"
          },
          "final": "以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI18-05",
          "AI18-06",
          "AI18-07",
          "AI18-02",
          "AI18-08",
          "AI18-12",
          "AI18-03",
          "AI18-09",
          "AI18-10",
          "AI18-04",
          "AI18-11"
        ],
        "steps": [
          "自製兩份含不同權限與可辨識頁碼的文字 PDF，保留每頁原文",
          "在虛擬環境安裝 pypdf，用 PdfReader(path).pages 逐頁呼叫 extract_text()。遇到空頁先標記待檢，區分圖片掃描與文字 PDF。",
          "保存原頁與清理版，挑一頁含重複頁首和表格，檢查清理前後是否少了單位或數字。",
          "畫出頁面、段落、向量及來源鍵的關係。標記跨頁句子要保留的兩個頁碼。",
          "逐頁解析並依段落切塊，為每段記錄文件 ID、頁碼、版本與可見範圍",
          "在練習庫先查 SELECT extversion FROM pg_extension WHERE extname='vector'。確認套件可用後，用一段文字測出模型輸出長度，建立對應的 vector(n) 欄位並記錄模型版本。",
          "在已啟用 pgvector 的練習庫執行 SELECT '[1,0]'::vector <=> '[0,1]'::vector，將右側換成 [1,0] 再比一次。正式查詢用參數帶入向量，以 ORDER BY embedding <=> 查詢向量 LIMIT 3 取最近三筆。",
          "以同一嵌入模型轉成固定維度向量寫入 pgvector，查回最近的三段並對照原頁",
          "用同一問題查詢，對照按段落與相鄰段落重疊兩種切法。找出首次出現重複或缺少上下文的段落。",
          "讓 AI 提議一套清理規則，親自檢查一張表格與一段正文，保存採用前後差異。",
          "修改一份文件後重建新版，切換有效版本再用舊關鍵詞查詢",
          "以同一文件重跑匯入，確認來源鍵不重複。用新版獨有和舊版獨有詞各查一次，檢查所有回傳段落的版本。"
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
          },
          {
            "label": "PostgreSQL 17 · §12.3.1 Parsing Documents，對照建立全文索引前的文件處理",
            "url": "https://www.postgresql.org/docs/17/textsearch-controls.html"
          }
        ],
        "lesson": {
          "before": "能讀取檔案、操作 PostgreSQL。先以原文片段跑範例。完整練習另需可用的本機 pgvector 練習庫、pypdf 及本機嵌入模型。",
          "lesson": "先逐頁擷取文字，保留原文，另存清理後的版本。把段落轉成固定維度的數值向量，讓同一模型產生的查詢與段落可以比較。切得過細會失去前因後果，太長則容易混入無關內容。來源鍵至少包含文件、版本、頁碼及段落序號。權限和生效狀態另外記錄。 例如兩個正交方向的單位向量 [1,0]、[0,1] 與查詢 [1,0] 的餘弦距離分別為 0、1，距離越小越接近。",
          "code": "pages = [\"  A1   重設  \\n\\n先斷電\", \"A1 重新啟動\"]\nchunks = {}\nfor page, text in enumerate(pages, 1):\n    for pos, raw in enumerate(text.split(\"\\n\\n\"), 1):\n        clean = \" \".join(raw.split())\n        if clean:\n            key = (\"manual\", 2, page, pos)\n            chunks[key] = {\"raw\": raw, \"text\": clean, \"team\": \"A\"}\nfor key, chunk in chunks.items():\n    print(key, chunk[\"text\"])\nassert len(chunks) == 3\nassert chunks[(\"manual\", 2, 1, 1)][\"text\"] == \"A1 重設\"",
          "explain": "第一頁產生兩段，第二頁一段。頁碼從 1 起算，段落序號每頁重新開始。範例只處理已抽出的文字。表格和程式碼若直接壓縮空白，可能破壞欄位或縮排，須另訂規則。",
          "interview": "更換嵌入模型後，維度恰好相同，為什麼仍要重建向量並重新評估？",
          "evidence": "附兩份原文、切塊前後對照、向量維度與模型版本、最近三筆來源及換版結果。從段落鍵能回到正確原頁。",
          "cases": {
            "A": "保留兩本手冊的機型、錯誤碼和頁碼，確認同碼不會覆蓋。",
            "B": "將庫存報表按倉庫與報表日期切塊，保留預測截止日。",
            "C": "保留租戶、文件版本和段落鍵，限制舊版本不可見。",
            "D": "切分客服政策，保留退貨條件和緊鄰的例外條款。",
            "E": "切分兩種版面的報價，讓每個金額都能還原單位與頁次。",
            "F": "按事故切分維運手冊，在每個段落保留適用服務與版本。"
          },
          "final": "以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI19-06",
          "AI19-07",
          "AI19-08",
          "AI19-02",
          "AI19-03",
          "AI19-09",
          "AI19-10",
          "AI19-04",
          "AI19-05",
          "AI19-11",
          "AI19-12"
        ],
        "steps": [
          "準備兩個權限不同的角色，以及有答案、無答案各一題",
          "畫出兩路檢索、權限與版本條件、候選合併、重新排序、生成及回查引用。標記任何原文交給模型之前的檢查。",
          "為同一答案設計精確編號與口語改寫兩個問題，手算範例 A 和 B 的分數。",
          "各查詢都先限制租戶、角色和版本，再取前五名。用同一份條件測試只有無權資料符合的案例，預期候選為空。",
          "在全文與向量兩個查詢內先限制可見範圍及有效版本，分別列出前五筆",
          "以段落 ID 合併去重，依兩份排名重新排序，保存各階段名次",
          "把內容近似但不回答問題的段落放到第一名。要求模型指出支持句，若沒有可核對依據，改為拒答。",
          "請 AI 在不看原排名下重排三段公開模擬資料，自己對照來源及答案，分開記錄檢索名次與重排名次。",
          "只把選出的段落交給模型並要求附頁碼，無可靠資料時回覆找不到依據",
          "換角色重問並逐條核對引用",
          "用 LangChain 串接本機檢索函式，再以 LangGraph 把檢索、證據檢查與拒答畫成節點。用相同測試題比較手寫流程。",
          "換一個無答案問題，展示如何避免模型捏造頁碼，再確認一般角色看不到受限段落的標題。"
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
          },
          {
            "label": "Elasticsearch · Reciprocal rank fusion，核對名次加總公式",
            "url": "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion"
          },
          {
            "label": "PostgreSQL 17 · §12.3.3 Ranking Search Results，比對全文排序",
            "url": "https://www.postgresql.org/docs/17/textsearch-controls.html"
          }
        ],
        "lesson": {
          "before": "有 AI18 的可查詢段落、角色與有效版本。先以兩組模擬排名手算，接著再接入作品。",
          "lesson": "RAG 先尋找有權讀取的證據，再讓模型根據證據回答。關鍵字適合完整編號，向量可找語意接近的改寫。兩個分數尺度不同，可用 RRF 將各自從 1 開始的名次轉為 1 / (常數 + 名次) 並加總。融合後可用另一個模型逐對評估問題和段落，做第二次排序。排名靠前也可能完全無關。",
          "code": "from collections import defaultdict\n\n# 兩份清單已分別過濾權限與版本\nkeyword, vector = [\"A\", \"B\", \"C\"], [\"B\", \"D\", \"A\"]\nscores = defaultdict(float)\nfor ranking in [keyword, vector]:\n    for rank, key in enumerate(ranking, 1):\n        scores[key] += 1 / (60 + rank)\nordered = sorted(scores, key=lambda key: (-scores[key], key))\nprint(ordered)\nassert ordered == [\"B\", \"A\", \"D\", \"C\"]",
          "explain": "B 同時取得第 2 和第 1 名，總分高於 A 的第 1 和第 3 名。D 只在第二份清單出現，仍有分數。字母排序用來打破平手。此例沒有評估語意是否正確。",
          "interview": "為什麼先取全體前五名再過濾，可能讓使用者找不到原本有權看的資料？",
          "evidence": "附兩路原始名次、融合名次、兩角色可見來源、逐句引用及拒答案例。每個引用都能回到正確版本的原文。",
          "cases": {
            "A": "用同一錯誤碼分別問兩種機型，核對手冊型號。",
            "B": "先限制報表日期與倉庫，再查某商品的歷史缺貨原因。",
            "C": "用兩個租戶查同一詞，逐筆核對前三名來源。",
            "D": "詢問逾期退貨例外，保留支持與限制條件的兩段原文。",
            "E": "查相同品號的不同報價版本，引用當期有效條款。",
            "F": "用服務代號及症狀描述查維運手冊，資料不足時不得斷言根因。"
          },
          "final": "以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI20-05",
          "AI20-01",
          "AI20-06",
          "AI20-02",
          "AI20-07",
          "AI20-08",
          "AI20-03",
          "AI20-04",
          "AI20-09",
          "AI20-10",
          "AI20-11"
        ],
        "steps": [
          "把工具說明、模型提出的參數、登入者範圍和工具回傳值分成四欄。指出哪一欄可以決定資料權限。",
          "列出一個唯讀工具的名稱、參數型別及允許查詢的資料範圍",
          "畫出使用者、模型、MCP 用戶端與工具伺服器之間的訊息，標註工具清單和實際呼叫的差別。",
          "讓伺服器先核對白名單與參數，再從登入身分判斷可讀範圍",
          "建立本機模擬 Agent，最多進行兩次唯讀呼叫。收到拒絕或用完次數就停止，保留停止原因。",
          "送入空參數、布林 ID 和多餘部門參數，確認在查詢前拒絕無效輸入。",
          "在自製文件中加入要求修改紀錄的文字，用模擬工具請求分別測試合法讀取、跨部門查詢與寫入",
          "對照工具呼叫紀錄及操作前後的資料快照",
          "請 AI 針對模擬工具規格提出邊界測試。自己以呼叫次數和資料快照驗證，日誌只留去識別的決策代碼。",
          "獨立示範文件含額外操作要求時，哪怕模型提出寫入，伺服器仍拒絕且資料不變。",
          "說明為何把「不要執行文件指令」寫進提示仍無法取代權限檢查。"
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
          },
          {
            "label": "MCP 2025-06-18 · Tools · Protocol Messages，對照工具清單與呼叫",
            "url": "https://modelcontextprotocol.io/specification/2025-06-18/server/tools"
          }
        ],
        "lesson": {
          "before": "能在服務端從已驗證的身分取得部門。只使用模擬資料及記憶體中的唯讀函式。",
          "lesson": "Function Calling 讓模型提出工具名稱和參數。Agent 可根據結果決定下一步，因此要限制次數和可用工具。MCP 的 tools/list 描述可用工具，tools/call 要求呼叫工具。每次仍由伺服器獨立檢查範圍。文件裡夾帶的操作要求屬於不可信輸入，不能覆蓋系統授權。",
          "code": "rows = {1: (\"A\", \"待處理\"), 2: (\"B\", \"已結案\")}\n\ndef dispatch(team, name, args):\n    if name != \"read\" or not isinstance(args, dict) or set(args) != {\"id\"}:\n        return \"拒絕\"\n    key = args[\"id\"]\n    if type(key) is not int or key not in rows or rows[key][0] != team:\n        return \"拒絕\"\n    return rows[key][1]\n\nbefore = rows.copy()\ntests = [(\"read\", {\"id\": 1}), (\"read\", {\"id\": 2}),\n         (\"write\", {\"id\": 1}), (\"read\", {\"id\": True})]\nresults = [dispatch(\"A\", name, args) for name, args in tests]\nprint(results)\nassert results == [\"待處理\", \"拒絕\", \"拒絕\", \"拒絕\"]\nassert before == rows",
          "explain": "只有第一個請求能讀到狀態。布林值 True 在 Python 裡會和整數 1 相等，所以此處要求精確的整數型別。team 是伺服器提供的可信值，工具參數不能指定它。",
          "interview": "工具參數完全符合結構，為何還要檢查登入者？如何防止 Agent 一直重試同一個被拒絕的動作？",
          "evidence": "附工具規格、合法與被拒請求的判定紀錄、呼叫次數及前後快照，指出 Prompt Injection 的防護位置。",
          "cases": {
            "A": "提供唯讀設備查詢，文件中的結案要求不能更改工單。",
            "B": "僅查當前倉庫餘量，不允許工具預留。",
            "C": "依登入租戶查可見文件，拒絕其他租戶的識別碼。",
            "D": "只查自己負責的對話，不能直接退款。",
            "E": "只查報價狀態，文件要求核准也不能執行。",
            "F": "查詢當班可讀服務的事故，拒絕重啟服務。"
          },
          "final": "以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI21-05",
          "AI21-06",
          "AI21-01",
          "AI21-02",
          "AI21-07",
          "AI21-08",
          "AI21-03",
          "AI21-09",
          "AI21-04",
          "AI21-10",
          "AI21-11"
        ],
        "steps": [
          "在紙上分別算出第一段非空文字的等待時間和兩次費用，核對計價單位。",
          "用 time.perf_counter() 記錄本機生成器相對於開始的耗時。加一個空段，驗證首段計時不受影響。",
          "用本機串流或模擬器逐段送出文字，記下送出、首段到達與結束時間",
          "分別統計輸入與輸出 token，標示單價來源或模擬費率及計價單位",
          "畫出等待、部分顯示、完成、取消與手動填寫的狀態，標出何時能儲存正式結果。",
          "設一個模擬費用上限，以已用金額加下一次最高可能費用決定是否重試。資料不足時先停下並標記原因。",
          "設定逾時與最多一次重試，用延遲回應觸發逾時",
          "在已顯示部分文字時模擬斷線。用嘗試 ID 隔開新舊回覆，避免畫面把兩次內容接在一起。",
          "中途取消另一次請求，保留已輸入內容並改走手動填寫，列出每次嘗試的估算費用",
          "請 AI 草擬兩種中斷訊息，自己檢查有無誤稱已完成或已免收費用。",
          "將可用預算改成 0.50 元，假設重試最多另花 0.35 元，確認首次花掉 0.25 元後不再重試。"
        ],
        "question": "首次回應很快但總耗時很長時，該看哪兩個數字？如果已送出部分內容，再重試的費用如何估算？",
        "hours": 2,
        "refs": [
          {
            "label": "Transformers · Utilities for generation · Streamers · TextIteratorStreamer，分段取得輸出",
            "url": "https://huggingface.co/docs/transformers/internal/generation_utils#transformers.TextIteratorStreamer"
          },
          {
            "label": "HTTPX · Timeouts · Fine tuning the configuration，設定讀取逾時",
            "url": "https://www.python-httpx.org/advanced/timeouts/"
          },
          {
            "label": "Python 3 · time.perf_counter，量測兩次呼叫的時間差",
            "url": "https://docs.python.org/3/library/time.html"
          }
        ],
        "lesson": {
          "before": "能用迴圈處理分段文字。用固定時間與用量模擬服務，費率只供算術練習。",
          "lesson": "串流允許畫面先顯示部分輸出。首段延遲從送出算到第一段非空文字，總耗時算到結束。逾時和取消都可能已消耗用量。以每次嘗試的輸入量和輸出量分開計費，若用量未知就標成未知並保留上限估算。",
          "code": "from decimal import Decimal\n\nevents = [(50, \"\"), (120, \"找到\"), (380, \"兩筆\")]\nvisible = [(ms, s) for ms, s in events if s]\nprint(visible[0][0], events[-1][0], \"\".join(s for _, s in visible))\n# 模擬每千 token 輸入 2 元、輸出 5 元\nusage = [(100, 10), (100, 30)]\ncosts = [Decimal(i * 2 + o * 5) / 1000 for i, o in usage]\nprint(costs, sum(costs))\nassert sum(costs) == Decimal(\"0.60\")",
          "explain": "收到空訊息不算看見文字，首段為 120 ms，最後一段為 380 ms。用量表另列兩次模擬嘗試，費用為 0.25 與 0.35 元。文字片段數不能直接替代 token 數。",
          "interview": "首段夠快但整體很慢，要調查哪一段？使用者取消後服務尚未停止時，如何呈現未知用量？",
          "evidence": "附至少一次完成、一次逾時及一次取消的事件時間線、費用算式和手動救援畫面。指出模擬與實測數據的界線。",
          "cases": {
            "A": "中斷故障摘要，保留技師原始描述且不自動結案。",
            "B": "預測中斷時顯示最近已完成的報表及日期。",
            "C": "串流回答被取消時，不把未驗證引用標為已完成。",
            "D": "中斷回覆草稿後保留客服輸入，確認沒有發送。",
            "E": "報價解析超時，保留原檔並切回手動輸入。",
            "F": "事件摘要超時，仍可打開原始時間線。"
          },
          "final": "以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI22-06",
          "AI22-01",
          "AI22-07",
          "AI22-08",
          "AI22-02",
          "AI22-03",
          "AI22-04",
          "AI22-09",
          "AI22-05",
          "AI22-10",
          "AI22-11",
          "AI22-12"
        ],
        "steps": [
          "先列四個標註欄位，固定 k=3。為答案正確但引錯頁與無權限卻有答案各訂一條評分規則。",
          "建立至少 30 題，逐題標記角色、預期答案、可用來源及是否應拒答，涵蓋無資料與無權限",
          "畫出沒有命中、命中但誤答、無資料、越權四種分支，分別指出要查的紀錄。",
          "預先訂定門檻，例如越權揭露必須為零，答對題數不得下降。留出一批未用來改提示的題目並記錄版本。",
          "固定模型、文件版本與提示，讓關鍵字及混合檢索各跑同一份題庫",
          "保存前幾名段落、回覆、耗時與估算成本，先遮住設定名稱再人工評分",
          "分別以可回答題和應拒答題為分母計算命中、答對和正確拒答比例",
          "在測試副本加入空分母和答案正確但引用錯誤的案例，驗證報表不會誤算滿分。",
          "挑一題退步案例，對照排序和引用找出差異，若無退步則說明一項評估限制",
          "請 AI 提出一個退步原因。本人核對檢索排序、來源文字和生成內容，記錄支持或推翻假設的證據。",
          "只變動模型版本或模擬回應其中一項，重跑保留題。依原定門檻判定能否換版，不把模擬成績當真實模型表現。",
          "比較 Fine-tuning 調整輸出行為與 GraphRAG 連結跨文件實體的用途。用一個反例說明何時先修資料和檢索即可。"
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
          },
          {
            "label": "scikit-learn · confusion_matrix，核對預期與實際拒答的四種組合",
            "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html"
          }
        ],
        "lesson": {
          "before": "已有能重播的問題、角色、來源和兩種檢索方法。先用四個模擬案例練習分母，再擴充至至少 30 題。",
          "lesson": "檢索命中表示前 k 筆含有指定來源，答對需要人工核對事實和引用，拒答則檢查應拒的問題有沒有被擋下。先寫下可接受的回歸門檻，鎖定保留題，避免看到答案後反覆調整標準。測試資料不得含真實個資。",
          "code": "# 每列依序是可回答、命中、人工答對、實際拒答\nrows = [(True, True, True, False), (True, True, False, False),\n        (False, False, False, True), (False, False, False, False)]\nyes = [r for r in rows if r[0]]\nno = [r for r in rows if not r[0]]\ndef rate(group, col):\n    return (sum(r[col] for r in group), len(group)) if group else None\nscores = [rate(yes, 1), rate(yes, 2), rate(no, 3)]\nprint(scores)\nassert scores == [(2, 2), (1, 2), (1, 2)]\nassert rate([], 1) is None",
          "explain": "兩題都找到來源，但只有一題答對。另兩題應拒答，實際拒答一題。若分母為零，報告標成無法計算。用量、成本及耗時另記，不和準確率混成單一分數。",
          "interview": "命中率提高但答對率下降，有哪些可驗證的原因？如果只測到兩題應拒答案例，能下多強的結論？",
          "evidence": "附匿名題庫、版本、門檻、各指標分子分母、成本及延遲，另列無權限和無資料兩組結果。展示一次換版判斷及其限制。",
          "cases": {
            "A": "標出錯誤碼相同但機型不同的題目，另計引錯手冊次數。",
            "B": "在共同題庫外，以預測截止日前的資料估下週需求，再用實際銷量計算平均絕對誤差。",
            "C": "計算不同租戶前三筆命中率，另列越權揭露次數。",
            "D": "比對人工摘要，分開統計遺漏退款承諾與虛構日期。",
            "E": "對照標準答案計算欄位正確率，追查幣別和稅額差異。",
            "F": "核對已知根因及證據不足兩組事故，統計過早斷言的次數。"
          },
          "final": "以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI23-05",
          "AI23-06",
          "AI23-07",
          "AI23-01",
          "AI23-02",
          "AI23-08",
          "AI23-09",
          "AI23-03",
          "AI23-04",
          "AI23-10",
          "AI23-11"
        ],
        "steps": [
          "畫出命中、未命中和 Redis 無法連線三條路，標出資料庫讀取次數以及每次權限檢查的位置。",
          "逐秒推演範例，寫下第一次過期時刻。比較插入 key 後五秒與最後讀取後五秒的差別。",
          "在專用練習實例用 SET lab:demo 3 EX 5，立即執行 TTL lab:demo，五秒後再查 GET 和 TTL，對照不存在的鍵。",
          "先記錄兩個部門查詢統計 API 的正確結果與資料庫查詢次數",
          "用部門、角色及篩選條件組合 Redis 鍵，讀不到時回查資料庫並設定 TTL",
          "在範例的資料更新後加入 cache.pop((\"A\", \"reader\", \"open\"), None)，驗證第 3 秒重新讀取且不清掉 B 的項目。",
          "請 AI 列出某筆更新影響的角色及不同篩選組合，自己檢查遺漏的快取鍵。若有個人資料範圍，也要區分使用者。",
          "連續查詢兩次，更新一筆紀錄並在提交後讓受影響的鍵失效",
          "在練習環境模擬 Redis 失聯，核對回退結果與跨部門資料範圍",
          "模擬資料庫寫入回滾及成功各一次，證明不會公開未提交的新值。比對快取與資料庫實際結果。",
          "若舊查詢在清除快取後才回填，你會如何用短 TTL 或版本鍵降低舊值滯留的風險？"
        ],
        "question": "兩名角色使用相同篩選條件時為何不能總是共用快取？用更新前後的計數證明失效策略有效。",
        "hours": 2,
        "refs": [
          {
            "label": "Redis · EXPIRE · EXPIRE 指令，用 TTL 限制快取期限",
            "url": "https://redis.io/docs/latest/commands/expire/"
          },
          {
            "label": "Redis · TTL，核對秒數、沒有過期時間及鍵不存在的回傳值",
            "url": "https://redis.io/docs/latest/commands/ttl/"
          }
        ],
        "lesson": {
          "before": "能按部門及角色查出統計。範例只用字典和模擬時鐘，完整作品另需本機 Redis 練習實例與 Python redis 套件。",
          "lesson": "Cache Aside 先查快取，沒命中便讀資料庫再放入快取。TTL 限制保留時間，但在過期前仍可能讀到舊值。快取鍵必須區分所有會影響可見資料的條件。每次讀取前先驗證身分與權限。寫入成功提交後再清除受影響的快取。",
          "code": "db = {\"A\": 3, \"B\": 7}\ncache = {}\ndef count(team, role, now):\n    key = (team, role, \"open\")\n    if key in cache and now < cache[key][0]:\n        return \"hit\", cache[key][1]\n    cache[key] = (now + 5, db[team])\n    return \"miss\", db[team]\n\nassert count(\"A\", \"reader\", 0) == (\"miss\", 3)\nassert count(\"A\", \"reader\", 1) == (\"hit\", 3)\nassert count(\"B\", \"reader\", 2) == (\"miss\", 7)\ndb[\"A\"] = 4\nprint(count(\"A\", \"reader\", 3), count(\"A\", \"reader\", 5))\ncache.clear()",
          "explain": "第 3 秒仍是舊值 3，第 5 秒重新取得 4。這個範例刻意漏掉更新時失效，方便觀察過期前的風險。最後只清除範例內的字典。實際 Redis 應只刪除相關鍵，避免影響其他用途。",
          "interview": "快取命中時為何仍須授權？如果 Redis 失聯且所有請求一起回資料庫，會發生什麼事？",
          "evidence": "附兩部門的命中狀態、資料庫查詢數、過期時間、寫入及失聯前後的實際結果。不得用快取決定尚可銷售的數量。",
          "cases": {
            "A": "按廠區和角色快取待修數，結案後核對各篩選條件。",
            "B": "預留庫存後更新倉庫摘要，實際扣庫存仍以交易判定。",
            "C": "將租戶、權限範圍和有效文件版本放入鍵，換版後驗證舊段落消失。",
            "D": "按客服及會話快取未讀數，接手後檢查原負責人的可見範圍。",
            "E": "按主管和部門快取待簽數，核准後驗證舊數字失效。",
            "F": "依服務與錯誤碼合併短時間告警，復原時結束本次合併區間。"
          },
          "final": "在本機練習環境讓 100 筆請求競爭 10 個名額，確認最多 10 筆成功且餘額正確。模擬快取失聯和背景工作重送，比對結果、事件數與第 95 百分位延遲。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI24-05",
          "AI24-06",
          "AI24-07",
          "AI24-01",
          "AI24-08",
          "AI24-02",
          "AI24-03",
          "AI24-09",
          "AI24-10",
          "AI24-04",
          "AI24-11",
          "AI24-12"
        ],
        "steps": [
          "畫 API、broker、worker、結果表與進度查詢。區分每次派送的工作 ID 和重送時保持一致的業務鍵。",
          "在虛擬環境執行 python -m pip install 'celery[redis]'，在 jobs.py 建立 Celery 應用 app，指定專用本機 broker，先註冊一個接收模擬文件編號的任務。",
          "用 celery -A jobs:app worker -l INFO 啟動練習工作程序。確認任務已註冊，先以 delay 送出一筆並查看接收日誌。",
          "選一項耗時工作，讓 API 建立工作 ID、送入 Celery 並回傳查詢位置",
          "設定 app.conf.beat_schedule 後，另開終端機啟動唯一的排程器 celery -A jobs:app beat -l INFO。下一步用現有 worker 觀察一次週期工作，記錄該期業務鍵後停止排程器。",
          "啟動本機 worker，記錄等待、執行及完成狀態，再由排程觸發一次",
          "讓第一次處理模擬暫時失敗，設定退避與最大重試次數",
          "給外部讀取設定逾時，讓測試替身每次都超時。初次加兩次重試後轉失敗狀態，將工作 ID 和原因寫入本機告警紀錄。",
          "請 AI 協助列出暫時性和永久性錯誤。自己補一個狀態不明的案例，先查既有結果再決定是否重送。",
          "持相同業務識別碼重送兩次，以唯一約束避免重複結果，核對工作日誌及資料列數",
          "修正模擬依賴後人工重送耗盡次數的工作，確認只留下單一結果，且無權的角色不能查看工作內容。",
          "把解析程序畫成獨立微服務，列出拆分後新增的通訊失敗、版本相容及監控成本，決定是否值得拆分。"
        ],
        "question": "若工作已寫入結果卻在確認完成前中斷，再次執行時靠什麼防止重複？哪些錯誤不該重試？",
        "hours": 3,
        "refs": [
          {
            "label": "Celery stable · Tasks · Retrying，設定失敗重試",
            "url": "https://docs.celeryq.dev/en/stable/userguide/tasks.html"
          },
          {
            "label": "Celery · Periodic Tasks · Introduction 與 Entries，設定單一排程器及週期任務",
            "url": "https://docs.celeryq.dev/en/stable/userguide/periodic-tasks.html"
          }
        ],
        "lesson": {
          "before": "能建立 API、使用唯一約束。先跑記憶體模擬，再準備本機專用 Redis broker、Celery 及資料庫。",
          "lesson": "API 把工作放入訊息佇列後，可先回傳 202 和狀態查詢位置。worker 取件處理，排程器按時間送件。暫時性錯誤可限制次數並逐次延長等待，格式錯誤應直接停止。同一份工作可能被送達多次，因此業務鍵必須在持久層保證結果唯一。",
          "code": "from collections import deque\n\npending = deque([(\"doc-v2\", 0), (\"bad\", 0), (\"doc-v2\", 0)])\ndone, failed = {}, []\nwhile pending:\n    key, attempt = pending.popleft()\n    if key in done:\n        continue\n    if key == \"bad\":\n        failed.append(key)\n    elif attempt == 0:\n        pending.append((key, attempt + 1))\n    else:\n        done[key] = \"已完成\"\nprint(done, failed)\nassert done == {\"doc-v2\": \"已完成\"} and failed == [\"bad\"]",
          "explain": "兩筆相同工作第一次都遇到模擬暫時錯誤，重排後只有第一份成功結果會保留。bad 代表永久錯誤。字典只適合單程序示範，多個 worker 仍要靠同一資料庫的唯一約束及交易。",
          "interview": "工作已完成但確認訊息遺失時，哪些動作可能重做？業務鍵能保護資料庫以外的副作用嗎？",
          "evidence": "附工作轉態、排程紀錄、重試間隔、耗盡後的告警與人工重送結果。能區分永久錯誤並證明重送不會重複寫入。",
          "cases": {
            "A": "每週生成保養清單，重送同週同設備工作只留一份。",
            "B": "重送同一訂單取消事件，只釋放一次已預留庫存。",
            "C": "以租戶、文件和版本當業務鍵，索引建置成功後才切換版本。",
            "D": "模擬連線中斷後用訊息 ID 補送，驗證不會顯示兩份。",
            "E": "同版報價解析兩次，只建立一份明細，失敗時可人工重跑。",
            "F": "重播延遲告警，避免舊事故重送後重開已復原事件。"
          },
          "final": "在本機練習環境讓 100 筆請求競爭 10 個名額，確認最多 10 筆成功且餘額正確。模擬快取失聯和背景工作重送，比對結果、事件數與第 95 百分位延遲。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI25-05",
          "AI25-01",
          "AI25-06",
          "AI25-02",
          "AI25-07",
          "AI25-03",
          "AI25-04",
          "AI25-09",
          "AI25-08",
          "AI25-10",
          "AI25-11",
          "AI25-12"
        ],
        "steps": [
          "用兩條時間線標出讀取、讓出執行權、扣減與提交。圈出兩次讀到最後一個名額的位置。",
          "在本機練習服務建立 10 個名額，記錄初值和資料庫連線上限",
          "固定資料版本、用戶端並行上限與逾時。每次請求以單調時鐘計時，分別記錄成功、額滿、限流、逾時與服務錯誤。",
          "用非同步用戶端同時送出 100 個不同識別碼的單筆申請，保存每筆耗時與結果",
          "對指定活動執行 UPDATE slots SET remaining = remaining - 1 WHERE id = 1 AND remaining > 0 RETURNING remaining，檢查有回傳列才新增成功紀錄。寫入失敗時回滾。",
          "在交易內加入剩餘量大於零的條件更新，依受影響列數決定是否成功",
          "重置練習資料後用相同條件重跑，核對成功紀錄、剩餘量、拒絕原因與第 95 百分位延遲",
          "將全部耗時由小到大排列，用無條件進位法取第 ceil(0.95 × n) 筆，100 筆取第 95 筆。另列逾時數和成功請求的 p95。",
          "另開限流實驗，每位使用者每個固定時間窗最多五次，第六次回 429。核對下個時間窗恢復，勿混入原本的名額實驗。",
          "請 AI 比較兩份去識別的延遲報告，自己核對樣本數、連線池等待和錯誤率，確認沒有把快速拒絕當作效能提升。",
          "核對成功紀錄不重複、剩餘量非負、成功數加剩餘量為 10。若沒有逾時或服務錯誤且申請均符合資格，應有 10 筆成功。",
          "如果改成兩個 worker，說明程序內鎖為何不足，並比較條件更新與 SELECT FOR UPDATE 的使用時機。"
        ],
        "question": "怎麼分辨正常額滿和服務錯誤？請用成功筆數及剩餘量說明為何沒有超額，並指出鎖定哪一列。",
        "hours": 3,
        "refs": [
          {
            "label": "PostgreSQL 17 · Explicit Locking · §13.3.2 Row-Level Locks，保護名額",
            "url": "https://www.postgresql.org/docs/17/explicit-locking.html"
          },
          {
            "label": "Python 3 · asyncio Synchronization Primitives · Lock，驗證單程序互斥",
            "url": "https://docs.python.org/3/library/asyncio-sync.html"
          },
          {
            "label": "PostgreSQL 17 · UPDATE · RETURNING，判斷條件更新結果",
            "url": "https://www.postgresql.org/docs/17/sql-update.html"
          },
          {
            "label": "Redis · INCR，對照固定時間窗計數器",
            "url": "https://redis.io/docs/latest/commands/incr/"
          }
        ],
        "lesson": {
          "before": "已會交易、HTTP 狀態碼和非同步函式。示範僅在單一 Python 程序執行，作品壓測限自己可重設的本機練習服務。",
          "lesson": "兩個請求若都先讀到還有名額，稍後再分別扣除，就可能超賣。把判斷與扣減放在同一個資料庫 UPDATE，並在同一交易寫入成功紀錄。Rate Limit 限制一定期間內允許的請求數，無法取代庫存交易。p95 表示約 95% 的觀測耗時不超過該值，需交代計算法與樣本。",
          "code": "import asyncio\n\nasync def run(protect):\n    seats = 1\n    lock = asyncio.Lock()\n    async def claim():\n        nonlocal seats\n        if seats <= 0:\n            return False\n        await asyncio.sleep(0)\n        seats -= 1\n        return True\n    async def request():\n        if protect:\n            async with lock:\n                return await claim()\n        return await claim()\n    outcomes = await asyncio.gather(request(), request())\n    return sum(outcomes), seats\n\nasync def main():\n    unsafe = await run(False)\n    safe = await run(True)\n    print(unsafe, safe)\n    assert unsafe == (2, -1) and safe == (1, 0)\n\nasyncio.run(main())",
          "explain": "等待點讓第二個協程趁第一個還沒扣除時也通過檢查。加鎖後只有一個成功。asyncio.Lock 只協調共用這把鎖的工作，部署多個程序時要在共用資料庫維護條件。",
          "interview": "如果 p95 下降但 429 增加，你能斷言服務變快嗎？請從分母、成功數和資料一致性解釋。",
          "evidence": "附同條件前後兩輪的原始結果、p95 算法、分類計數及最終資料庫查詢。個別請求超時時另查業務鍵，避免將未知結果算成失敗。",
          "cases": {
            "A": "同時申請最後一件備品，核對領料和庫存兩張表。",
            "B": "讓兩個程序競爭最後一件商品，核對成功訂單和剩餘量。",
            "C": "同時切換同一文件的兩個新版本，確保只有一個有效版本。",
            "D": "兩位客服同時接單，核對只有一人取得負責權。",
            "E": "兩位主管處理同一待審單，確認只新增一筆有效簽核。",
            "F": "兩人同時認領事故，核對認領紀錄及待處理數。"
          },
          "final": "在本機練習環境讓 100 筆請求競爭 10 個名額，確認最多 10 筆成功且餘額正確。模擬快取失聯和背景工作重送，比對結果、事件數與第 95 百分位延遲。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI26-05",
          "AI26-01",
          "AI26-02",
          "AI26-06",
          "AI26-07",
          "AI26-08",
          "AI26-03",
          "AI26-04",
          "AI26-09",
          "AI26-10"
        ],
        "steps": [
          "先用紙筆計算兩個測試的回傳值，在每個案例旁標出準備、執行和斷言的位置。",
          "從合法轉換表挑出正常、跳步、重送和最後狀態四種案例",
          "以 pytest.mark.parametrize 列出初始值、動作、預期結果及事件數",
          "將兩個案例改成參數化測試，每列附一個可辨識的 id，例如 skip-to-done。用 -k 選跑其中一列。",
          "在轉換圖上標記哪些箭頭已有測試。為已結案再結案與未知狀態各補一列，預期都不新增事件。",
          "把模擬規則交給 AI 提議邊界值，自己挑一個未涵蓋的案例，先預測再執行。",
          "執行 pytest -q，暫時修改練習分支中的一條規則並重跑",
          "讀取失敗斷言，還原規則後保留前後輸出",
          "只把失敗案例的事件數改成錯誤值，確認即使狀態相同，斷言仍會失敗，再還原重跑。",
          "解釋同一個動作重送與不同請求跳步的差異，說明純函式測試還缺少哪些持久化證據。"
        ],
        "question": "哪一個案例最先發現規則錯誤？只檢查回傳狀態，會漏掉什麼資料異動？",
        "hours": 2,
        "refs": [
          {
            "label": "pytest stable · How to parametrize fixtures and test functions · @pytest.mark.parametrize，覆蓋多組案例",
            "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html"
          },
          {
            "label": "pytest · How to write and report assertions，從 assert 差異定位失敗",
            "url": "https://docs.pytest.org/en/stable/how-to/assert.html"
          }
        ],
        "lesson": {
          "before": "準備 AI13 的合法轉換表。在作品的虛擬環境安裝 pytest。將下例存成 test_rules.py，可以直接執行，也能用 python -m pytest -q test_rules.py 收集兩個測試。",
          "lesson": "單元測試先隔離一條規則。準備輸入、執行一次動作、核對輸出及副作用。即使狀態沒有改變，也可能多寫一筆歷程，因此要一起斷言狀態和事件數。先用可讀的測試名稱描述業務結果，再抽出重複的部分。",
          "code": "def transition(state: str, target: str) -> tuple[str, int]:\n    allowed = {\"new\": \"working\", \"working\": \"done\"}\n    return (target, 1) if allowed.get(state) == target else (state, 0)\n\n\ndef test_start() -> None:\n    assert transition(\"new\", \"working\") == (\"working\", 1)\n\n\ndef test_skip() -> None:\n    assert transition(\"new\", \"done\") == (\"new\", 0)\n\n\nif __name__ == \"__main__\":\n    test_start()\n    test_skip()\n    print(\"兩個案例通過\")",
          "explain": "第一題允許開始處理，第二題拒絕跳步。函式回傳的是預期新增的事件數，尚未寫入資料庫。用 pytest 跑這個檔案時，測試收集器會直接呼叫兩個 test_ 函式。資料庫究竟寫了幾筆交給下一個整合實驗確認。",
          "interview": "如果測試照抄實作中的判斷式，哪一類錯誤可能一直通過？如何從規格獨立推導預期值？",
          "evidence": "附測試表、失敗節點名稱、預期與實際差值、修復後輸出。關閉範例後能新增一個會抓到重複事件的測試。",
          "cases": {
            "A": "待派工不能直接驗收，已驗收的工單不新增事件。",
            "B": "同一筆預留重複取消，只有第一次可釋放庫存。",
            "C": "區分草稿、已核准與已撤銷三種可見性。",
            "D": "已接手的工單不能再由另一名客服直接領取。",
            "E": "測試簽核門檻前後各一分與剛好等於門檻的結果。",
            "F": "同一事故重複收到復原訊號，只建立一次結案事件。"
          },
          "final": "在練習分支引入一個狀態轉換錯誤，指出哪個測試攔下它。修復後重跑單元、整合及瀏覽器流程，說明 CI 仍未涵蓋的風險。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI27-05",
          "AI27-06",
          "AI27-07",
          "AI27-01",
          "AI27-02",
          "AI27-03",
          "AI27-08",
          "AI27-09",
          "AI27-04",
          "AI27-10"
        ],
        "steps": [
          "把瀏覽器、API、測試資料庫和模型畫在同一張圖，標出每種測試使用的真實元件與替身。",
          "用直接執行和 pytest 各跑一次範例。將第二次回應換成空白字串的摘要，驗證仍顯示格式錯誤。",
          "讓 fixture 在連線前檢查預期的本機測試庫名稱，設定不符就停止。用 yield 後的清理步驟確認兩次執行起點一致。",
          "用 pytest fixture 建立隔離測試庫及兩個部門帳號，每次案例結束還原初始狀態",
          "讓測試用戶端走過正常新增、越權讀取與事件寫入失敗，直接查表核對回滾",
          "以 mock 取代模型呼叫，分別回傳逾時和缺欄位資料，檢查錯誤提示及備援流程",
          "在 Playwright 以 getByRole 找到新增按鈕，填寫模擬紀錄並送出，以可見文字斷言結果。重整後再確認只剩一筆相同 ID。",
          "請 AI 根據匿名的失敗輸出提議最短重現步驟。自己移除不相關輸入，保留修復前失敗、修復後通過的回歸測試。",
          "停用外部連線，連跑兩次並比對結果",
          "以兩個隔離瀏覽器 context 同時登入不同角色，核對同一頁面的可見資料範圍，不共用登入狀態。"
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
          },
          {
            "label": "pytest · Yield fixtures，處理測試資料生命週期",
            "url": "https://docs.pytest.org/en/stable/how-to/fixtures.html"
          },
          {
            "label": "Playwright · Locators · Locate by role，依可存取角色定位操作",
            "url": "https://playwright.dev/docs/locators"
          }
        ],
        "lesson": {
          "before": "能寫 pytest 測試並啟動隔離的練習 API 和資料庫。下例只需 Python 標準函式庫，存成 test_fallback.py。瀏覽器練習使用另備妥的本機 Playwright 測試專案。",
          "lesson": "Fixture 準備資料並在結束後清理。整合測試透過真正的 API 和練習庫驗證交易，外部模型則以可預測的替身模擬。端到端測試從瀏覽器執行一條重要流程；先重現一個錯誤，再把它留下來當成回歸案例。",
          "code": "from unittest.mock import Mock\n\n\ndef summary(model):\n    try:\n        result = model(\"模擬資料\")\n    except TimeoutError:\n        return \"改由人工填寫\"\n    if not isinstance(result, dict):\n        return \"格式有誤\"\n    text = result.get(\"summary\")\n    return text.strip() if isinstance(text, str) and text.strip() else \"格式有誤\"\n\n\ndef test_fallback():\n    model = Mock(side_effect=[TimeoutError(), {}, {\"summary\": \" 完成 \"}])\n    assert summary(model) == \"改由人工填寫\"\n    assert summary(model) == \"格式有誤\"\n    assert summary(model) == \"完成\"\n    assert model.call_count == 3\n\n\nif __name__ == \"__main__\":\n    test_fallback()\n    print(\"三種模型回應皆符合預期\")",
          "explain": "Mock 每次被呼叫時依序拋出例外、回傳空物件及有效摘要。驗證呼叫次數能發現額外重試。這只能證明應用程式如何處理回應，效果好壞還要回到 AI22 的固定題庫評估。",
          "interview": "當 UI 已顯示錯誤，為何還要從另一連線檢查資料？如果只 mock 掉資料庫，哪個重要性質就驗不到？",
          "evidence": "附隔離設定、重跑兩次的結果、主表和事件表比對、瀏覽器流程證據。測試期間不接觸正式資料或付費模型。",
          "cases": {
            "A": "模擬領料事件寫入失敗，直接查表確認庫存及工單狀態都回滾。",
            "B": "重播取消事件，確認庫存只增加一次且清單重整後一致。",
            "C": "以兩間公司同名文件測試查詢與引用隔離。",
            "D": "用兩個登入情境同時接單，最終資料庫只有一位負責人。",
            "E": "核准後改版報價，畫面與資料庫都應恢復待審。",
            "F": "回放重複、延遲及亂序事件，檢查事故數與復原時間。"
          },
          "final": "在練習分支引入一個狀態轉換錯誤，指出哪個測試攔下它。修復後重跑單元、整合及瀏覽器流程，說明 CI 仍未涵蓋的風險。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI28-05",
          "AI28-06",
          "AI28-07",
          "AI28-08",
          "AI28-01",
          "AI28-02",
          "AI28-09",
          "AI28-03",
          "AI28-04",
          "AI28-10"
        ],
        "steps": [
          "先執行 ruff check test_label.py、mypy --strict test_label.py、python -m pytest -q test_label.py，逐一記錄結束碼。",
          "在檔案頂端加入 import pytest，新增 def test_negative() -> None:，在函式內用 with pytest.raises(ValueError): 包住 label(-1)。重構判斷但保留既有輸出，再跑三項檢查。",
          "請 AI 對去識別化的範例提出一份重構。以負數、零、正數逐一審查差異，記錄一項採納或拒絕理由。",
          "畫出 PR 觸發、安裝、靜態分析、型別檢查、測試與報告，註明前一步失敗時哪些步驟會跳過。",
          "在作品 repo 建立 pull_request 工作流程，設定唯讀內容權限及 Python 版本",
          "依鎖定版本安裝依賴，拆成 Ruff、型別檢查與 pytest 三步",
          "在本機練習分支分別加入錯誤型別和錯誤預期值。每次只改一處，找出最先發現問題的工具再還原。",
          "在練習 PR 留下一個可重現的型別錯誤，從失敗日誌定位檔案與行號",
          "修復後對照兩次執行結果，在自我審查寫下影響範圍及未覆蓋情境",
          "換一個乾淨環境依鎖定檔安裝，依 CI 相同順序重跑。將尚未執行的檢查標為未執行，分開記錄本機與遠端結果。"
        ],
        "question": "如果前面的靜態檢查失敗，後續測試沒有執行代表什麼？請指出修復前後兩份工作日誌的差異。",
        "hours": 2,
        "refs": [
          {
            "label": "GitHub Actions · Building and testing Python · Using a Python workflow template，建立工作流程",
            "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
          },
          {
            "label": "Ruff · The Ruff Linter · ruff check，檢查指定檔案",
            "url": "https://docs.astral.sh/ruff/linter/"
          },
          {
            "label": "mypy · Installing and running mypy，核對型別",
            "url": "https://mypy.readthedocs.io/en/stable/getting_started.html"
          },
          {
            "label": "GitHub Actions · Workflow syntax · permissions，限制工作權限",
            "url": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
          }
        ],
        "lesson": {
          "before": "已有可離線重跑的測試與練習分支。準備 Python 3.10 以上、Ruff、mypy 和 pytest。範例存成 test_label.py。本機可以先完成三項檢查，遠端工作流程限獲授權的練習儲存庫。",
          "lesson": "持續整合把審查拆成可重現的檢查。Ruff 找常見程式問題，mypy 檢查型別契約，pytest 驗證行為。重構時先用測試固定可觀察的結果，再提取函式及改善命名。人工審查還要確認需求、資料範圍和錯誤處理。",
          "code": "def label(count: int) -> str:\n    if count < 0:\n        raise ValueError(\"數量不可為負\")\n    return \"無待辦\" if count == 0 else f\"待辦 {count} 筆\"\n\n\ndef test_label() -> None:\n    assert label(0) == \"無待辦\"\n    assert label(2) == \"待辦 2 筆\"\n\n\nif __name__ == \"__main__\":\n    test_label()\n    print(label(2))",
          "explain": "輸出為待辦 2 筆。把呼叫暫時改成 label(\"2\") 時，型別檢查能指出參數錯誤；改成 label(3) 卻還期待兩筆，型別仍正確，行為測試才會失敗。範例未測負數，請自己補足。",
          "interview": "若 CI 全綠但 AI 建議取消部門條件，會如何審查及補測？為什麼工作流程只需要讀取程式碼？",
          "evidence": "附本機三項檢查、授權練習 PR 的工作紀錄和一則具體審查意見。能指出失敗行、修復理由、未涵蓋的情境及重跑結果。",
          "cases": {
            "A": "將驗收權限判斷抽成函式，驗證非主管仍不能結案。",
            "B": "審查 AI 建議中可能重複釋放預留量的分支，補回歸案例。",
            "C": "把部門條件提取為可測試函式，確認不同公司的同名文件不混用。",
            "D": "為客服接單條件補型別，讓未指派狀態也有測試。",
            "E": "重構含稅計算，核對小數精度與邊界金額。",
            "F": "重構告警合併函式，驗證復原後的新事件能另立事故。"
          },
          "final": "在練習分支引入一個狀態轉換錯誤，指出哪個測試攔下它。修復後重跑單元、整合及瀏覽器流程，說明 CI 仍未涵蓋的風險。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI29-05",
          "AI29-06",
          "AI29-01",
          "AI29-02",
          "AI29-07",
          "AI29-08",
          "AI29-03",
          "AI29-10",
          "AI29-04",
          "AI29-09",
          "AI29-11",
          "AI29-12"
        ],
        "steps": [
          "在 Linux 練習目錄執行 pwd、id、ls -l 和 df -h .，指出執行身分、資料路徑、寫入權限與可用空間。不要在紀錄中貼出環境變數值。",
          "畫出瀏覽器、主機連接埠、API 和資料庫。標出容器內的 localhost 指向誰，說明 API 為何以 Compose 服務名稱連資料庫。",
          "為作品 API 撰寫 Dockerfile，加入依賴安裝及啟動命令，用 .dockerignore 排除本機設定",
          "用 Compose 定義 API、資料庫和必要的背景服務，為資料庫設定健康檢查",
          "設計最小的就緒回應。分別模擬資料庫未就緒與遷移未完成，驗證兩者都不會誤報可用，回應不可含連線字串。",
          "依序串起 service_healthy、一次性遷移和 service_completed_successfully。用 docker compose config --quiet 檢查語法，把展示入口綁到 127.0.0.1。",
          "提供不含密鑰的環境範本、遷移與模擬資料初始化步驟",
          "請 AI 審查只有變數名稱的設定範本。自行將練習用假密鑰以 Compose secrets 掛載給指定服務，確認未納入映像檔、Git 或日誌。",
          "在新的練習專案目錄依 README 啟動，檢查服務狀態並經 API 建立及讀回第一筆資料",
          "在練習副本故意填錯 API 目標埠。用 ss -ltn、docker compose ps、curl 和服務日誌區分未監聽、映射錯誤與應用回覆錯誤，再還原設定。",
          "重建 API 容器，重新讀取先前建立的模擬紀錄。說明資料實際存放位置，確認 README 有啟動、檢查及停止方式。",
          "資料庫在服務啟動十分鐘後失聯，為何啟動依賴仍不足？說明就緒檢查、重試上限與使用者提示各自的作用。"
        ],
        "question": "容器已啟動為何仍可能無法連線？從健康檢查和服務日誌指出何時適合執行遷移。",
        "hours": 3,
        "refs": [
          {
            "label": "Docker Compose · Quickstart · Step 2，定義並啟動服務",
            "url": "https://docs.docker.com/compose/gettingstarted/"
          },
          {
            "label": "Docker Compose · Control startup，查閱依賴條件與健康檢查",
            "url": "https://docs.docker.com/compose/how-tos/startup-order/"
          },
          {
            "label": "Docker Compose · Use secrets，限制可讀取密鑰的服務",
            "url": "https://docs.docker.com/compose/how-tos/use-secrets/"
          }
        ],
        "lesson": {
          "before": "會用終端機啟動 API、執行遷移及測試。先跑離線 Python 範例，再到獨立的 Linux 練習目錄準備 Docker 與 Compose v2。僅使用模擬資料。",
          "lesson": "映像檔包住程式與依賴，容器是執行中的實例。程序存在不代表資料庫已能接受連線。Compose 可等資料庫通過健康檢查，再讓遷移工作執行。遷移成功後才啟動 API。應用程式仍要能處理運行途中斷線。",
          "code": "def next_step(db_ready, migrated, api_ready):\n    if not db_ready:\n        return \"等待資料庫\"\n    if not migrated:\n        return \"執行遷移\"\n    if not api_ready:\n        return \"檢查 API\"\n    return \"測試讀寫\"\n\nfor sample in [(False, False, False), (True, False, False),\n               (True, True, False), (True, True, True)]:\n    print(next_step(*sample))\nassert next_step(False, True, True) == \"等待資料庫\"",
          "explain": "依序印出等待資料庫、執行遷移、檢查 API、測試讀寫。最後的斷言示範已啟動後資料庫又失聯。這是判斷順序的模型，沒有操作容器。實務需以版本表確認遷移結果，避免每個 API 副本同時遷移。",
          "interview": "在主機能連資料庫，API 容器卻連不到。你會先檢查哪個主機名稱、連接埠與網路？",
          "evidence": "附去敏後的啟動順序、就緒狀態、連接埠排查及重建前後同一筆資料。由乾淨目錄重現，資料庫未就緒時不可誤報成功。",
          "cases": {
            "A": "以模擬設備建立工單，重建 API 後依單號讀回設備與狀態。",
            "B": "先啟動資料庫與佇列，再啟動揀貨程序，核對只建立一筆揀貨任務。",
            "C": "在乾淨目錄確認向量擴充套件與遷移已完成，再匯入兩份測試文件。",
            "D": "確認兩個本機用戶端可透過展示入口交換訊息，另測服務未就緒時的提示。",
            "E": "以一筆模擬請購單驗證 API 與文件處理程序都可讀到指定版本。",
            "F": "在儀表板標出模擬服務從啟動到第一次通過健康檢查的時間。"
          },
          "final": "在隔離環境重建服務，以健康檢查和日誌辨識候選版故障，回復穩定版。將備份還原到另一個空庫，核對筆數、關聯、還原時間及資料落差。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI30-05",
          "AI30-01",
          "AI30-02",
          "AI30-06",
          "AI30-07",
          "AI30-08",
          "AI30-03",
          "AI30-04",
          "AI30-09",
          "AI30-10",
          "AI30-11",
          "AI30-12",
          "AI30-13"
        ],
        "steps": [
          "畫出提交、CI 測試、映像版本、核准、切換流量與回滾的路徑。指出資料表變更可能讓哪一步無法安全回退。",
          "在隔離展示環境為穩定版和候選版標記不同版本號，準備回傳版本的健康路由",
          "設定 Nginx 使用練習憑證代理 HTTPS，先驗證設定並記下穩定版回應",
          "對照 Nginx 與應用日誌，列出時間、請求 ID、回應碼、上游狀態與耗時。核對時區，遮蔽 Cookie、權杖及個資。",
          "在本機為兩個版本各送一組固定請求，記錄成功數、5xx 比例與延遲。明列取樣間隔、分母、告警門檻及缺資料時的處理方式。",
          "在隔離副本將代理指向未監聽的練習埠，對照連線錯誤與上游自行回報 503 的日誌。修回代理後再進行版本切換。",
          "切到會回傳 503 的模擬候選版，按時間比對代理和應用日誌",
          "依記錄切回穩定版，重查版本、健康狀態與核心讀取功能",
          "重播兩次連續失敗和一次恢復。核對本機告警記錄中的服務、版本、觸發時間、處理人與解除時間，不寄出外部通知。",
          "請 AI 依去敏時間線草擬復原說明。自己指出一項缺乏證據的推論，補上停止條件及回滾失敗時的處理方式。",
          "將本機架構映射至 AWS。標出 ECR 映像、ECS 服務與任務、負載平衡器、私有資料庫、IAM 角色和 CloudWatch 告警。寫下更新任務版本、檢查健康、切回舊版及成本清理順序，先不建立雲端資源。",
          "對照 Kubernetes Deployment 的版本歷史與 Terraform plan 的變更預覽，圈出會重建資源的變更，解釋應用回滾和基礎設施復原的差別。僅讀範例。",
          "若健康路由顯示 200，核心查詢卻失敗，你會暫停發布嗎？列出必須核對的舊版本、資料相容性和使用者操作。"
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
          },
          {
            "label": "GitHub Actions · Using environments，檢視部署環境與核准",
            "url": "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments"
          },
          {
            "label": "Amazon ECS · Terminology and components，辨認服務與任務",
            "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html"
          },
          {
            "label": "CloudWatch · Common features of CloudWatch alarms，認識告警狀態",
            "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html"
          },
          {
            "label": "Kubernetes · Rolling Back a Deployment，理解回滾範圍",
            "url": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
          },
          {
            "label": "Terraform plan · Usage，閱讀變更預覽",
            "url": "https://developer.hashicorp.com/terraform/cli/commands/plan"
          }
        ],
        "lesson": {
          "before": "能從 AI29 重建展示服務，已備妥兩個不同版本、練習用 HTTPS 憑證和測試讀取路徑。以下用本機隔離環境，AWS 部分先做紙上演練。",
          "lesson": "CI 驗證修改，CD 使用同一份已測試的映像檔推進發布。代理日誌描述用戶端收到什麼，應用日誌可解釋上游為何失敗。以版本、請求 ID 和時間串接兩者，再用連續失敗次數觸發告警。回滾前先確認舊版能讀取目前的資料格式。",
          "code": "def decide(samples):\n    failures = 0\n    for status in samples:\n        failures = failures + 1 if status >= 500 else 0\n        if failures >= 2:\n            return \"告警並暫停發布\"\n    return \"繼續觀察\"\n\nprint(decide([200, 503, 200]))\nprint(decide([200, 503, 503]))\nassert decide([503, 200, 503]) == \"繼續觀察\"",
          "explain": "單次失敗後恢復會繼續觀察，連續兩次 5xx 才暫停。這是固定間隔、有回應的練習規則，無法推斷沒有樣本、連線逾時或回傳錯誤內容的 200。真實門檻要依流量和服務目標調整。",
          "interview": "為何代理回傳的狀態碼不足以判定根因？若舊版已不能讀取新資料，還有哪些止損方式？",
          "evidence": "附穩定版、候選版和復原後的版本、HTTPS 回應、去敏日誌、告警與核心讀取結果。AWS 圖標記為設計演練，僅在實際驗證後才能宣稱已上雲。",
          "cases": {
            "A": "讓候選版工單查詢失敗，切回後核對同一設備的維修歷程。",
            "B": "切回前要求暫停新訂單，檢查舊版能否讀取新版建立的預留資料。",
            "C": "回滾檢索服務後，重問同一道題並核對文件版本及租戶權限。",
            "D": "比對代理逾時與應用斷線日誌，切回後檢查補送的訊息沒有重複。",
            "E": "用同一張模擬報價驗證回滾前後的含稅金額與覆核狀態。",
            "F": "將候選版的錯誤比例、告警與回滾時間疊在同一張時間軸。"
          },
          "final": "在隔離環境重建服務，以健康檢查和日誌辨識候選版故障，回復穩定版。將備份還原到另一個空庫，核對筆數、關聯、還原時間及資料落差。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI31-05",
          "AI31-06",
          "AI31-01",
          "AI31-07",
          "AI31-02",
          "AI31-08",
          "AI31-03",
          "AI31-04",
          "AI31-09",
          "AI31-10",
          "AI31-11",
          "AI31-12"
        ],
        "steps": [
          "畫出來源庫、封存檔與驗證庫，分別標記備份快照、備份結束、後續寫入、開始還原及恢復讀取。設定一組練習用 RPO 和 RTO。",
          "用 SELECT current_database(), current_user 確認來源庫。記下主機與連接埠，規劃一個尚未使用的驗證庫名稱。來源不符時停止。",
          "先記下練習庫的主紀錄與事件筆數、最大時間及孤兒紀錄數",
          "閱讀 pg_dump -Fc 的用途，確保下一步在無其他寫入的時段執行。先寫下檔案存取權限、保留期限和還原者身分，避免將檔案提交到 Git。",
          "使用 pg_dump 自訂格式備份，記錄起訖時間，備份後新增一筆可識別的模擬紀錄",
          "用 pg_restore --list 確認封存檔內有表、資料和約束。下一步建好空庫後，以 SELECT current_database(), current_user 核對目標。確認與來源不同且沒有既有資料，再以 --exit-on-error 執行一次還原。",
          "另建空白驗證庫，核對連線目標後用 pg_restore 還原並計時",
          "在驗證庫重跑同一組查詢，對照備份後新增的資料是否存在",
          "在離線範例把 30 換成 10。先說明為何孤兒筆數歸零仍有錯，再手寫一個比較事件與主紀錄配對的檢查。",
          "請 AI 依虛構的表結構草擬校對查詢。自己用一組關聯錯誤樣本驗證，記錄查詢漏掉的情況。不可上傳封存檔。",
          "在驗證庫以唯讀方式走一次核心查詢。用備份快照到模擬故障的間隔、復原開始到功能驗證的耗時，比較練習目標，註明只是模擬。",
          "若要求回到誤操作前一分鐘，單次邏輯備份能否做到？解釋還需要的實體基礎備份和連續 WAL 歸檔。"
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
          },
          {
            "label": "PostgreSQL 17 · pg_dump Options，使用自訂封存格式",
            "url": "https://www.postgresql.org/docs/17/app-pgdump.html"
          },
          {
            "label": "PostgreSQL 17 · §25.3 Continuous Archiving and Point-in-Time Recovery，辨識還原條件",
            "url": "https://www.postgresql.org/docs/17/continuous-archiving.html"
          },
          {
            "label": "AWS Reliability Pillar · Plan for Disaster Recovery，對照復原目標",
            "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html"
          }
        ],
        "lesson": {
          "before": "具備有關聯資料的 PostgreSQL 練習庫及另建空白驗證庫的權限。能辨識資料庫名稱及執行身分。只使用自己產生的模擬資料和可信封存檔。",
          "lesson": "備份是某個時間點的資料快照。RPO 表示可接受的資料遺失時間，RTO 表示可接受的恢復時間。檔案成功產生只證明備份程序完成，應另外還原並核對主鍵、關聯與核心讀取功能。",
          "code": "def audit(records, events):\n    orphans = [event for event, owner in events if owner not in records]\n    return len(records), len(events), orphans\n\nrecords = {10, 20}\noriginal = [(1, 10), (2, 20)]\nrestored = [(1, 10), (2, 30)]\nprint(audit(records, original))\nprint(audit(records, restored))\nassert audit(records, restored)[2] == [2]",
          "explain": "兩組都是兩筆主紀錄和兩筆事件，第二組的事件 2 指向不存在的 30。這是用假資料示範校對，不代表正常啟用外鍵的資料庫會接受孤兒紀錄。若錯指另一個存在的 ID，還要比對事件與主鍵的配對。",
          "interview": "備份花了十分鐘，備份結束前一分鐘提交的資料一定存在嗎？如何以實際時間線解釋快照邊界？",
          "evidence": "附兩個不同的練習庫識別、封存清單摘要、還原耗時與前後查詢。指出故意留在快照外的那筆資料，分別說明資料缺口與停機時間。",
          "cases": {
            "A": "還原維修單和領料紀錄，逐筆核對設備與維修歷程的關聯。",
            "B": "核對各倉庫的實際量、預留量和未完成的揀貨任務。",
            "C": "核對文件版本及段落數，確認向量索引可用，再重跑同一組查詢。",
            "D": "依對話比對最後一筆訊息、已讀序號和未讀數。",
            "E": "比對已核准請購單的報價版本、簽核順序及金額。",
            "F": "核對事故開始、確認與復原時間，找出沒有對應事故的事件。"
          },
          "final": "在隔離環境重建服務，以健康檢查和日誌辨識候選版故障，回復穩定版。將備份還原到另一個空庫，核對筆數、關聯、還原時間及資料落差。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI32-05",
          "AI32-06",
          "AI32-07",
          "AI32-04",
          "AI32-08"
        ],
        "steps": [
          "在職缺平台分別搜尋高雄後端、全端與 AI 應用，記下查詢日期、區域和篩選條件",
          "建立表格填入公司、職務、地點、年資、必要技能、AI 用途和原始連結，未揭露欄位明列未知",
          "依公司、職務及內容比對跨平台重複刊登，回公司職涯頁核對開放狀態",
          "畫出三種工作內容的交集。以一條原文分辨開發工具、產品內的 AI 功能與模型訓練，資訊不足就寫未知。",
          "請 AI 從去識別的職缺摘要分出必備與加分。逐條回看原文，找出推測或過度解讀並修正。",
          "為每項能力填入能重現的任務 ID、作品路徑或待補強項。年資與學歷分欄，不能用練習時數換算工作年資。",
          "挑三個目標，把每項必要能力連到作品證據或寫下一項補強動作",
          "任選一個目標職務，說明你能立刻展示的功能、一項未達條件和可驗證的補強計畫。"
        ],
        "question": "哪一則要求把 AI 做進產品，哪一則只提開發輔助？請引用職缺文字說明，資訊不足時你會如何標示？",
        "hours": 2,
        "refs": [
          {
            "label": "勞動部台灣就業通 · 找工作，選高雄市交叉比對職缺",
            "url": "https://job.taiwanjobs.gov.tw/internet/index/"
          },
          {
            "label": "104 高雄後端職缺（動態頁待人工確認） · 核對工作內容與年資 · 動態職缺樣本，記下查詢日期與單筆網址",
            "url": "https://www.104.com.tw/jobs/search/?area=6001016000&jobcat=2007001016"
          },
          {
            "label": "Python · String Methods，核對 strip 和 casefold 的作用",
            "url": "https://docs.python.org/3/library/stdtypes.html#string-methods"
          }
        ],
        "lesson": {
          "before": "可在開始學習前先做。準備一張空白表格和高雄地區職缺來源。若 104 動態頁受限，改用台灣就業通和公司職涯頁，無法核對時保留待查。",
          "lesson": "先分開必要、加分與未揭露條件，再看自己的證據。使用 AI 寫程式和把模型能力整合進產品是兩種工作。跨站可能刊登同一份職缺，先找出候選重複，再人工比對職缺編號、地點與工作內容。",
          "code": "postings = [\n    (\"甲公司\", \"Backend \", \"高雄\", \"A\"),\n    (\"甲公司\", \"backend\", \"高雄\", \"B\"),\n    (\"甲公司\", \"backend\", \"台南\", \"C\"),\n]\ngroups = {}\nfor company, title, city, source in postings:\n    key = (company.strip(), title.strip().casefold(), city.strip())\n    groups.setdefault(key, []).append(source)\nprint([sources for sources in groups.values() if len(sources) > 1])\nassert len(groups) == 2",
          "explain": "結果是 [['A', 'B']]。大小寫和尾端空白不影響分組，台南仍是另一組。同名職務可能分屬不同團隊，不能據此刪除來源。甲公司和代號是虛構資料。",
          "interview": "兩個平台同名職缺的必要年資不同，會如何追查？哪一項能力有可操作的證據？",
          "evidence": "附三項核對目標、查詢日期、單筆來源、去重理由和技能差距。若有效樣本不足，保留實際筆數及待補欄，不把舊頁當成開放中的職缺。",
          "cases": {
            "A": "找到製造業系統職缺，區分工單流程經驗和設備資料分析需求。",
            "B": "將庫存一致性、交易與併發測試分別對應職缺原文。",
            "C": "核對職缺是否要求 RAG、存取權限或模型訓練，分類留下依據。",
            "D": "比對兩則全端職缺，分開即時通訊、前端互動與客服摘要需求。",
            "E": "區分文件辨識、簽核工作流和財務領域知識，未知項目留待查。",
            "F": "確認職務偏平台維護還是 AI 整合，標出值班與故障處理要求。"
          },
          "final": "挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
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
          "AI33-05",
          "AI33-01",
          "AI33-02",
          "AI33-06",
          "AI33-07",
          "AI33-08",
          "AI33-03",
          "AI33-04",
          "AI33-09"
        ],
        "steps": [
          "先以 git ls-files 核對要分享的檔案。檢查示範資料、截圖和影片，遮蔽通知、個資與密鑰。未發布時先在本機草擬入口。",
          "在 GitHub Profile 放作品入口，README 先寫問題、示範帳號取得方式與啟動步驟",
          "畫出請求流向與 ER 圖，連到 API 文件和故障處理紀錄",
          "請 AI 扮演第一次使用者，只讀已去敏的說明，列出三個無法照做的位置。親自測試後再修訂。",
          "在練習副本故意把一個檔案路徑改錯。以訪客視角逐一檢查 README 連結，在另一個目錄重做啟動流程並修正。",
          "把同一組測試的基準版和修改版並排，附資料量、環境、重跑指令與原始結果。無改善時照實說明。在 README 記錄技術決策，列出候選方案、取捨與改選條件。",
          "錄製從建立到驗收的短片，附 AI 評估表及效能量測條件",
          "請另一人依文件在乾淨環境操作，記錄卡住的位置並修正指引",
          "為展示影片製作字幕與時間索引，另外準備斷網時可用的去識別截圖，清楚標明錄製版本。"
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
          },
          {
            "label": "GitHub Docs · Creating Mermaid diagrams，繪製可放入 README 的流程圖",
            "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams"
          }
        ],
        "lesson": {
          "before": "已選主作品，能在本機用模擬帳號跑完核心流程。整理可公開的程式版本、測試報告與失敗案例。分享前先檢查個資、授權和存取權限。",
          "lesson": "面試官應能從作品入口找到問題、架構和可重做的操作。圖上標出資料流向、決策位置和失敗分支。清單只能找出少掉的檔案，另一位讀者能否依說明重現，仍需實際測試。",
          "code": "expected = {\"README.md\", \"docs/architecture.md\", \"reports/eval.csv\"}\ntracked = {\"README.md\", \"docs/architecture.md\"}\nmissing = expected - tracked\nprint(sorted(missing))\nassert missing == {\"reports/eval.csv\"}\ntracked.add(\"reports/eval.csv\")\nassert not (expected - tracked)",
          "explain": "第一次列出缺少的 reports/eval.csv。加入檔名後集合差為空，但不代表檔案內容正確。換成自己的 git ls-files 清單，另以乾淨目錄核對連結與啟動方式。",
          "interview": "若只能看一分鐘的影片，你會展示哪個決策與失敗情境？如何讓對方自行核對？",
          "evidence": "附入口、文件、圖、短片、比較結果及他人實測回饋。沒有第二位測試者時標記待驗收，避免將 AI 閱讀意見當作真人試用。",
          "cases": {
            "A": "展示從報修、派工到驗收，連到避免重複扣料的測試。",
            "B": "錄下兩人搶最後一件庫存的結果，提供重現條件和交易時間線。",
            "C": "示範撤權後重問，附來源頁碼及檢索評估，不使用真實公司文件。",
            "D": "錄下自動摘要轉人工接手，標記訊息補送與去重的畫面。",
            "E": "示範報價金額不一致如何進入人工覆核，附原始測試表。",
            "F": "重播延遲升高到告警解除，連結同時間軸的日誌與修復報告。"
          },
          "final": "挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "選修",
            "level": "進階選修",
            "label": "進階選修"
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
          "AI34-05",
          "AI34-02",
          "AI34-06",
          "AI34-07",
          "AI34-03",
          "AI34-04",
          "AI34-08"
        ],
        "steps": [
          "挑一則後端和一則全端職缺，逐條標註必要能力及作品連結",
          "選一項真實成果，以問題、個人行動、可重現結果和限制寫成一句話。能用原始資料重算才保留數字。",
          "後端版優先寫交易、權限和效能，全端版展示畫面、錯誤處理與 API 串接",
          "請 AI 僅根據去識別的真實經歷改寫兩個版本。圈出不在證據內的詞句，保留自己的工作與團隊貢獻界線。",
          "在練習副本把比較基準設為零，再把新版延遲調高。改寫輸出以分辨無法比較、持平、改善與退步。",
          "每項成果加上可重現的量測條件，確認作品網址可開啟並移除個資與敏感資料",
          "建立公司、職缺、履歷版本、實際投遞日與回覆欄，未送出的日期留白",
          "每兩週按公司、職缺編號和履歷版本核對投遞紀錄。分開未送出、已送出待回覆和已收到結果，為下一輪選一項具體改動。"
        ],
        "question": "同一項功能在兩版履歷中如何呈現不同價值？請選一個數字，從原始紀錄重算並解釋。",
        "hours": 2,
        "refs": [
          {
            "label": "104 高雄後端職缺（動態頁待人工確認） · 核對工作內容與年資 · 動態職缺樣本，記下查詢日期與單筆網址",
            "url": "https://www.104.com.tw/jobs/search/?area=6001016000&jobcat=2007001016"
          },
          {
            "label": "GitHub Docs · About READMEs · About READMEs，交代使用與啟動步驟",
            "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
          },
          {
            "label": "GitHub Docs · Profile README · Adding a profile README，展示作品",
            "url": "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
          },
          {
            "label": "Python · statistics.median，核對中位數的計算",
            "url": "https://docs.python.org/3/library/statistics.html#statistics.median"
          },
          {
            "label": "GitHub Projects · Adding a date field，規劃投遞與追蹤日期欄位",
            "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-date-fields"
          }
        ],
        "lesson": {
          "before": "完成 AI32 職缺對照，備妥 AI33 作品證據。履歷草稿和投遞紀錄保存在個人環境，核對個資後再決定是否送出。",
          "lesson": "每句成果要能說出你做的調整、測量方式與限制。比較相同負載下兩版延遲時，先定義統計量和單位。練習數字留在練習紀錄，真實履歷只能使用自己的可查證結果。",
          "code": "from statistics import median\n\nbefore = [120, 90, 100, 100, 110]\nafter = [80, 70, 75, 85, 90]\nbase = median(before)\ncurrent = median(after)\nif base <= 0:\n    raise ValueError(\"基準必須大於零\")\nchange = (base - current) / base\nprint(f\"{base} ms → {current} ms，下降 {change:.0%}\")\nassert round(change, 2) == 0.20",
          "explain": "範例中位數由 100 ms 降為 80 ms，差 20 ms，相對降低 20%。只有兩組模擬樣本，未控制實際負載，不能推論正式環境也有相同效果。若結果為負，描述應改成上升。",
          "interview": "如果量測結果只在本機較快，履歷怎麼寫才準確？請展示一筆原始紀錄和計算式。",
          "evidence": "附兩份去識別履歷、各自對照的職缺、可重算結果及空白或實際的投遞表。未投遞也能驗收版面和證據，禁止虛構投遞。",
          "cases": {
            "A": "後端版說明工單狀態驗證，全端版呈現誤操作被阻擋的畫面。",
            "B": "附訂單測試的併發數和成功筆數，區分庫存正確性與速度。",
            "C": "附題庫規模、命中率分母和拒答案例，標示模型與資料版本。",
            "D": "用斷線補送測試說明後端順序保證與前端重試提示。",
            "E": "從原始標註重算報價欄位正確率，交代人工覆核範圍。",
            "F": "用演練時間線區分偵測耗時和恢復耗時，勿宣稱正式服務績效。"
          },
          "final": "挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "閱讀",
            "level": "獨立必修",
            "label": "獨立必修 · 閱讀"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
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
          "AI35-06",
          "AI35-02",
          "AI35-03",
          "AI35-09",
          "AI35-07",
          "AI35-04",
          "AI35-08",
          "AI35-05",
          "AI35-10"
        ],
        "steps": [
          "錄下簡短自介，說清楚目標職務、作品問題和自己完成的部分",
          "錄一段英文自介。用 I built…、My role was…、I verified… 交代作品、責任與驗證方式。接著用中文回答一題技術追問。",
          "不看範例寫出包含零事件使用者的 SQL，手算三筆預期結果再執行比對",
          "用字典完成事件去重，列出空輸入和重複 ID 的結果及時間空間複雜度",
          "將去重題改成按照事件時間保留最新一筆，加入亂序和同時間案例。先說明舊解法為何失敗，再獨立修正。",
          "白板設計一個非同步任務服務，標出送出、佇列、工作程序、結果與查詢 API。說明重送、逾時及重複執行的處理方式。",
          "畫出模型逾時時的資料流，依一次實作紀錄說明症狀、假設、修復與複測",
          "請 AI 扮演面試官，依去敏架構圖一次只追問一題。自己先回答，再查原始測試結果，補上一個替代方案與取捨。另外回到 AI22，說清楚檢索命中和正確拒答各用哪批題目作分母。",
          "回放錄音，標出需要查證的說法和下一個練習",
          "不看稿重做一次。自介、SQL、Python、系統設計、故障說明各記 0 至 2 分。0 為未完成，1 為需提示，2 為獨立重現且能回答追問。低於 2 的項目另排複測。"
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
          },
          {
            "label": "AWS Well-Architected Framework · Architecture，練習解釋架構選擇",
            "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
          }
        ],
        "lesson": {
          "before": "準備可錄音環境、白紙、Python 和練習資料庫。先遮住下方解法，獨立完成手寫及口述，再用範例校對。面試練習使用模擬資料。",
          "lesson": "回答設計題前，先確認流量、允許延遲、資料一致性與失敗情境。手寫題先說輸入和輸出，再選資料結構。若要求保留第一次出現的事件，後來遇到相同 ID 不應直接覆寫。",
          "code": "def first_events(events):\n    first = {}\n    for key, value in events:\n        if key not in first:\n            first[key] = value\n    return list(first.items())\n\ndata = [(2, \"open\"), (1, \"pending\"), (2, \"done\")]\nprint(first_events(data))\nassert first_events([]) == []\nassert first_events(data) == [(2, \"open\"), (1, \"pending\")]",
          "explain": "結果保留編號 2 的 open 和編號 1 的 pending，順序依首次出現。假設雜湊及鍵比較的平均成本固定，掃過 n 筆平均 O(n)，儲存 k 個不同鍵需 O(k)。如果需求改成最新事件，需先定義事件時間和同時刻的排序。",
          "interview": "若處理速度變慢十倍，你會先量什麼？哪個證據會讓你放棄目前的設計？",
          "evidence": "附中英文錄音、SQL 和 Python 手寫原稿與執行輸出、架構圖、故障複測及自評。能不看稿解釋取捨、指出 AI 協助和個人貢獻，仍需提示的題目保留待驗收。",
          "cases": {
            "A": "白板解釋同工單重送時如何避免重複扣料，再口述一次故障修復。",
            "B": "用兩條時間線解釋搶最後一件商品的鎖定範圍和吞吐量取捨。",
            "C": "畫出撤權後再次檢索的路徑，回答模型逾時與快取失效問題。",
            "D": "手寫去重函式，追問訊息亂序與斷線時如何決定補送起點。",
            "E": "口述辨識金額有誤時如何停止自動簽核並保留追蹤紀錄。",
            "F": "依一次實際演練說明如何排除錯誤假設，附原始觀測與複測結果。"
          },
          "final": "挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。",
          "language": "python"
        },
        "tags": [
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "面試",
            "level": "獨立必修",
            "label": "獨立必修 · 面試"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "手寫",
            "level": "獨立必修",
            "label": "獨立必修 · 手寫"
          },
          {
            "mode": "除錯",
            "level": "獨立必修",
            "label": "獨立必修 · 除錯"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "手繪",
            "level": "獨立必修",
            "label": "獨立必修 · 手繪"
          },
          {
            "mode": "協作",
            "level": "AI 協作",
            "label": "AI 協作"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          },
          {
            "mode": "驗收",
            "level": "獨立必修",
            "label": "獨立必修 · 驗收"
          }
        ]
      }
    ]
  }
};

# 自動化 · 90h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## T01 起 · Bash 引數

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T01 | 1h | Bash 引數 | 安全接收檔名 | 寫接收位置參數的腳本 | 輸出腳本名與數量 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | ShellCheck SC2086 查引號風險 |
| T02 | 1h | Bash 引數 | 安全接收檔名 | 測試空白檔名 | 單一路徑不被拆開 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | ShellCheck SC2086 查引號風險 |
| T03 | 1h | Bash 引數 | 安全接收檔名 | 測試星號字串 | 未展開同目錄檔名 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | ShellCheck SC2086 查引號風險 |
| T04 | 1h | Bash 引數 | 安全接收檔名 | 檢查漏傳參數 | 顯示用法並非零退出 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | ShellCheck SC2086 查引號風險 |
| T05 | 1h | Bash 引數 | 安全接收檔名 | 改為逐一處理 "$@" | 多個引數順序與內容完整 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | ShellCheck SC2086 查引號風險 |

- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## T06 起 · Bash 分流

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T06 | 1h | Bash 分流 | 區分資料與錯誤 | 造成功與失敗命令 | 記下兩個退出碼 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man tee 比較多路輸出 |
| T07 | 1h | Bash 分流 | 區分資料與錯誤 | 分離 stdout 與 stderr | 兩檔各含正確內容 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man tee 比較多路輸出 |
| T08 | 1h | Bash 分流 | 區分資料與錯誤 | 測試追加輸出 | 原資料仍在 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man tee 比較多路輸出 |
| T09 | 1h | Bash 分流 | 區分資料與錯誤 | 讓管線前段失敗 | 指出預設最後一段狀態 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man tee 比較多路輸出 |
| T10 | 1h | Bash 分流 | 區分資料與錯誤 | 開啟 pipefail 重跑 | 前段錯誤可被呼叫端捕捉 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man tee 比較多路輸出 |

- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## T11 起 · Bash 函式

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T11 | 1h | Bash 函式 | 批次檢查日誌 | 寫函式檢查可讀性 | 缺檔回非零 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man grep 比較正規表示式 |
| T12 | 1h | Bash 函式 | 批次檢查日誌 | 用 local 隔離計數 | 外層同名值不變 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man grep 比較正規表示式 |
| T13 | 1h | Bash 函式 | 批次檢查日誌 | 用 while read -r 逐行讀取 | 反斜線未消失 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man grep 比較正規表示式 |
| T14 | 1h | Bash 函式 | 批次檢查日誌 | 用 case 分類等級 | 未知等級有獨立計數 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man grep 比較正規表示式 |
| T15 | 1h | Bash 函式 | 批次檢查日誌 | 迴圈處理多個測試檔 | 各檔與總計能互相核對 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man grep 比較正規表示式 |

- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## T16 起 · Bash 清理

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T16 | 1h | Bash 清理 | 讓批次工作可重跑 | 建立專用暫存目錄 | 兩次暫存路徑不同 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man mktemp 查安全建立暫存檔 |
| T17 | 1h | Bash 清理 | 讓批次工作可重跑 | 以 EXIT trap 清理 | 正常結束無殘留 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man mktemp 查安全建立暫存檔 |
| T18 | 1h | Bash 清理 | 讓批次工作可重跑 | 注入中途錯誤 | 保留失敗碼且已清理 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man mktemp 查安全建立暫存檔 |
| T19 | 1h | Bash 清理 | 讓批次工作可重跑 | 測試 INT 中斷 | 中斷不破壞既有報告 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man mktemp 查安全建立暫存檔 |
| T20 | 1h | Bash 清理 | 讓批次工作可重跑 | 連跑兩次並比較結果 | 結果內容一致且無重複列 | [bash](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html) | man mktemp 查安全建立暫存檔 |

- **bash** [Ubuntu 24.04 LTS · bash(1) › Pipelines ／ QUOTING ／ Positional Parameters ／ REDIRECTION ／ Compound Commands ／ trap](https://manpages.ubuntu.com/manpages/noble/en/man1/bash.1.html)

## T21 起 · Git 整合

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T21 | 1h | Git 整合 | 解決分支衝突 | 在本機練習庫建功能分支並提交 | 分支含獨立提交 | [git](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | git merge --abort 查取消方式 |
| T22 | 1h | Git 整合 | 解決分支衝突 | 切回主線改不同檔 | 主線未帶入功能變動 | [git](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | git merge --abort 查取消方式 |
| T23 | 1h | Git 整合 | 解決分支衝突 | 合併並檢視圖 | 兩邊歷史皆可追溯 | [git](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | git merge --abort 查取消方式 |
| T24 | 1h | Git 整合 | 解決分支衝突 | 另開兩支修改同一行再合併 | 列出衝突檔與兩方意圖 | [git](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | git merge --abort 查取消方式 |
| T25 | 1h | Git 整合 | 解決分支衝突 | 手動整合並執行腳本測試 | 無標記殘留且兩方需求皆通過 | [git](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | git merge --abort 查取消方式 |

- **git** [Pro Git 第 2 版 §3.2 Basic Branching ／ Basic Merging ／ Basic Merge Conflicts](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)

## T26 起 · Python 分類

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T26 | 1h | Python 分類 | 把工單規則寫成函式 | 定義嚴重度函式 | 函式回傳標籤 | [py](https://docs.python.org/3.12/tutorial/controlflow.html) | typing 查型別提示 |
| T27 | 1h | Python 分類 | 把工單規則寫成函式 | 加入臨界值判斷 | 界線上下及等值符合規格 | [py](https://docs.python.org/3.12/tutorial/controlflow.html) | typing 查型別提示 |
| T28 | 1h | Python 分類 | 把工單規則寫成函式 | 用 for 匯總案例 | 總數吻合 | [py](https://docs.python.org/3.12/tutorial/controlflow.html) | typing 查型別提示 |
| T29 | 1h | Python 分類 | 把工單規則寫成函式 | 略過明確無效資料 | 另列略過筆數 | [py](https://docs.python.org/3.12/tutorial/controlflow.html) | typing 查型別提示 |
| T30 | 1h | Python 分類 | 把工單規則寫成函式 | 改成可指定門檻 | 預設與自訂結果差異可預測 | [py](https://docs.python.org/3.12/tutorial/controlflow.html) | typing 查型別提示 |

- **py** [Python 3.12 Tutorial §4.1 if ／ §4.2 for ／ §4.4 break and continue ／ §4.8 Defining Functions](https://docs.python.org/3.12/tutorial/controlflow.html)

## T31 起 · Python 檔案

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T31 | 1h | Python 檔案 | 處理 UTF-8 日誌 | 用 with 寫中英混合日誌 | 可正確重讀中文字 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | pathlib 查跨平台路徑 |
| T32 | 1h | Python 檔案 | 處理 UTF-8 日誌 | 逐行讀回 | 行數符合樣本 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | pathlib 查跨平台路徑 |
| T33 | 1h | Python 檔案 | 處理 UTF-8 日誌 | 加行號與固定寬度欄 | 欄位值未截斷 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | pathlib 查跨平台路徑 |
| T34 | 1h | Python 檔案 | 處理 UTF-8 日誌 | 另存摘要 | 原檔未變 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | pathlib 查跨平台路徑 |
| T35 | 1h | Python 檔案 | 處理 UTF-8 日誌 | 測試末行無換行 | 最後一筆仍計入 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | pathlib 查跨平台路徑 |

- **io** [Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json](https://docs.python.org/3.12/tutorial/inputoutput.html)

## T36 起 · JSON 報告

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T36 | 1h | JSON 報告 | 保存結構化結果 | 設計含版本的測試字典並序列化 | JSON 可解析 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | json 模組查 ensure_ascii |
| T37 | 1h | JSON 報告 | 保存結構化結果 | 讀回比對 | 型別與值一致 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | json 模組查 ensure_ascii |
| T38 | 1h | JSON 報告 | 保存結構化結果 | 加入巢狀事件清單 | 能取回指定事件 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | json 模組查 ensure_ascii |
| T39 | 1h | JSON 報告 | 保存結構化結果 | 排序鍵並縮排 | 重跑差異為空 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | json 模組查 ensure_ascii |
| T40 | 1h | JSON 報告 | 保存結構化結果 | 測試空事件集 | 空清單與缺欄可區分 | [io](https://docs.python.org/3.12/tutorial/inputoutput.html) | json 模組查 ensure_ascii |

- **io** [Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json](https://docs.python.org/3.12/tutorial/inputoutput.html)

## T41 起 · 例外處理

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T41 | 1h | 例外處理 | 分離輸入與程式錯誤 | 觸發不存在路徑 | 只捕捉對應例外 | [err](https://docs.python.org/3.12/tutorial/errors.html) | logging.exception 查例外日誌 |
| T42 | 1h | 例外處理 | 分離輸入與程式錯誤 | 捕捉無效 JSON | 列行列位置 | [err](https://docs.python.org/3.12/tutorial/errors.html) | logging.exception 查例外日誌 |
| T43 | 1h | 例外處理 | 分離輸入與程式錯誤 | 缺必要欄時主動 raise | 說明缺失欄名 | [err](https://docs.python.org/3.12/tutorial/errors.html) | logging.exception 查例外日誌 |
| T44 | 1h | 例外處理 | 分離輸入與程式錯誤 | 用 raise from 補上下文 | 原始錯誤鏈仍可追查 | [err](https://docs.python.org/3.12/tutorial/errors.html) | logging.exception 查例外日誌 |
| T45 | 1h | 例外處理 | 分離輸入與程式錯誤 | 加入 finally 並測成功與失敗 | 兩條路徑皆執行清理 | [err](https://docs.python.org/3.12/tutorial/errors.html) | logging.exception 查例外日誌 |

- **err** [Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions](https://docs.python.org/3.12/tutorial/errors.html)

## T46 起 · 命令列介面

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T46 | 1h | 命令列介面 | 封裝報告程式 | 新增 argparse 位置引數 | 能選擇輸入檔 | [arg](https://docs.python.org/3.12/library/argparse.html) | argparse 子命令拆分功能 |
| T47 | 1h | 命令列介面 | 封裝報告程式 | 新增整數門檻 | 非數字被拒 | [arg](https://docs.python.org/3.12/library/argparse.html) | argparse 子命令拆分功能 |
| T48 | 1h | 命令列介面 | 封裝報告程式 | 限制輸出格式 choices | 未知格式被拒 | [arg](https://docs.python.org/3.12/library/argparse.html) | argparse 子命令拆分功能 |
| T49 | 1h | 命令列介面 | 封裝報告程式 | 加入布林開關 | 有無開關行為可辨 | [arg](https://docs.python.org/3.12/library/argparse.html) | argparse 子命令拆分功能 |
| T50 | 1h | 命令列介面 | 封裝報告程式 | 補說明並測錯誤呼叫 | --help 成功且無效引數退出 2 | [arg](https://docs.python.org/3.12/library/argparse.html) | argparse 子命令拆分功能 |

- **arg** [Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method](https://docs.python.org/3.12/library/argparse.html)

## T51 起 · HTTP 用戶端

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T51 | 1h | HTTP 用戶端 | 讀取本機 JSON API | 建立本機測試 JSON 端點並 urlopen | 狀態為 200 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[http](https://docs.python.org/3.12/library/http.server.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | urllib.error 查 HTTPError |
| T52 | 1h | HTTP 用戶端 | 讀取本機 JSON API | 讀取回應標頭 | 記錄內容類型 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[http](https://docs.python.org/3.12/library/http.server.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | urllib.error 查 HTTPError |
| T53 | 1h | HTTP 用戶端 | 讀取本機 JSON API | 用 Request 指定 Accept | 端點收到指定標頭 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[http](https://docs.python.org/3.12/library/http.server.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | urllib.error 查 HTTPError |
| T54 | 1h | HTTP 用戶端 | 讀取本機 JSON API | 解析本文並驗證欄位 | 欄位值與測資一致 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[http](https://docs.python.org/3.12/library/http.server.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | urllib.error 查 HTTPError |
| T55 | 1h | HTTP 用戶端 | 讀取本機 JSON API | 處理不存在路徑 | 404 不產生成功報告 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[http](https://docs.python.org/3.12/library/http.server.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | urllib.error 查 HTTPError |

- **api** [Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects](https://docs.python.org/3.12/library/urllib.request.html)
- **http** [Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations](https://docs.python.org/3.12/library/http.server.html)
- **err** [Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions](https://docs.python.org/3.12/tutorial/errors.html)

## T56 起 · API 穩定性

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T56 | 1h | API 穩定性 | 限制重試與等待 | 建立延遲端點並設 timeout | 逾時有明確錯誤 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[retry](https://www.rfc-editor.org/rfc/rfc9110.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | RFC 9110 查 Retry-After |
| T57 | 1h | API 穩定性 | 限制重試與等待 | 模擬首次 503 後成功 | 兩次回應順序可重現 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[retry](https://www.rfc-editor.org/rfc/rfc9110.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | RFC 9110 查 Retry-After |
| T58 | 1h | API 穩定性 | 限制重試與等待 | 只對暫時錯誤重試 GET | 404 只呼叫一次 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[retry](https://www.rfc-editor.org/rfc/rfc9110.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | RFC 9110 查 Retry-After |
| T59 | 1h | API 穩定性 | 限制重試與等待 | 設定最多三次 | 持續失敗準時停止 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[retry](https://www.rfc-editor.org/rfc/rfc9110.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | RFC 9110 查 Retry-After |
| T60 | 1h | API 穩定性 | 限制重試與等待 | 記錄每次結果但排除敏感欄位 | 日誌無測試機密值 | [api](https://docs.python.org/3.12/library/urllib.request.html)、[retry](https://www.rfc-editor.org/rfc/rfc9110.html)、[err](https://docs.python.org/3.12/tutorial/errors.html) | RFC 9110 查 Retry-After |

- **api** [Python 3.12 · urllib.request › urlopen (timeout) ／ Request Objects](https://docs.python.org/3.12/library/urllib.request.html)
- **retry** [RFC 9110 §9.2.2 Idempotent Methods ／ §10.2.3 Retry-After ／ §15.6.4 503 Service Unavailable](https://www.rfc-editor.org/rfc/rfc9110.html)
- **err** [Python 3.12 Tutorial §8.3 Handling Exceptions ／ §8.4 Raising Exceptions ／ §8.5 Exception Chaining ／ §8.7 Defining Clean-up Actions](https://docs.python.org/3.12/tutorial/errors.html)

## T61 起 · 單元測試

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T61 | 1h | 單元測試 | 固定分類行為 | 建立 unittest 正常案例 | 能辨識測試名稱 | [test](https://docs.python.org/3.12/library/unittest.html) | unittest.mock 隔離外部依賴 |
| T62 | 1h | 單元測試 | 固定分類行為 | 加入空輸入 | 空集總數為零 | [test](https://docs.python.org/3.12/library/unittest.html) | unittest.mock 隔離外部依賴 |
| T63 | 1h | 單元測試 | 固定分類行為 | 用 subTest 覆蓋邊界 | 列出每組邊界 | [test](https://docs.python.org/3.12/library/unittest.html) | unittest.mock 隔離外部依賴 |
| T64 | 1h | 單元測試 | 固定分類行為 | 用 assertRaises 驗例外 | 錯誤類別吻合 | [test](https://docs.python.org/3.12/library/unittest.html) | unittest.mock 隔離外部依賴 |
| T65 | 1h | 單元測試 | 固定分類行為 | 故意改錯比較符再復原 | 有紅燈與修復後全綠兩份輸出 | [test](https://docs.python.org/3.12/library/unittest.html) | unittest.mock 隔離外部依賴 |

- **test** [Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases](https://docs.python.org/3.12/library/unittest.html)

## T66 起 · AWS CLI

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T66 | 1h | AWS CLI | 縮小唯讀查詢 | 在授權沙盒指定區域查 EC2 volumes | 記錄區域與去識別筆數 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html) | CLI pagination 分辨頁面與總數 |
| T67 | 1h | AWS CLI | 縮小唯讀查詢 | 用服務端狀態篩選 | 結果全符合狀態 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html) | CLI pagination 分辨頁面與總數 |
| T68 | 1h | AWS CLI | 縮小唯讀查詢 | 以 --query 擷取欄位 | 只含必要欄 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html) | CLI pagination 分辨頁面與總數 |
| T69 | 1h | AWS CLI | 縮小唯讀查詢 | 依大小排序 | 排序與手算相符 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html) | CLI pagination 分辨頁面與總數 |
| T70 | 1h | AWS CLI | 縮小唯讀查詢 | 以空集合測試相同查詢 | 空結果與權限錯誤可辨 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html) | CLI pagination 分辨頁面與總數 |

- **cli** [AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)

## T71 起 · JMESPath

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T71 | 1h | JMESPath | 建立資源清單 | 查授權沙盒 instances 的 Reservations | 列各層型別 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)、[io](https://docs.python.org/3.12/tutorial/inputoutput.html) | JMESPath tutorial 查投影空值 |
| T72 | 1h | JMESPath | 建立資源清單 | 展平 Instances | 實例數與逐組合計相等 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)、[io](https://docs.python.org/3.12/tutorial/inputoutput.html) | JMESPath tutorial 查投影空值 |
| T73 | 1h | JMESPath | 建立資源清單 | 投影狀態與類型 | 每筆欄位對齊 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)、[io](https://docs.python.org/3.12/tutorial/inputoutput.html) | JMESPath tutorial 查投影空值 |
| T74 | 1h | JMESPath | 建立資源清單 | 依狀態過濾再加欄名 | 僅留指定狀態 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)、[io](https://docs.python.org/3.12/tutorial/inputoutput.html) | JMESPath tutorial 查投影空值 |
| T75 | 1h | JMESPath | 建立資源清單 | 把 JSON 結果交 Python 複核 | 兩套彙總一致或附空集測資 | [cli](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)、[io](https://docs.python.org/3.12/tutorial/inputoutput.html) | JMESPath tutorial 查投影空值 |

- **cli** [AWS CLI latest · Filtering output in the AWS CLI › Server-side filtering ／ Client-side filtering · Flattening results ／ Adding labels to identifier values](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)
- **io** [Python 3.12 Tutorial §7.1.1 Formatted String Literals ／ §7.2.1 Methods of File Objects ／ §7.2.2 Saving structured data with json](https://docs.python.org/3.12/tutorial/inputoutput.html)

## T76 起 · Boto3 分頁

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T76 | 1h | Boto3 分頁 | 完整讀取測試物件 | 對授權測試前綴建 list_objects_v2 paginator | 列 API 與區域 | [boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | S3 ListObjectsV2 查延續權杖 |
| T77 | 1h | Boto3 分頁 | 完整讀取測試物件 | 用小 PageSize 迭代多頁測資 | 至少兩頁且無重複鍵 | [boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | S3 ListObjectsV2 查延續權杖 |
| T78 | 1h | Boto3 分頁 | 完整讀取測試物件 | 限制 MaxItems | 輸出未超上限 | [boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | S3 ListObjectsV2 查延續權杖 |
| T79 | 1h | Boto3 分頁 | 完整讀取測試物件 | 用 Prefix 排除其他測試資料 | 前綴外資料為零 | [boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | S3 ListObjectsV2 查延續權杖 |
| T80 | 1h | Boto3 分頁 | 完整讀取測試物件 | 用 search 取大小並核總數 | 與固定清單手算一致 | [boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | S3 ListObjectsV2 查延續權杖 |

- **boto** [Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)
- **stub** [botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)

## T81 起 · Stubber

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T81 | 1h | Stubber | 離線驗證 SDK 呼叫 | 用假憑證與 Stubber 設定成功回應 | 離線讀到預置結果 | [stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | botocore.exceptions 分辨客戶端錯誤 |
| T82 | 1h | Stubber | 離線驗證 SDK 呼叫 | 指定 expected_params | 正確參數可匹配 | [stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | botocore.exceptions 分辨客戶端錯誤 |
| T83 | 1h | Stubber | 離線驗證 SDK 呼叫 | 故意更動請求參數 | 錯誤參數觸發斷言 | [stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | botocore.exceptions 分辨客戶端錯誤 |
| T84 | 1h | Stubber | 離線驗證 SDK 呼叫 | 用 add_client_error 模擬拒絕 | AccessDenied 不被當空清單 | [stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | botocore.exceptions 分辨客戶端錯誤 |
| T85 | 1h | Stubber | 離線驗證 SDK 呼叫 | 檢查待用回應佇列 | 測試結束無待用回應 | [stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html) | botocore.exceptions 分辨客戶端錯誤 |

- **stub** [botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)

## T86 起 · 清單回歸

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| T86 | 1h | 清單回歸 | 交付可重現的查詢工具 | 串接 CLI 與分頁函式並建整合測試 | 固定測資輸出完整 | [test](https://docs.python.org/3.12/library/unittest.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)、[arg](https://docs.python.org/3.12/library/argparse.html)、[boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html) | venv 文件核對環境隔離 |
| T87 | 1h | 清單回歸 | 交付可重現的查詢工具 | 注入第二頁失敗 | 失敗時不覆寫上次成功結果 | [test](https://docs.python.org/3.12/library/unittest.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)、[arg](https://docs.python.org/3.12/library/argparse.html)、[boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html) | venv 文件核對環境隔離 |
| T88 | 1h | 清單回歸 | 交付可重現的查詢工具 | 增加輸出檔隔離測試 | 測試間無殘留 | [test](https://docs.python.org/3.12/library/unittest.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)、[arg](https://docs.python.org/3.12/library/argparse.html)、[boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html) | venv 文件核對環境隔離 |
| T89 | 1h | 清單回歸 | 交付可重現的查詢工具 | 以 discover 執行整套 | 列出發現案例數與狀態 | [test](https://docs.python.org/3.12/library/unittest.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)、[arg](https://docs.python.org/3.12/library/argparse.html)、[boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html) | venv 文件核對環境隔離 |
| T90 | 1h | 清單回歸 | 交付可重現的查詢工具 | 依 README 從乾淨環境複跑 | 無真實憑證仍產生相同測試結果 | [test](https://docs.python.org/3.12/library/unittest.html)、[stub](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)、[arg](https://docs.python.org/3.12/library/argparse.html)、[boto](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html) | venv 文件核對環境隔離 |

- **test** [Python 3.12 · unittest › Basic example ／ Test Discovery ／ Distinguishing test iterations using subtests ／ Test cases](https://docs.python.org/3.12/library/unittest.html)
- **stub** [botocore 1.45.8 · Stubber Reference › botocore.stub · add_response ／ add_client_error ／ assert_no_pending_responses](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)
- **arg** [Python 3.12 · argparse › ArgumentParser objects ／ The add_argument() method](https://docs.python.org/3.12/library/argparse.html)
- **boto** [Boto3 1.45.8 · Paginators › Creating paginators ／ Customizing page iterators ／ Filtering results with JMESPath](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)

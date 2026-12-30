# Phase 01｜Python 與 Git

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI01｜開發環境

目標｜能重建工作目錄

前置｜會建立資料夾即可。先準備 Python 3.10 以上、Git 與文字編輯器。以下指令使用 Linux 或 WSL。

最低實作｜在終端機建立 Git repo、虛擬環境與第一個功能分支，提交可執行的 CLI

終端機會從目前目錄尋找相對路徑。先用 pwd 和 ls 確認位置。虛擬環境隔離套件，Git 記錄程式。git add 只暫存當下的內容，之後的修改留在工作目錄。 例如 count = 2 是整數，name = "工單" 是字串，print(f"{name} 共 {count} 筆") 會印出「工單 共 2 筆」。

```python
from pathlib import Path
import sys

print(Path.cwd().name)
print(sys.prefix != sys.base_prefix)
```

<details><summary>先預測結果，再看解說</summary>

第一行輸出所在資料夾名稱。第二行比較執行中的 Python 與基底環境，使用 venv 時預期得到 True。試著從上一層啟動同一支程式，預測哪一行會變。

</details>

- [ ] AI01-01 【獨立必修 · 閱讀】執行 python3 --version 與 git --version，記錄環境及已能獨立完成的操作
- [ ] AI01-02 【獨立必修 · 手寫】在空資料夾執行 git init 和 python3 -m venv .venv，把 .venv/ 加入 .gitignore
- [ ] AI01-06 【獨立必修 · 閱讀】用 pwd、ls -a、cd 找到練習目錄，將範例存成 where.py，比較 python3 與 .venv/bin/python 的輸出。
- [ ] AI01-10 【獨立必修 · 除錯】從上一層目錄啟動 where.py，分別記錄找不到腳本和直譯器選錯時的症狀。改用正確相對路徑重試。
- [ ] AI01-07 【獨立必修 · 手寫】用變數保存一筆編號、名稱與整數數量，以 f-string 印出摘要。使用 .venv/bin/python -m pip --version 確認套件路徑。
- [ ] AI01-03 【獨立必修 · 手寫】建立 README，寫下啟動方式並提交，再用 git switch -c feat/cli 開分支
- [ ] AI01-04 【獨立必修 · 手寫】撰寫能列出一筆模擬資料的 main.py，用虛擬環境的 Python 執行
- [ ] AI01-08 【獨立必修 · 手繪】畫工作目錄、暫存區、提交紀錄三格。標上 git add 和 git commit 的方向。
- [ ] AI01-05 【獨立必修 · 驗收】對照 git diff 與 git diff --staged，提交後在新目錄複製此分支並依 README 重建
- [ ] AI01-09 【AI 協作】請 AI 扮演首次下載者，找出 README 遺漏的指令。自行驗證後草擬 GitHub PR 說明，僅保留本機草稿。

### 作品練習（六選一）

- 工廠設備維修｜列出一張報修單與設備編號
- 智慧倉儲與訂單｜印出訂單編號與品項數
- 企業 AI 知識庫｜列出文件代碼與版本
- 智慧客服與工單｜印出客服單號與優先序
- 智慧採購與審核｜列出請購單號與金額
- DevOps 事故分析｜顯示事故編號與嚴重度

### 獨立驗收

同一行先暫存再改一次，兩種 diff 各會顯示哪一次修改？如何從乾淨目錄重現 CLI 輸出？

從新目錄依 README 啟動，解釋 git diff 與暫存區差異

面試追問｜為何不提交 .venv？換一台機器時，哪些檔案足以重建環境？

證據｜附 README、提交短碼、重建指令及兩種 diff 的差異。換目錄可執行且能指出直譯器位置才通過。

### 核心參考

- [Pro Git 2e · Recording Changes to the Repository · Staging Modified Files，核對暫存區](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
- [Python 3 · venv · Creating virtual environments，隔離套件](https://docs.python.org/3/library/venv.html)
- [Python · Path.cwd，確認目前路徑](https://docs.python.org/3/library/pathlib.html#pathlib.Path.cwd)

延伸閱讀｜Python venv 用於隔離套件（待查）

## AI02｜資料結構與函式

目標｜表達作品的核心資料

前置｜能從終端機執行 main.py，會修改變數並讀懂輸出。

最低實作｜用有型別的函式新增、修改、刪除及依狀態查詢三筆模擬資料

list 保留順序和重複值，set 用來查是否看過，tuple 適合固定欄位的組合，dict 用 ID 找一筆資料。先手算每一輪，再動手寫。型別提示方便閱讀，輸入仍要自行驗證。 def 宣告函式，for 每輪取一組編號和狀態，if 只執行符合條件的縮排區塊。return 放在迴圈外，才能處理所有資料。

```python
def first_open(rows: list[tuple[str, str]]) -> list[str]:
    seen = set()
    result = []
    for key, state in rows:
        if state == 'open' and key not in seen:
            result.append(key)
            seen.add(key)
    return result

print(first_open([('A','closed'), ('B','open'), ('A','open'), ('B','open')]))
```

<details><summary>先預測結果，再看解說</summary>

只在符合 open 時才記住 ID，所以 A 的第一筆不會擋掉後面的有效紀錄。結果應為 ['B', 'A']。每筆只掃一次，集合查找平均為常數時間，整體平均 O(n)，額外空間 O(k)，k 為符合條件的不同 ID 數。

</details>

- [ ] AI02-01 【獨立必修 · 手寫】選一種主紀錄，列出 ID、狀態、標題與允許值
- [ ] AI02-11 【獨立必修 · 手寫】先用紙筆列出三筆 (編號, 狀態)，再用 for 迴圈和 if 算出各狀態筆數。加入未知編號後，區分查不到和數量為零。
- [ ] AI02-05 【獨立必修 · 閱讀】逐行追蹤範例，寫出每輪 key、state、seen、result，再執行核對。
- [ ] AI02-06 【獨立必修 · 手繪】畫出讀下一筆、比對狀態、判斷重複、加入結果、回到迴圈與結束的路徑。
- [ ] AI02-07 【獨立必修 · 手寫】關閉範例與 AI，改寫成依指定狀態篩選的函式。自行測試空清單、全重複及先關閉後開啟。
- [ ] AI02-08 【獨立必修 · 除錯】在練習副本把 seen.add 移到 if 前，將副本存成 debug_rows.py，執行 python3 -m pdb debug_rows.py。用 n 到 print 呼叫那行，再用 s 進入 first_open。用 n 執行到 seen 建立後，以 p seen 逐輪檢查並修正。
- [ ] AI02-02 【獨立必修 · 手寫】用 ID 當字典鍵，寫有參數及回傳型別的新增、修改、刪除和依狀態查詢函式
- [ ] AI02-03 【獨立必修 · 手寫】新增三筆後修改其中一筆，再刪除另一筆，列印每次查詢結果
- [ ] AI02-04 【獨立必修 · 驗收】重送已存在的 ID，再查沒有資料的狀態，核對原紀錄未被覆寫
- [ ] AI02-09 【AI 協作】請 AI 將一筆紀錄改寫成 dataclass。指出屬性與方法的差異，自己寫一個結案方法，驗證重複結案不改資料。
- [ ] AI02-10 【獨立必修 · 驗收】獨立處理未知狀態並證明錯誤輸入未寫入。比較用 list 和 set 去重的查找成本。

### 作品練習（六選一）

- 工廠設備維修｜按設備查未結案工單，同設備可有多張單
- 智慧倉儲與訂單｜按訂單號拒絕重複新增，查待出貨清單
- 企業 AI 知識庫｜用文件代碼與版本組成鍵，同文件允許不同版
- 智慧客服與工單｜按客服單號去重，查未回覆清單
- 智慧採購與審核｜按請購單號查待審資料，拒絕負金額
- DevOps 事故分析｜按事件 ID 去重，列出未復原事故

### 獨立驗收

若要保留原資料，新增和修改如何區分？用重複 ID 和零筆命中的輸出說明。

獨立示範重複 ID 被拒、空查詢回空清單，解釋 dict 的用途

面試追問｜同設備第二次報修會被去重嗎？說清楚選哪個欄位當鍵，以及換成 list 後的成本。

證據｜附手繪圖、CRUD 程式、三組輸入與實際輸出、一次除錯紀錄。換一組資料仍能保序、拒絕重複新增且不覆寫原值。

### 核心參考

- [Python 3 Tutorial · Data Structures · §5.5 Dictionaries，依 ID 查找紀錄](https://docs.python.org/3/tutorial/datastructures.html)
- [Python · Control Flow，迴圈與函式](https://docs.python.org/3/tutorial/controlflow.html)
- [Python · Classes，實例與方法](https://docs.python.org/3/tutorial/classes.html)
- [Python · pdb，逐行除錯](https://docs.python.org/3/library/pdb.html)

延伸閱讀｜dataclasses 用於替換巢狀字典（待查）

## AI03｜JSON 與例外

目標｜讓 CLI 重啟後保留資料

前置｜能用函式管理多筆資料，知道空集合和無效資料的差別。

最低實作｜拆出儲存模組，處理缺檔和格式錯誤

把終端機互動放在 main.py，讀寫放在 storage.py。只在檔案不存在時當成首次啟動。語法正確的 JSON 也可能有錯誤結構，寫入前要檢查。

```python
import json
from pathlib import Path

def load(path: Path) -> dict:
    try:
        data = json.loads(path.read_text(encoding='utf-8'))
    except FileNotFoundError:
        return {}
    if not isinstance(data, dict):
        raise ValueError('預期以 ID 為鍵的物件')
    return data

from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    file = Path(folder) / "records.json"
    print(load(file))
    file.write_text('{"A": "open"}', encoding="utf-8")
    print(load(file))
    file.write_text("[]", encoding="utf-8")
    try:
        load(file)
    except ValueError as exc:
        print(exc)
```

<details><summary>先預測結果，再看解說</summary>

這段只負責讀取和確認最外層型別。JSONDecodeError 會傳到呼叫端，CLI 應提示原因並結束，不能接著儲存。先捕捉 JSONDecodeError 再處理較廣的 ValueError。 預期依序看到空字典、含 A 的字典與型別錯誤提示。

</details>

- [ ] AI03-01 【獨立必修 · 手寫】把讀取、寫入抽到 storage.py，明確指定 UTF-8 與 JSON 格式
- [ ] AI03-05 【獨立必修 · 閱讀】比較缺檔、空檔、{}、[] 的執行結果，指出哪兩種會回傳空字典。
- [ ] AI03-06 【獨立必修 · 手繪】畫出讀取、解析、驗證、修改、儲存的流程，圈出禁止寫入的分支。
- [ ] AI03-02 【獨立必修 · 手寫】首次啟動只在找不到檔案時建立空集合，其他讀取錯誤顯示原因並停止寫入
- [ ] AI03-07 【獨立必修 · 手寫】自己寫 save，使用 json.dumps、ensure_ascii=False 和 UTF-8。讀回時逐筆檢查必要欄位及狀態。
- [ ] AI03-03 【獨立必修 · 驗收】新增兩筆後關閉 CLI，再啟動並比對 ID 和欄位
- [ ] AI03-04 【獨立必修 · 除錯】複製資料到測試檔，截斷末尾再讀取，比對失敗前後原始位元組
- [ ] AI03-08 【獨立必修 · 除錯】把測試副本換成合法 JSON 但缺狀態的紀錄，確認顯示原因，檔案內容不變。
- [ ] AI03-09 【獨立必修 · 面試】解釋為什麼廣泛捕捉所有例外後回傳空字典可能造成資料遺失，列出重現與修復證據。
- [ ] AI03-10 【進階選修】在練習目錄把寫入拆成同目錄暫存檔與 Path.replace。模擬替換前失敗，比較舊檔內容並說明此做法的限制。

### 作品練習（六選一）

- 工廠設備維修｜重啟後查回同設備兩張工單
- 智慧倉儲與訂單｜重啟後比對待出貨數量
- 企業 AI 知識庫｜重載後同文件兩個版本都存在
- 智慧客服與工單｜重載後保留中文對話摘要
- 智慧採購與審核｜重載後比對金額和核准狀態
- DevOps 事故分析｜重啟後區分已復原與未復原事故

### 獨立驗收

缺檔與 JSON 損壞時各該採取什麼動作？如何證明錯誤處理沒有覆蓋資料？

重啟後比對資料，示範損壞檔案不被覆寫並解釋例外範圍

面試追問｜讀到空檔、缺檔和權限不足，哪些情況可以建立新資料？如何證明沒有誤寫？

證據｜附重啟前後輸出、損壞測試副本的位元組比較及錯誤訊息。語法或欄位錯誤時必須停止寫入。

### 核心參考

- [Python 3 Tutorial · Reading and Writing Files · §7.2.2 json，序列化與讀回](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)
- [Python · Errors and Exceptions，例外處理](https://docs.python.org/3/tutorial/errors.html)
- [Python · Path.replace，替換檔案](https://docs.python.org/3/library/pathlib.html#pathlib.Path.replace)

延伸閱讀｜Python Errors and Exceptions 用於細分錯誤（待查）

## 階段驗收

從乾淨目錄啟動 CLI，新增兩筆、拒絕重複 ID、修改再刪除一筆。重啟後核對剩餘資料，證明損壞的副本未被覆寫。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

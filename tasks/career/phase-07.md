# Phase 07｜快取與背景任務

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI23｜Redis 快取

目標｜減少重複查詢

前置｜能按部門及角色查出統計。範例只用字典和模擬時鐘，完整作品另需本機 Redis 練習實例與 Python redis 套件。

最低實作｜為統計 API 加入含角色範圍的快取鍵、TTL 和寫入失效

Cache Aside 先查快取，沒命中便讀資料庫再放入快取。TTL 限制保留時間，但在過期前仍可能讀到舊值。快取鍵必須區分所有會影響可見資料的條件。每次讀取前先驗證身分與權限。寫入成功提交後再清除受影響的快取。

```python
db = {"A": 3, "B": 7}
cache = {}
def count(team, role, now):
    key = (team, role, "open")
    if key in cache and now < cache[key][0]:
        return "hit", cache[key][1]
    cache[key] = (now + 5, db[team])
    return "miss", db[team]

assert count("A", "reader", 0) == ("miss", 3)
assert count("A", "reader", 1) == ("hit", 3)
assert count("B", "reader", 2) == ("miss", 7)
db["A"] = 4
print(count("A", "reader", 3), count("A", "reader", 5))
cache.clear()
```

<details><summary>先預測結果，再看解說</summary>

第 3 秒仍是舊值 3，第 5 秒重新取得 4。這個範例刻意漏掉更新時失效，方便觀察過期前的風險。最後只清除範例內的字典。實際 Redis 應只刪除相關鍵，避免影響其他用途。

</details>

- [ ] AI23-05 【獨立必修 · 手繪】畫出命中、未命中和 Redis 無法連線三條路，標出資料庫讀取次數以及每次權限檢查的位置。
- [ ] AI23-06 【獨立必修 · 閱讀】逐秒推演範例，寫下第一次過期時刻。比較插入 key 後五秒與最後讀取後五秒的差別。
- [ ] AI23-07 【獨立必修 · 手寫】在專用練習實例用 SET lab:demo 3 EX 5，立即執行 TTL lab:demo，五秒後再查 GET 和 TTL，對照不存在的鍵。
- [ ] AI23-01 【獨立必修 · 閱讀】先記錄兩個部門查詢統計 API 的正確結果與資料庫查詢次數
- [ ] AI23-02 【獨立必修 · 手寫】用部門、角色及篩選條件組合 Redis 鍵，讀不到時回查資料庫並設定 TTL
- [ ] AI23-08 【獨立必修 · 除錯】在範例的資料更新後加入 cache.pop(("A", "reader", "open"), None)，驗證第 3 秒重新讀取且不清掉 B 的項目。
- [ ] AI23-09 【AI 協作】請 AI 列出某筆更新影響的角色及不同篩選組合，自己檢查遺漏的快取鍵。若有個人資料範圍，也要區分使用者。
- [ ] AI23-03 【獨立必修 · 驗收】連續查詢兩次，更新一筆紀錄並在提交後讓受影響的鍵失效
- [ ] AI23-04 【獨立必修 · 除錯】在練習環境模擬 Redis 失聯，核對回退結果與跨部門資料範圍
- [ ] AI23-10 【獨立必修 · 驗收】模擬資料庫寫入回滾及成功各一次，證明不會公開未提交的新值。比對快取與資料庫實際結果。
- [ ] AI23-11 【獨立必修 · 面試】若舊查詢在清除快取後才回填，你會如何用短 TTL 或版本鍵降低舊值滯留的風險？

### 作品練習（六選一）

- 工廠設備維修｜按廠區和角色快取待修數，結案後核對各篩選條件。
- 智慧倉儲與訂單｜預留庫存後更新倉庫摘要，實際扣庫存仍以交易判定。
- 企業 AI 知識庫｜將租戶、權限範圍和有效文件版本放入鍵，換版後驗證舊段落消失。
- 智慧客服與工單｜按客服及會話快取未讀數，接手後檢查原負責人的可見範圍。
- 智慧採購與審核｜按主管和部門快取待簽數，核准後驗證舊數字失效。
- DevOps 事故分析｜依服務與錯誤碼合併短時間告警，復原時結束本次合併區間。

### 獨立驗收

兩名角色使用相同篩選條件時為何不能總是共用快取？用更新前後的計數證明失效策略有效。

對照冷熱查詢及更新後結果，說明 Redis 不可用時如何讀原始資料

面試追問｜快取命中時為何仍須授權？如果 Redis 失聯且所有請求一起回資料庫，會發生什麼事？

證據｜附兩部門的命中狀態、資料庫查詢數、過期時間、寫入及失聯前後的實際結果。不得用快取決定尚可銷售的數量。

### 核心參考

- [Redis · EXPIRE · EXPIRE 指令，用 TTL 限制快取期限](https://redis.io/docs/latest/commands/expire/)
- [Redis · TTL，核對秒數、沒有過期時間及鍵不存在的回傳值](https://redis.io/docs/latest/commands/ttl/)

延伸閱讀｜Cache Aside 用於分析過期資料（待查）

## AI24｜任務佇列

目標｜把耗時處理移出請求

前置｜能建立 API、使用唯一約束。先跑記憶體模擬，再準備本機專用 Redis broker、Celery 及資料庫。

最低實作｜用 Celery 建立背景工作、排程與進度查詢，模擬暫時失敗後重試

API 把工作放入訊息佇列後，可先回傳 202 和狀態查詢位置。worker 取件處理，排程器按時間送件。暫時性錯誤可限制次數並逐次延長等待，格式錯誤應直接停止。同一份工作可能被送達多次，因此業務鍵必須在持久層保證結果唯一。

```python
from collections import deque

pending = deque([("doc-v2", 0), ("bad", 0), ("doc-v2", 0)])
done, failed = {}, []
while pending:
    key, attempt = pending.popleft()
    if key in done:
        continue
    if key == "bad":
        failed.append(key)
    elif attempt == 0:
        pending.append((key, attempt + 1))
    else:
        done[key] = "已完成"
print(done, failed)
assert done == {"doc-v2": "已完成"} and failed == ["bad"]
```

<details><summary>先預測結果，再看解說</summary>

兩筆相同工作第一次都遇到模擬暫時錯誤，重排後只有第一份成功結果會保留。bad 代表永久錯誤。字典只適合單程序示範，多個 worker 仍要靠同一資料庫的唯一約束及交易。

</details>

- [ ] AI24-05 【獨立必修 · 手繪】畫 API、broker、worker、結果表與進度查詢。區分每次派送的工作 ID 和重送時保持一致的業務鍵。
- [ ] AI24-06 【獨立必修 · 手寫】在虛擬環境執行 python -m pip install 'celery[redis]'，在 jobs.py 建立 Celery 應用 app，指定專用本機 broker，先註冊一個接收模擬文件編號的任務。
- [ ] AI24-07 【獨立必修 · 閱讀】用 celery -A jobs:app worker -l INFO 啟動練習工作程序。確認任務已註冊，先以 delay 送出一筆並查看接收日誌。
- [ ] AI24-01 【獨立必修 · 手寫】選一項耗時工作，讓 API 建立工作 ID、送入 Celery 並回傳查詢位置
- [ ] AI24-08 【獨立必修 · 手寫】設定 app.conf.beat_schedule 後，另開終端機啟動唯一的排程器 celery -A jobs:app beat -l INFO。下一步用現有 worker 觀察一次週期工作，記錄該期業務鍵後停止排程器。
- [ ] AI24-02 【獨立必修 · 手寫】啟動本機 worker，記錄等待、執行及完成狀態，再由排程觸發一次
- [ ] AI24-03 【獨立必修 · 除錯】讓第一次處理模擬暫時失敗，設定退避與最大重試次數
- [ ] AI24-09 【獨立必修 · 除錯】給外部讀取設定逾時，讓測試替身每次都超時。初次加兩次重試後轉失敗狀態，將工作 ID 和原因寫入本機告警紀錄。
- [ ] AI24-10 【AI 協作】請 AI 協助列出暫時性和永久性錯誤。自己補一個狀態不明的案例，先查既有結果再決定是否重送。
- [ ] AI24-04 【獨立必修 · 驗收】持相同業務識別碼重送兩次，以唯一約束避免重複結果，核對工作日誌及資料列數
- [ ] AI24-11 【獨立必修 · 驗收】修正模擬依賴後人工重送耗盡次數的工作，確認只留下單一結果，且無權的角色不能查看工作內容。
- [ ] AI24-12 【進階選修】把解析程序畫成獨立微服務，列出拆分後新增的通訊失敗、版本相容及監控成本，決定是否值得拆分。

### 作品練習（六選一）

- 工廠設備維修｜每週生成保養清單，重送同週同設備工作只留一份。
- 智慧倉儲與訂單｜重送同一訂單取消事件，只釋放一次已預留庫存。
- 企業 AI 知識庫｜以租戶、文件和版本當業務鍵，索引建置成功後才切換版本。
- 智慧客服與工單｜模擬連線中斷後用訊息 ID 補送，驗證不會顯示兩份。
- 智慧採購與審核｜同版報價解析兩次，只建立一份明細，失敗時可人工重跑。
- DevOps 事故分析｜重播延遲告警，避免舊事故重送後重開已復原事件。

### 獨立驗收

若工作已寫入結果卻在確認完成前中斷，再次執行時靠什麼防止重複？哪些錯誤不該重試？

同一任務重送兩次只留一份結果，解釋冪等鍵與重試上限

面試追問｜工作已完成但確認訊息遺失時，哪些動作可能重做？業務鍵能保護資料庫以外的副作用嗎？

證據｜附工作轉態、排程紀錄、重試間隔、耗盡後的告警與人工重送結果。能區分永久錯誤並證明重送不會重複寫入。

### 核心參考

- [Celery stable · Tasks · Retrying，設定失敗重試](https://docs.celeryq.dev/en/stable/userguide/tasks.html)
- [Celery · Periodic Tasks · Introduction 與 Entries，設定單一排程器及週期任務](https://docs.celeryq.dev/en/stable/userguide/periodic-tasks.html)

延伸閱讀｜Celery Periodic Tasks 用於排程維護（待查）

## AI25｜併發與負載

目標｜避免同一筆資料被重複處理

前置｜已會交易、HTTP 狀態碼和非同步函式。示範僅在單一 Python 程序執行，作品壓測限自己可重設的本機練習服務。

最低實作｜並發送出 100 次請求競爭 10 個名額，加入條件更新或列鎖再比較

兩個請求若都先讀到還有名額，稍後再分別扣除，就可能超賣。把判斷與扣減放在同一個資料庫 UPDATE，並在同一交易寫入成功紀錄。Rate Limit 限制一定期間內允許的請求數，無法取代庫存交易。p95 表示約 95% 的觀測耗時不超過該值，需交代計算法與樣本。

```python
import asyncio

async def run(protect):
    seats = 1
    lock = asyncio.Lock()
    async def claim():
        nonlocal seats
        if seats <= 0:
            return False
        await asyncio.sleep(0)
        seats -= 1
        return True
    async def request():
        if protect:
            async with lock:
                return await claim()
        return await claim()
    outcomes = await asyncio.gather(request(), request())
    return sum(outcomes), seats

async def main():
    unsafe = await run(False)
    safe = await run(True)
    print(unsafe, safe)
    assert unsafe == (2, -1) and safe == (1, 0)

asyncio.run(main())
```

<details><summary>先預測結果，再看解說</summary>

等待點讓第二個協程趁第一個還沒扣除時也通過檢查。加鎖後只有一個成功。asyncio.Lock 只協調共用這把鎖的工作，部署多個程序時要在共用資料庫維護條件。

</details>

- [ ] AI25-05 【獨立必修 · 手繪】用兩條時間線標出讀取、讓出執行權、扣減與提交。圈出兩次讀到最後一個名額的位置。
- [ ] AI25-01 【獨立必修 · 手寫】在本機練習服務建立 10 個名額，記錄初值和資料庫連線上限
- [ ] AI25-06 【獨立必修 · 手寫】固定資料版本、用戶端並行上限與逾時。每次請求以單調時鐘計時，分別記錄成功、額滿、限流、逾時與服務錯誤。
- [ ] AI25-02 【獨立必修 · 手寫】用非同步用戶端同時送出 100 個不同識別碼的單筆申請，保存每筆耗時與結果
- [ ] AI25-07 【獨立必修 · 手寫】對指定活動執行 UPDATE slots SET remaining = remaining - 1 WHERE id = 1 AND remaining > 0 RETURNING remaining，檢查有回傳列才新增成功紀錄。寫入失敗時回滾。
- [ ] AI25-03 【獨立必修 · 手寫】在交易內加入剩餘量大於零的條件更新，依受影響列數決定是否成功
- [ ] AI25-04 【獨立必修 · 驗收】重置練習資料後用相同條件重跑，核對成功紀錄、剩餘量、拒絕原因與第 95 百分位延遲
- [ ] AI25-09 【獨立必修 · 手寫】將全部耗時由小到大排列，用無條件進位法取第 ceil(0.95 × n) 筆，100 筆取第 95 筆。另列逾時數和成功請求的 p95。
- [ ] AI25-08 【獨立必修 · 除錯】另開限流實驗，每位使用者每個固定時間窗最多五次，第六次回 429。核對下個時間窗恢復，勿混入原本的名額實驗。
- [ ] AI25-10 【AI 協作】請 AI 比較兩份去識別的延遲報告，自己核對樣本數、連線池等待和錯誤率，確認沒有把快速拒絕當作效能提升。
- [ ] AI25-11 【獨立必修 · 驗收】核對成功紀錄不重複、剩餘量非負、成功數加剩餘量為 10。若沒有逾時或服務錯誤且申請均符合資格，應有 10 筆成功。
- [ ] AI25-12 【獨立必修 · 面試】如果改成兩個 worker，說明程序內鎖為何不足，並比較條件更新與 SELECT FOR UPDATE 的使用時機。

### 作品練習（六選一）

- 工廠設備維修｜同時申請最後一件備品，核對領料和庫存兩張表。
- 智慧倉儲與訂單｜讓兩個程序競爭最後一件商品，核對成功訂單和剩餘量。
- 企業 AI 知識庫｜同時切換同一文件的兩個新版本，確保只有一個有效版本。
- 智慧客服與工單｜兩位客服同時接單，核對只有一人取得負責權。
- 智慧採購與審核｜兩位主管處理同一待審單，確認只新增一筆有效簽核。
- DevOps 事故分析｜兩人同時認領事故，核對認領紀錄及待處理數。

### 獨立驗收

怎麼分辨正常額滿和服務錯誤？請用成功筆數及剩餘量說明為何沒有超額，並指出鎖定哪一列。

附成功筆數、剩餘量、p95 延遲與失敗原因，解釋鎖的範圍

面試追問｜如果 p95 下降但 429 增加，你能斷言服務變快嗎？請從分母、成功數和資料一致性解釋。

證據｜附同條件前後兩輪的原始結果、p95 算法、分類計數及最終資料庫查詢。個別請求超時時另查業務鍵，避免將未知結果算成失敗。

### 核心參考

- [PostgreSQL 17 · Explicit Locking · §13.3.2 Row-Level Locks，保護名額](https://www.postgresql.org/docs/17/explicit-locking.html)
- [Python 3 · asyncio Synchronization Primitives · Lock，驗證單程序互斥](https://docs.python.org/3/library/asyncio-sync.html)
- [PostgreSQL 17 · UPDATE · RETURNING，判斷條件更新結果](https://www.postgresql.org/docs/17/sql-update.html)
- [Redis · INCR，對照固定時間窗計數器](https://redis.io/docs/latest/commands/incr/)

延伸閱讀｜Deadlocks 用於檢視鎖定順序（待查）

## 階段驗收

在本機練習環境讓 100 筆請求競爭 10 個名額，確認最多 10 筆成功且餘額正確。模擬快取失聯和背景工作重送，比對結果、事件數與第 95 百分位延遲。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

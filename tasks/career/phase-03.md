# Phase 03｜PostgreSQL

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI07｜資料表與遷移

目標｜避免無效關聯

前置｜能說明 API 裡的一筆 JSON 紀錄有哪些欄位。準備可建立資料表的本機 PostgreSQL 練習庫、psql 及 Python 虛擬環境。用獨立連線執行每段 SQL，先確認目前沒有其他未提交的工作。

最低實作｜畫使用者、主紀錄與事件 ER 圖，以 SQLAlchemy 和 Alembic 建表並加外鍵與唯一約束

每張表描述一種事物，每列是一個實例。主鍵識別這一列，外鍵指向另一張表的鍵。把姓名放在使用者表，工單只存負責人的 ID，改名時只需更新一列。外部單號加上 NOT NULL 和 UNIQUE，才能同時拒絕缺值和重複。先用暫存表練習，再把設計寫成可追蹤的遷移檔。

```sql
BEGIN;
CREATE TEMP TABLE owners (id int PRIMARY KEY, name text NOT NULL);
CREATE TEMP TABLE jobs (
  id int PRIMARY KEY,
  ticket text NOT NULL UNIQUE,
  owner_id int NOT NULL REFERENCES owners(id),
  state text NOT NULL CHECK (state IN ('open', 'done'))
);
INSERT INTO owners VALUES (1, '小安');
INSERT INTO jobs VALUES (10, 'A1', 1, 'open'), (11, 'A2', 1, 'open');
UPDATE jobs SET state = 'done' WHERE id = 10 RETURNING ticket, state;
DELETE FROM jobs WHERE id = 11 RETURNING ticket;
SELECT ticket, state FROM jobs ORDER BY id;
ROLLBACK;
```

<details><summary>先預測結果，再看解說</summary>

UPDATE 只把 A1 改成 done，DELETE 回傳 A2。最後查到一列 A1、done。ROLLBACK 會撤銷這次交易裡的建表與資料異動。若要改寫範例，請在 ROLLBACK 前插入你的指令。

</details>

- [ ] AI07-05 【獨立必修 · 閱讀】在 psql 執行 SELECT current_database(), current_user, version()，確認連到專用練習庫，再逐行執行範例。
- [ ] AI07-06 【獨立必修 · 手寫】關閉範例，在暫存表插入三筆資料。先用 SELECT 和 WHERE 核對目標，沿用條件分別修改、刪除一筆，用 RETURNING 檢查各自影響的列。
- [ ] AI07-07 【獨立必修 · 手繪】把重複出現的姓名拆到使用者表，標出改名前後要更新幾列。再指出若要保留當時姓名，哪些欄位應另存快照。
- [ ] AI07-01 【獨立必修 · 手繪】畫出使用者、主紀錄、事件的主鍵、外鍵與一對多方向
- [ ] AI07-08 【AI 協作】在已啟用的虛擬環境用 python -m pip install SQLAlchemy alembic 'psycopg[binary]'，執行 alembic init migrations。請 AI 解讀 env.py，自己以環境變數指定練習庫連線，核對資料庫名稱，勿貼出連線字串。
- [ ] AI07-02 【獨立必修 · 手寫】在 SQLAlchemy 宣告模型，替外部編號加唯一約束，將 metadata 交給 Alembic
- [ ] AI07-09 【獨立必修 · 手寫】閱讀 alembic revision --help，找到 --autogenerate 的用途。先寫下預期的升版和降版順序，下一步用 alembic revision --autogenerate -m initial 產生遷移後再核對。
- [ ] AI07-03 【獨立必修 · 手寫】在空白練習庫產生遷移，閱讀變更後執行 alembic upgrade head
- [ ] AI07-04 【獨立必修 · 除錯】分開嘗試寫入不存在的父 ID 及重複編號，各自回滾並保存約束名稱
- [ ] AI07-10 【獨立必修 · 驗收】在另一個空白練習庫只用遷移檔重建，用 alembic current 核對版本，再以 psql 的 \d 檢查主鍵、外鍵與唯一約束。

### 作品練習（六選一）

- 工廠設備維修｜設備可有多張工單，領料明細分別參照工單和零件。測試不存在的工單會被拒絕。
- 智慧倉儲與訂單｜讓倉庫和品號組合唯一，用檢查約束限制預留量介於零與實際量之間。
- 企業 AI 知識庫｜讓同一文件可有多個版本，拒絕同一版本出現重複的段落序號。
- 智慧客服與工單｜用對話和成員的組合鍵保存已讀序號，驗證同一人能加入不同對話。
- 智慧採購與審核｜讓明細指向確切的報價版本，確認建立新版時舊版明細仍可查。
- DevOps 事故分析｜用服務和來源事件編號組成唯一約束，驗證不同服務可使用相同編號。

### 獨立驗收

若事件只存使用者姓名而不存關聯，改名會造成什麼問題？請從兩次失敗說明資料庫如何保護關聯。

空庫完成遷移，展示孤兒紀錄和重複值被拒，解釋正規化取捨

面試追問｜為什麼程式已經先查過單號，資料庫仍需要 UNIQUE？請用兩個同時送出的請求解釋。

證據｜附 ER 圖、CRUD 輸出、遷移版本及兩次約束錯誤。可從空庫重建並指出每次寫入失敗的原因才通過。

### 核心參考

- [PostgreSQL 17 · Constraints · §5.5，限制重複值及外鍵](https://www.postgresql.org/docs/17/ddl-constraints.html)
- [Alembic · Tutorial · Creating an Environment，建立遷移目錄](https://alembic.sqlalchemy.org/en/latest/tutorial.html)
- [PostgreSQL 17 · 第 6 章 Data Manipulation，練習新增、修改、刪除與 RETURNING](https://www.postgresql.org/docs/17/dml.html)

延伸閱讀｜Alembic Tutorial 用於演練降版（待查）

## AI08｜彙總查詢

目標｜找出沒有活動的使用者

前置｜能用主鍵找出一筆紀錄，也能沿著外鍵指出事件屬於誰。先拿紙列出三人的預期筆數。

最低實作｜用 LEFT JOIN、GROUP BY 與 CTE 彙整每人的事件數，與 ORM 版本對照

先決定結果每列代表誰。GROUP BY 把同一人的事件合併成一列，WITH 幫這段子查詢取名。從完整使用者名單做 LEFT JOIN 可以保留沒有事件的人，COALESCE 把缺少的計數換成零。想保留每一筆原始事件並替它排名時，再用視窗函式。

```sql
WITH people(id) AS (VALUES (1), (2), (3)),
events(id, owner_id) AS (VALUES (11,2), (12,3), (13,3), (14,3)),
totals AS (
  SELECT owner_id, COUNT(*) AS n
  FROM events GROUP BY owner_id
)
SELECT p.id, COALESCE(t.n, 0) AS event_count
FROM people AS p LEFT JOIN totals AS t ON p.id = t.owner_id
ORDER BY p.id;
```

<details><summary>先預測結果，再看解說</summary>

三列依序為 (1,0)、(2,1)、(3,3)。totals 只計算事件表本身，所以 COUNT(*) 正確。若改成先 LEFT JOIN 再分組，使用者 1 的補空列也會被 COUNT(*) 算進去，應改用 COUNT(e.id) 計算非空事件鍵。

</details>

- [ ] AI08-01 【獨立必修 · 手寫】準備三名使用者，分別建立 0、1、3 筆事件
- [ ] AI08-05 【獨立必修 · 手繪】畫出三人和四筆事件的配對。先預測 INNER JOIN 和 LEFT JOIN 在分組前各產生幾列，再實際核對。
- [ ] AI08-02 【獨立必修 · 手寫】用 CTE 按使用者彙總事件，再由使用者 LEFT JOIN 結果，缺值用 COALESCE 補零
- [ ] AI08-06 【獨立必修 · 手寫】改用 WHERE NOT EXISTS 搭配關聯子查詢找出零事件使用者。保留外層使用者 ID 和內層 owner_id 的比對條件。
- [ ] AI08-07 【獨立必修 · 除錯】把彙總改到 LEFT JOIN 之後，同時列出 COUNT(*) 和 COUNT(e.id)，找出有差異的那一列並修正。
- [ ] AI08-08 【進階選修】保留範例的 events，改寫查詢，使用 ROW_NUMBER() OVER (PARTITION BY owner_id ORDER BY id DESC) 排名。外層只取第一名，預期得到 11 和 14。
- [ ] AI08-09 【AI 協作】請 AI 預測逐人查詢會送出幾次 SQL。先寫下自己的估計，使用全新的 ORM Session 排除舊物件快取，再比較。
- [ ] AI08-03 【獨立必修 · 手寫】用 ORM 先逐人讀事件，再改成一次彙總查詢
- [ ] AI08-04 【獨立必修 · 除錯】開啟 SQL 日誌，比對兩版查詢次數及三列計數
- [ ] AI08-10 【獨立必修 · 驗收】加一位沒有事件的人和一筆屬於第二人的事件，獨立重算四列並執行兩版查詢。核對結果為 0、2、3、0。

### 作品練習（六選一）

- 工廠設備維修｜統計每台設備近一個月的報修數，保留零筆設備，再篩出至少兩次的設備。
- 智慧倉儲與訂單｜按倉庫和品號計算實際量減預留量，確認沒有預留紀錄時仍保留全部庫存。
- 企業 AI 知識庫｜先限制租戶與可見範圍，再找每份文件可讀的最高版本，核對段落數。
- 智慧客服與工單｜比對各成員已讀序號與訊息序號，列出每位客服的未讀數，包含零筆。
- 智慧採購與審核｜找出最新版仍待覆核的請購單，避免多筆明細讓同一單重複計數。
- DevOps 事故分析｜依服務彙總五分鐘內的告警，保留未發生告警的服務。

### 獨立驗收

改用 INNER JOIN 後誰會消失？若再加入十名使用者，兩版 ORM 各會多送幾次 SQL？

展示零事件使用者仍在結果中，從 SQL 日誌辨認 N+1

面試追問｜取得一份名單後又對每個人各查一次，總共會執行幾次 SQL？若只需要筆數，載入完整事件會多傳哪些資料？

證據｜附手算表、修正前後的 SQL 和去識別化查詢日誌。兩版筆數必須相同，彙總版新增使用者後仍只執行一次查詢。

### 核心參考

- [PostgreSQL 17 · Joins Between Tables · §2.6，保留無事件的列](https://www.postgresql.org/docs/17/tutorial-join.html)
- [PostgreSQL 17 · Table Expressions · §7.2.3 GROUP BY，分組計數](https://www.postgresql.org/docs/17/queries-table-expressions.html)
- [SQLAlchemy 2.0 · Summary of Relationship Loading Styles，比對關聯載入查詢數](https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html)
- [PostgreSQL 17 · §7.8 WITH Queries，拆解彙總查詢](https://www.postgresql.org/docs/17/queries-with.html)
- [PostgreSQL 17 · §3.5 Window Functions，比較逐列排名與分組](https://www.postgresql.org/docs/17/tutorial-window.html)

延伸閱讀｜SQLAlchemy Relationship Loading 用於減少查詢（待查）

## AI09｜交易邊界

目標｜避免主紀錄和歷程不一致

前置｜會讀外鍵錯誤並查詢兩張關聯表。先在單一連線執行暫存表示範，再準備兩個連向同一練習庫的 psql 視窗 A 和 B。雙連線實驗使用 AI07 建立的共用表，暫存表只在原連線可見。

最低實作｜在同一交易更新狀態並寫入歷程，讓第二步刻意失敗

ACID 分別關注全部成功或撤銷、維持資料規則、並行交易能看見哪些異動，以及提交後的持久性。BEGIN 開始交易，COMMIT 確認，ROLLBACK 撤銷。儲存點可以只撤銷指定位置之後的操作。若狀態和歷程必須一致，就要把儲存點放在兩次寫入之前。

```sql
BEGIN;
CREATE TEMP TABLE tickets (id int PRIMARY KEY, state text);
CREATE TEMP TABLE history (ticket_id int REFERENCES tickets(id));
INSERT INTO tickets VALUES (1, 'open');
SAVEPOINT before_change;
UPDATE tickets SET state = 'done' WHERE id = 1;
INSERT INTO history VALUES (1);
SELECT state, (SELECT count(*) FROM history) FROM tickets;
ROLLBACK TO before_change;
SELECT state, (SELECT count(*) FROM history) FROM tickets;
ROLLBACK;
```

<details><summary>先預測結果，再看解說</summary>

第一次查到 done 和 1，回到儲存點後查到 open 和 0。這裡主動撤銷成功的操作。練習外鍵錯誤時，交易進入錯誤狀態，先執行 ROLLBACK 或回到先前的儲存點，再發下一筆查詢。

</details>

- [ ] AI09-05 【獨立必修 · 閱讀】先遮住解說，預測兩次 SELECT 的狀態與筆數。指出最後一個 ROLLBACK 和 ROLLBACK TO 的差異。
- [ ] AI09-01 【獨立必修 · 閱讀】記下測試主紀錄的初始狀態與歷程筆數
- [ ] AI09-02 【獨立必修 · 手寫】把狀態更新和事件新增放入同一交易，只在兩步完成後提交
- [ ] AI09-03 【獨立必修 · 除錯】以無效事件外鍵讓第二步失敗，回滾後用另一連線查兩張表
- [ ] AI09-04 【獨立必修 · 驗收】換成有效事件重試，對照失敗與成功後的狀態和筆數
- [ ] AI09-06 【獨立必修 · 手繪】畫 A、B 兩條時間線，標上交易開始、寫入、讀取、提交和回滾，預測另一條連線在哪一步看見新值。
- [ ] AI09-07 【獨立必修 · 手寫】B 執行 BEGIN ISOLATION LEVEL READ COMMITTED 並讀取一列。A 開始交易修改該列，B 在 A 提交前後各查一次，記錄何時看見新值，再結束 B 的交易。
- [ ] AI09-08 【獨立必修 · 手寫】將 B 換成 REPEATABLE READ。先查一次建立快照，A 再修改並提交。比較 B 在同一交易內和開新交易後的結果。
- [ ] AI09-09 【獨立必修 · 除錯】A 在交易內以 SELECT … FOR UPDATE 鎖住同一列，B 在交易內用 FOR UPDATE NOWAIT 查該列。記錄拒絕原因，回滾 B 及 A，再由 B 重試並結束交易。
- [ ] AI09-10 【獨立必修 · 面試】用實測輸出分別解釋原子性、隔離性和列鎖。說明為何這些測試無法單獨驗證斷電後的持久性。

### 作品練習（六選一）

- 工廠設備維修｜同一交易扣庫存並新增領料明細。用不存在的工單讓新增失敗，確認庫存復原。
- 智慧倉儲與訂單｜把預留量增加和預留單新增綁在一起，讓重複單號觸發回滾。
- 企業 AI 知識庫｜同時發布文件版本與段落，故意提供無效段落，確認讀者仍看到舊版。
- 智慧客服與工單｜同時寫入回覆與客服單狀態，讓回覆寫入失敗後檢查案件是否仍待處理。
- 智慧採購與審核｜兩位主管同時嘗試簽核，讓其中一人持有列鎖，另一人重試前先重讀狀態。
- DevOps 事故分析｜同步記錄事故復原與時間軸事件，事件失敗時確認事故仍為處理中。

### 獨立驗收

若第一步就提交，第二步失敗後會留下什麼？兩張表一起回滾能不能證明其他連線的讀取隔離等級？

對照成功與回滾後兩表內容，解釋原子性和隔離性

面試追問｜為何同一個交易連續兩次 SELECT 可能看到不同資料？需要一致報表時，你會如何決定交易範圍？

證據｜附成功與失敗時兩張表的狀態、兩種隔離等級的讀取時間線和列鎖重試結果。實驗最後確認兩個視窗都已結束交易。

### 核心參考

- [PostgreSQL 17 · Transactions · §3.4，確認交易與回滾](https://www.postgresql.org/docs/17/tutorial-transactions.html)
- [PostgreSQL 17 · §13.2 Transaction Isolation，對照兩種交易快照](https://www.postgresql.org/docs/17/transaction-iso.html)
- [PostgreSQL 17 · §13.3 Explicit Locking，辨識列鎖衝突](https://www.postgresql.org/docs/17/explicit-locking.html)

延伸閱讀｜Transaction Isolation 用於比較並行讀取（待查）

## AI10｜索引選擇

目標｜改善列表查詢

前置｜會使用 WHERE、ORDER BY、LIMIT。範例在同一個練習連線一次執行，先將兩份計畫保存下來。要加做比較，將查詢放在最後的 ROLLBACK 之前。

最低實作｜產生一萬筆模擬資料，建立複合索引前後執行 EXPLAIN ANALYZE

B-tree 複合索引依欄位順序排列。查某一狀態最新的紀錄時，先依狀態定位，再按時間取前幾筆。EXPLAIN 顯示預估計畫，ANALYZE 選項會真的執行查詢。讀取計畫時先找掃描和排序，再比較預估列數、實際列數及執行時間。

```sql
BEGIN;
CREATE TEMP TABLE requests AS
SELECT n AS id, CASE WHEN n % 100 = 0 THEN 'open' ELSE 'done' END AS state,
       timestamp '2026-01-01' + n * interval '1 minute' AS created_at
FROM generate_series(1, 10000) AS g(n);
ANALYZE requests;
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM requests WHERE state = 'open' ORDER BY created_at DESC LIMIT 20;
CREATE INDEX requests_recent ON requests (state, created_at DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM requests WHERE state = 'open' ORDER BY created_at DESC LIMIT 20;
ROLLBACK;
```

<details><summary>先預測結果，再看解說</summary>

每 100 筆有一筆 open，共 100 筆。查詢應選出 ID 10000、9900，依此遞減到 8100。EXPLAIN ANALYZE 只顯示計畫，要看 ID 請單獨執行 SELECT。規劃器會考量成本和資料分布，沒有使用索引也要記錄實際結果。

</details>

- [ ] AI10-01 【獨立必修 · 手寫】在練習庫產生一萬筆含不同狀態與建立時間的紀錄並更新統計
- [ ] AI10-05 【獨立必修 · 手寫】用 GROUP BY state 和 COUNT(*) 核對兩種狀態的比例，手算最新三筆 open 的 ID。
- [ ] AI10-02 【獨立必修 · 手寫】固定一個低占比狀態，依時間倒序取前 20 筆，保存 EXPLAIN ANALYZE
- [ ] AI10-06 【獨立必修 · 閱讀】建立索引前，先讀第一次計畫的掃描與排序節點。單獨執行相同的 SELECT，依序保存 20 個 ID。範例時間每筆相差一分鐘，若自備資料有相同時間，兩次查詢都用 ORDER BY created_at DESC, id DESC。
- [ ] AI10-03 【獨立必修 · 手寫】建立狀態與建立時間的複合索引，重跑同一查詢數次
- [ ] AI10-07 【獨立必修 · 驗收】維持同一批資料，建立索引後再執行 AI10-06 的原始 SELECT，逐一比對先前保存的 20 個 ID 和順序。範例應由 10000 每次減 100 到 8100。
- [ ] AI10-04 【獨立必修 · 驗收】比對掃描、排序、實際列數與耗時，記錄資料量和快取條件
- [ ] AI10-08 【AI 協作】把去識別的兩份計畫交給 AI 解讀。自行對照節點和實際列數，找出一個有證據的判斷與一個仍需量測的假設。
- [ ] AI10-09 【進階選修】把條件改為 done，再分別保留及移除 LIMIT 20。比較掃描方式，解釋取得少量已排序資料和讀取大部分資料的成本差別。
- [ ] AI10-10 【獨立必修 · 面試】記錄 SELECT pg_size_pretty(pg_relation_size('requests_recent')) 的結果，說明每次新增或更動索引鍵時的維護成本，提出保留或移除索引的理由。

### 作品練習（六選一）

- 工廠設備維修｜按設備查最近 20 張工單，測試設備編號與報修時間的複合索引。
- 智慧倉儲與訂單｜按倉庫和出貨狀態查最舊待出庫訂單，比對排序節點是否改變。
- 企業 AI 知識庫｜按租戶和文件編號查最新三版，檢查索引欄位順序是否符合查詢。
- 智慧客服與工單｜按對話編號查指定序號後的 20 則訊息，確認續傳順序不變。
- 智慧採購與審核｜按覆核狀態及提交時間取最早的 20 張請購單，分別測試常見和少見狀態。
- DevOps 事故分析｜以服務名稱和時間範圍查事故前後各五分鐘的事件，比對掃描列數與耗時。

### 獨立驗收

若改查最常見的狀態，規劃器還會選同一個索引嗎？用兩份計畫說明讀取收益與寫入代價。

附兩份執行計畫，解釋掃描方式、耗時和寫入代價

面試追問｜如果兩筆紀錄的建立時間相同，如何讓前 20 筆穩定重現？新增 ID 作為排序條件後，你會重新檢查哪些計畫節點？

證據｜附資料分布、相同查詢前後的執行計畫、結果 ID 和多次量測紀錄。指出排序或掃描改變的原因及一項寫入代價，不用單次耗時判定成敗。

### 核心參考

- [PostgreSQL 17 · Using EXPLAIN · §14.1.2 EXPLAIN ANALYZE，量測查詢](https://www.postgresql.org/docs/17/using-explain.html)
- [PostgreSQL 17 · §11.3 Multicolumn Indexes，判斷複合索引欄位順序](https://www.postgresql.org/docs/17/indexes-multicolumn.html)

延伸閱讀｜Multicolumn Indexes 用於選擇欄位順序（待查）

## 階段驗收

從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

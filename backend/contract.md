# 進度同步契約草案

本文件供後續實作與驗收使用。目前網站仍只在瀏覽器記錄進度。以下路由、資料表及離線佇列均尚未建立。

## 資料邊界

- 原 GitHub Pages 保留單機功能與 JSON 備份。同步站在另一個 origin 提供相同的靜態教材與同源 `/v1`。兩站不能直接讀取彼此的儲存空間，搬移時由使用者先匯出，再到另一站選檔。
- 教材以 Git 為準。從同一版 [產生器](../scripts/build_web.py) 與 [作品清單](../docs/projects.js) 發布版本代號、分路線的任務 ID 集合、每個任務的步驟 ID 集合和作品代號。伺服器只使用已發布清單，請求不能自訂教材。既有 ID 不挪作他用。
- 每人每條路線一份完整快照，僅含有紀錄的任務。未列出的任務視為未開始，PUT 省略既有任務等同移除該筆紀錄。切換 A–F 只改主作品，沿用同一份求職進度。兩條路線不加總，不把線上資料自動寫入 PROGRESS、labs 或 GitHub Issues。
- 同步站預設使用匿名本機空間。首次登入時分別顯示匿名及遠端資料，讓本人選擇是否搬移。帳號切換、登入、網路恢復都不能當成匯入同意。

## PostgreSQL 資料模型

下列欄位預設 NOT NULL。各 UUID 由伺服器產生，時間使用 timestamptz。唯一索引與外鍵同時界定資料歸屬。

| 資料表 | 欄位及約束 |
|---|---|
| owners | owner_id uuid PK，issuer text，subject text，created_at。UNIQUE (issuer, subject)。以驗證過的 OIDC 身分配對，不用電子郵件合併帳號。 |
| login_attempts | state_hash bytea PK，browser_binding_hash bytea，nonce_hash bytea，verifier_ciphertext bytea，expires_at。只存完成登入所需的短期資料，一次性消耗，逾時清除。 |
| sessions | sid_hash bytea PK，owner_id FK → owners，csrf_hash bytea，expires_at，revoked_at 可空。依 owner_id 與 expires_at 建索引，登出即撤銷。 |
| path_snapshots | owner_id FK → owners，path text CHECK IN ('cloud','career')，revision bigint CHECK > 0，representation bytea，updated_at。PK (owner_id,path)。每次成功替換遞增 revision，原始 UTF-8 JSON 依位元組原樣保存，GET 不再序列化。 |
| write_receipts | owner_id、path 以複合外鍵連到 path_snapshots，request_id uuid，request_digest bytea，result_revision bigint CHECK > 0，status smallint CHECK IN (200,201)，expires_at。PK (owner_id,path,request_id)。依 expires_at 清理，保留 24 小時。 |

刪除帳號時依外鍵連鎖清除工作階段、路線與收據。登入嘗試沒有 owner，獨立依到期時間清除。業務資料只開放給 API 角色。快照與收據採 PostgreSQL RLS，對讀寫同時限制 owner_id 必須等於交易內由已驗證 session 設定的值，缺值拒絕。連線池使用交易區域設定，執行角色不得擁有資料表或略過 RLS。查詢仍明確帶 owner_id 和 path。

選擇原始 JSON 是為了保留 PUT 與 GET 完全相同的表述，讓強 ETag 可直接對應寫入結果。v1 不查詢個人筆記內容。限制本文為 20 MiB，代理與 API 採相同上限，先做大小與格式檢查再寫入。快照需保護如個資，收據只留比對摘要、狀態與版本，不另存筆記。

## FastAPI 與瀏覽器

同步站僅接受同源瀏覽器存取，所有私人回應使用 `Cache-Control: no-store`，不得放入 Service Worker 快取。寫入與登出須驗證精確 Origin、session 及 `X-CSRF-Token`。cookie 使用 `__Host-` 前綴、Secure、HttpOnly、SameSite=Lax、Path=/，不設 Domain。API 只從 session 取得 owner，拒絕本文或查詢參數夾帶的 owner。

| 路由 | 成功回應與操作 |
|---|---|
| GET /v1/login | 302 至指定 OIDC 供應者。建立一次性 state、nonce、瀏覽器綁定與 PKCE S256，回呼網址固定。 |
| GET /v1/callback | 驗證瀏覽器綁定、state 與期限，在 API 端用 code、verifier 換取並驗證身分，核對 issuer、audience、簽章、時效與 nonce。輪替 session 後 303 回站內固定頁面。失敗不建 session。 |
| GET /v1/session | 已登入回 200 與下例，未登入回 401。csrfToken 僅留在記憶體，重新取得時可由 session 祕密導出同一值並比對已存摘要，避免多分頁互相失效。 |
| POST /v1/logout | 撤銷目前 session，回 204 並清除 cookie。 |
| GET /v1/paths/{path} | 首次尚無快照回 404 path_missing，存在時回 200、完整 JSON 及強 ETag。 |
| PUT /v1/paths/{path} | 首建回 201 與 Location，替換回 200，均回強 ETag 與原樣快照。 |

以下為假資料，版本代號僅示意。登入後的 session 回應不含供應者的 token。

```json
{"owner":"58203940-9759-4d00-9ea2-f8f06d4650e8","csrfToken":"<session-bound>","curriculumVersion":"git-example-1"}
```

首次建立求職快照：

```http
PUT /v1/paths/career HTTP/1.1
Content-Type: application/json
Origin: https://sync.example.org
X-CSRF-Token: <session-bound>
If-None-Match: *
Idempotency-Key: 18cab6d3-1cc7-4ea4-98fb-2e57b9478ee8

{"version":1,"path":"career","curriculumVersion":"git-example-1","project":"B","progress":{"AI01":{"state":"進行中","minutes":45,"note":"補上安裝說明","estimate":1.25}}}
```

另一條路線已經由 GET 取得版本，以下請求替換該路線的全部紀錄：

```http
PUT /v1/paths/cloud HTTP/1.1
Content-Type: application/json
Origin: https://sync.example.org
X-CSRF-Token: <session-bound>
If-Match: "cloud-7"
Idempotency-Key: d5eaf4b9-70f7-44dc-a31a-419a87285bf1

{"version":1,"path":"cloud","curriculumVersion":"git-example-1","progress":{"L01":{"state":"待驗收","minutes":60,"note":"待重建環境"}}}
```

範例省略瀏覽器自帶的 cookie。正式 ETag 包含帳號、路線與修訂的不可逆識別，還原資料庫後、恢復流量前先清空全部舊收據與登入嘗試、撤銷 session 並輪替版本前綴以避免舊標籤重新生效。ETag 是不透明值，客戶端保留雙引號原樣傳回，不自行推算。只有確定為 404 path_missing 才能嘗試首建。一次只能傳一種條件，更新只接受單一強 ETag，拒絕萬用 If-Match、弱標籤及多值。

### 驗證與一致性

- 只收 UTF-8 JSON 物件。拒絕重複欄位、未知欄位、型別轉換與非有限數值。version 必須為整數 1，path 必須與網址一致，career 必填 project A–F，cloud 不得有 project。
- progress 以該路線教材 ID 為鍵。每筆必填 state、minutes、note。狀態限未開始、進行中、待驗收、通過、需補強。minutes 是 0–999999 的整數，表示累計分鐘。note 最多 5000 個 UTF-16 code units，與現有網頁一致，通過時去除首尾空白後不得為空。僅 career 可選填 estimate，介於 0 與 9999，最多兩位小數，缺省沿用教材值。伺服器不推定驗收通過。
- 兩條路線任務皆可選填 daily，鍵為台灣時區有效且不晚於當日的 YYYY-MM-DD 日期，值為正整數分鐘。總和不得超過 minutes，差額保留為未分配。省略即無日期紀錄。日期和步驟是同一總數的不同拆分，不能相加。匯出保留此欄，衝突以完整任務為單位。
- 僅 career 任務可選填 stepProgress，例如 `{"AI01-01":{"done":true,"minutes":15}}`。鍵限該任務的固定步驟 ID，每項只允許布林 done 和非負整數 minutes（上限 999999），兩者必填。步驟分鐘合計不得超出任務 minutes，差額為其他分鐘。舊檔省略此欄即無明細，不推定任何勾選。匯出保留此欄，衝突以完整任務為單位處理，避免重複累計。
- 每次 PUT 帶新的 UUID 作 Idempotency-Key。先驗證身分、來源、大小與標頭格式，再於同一交易鎖定該使用者的 owners 列，讓兩個同時首建的請求也有先後順序。在同一把鎖內先刪除該 owner、path、key 已過期的收據，再以相同三欄查有效收據，比對方法、路徑、條件標頭及原始本文的摘要。相同鍵不同內容回 409。相同內容且尚為原結果版本，重送原成功回應，不再遞增版本。若已有更新版本則回 412，提示重新讀取。
- 無有效收據才檢查教材版本、ID 和資料結構，核對寫入條件後一次提交快照和收據。任一步驟失敗均回滾。收據到期後仍需滿足原條件，不能因重試而略過版本檢查。兩路線寫入會短暫共用帳號鎖，v1 以每位使用者低頻寫入為前提。
- 舊教材快照仍可 GET 及匯出。若發現版本變更，前端先更新同版教材，比對 ID 及其差異。遇到已移除或無法辨識的 ID，保留原檔、列出未對應項目，待使用者確認映射或排除後才能提交。不得自動改寫進度或把缺少的任務算成通過。

錯誤統一回傳代碼與欄位位置，例如 `{"error":{"code":"invalid_progress","field":"progress.AI01.note"}}`。不回傳原始筆記、權杖或資料庫例外。

| HTTP | 處理方式 |
|---|---|
| 400、415 | 標頭、JSON 語法或媒體格式錯誤，修正後再送。 |
| 401、403 | session 失效或來源、CSRF 不符，停止同步，重新確認身分。 |
| 404 | 區分 path_missing 與未知路由。 |
| 409 | curriculum_changed 先更新教材，key_reused 先檢查是否改動已送出的請求。 |
| 412、428 | 條件不符時重新 GET 比對，缺少條件時補上正確基準。 |
| 413、422 | 超過上限或欄位無效，列出修正方式並保留原稿。 |
| 429、5xx | 保留佇列，遵循 Retry-After 或有限次退避。 |

## 舊 JSON 匯入與還原

依 [現有匯出程式](../docs/app.js) 接受兩種檔案。原 Pages 的 localStorage 值本身不含完整匯出外殼，請從「進度管理」分別匯出。Cloud Support 檔沒有 path，求職檔必須指定 career。

```json
{"version":1,"progress":{"L01":{"state":"待驗收","minutes":60,"note":"待重建環境"}}}
```

```json
{"version":1,"path":"career","project":"B","progress":{"AI01":{"state":"進行中","minutes":45,"note":"補上安裝說明","estimate":1.25}}}
```

1. 在瀏覽器解析選取的檔案，以目前教材核對所有欄位。缺少 path 僅可辨識為舊 Cloud Support 格式。拒絕混用路線、缺少作品或驗收證據、錯誤版本及重複鍵。列出位置，整份不寫入。
2. 明示目前帳號、路線與作品，先讀取最新遠端快照及本機未送變更。未送變更先解決或另存。預覽通過數、實際分鐘、新增、變更、相同、僅目標有的筆數及逐項差異。例：遠端有 AI01、AI02，匯入檔只含已修改的 AI01，預覽應標出一筆變更、一筆可能移除。
3. 預設保留僅目標有的項目，衝突逐筆選擇。若選擇整份取代，另列將移除的 ID，包括匯入空檔時的全部紀錄。允許匯出目前快照後取消，取消不寫入本機或遠端。
4. 本人確認後，補齊路線與教材版本，套用預覽當時的 ETag 或首建條件執行 PUT。預覽後若有新版本則重做比對。離線時只保留匯入草案，連線後重新預覽才可送出。
5. 同步站可反向匯出上述 v1 格式，移除 curriculumVersion，cloud 另移除 path。下載不包含 owner、cookie、佇列、ETag 或其他路線。匯出未送草案時應明示其狀態。原 Pages 不會自動清除任何舊資料。

## 離線同步、衝突與登出

同步站以 IndexedDB 依 owner、path 分區，匿名資料獨立。每份保存最近成功基準、ETag、本機工作副本和待送操作。已載入網站時即使 API 中斷仍可編輯及匯出。儲存失敗時保留畫面內容並提供下載，不能顯示「已同步」。

1. 編輯時保留開啟表單時的本機序號與基準。在 IndexedDB 讀寫交易內重讀最新工作副本，序號相符才更新並遞增。若序號已變，依第 3 步以原表單基準、表單修改與最新副本逐筆比對；有衝突時結束交易，提示選擇後再核對序號。禁止將舊分頁的完整副本配上新 ETag 送出。每條路線同時只發一筆，送出前凍結本文位元組、條件、操作鍵與本機序號。新編輯留在較新的工作副本，成功回應只能更新基準並移除對應操作，不能蓋過後續編輯。
2. 首次操作、重新連線及更新 CSRF 時均以 GET /v1/session 確認 owner 符合本機工作區，才接受新 token。每次登入、登出或切換帳號都換一個本機世代，透過 BroadcastChannel 通知各分頁。所有回應在顯示或寫入前需比對請求當時的 owner 和世代與目前儲存的值，不符就丟棄。恢復同步時確認 owner 未變，再用原操作鍵、原條件與完全相同本文重試結果未知的操作。成功後若仍有更新，以新 ETag 和新鍵續送。不同帳號不得借用佇列。多分頁以 IndexedDB 交易取得限時送出權，伺服器條件仍為最後防線。
3. 遇到 412，取回最新遠端，針對共同基準、本機、遠端做三方比對。以整筆任務和 project 各為比對單位。單邊改動採該側，雙邊相同只留一次，雙邊不一致或一邊刪除一邊修改時由本人選擇。沒有共同基準時使用匯入預覽。解決後再驗證整份資料，以最新 ETag 及新鍵送出。
4. 例如基準 AI01 為 30 分鐘，手機改成 45、桌機改成 60。保留兩份筆記供核對，不能加成 105，也不能以裝置時間覆蓋。若手機改 AI01、桌機改 AI02，則可保留兩筆。若兩台同時首建，後到者收到 412，先取得已建立快照再比對。
5. 登出前若仍有未送資料，提供取消、先同步或匯出後明確捨棄。完成登出即通知所有分頁，清除該帳號在記憶體及 IndexedDB 的內容、佇列與 CSRF，阻止舊請求回應重新寫入。保留匿名空間與其他帳號的隔離。換帳號先走同一流程。session 自然到期時鎖住舊草案，僅同一 owner 重新登入後可恢復。
6. 離線無法撤銷 HttpOnly session。此時提供本機鎖定，明示尚未完成伺服器登出。恢復連線後先確認原帳號、補送登出並確認失效，再允許自動同步。若已更換身分，禁止以新帳號代送舊資料或撤銷新 session。


## 帳號刪除及復原防護

首版採人工受理。同步站的帳號頁提供匯出與刪除申請指引，需求人透過維運窗口提出申請。維運人員以重新登入的 OIDC 身分核對本人與目標 owner，確認已知會兩條路線及未同步草稿的影響，取得第二次確認後執行。不得只憑電子郵件或使用者填入的 UUID 刪除。

1. 在獨立於應用資料庫和其備份的受限儲存區，先記下隨機 owner_id、申請時間與處理狀態。不得記錄 subject、筆記或 token。寫入失敗時停止操作。維運流程鎖定目標帳號、撤銷工作階段並以交易刪除 owner 與相依資料。完成後紀錄刪除時間；中途失敗保持封鎖並依未結案件續作。
2. 完成紀錄至少保留 15 天，且到所有包含該 owner 的備份與暫存副本淘汰後才清除。未結案件不得自動到期。重新註冊產生新的 owner_id。
3. 還原時先隔離流量，套用刪除清單（含未結案件）並確認舊 owner、快照和收據均不存在。清單不可讀時不得開放流量。另依前述規則撤銷所有舊 session、輪替 ETag 前綴、清除舊收據後才開放登入。私人裝置上的舊匯出檔與離線草稿無法遠端抹除，須另行告知本人。

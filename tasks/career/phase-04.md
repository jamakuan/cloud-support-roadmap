# Phase 04｜權限與業務流程

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI11｜身分驗證

目標｜保護使用者帳號

前置｜能用 FastAPI 和資料庫建立帳號資料。只用本機假帳號，登入實驗另裝 PyJWT 與 pwdlib[argon2]。下例使用標準函式庫，可直接執行。

最低實作｜實作註冊、密碼雜湊、登入及過期權杖處理，設定從環境讀取

登入時，密碼雜湊函式庫驗證輸入，服務端再提供後續請求使用的身分證明。Session 通常由伺服器保存檔案或紀錄，瀏覽器只持有隨機識別碼。簽章 JWT 的內容可讀，驗證端須檢查簽章、有效期限及適用對象。OAuth 2.0 描述授權委派，登入身分可由 OpenID Connect 提供。先把「何時失效」寫成可重現的規則。

```python
def current_user(sessions, sid, now):
    record = sessions.get(sid)
    if record is None or now >= record["expires"]:
        return None
    return record["user"]

# 示範資料只用於推演時間，實際服務由框架管理 Session。
sessions = {"demo": {"user": "employee", "expires": 30}}
print([current_user(sessions, "demo", t) for t in (29, 30, 31)])
sessions.pop("demo")
assert current_user(sessions, "demo", 29) is None
```

<details><summary>先預測結果，再看解說</summary>

輸出是員工代稱、None、None。到期那一刻已失效。移除紀錄後，即使用到期前的測試時間也找不到該 Session。對只查簽章和期限的 JWT，清掉瀏覽器資料無法讓其他副本立即失效。

</details>

- [ ] AI11-05 【獨立必修 · 閱讀】執行範例，替未知 Session ID 補一個斷言，說明驗證失敗時為何不能直接取出 user。
- [ ] AI11-06 【獨立必修 · 手繪】畫註冊、登入、讀取受保護資源三趟請求，標出資料庫保存的欄位與回應中必須排除的欄位。
- [ ] AI11-01 【獨立必修 · 手寫】設定本機環境變數讀取簽署設定與有效期限，範本只列名稱
- [ ] AI11-07 【獨立必修 · 手寫】用測試設定取消一個必要環境值，確認程式在啟動時拒絕缺漏，訊息只指出變數名稱。
- [ ] AI11-02 【獨立必修 · 手寫】用維護中的密碼雜湊函式庫處理模擬帳號註冊，確認資料表沒有明文欄位
- [ ] AI11-08 【獨立必修 · 手寫】用假帳號測試密碼正確與錯誤兩個分支，確認失敗時回 401，訊息不揭露帳號是否存在。
- [ ] AI11-09 【獨立必修 · 閱讀】對照 JWT 的 sub、exp、iss、aud 與服務的驗證設定。固定允許的演算法，要求必要欄位存在，資料中不放密碼或個資。
- [ ] AI11-03 【獨立必修 · 手寫】登入時驗證密碼並核發短效權杖，用它讀取受保護路由
- [ ] AI11-10 【獨立必修 · 手寫】以框架驗證函式解析短效 JWT，測試保護路由在沒有權杖時拒絕讀取，保留狀態碼即可。
- [ ] AI11-04 【獨立必修 · 驗收】等測試權杖過期後重送，再重新登入，保存去識別的狀態碼
- [ ] AI11-11 【獨立必修 · 除錯】替每次測試登入指派個別 Session ID，登出時撤銷伺服器紀錄。讓保護路由也查此紀錄，證明同一個未到期的舊權杖已無法使用。
- [ ] AI11-12 【AI 協作】請 AI 檢視去識別化的流程圖，列出可能漏掉的失效時機。手動測試兩台模擬裝置登出其中一台後，另一台是否符合你定義的規則。
- [ ] AI11-13 【獨立必修 · 面試】用第三方行事曆授權為例，指出 OAuth 2.0 的資源擁有者、用戶端、授權伺服器、資源伺服器，說明讀取範圍。
- [ ] AI11-14 【進階選修】畫出使用 HttpOnly、Secure、SameSite 的 Cookie 往返，說明以 Cookie 自動帶入身分時，修改資料的請求還需哪些 CSRF 防護。

### 作品練習（六選一）

- 工廠設備維修｜操作員登入報修後登出，確認原登入狀態無法再讀維修紀錄。
- 智慧倉儲與訂單｜讓揀貨員的權杖到期，再登入後查回同一張訂單。
- 企業 AI 知識庫｜以不同租戶的假員工各登入一次，分別列出伺服器解析出的租戶代稱。
- 智慧客服與工單｜讓客服在兩台模擬裝置登入，登出其中一台並測試各自的工作階段。
- 智慧採購與審核｜簽核操作前讓登入狀態到期，重新登入後確認請購仍待審。
- DevOps 事故分析｜值班員交班時登出，檢查事故頁的後續查詢回 401。

### 獨立驗收

為什麼成功登入後仍可能收到 401？如何從過期前後的回應及儲存欄位證明流程正確？

示範過期回 401、資料庫無明文密碼，解釋重新登入流程

面試追問｜若主管要求離職員工的登入立即失效，單靠短效 JWT 能否達成？哪些操作要查伺服器狀態？

證據｜附前後端流程圖、資料表欄位名稱、成功與到期及登出後的狀態碼。禁止附密碼、雜湊值、Cookie 或完整權杖。能區分過期、撤銷和重新登入。

### 核心參考

- [FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入](https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/)
- [OWASP Session Management · Manual Session Expiration，核對登出後的工作階段](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [RFC 6749 §1.1 Roles，辨認授權委派中的四個角色](https://www.rfc-editor.org/rfc/rfc6749.html)

延伸閱讀｜Session 管理用於比較撤銷機制（待查）

## AI12｜角色與資料範圍

目標｜限制跨部門操作

前置｜能從 AI11 的保護路由取得已驗證的使用者。準備兩個部門和無敏感資訊的文字附件，FastAPI 表單上傳需 python-multipart。

最低實作｜以依賴注入集中檢查角色與所屬部門，涵蓋列表、單筆及檔案下載

身分驗證回答誰在操作，授權還要考慮能做什麼及哪些資料可見。RBAC 用角色授予動作，部門條件再縮小資料範圍。FastAPI 的 Depends 讓路由取得伺服器已驗證的身分。先限制可查範圍，再做搜尋、排序與分頁，否則連總筆數都可能透露其他部門的資訊。

```python
def visible(user, records, action):
    allowed = {"member": {"read"}, "lead": {"read", "download"}}
    if action not in allowed.get(user["role"], set()):
        return []
    return [r["id"] for r in records if r["dept"] == user["dept"]]

rows = [{"id": 1, "dept": "A"}, {"id": 2, "dept": "B"}]
for role in ("member", "lead", "unknown"):
    user = {"dept": "A", "role": role}
    print(role, visible(user, rows, "read"), visible(user, rows, "download"))
```

<details><summary>先預測結果，再看解說</summary>

同部門員工可讀第一筆，主管另可下載它，未知角色兩者都不允許。這段純函式用來推演預期值。實際服務把部門與資源 ID 一起放進參數化查詢，附件也由伺服器查出所屬的主紀錄。

</details>

- [ ] AI12-05 【獨立必修 · 閱讀】逐行讀範例，在執行前預測三個角色的兩個結果。加一個沒有資料的部門核對預測。
- [ ] AI12-01 【獨立必修 · 手寫】建立甲乙兩部門的測試帳號、主管、主紀錄及附件
- [ ] AI12-02 【獨立必修 · 手繪】先列出每個角色對列表、單筆與下載的預期結果
- [ ] AI12-06 【獨立必修 · 手繪】把瀏覽器、Depends、Service、Repository、檔案儲存畫成五欄。標出角色檢查、部門過濾和真正讀取內容的位置。
- [ ] AI12-03 【獨立必修 · 手寫】以 FastAPI 依賴取得已驗證身分，在查詢及附件讀取前套用部門與角色限制
- [ ] AI12-07 【獨立必修 · 手寫】新增搜尋與狀態過濾，將搜尋字串用參數傳給查詢，排序欄位只允許預先定義的選項。
- [ ] AI12-08 【獨立必修 · 手寫】用每頁兩筆的設定列出可見資料，確認總筆數和下一頁都只計算當前部門。
- [ ] AI12-09 【獨立必修 · 手寫】用 UploadFile 建立文字附件入口。設定 1 MiB 上限，分段計算位元組，檢查副檔名和 UTF-8 內容，錯誤時不保留半份檔案。
- [ ] AI12-10 【獨立必修 · 手寫】用服務產生的唯一 ID 儲存檔案，位置放在公開靜態目錄之外。下載時先驗證身分及主紀錄範圍，再傳回附件。
- [ ] AI12-11 【獨立必修 · 除錯】上傳兩份同名但內容不同的測試文件。比對各自下載內容，並確認超過上限的測試文件不新增附件紀錄。
- [ ] AI12-12 【AI 協作】請 AI 將虛構角色規則整理為表格，自己補上未知角色、無登入及無資料三個情境，再與 API 結果比對。
- [ ] AI12-04 【獨立必修 · 驗收】逐格切換帳號執行相同請求，核對清單內容與拒絕回應
- [ ] AI12-13 【獨立必修 · 面試】說明無身分回 401、身分已確認但禁止操作回 403，以及為了隱藏資源存在而回 404 的使用情境。
- [ ] AI12-14 【進階選修】在練習頁將輸入的標題當純文字顯示，畫出從表單、參數化查詢到輸出編碼的各個防護位置。

### 作品練習（六選一）

- 工廠設備維修｜限制只有同部門主管可下載維修照片的文字說明，查詢清單也要套用部門條件。
- 智慧倉儲與訂單｜主管只能匯出所屬倉庫的出貨單，核對搜尋結果和分頁筆數。
- 企業 AI 知識庫｜兩家公司上傳同名文件，驗證每位成員只讀到自己公司的版本。
- 智慧客服與工單｜客服僅能查閱所屬群組的工單，主管才可下載對話附件。
- 智慧採購與審核｜請購人可查本人申請，另由同部門主管開啟報價附件，核對非主管的結果。
- DevOps 事故分析｜依值班團隊分隔事故清單，僅主管可下載完整報告。

### 獨立驗收

若只在前端隱藏附件按鈕，哪項請求仍可能取得檔案？請指認伺服器做決定的位置。

兩個部門交叉操作，附允許與拒絕矩陣並解釋伺服器判斷位置

面試追問｜若清單已經套用角色和部門條件，為何單筆與下載路由仍要重新確認？搜尋總筆數要在哪一層計算？

證據｜附去識別化的權限矩陣、各角色的可見 ID 與筆數、兩份同名檔的比對結果。自己指出拒絕發生在哪一層，拒絕時不傳回檔案內容。

### 核心參考

- [FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入](https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/)
- [FastAPI · Dependencies · Import Depends，注入授權檢查](https://fastapi.tiangolo.com/tutorial/dependencies/)
- [FastAPI · File Parameters with UploadFile，選用分段讀取的上傳介面](https://fastapi.tiangolo.com/tutorial/request-files/)
- [OWASP File Upload · File Storage Location，隔離上傳與公開目錄](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

延伸閱讀｜OAuth2 Scopes 用於拆分權限（待查）

## AI13｜狀態機與稽核

目標｜保留可追溯的異動

前置｜能寫出交易、唯一約束與權限檢查。準備一筆可重複初始化的練習紀錄，先用純函式推演再接資料庫。

最低實作｜將合法轉換放入 Service，資料存取抽到 Repository，寫入操作者、時間及前後狀態

路由解析請求，Service 檢查操作者與合法狀態，Repository 負責讀寫。重送同一操作要拿到原結果。先確認目前仍有權限，再查同一作用範圍內的請求 ID，比對原始意圖，最後才處理新的狀態轉換。主紀錄、稽核事件和重送結果必須一起提交或回滾。

```python
allowed = {"new": "working", "working": "done"}
events = []
results = {}

def apply(key, target, state):
    if key in results:
        return results[key] if results[key] == target else "conflict"
    if allowed.get(state) != target:
        return "rejected"
    events.append((key, state, target))
    results[key] = target
    return target

print(apply("a", "done", "new"))
print(apply("b", "working", "new"))
print(apply("b", "working", "working"))
print(apply("b", "done", "working"))
assert len(events) == 1
```

<details><summary>先預測結果，再看解說</summary>

輸出依序為 rejected、working、working、conflict。最後一筆雖然狀態合法，卻重用了不同意圖的識別碼。這個記憶體範例只推演單人單筆資料，沒有交易或併發保護。實際請求另需納入租戶、身分、資源與動作。

</details>

- [ ] AI13-01 【獨立必修 · 手寫】列出待處理、處理中、已完成的合法轉換表
- [ ] AI13-05 【獨立必修 · 閱讀】先把四次呼叫的預期回應、事件數填進表格，再執行程式核對。
- [ ] AI13-06 【獨立必修 · 手繪】為每條合法箭頭標上允許的角色、操作與事件名稱。已結案的節點不能繼續往前。
- [ ] AI13-07 【獨立必修 · 手寫】把 HTTP 解析、狀態判斷、資料讀寫分別放進路由、Service 與 Repository，讓 Service 可注入測試用 Repository。
- [ ] AI13-02 【獨立必修 · 手寫】讓 Service 驗證操作者與轉換，交由 Repository 在交易中寫入新狀態和稽核事件
- [ ] AI13-08 【獨立必修 · 手寫】將操作者從已驗證身分取出，使用伺服器的 UTC 時間記錄事件，欄位只保留必要資訊。
- [ ] AI13-09 【獨立必修 · 手寫】用租戶、操作者和請求 ID 做唯一約束。保存目標資源與動作參數，同鍵不同內容回 409。
- [ ] AI13-03 【獨立必修 · 手寫】替每個操作加入唯一請求識別碼，重送時讀取原結果
- [ ] AI13-10 【獨立必修 · 除錯】在練習庫刻意讓事件新增違反約束，從另一連線確認主紀錄、事件及重送結果全部回滾。
- [ ] AI13-11 【獨立必修 · 手寫】條件更新同時核對原狀態，檢查 RETURNING 的結果。兩個不同請求競爭同一轉換時，僅成功者能新增事件。
- [ ] AI13-12 【AI 協作】請 AI 提出一組重送時序，自己補上成功提交但回應遺失的情境，重送後核對事件數與原回應。
- [ ] AI13-04 【獨立必修 · 驗收】依序送出跳步、合法、重送三種請求，核對事件時間、操作者與前後狀態
- [ ] AI13-13 【獨立必修 · 面試】若原操作者已被撤權，重送先前成功的請求時，說明應先執行哪項檢查以及原因。
- [ ] AI13-14 【進階選修】改用兩個獨立連線同時提交同一請求。讓唯一約束衝突的一方先回滾，再讀取已提交的原結果。

### 作品練習（六選一）

- 工廠設備維修｜拒絕未派工直接結案，主管重送驗收只新增一次事件。
- 智慧倉儲與訂單｜重送預留不重複扣量，已出貨訂單不可再取消。
- 企業 AI 知識庫｜文件送審、核准與發布各留事件，重送發布只產生一次有效版本。
- 智慧客服與工單｜轉單時記錄原負責人與新負責人，拒絕無權限接單。
- 智慧採購與審核｜禁止自行核准，報價改版後必須重新送審，舊核准結果不可套用。
- DevOps 事故分析｜記錄事故確認人和復原時間，重送復原請求不得增加事件。

### 獨立驗收

同一個請求送兩次，如何從事件表證明只有一次有效異動？換一個請求 ID 是否就能跳步？

示範合法流程、跳步與重送，解釋為何只有一次有效異動

面試追問｜同一張單收到兩個不同的請求 ID 時，為何唯一約束仍可能擋不住重複結案？如何用條件更新補足？

證據｜附狀態圖、合法與拒絕結果、事件列、回滾前後的比對。重送不重複產生事件，同鍵變更內容必須拒絕，且失敗時所有資料一致。

### 核心參考

- [PostgreSQL 17 · Transactions · §3.4，確認交易與回滾](https://www.postgresql.org/docs/17/tutorial-transactions.html)
- [PostgreSQL 17 §5.5 · Unique Constraints，設定複合唯一約束](https://www.postgresql.org/docs/17/ddl-constraints.html)
- [PostgreSQL 17 §6.4 · RETURNING，確認真正更新的紀錄](https://www.postgresql.org/docs/17/dml-returning.html)

延伸閱讀｜唯一約束用於限制重複請求（待查）

## 階段驗收

用兩個部門的帳號完成一次合法結案，拒絕跨部門下載及跳步操作。重送同一請求，確認只新增一筆稽核事件，解釋身分與授權的差異。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

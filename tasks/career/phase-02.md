# Phase 02｜HTTP 與 FastAPI

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI04｜請求驗證

目標｜把 CLI 功能開放給網頁

前置｜能執行 Phase 01 的新增函式、辨識 JSON 物件。啟用練習用虛擬環境，安裝 FastAPI、Pydantic 2、Uvicorn 與 HTTPX，準備 curl。範例只用模擬資料。

最低實作｜在 FastAPI 建立 Pydantic 模型、POST 與 GET 路由，在 Swagger 操作

第一次以 HTTPS 連到新站台時，以 HTTP/1.1 為例，瀏覽器先查 DNS 取得 IP，再連到主機的 TCP 連接埠，透過 TLS 驗證站台並建立加密連線，才交換 HTTP 訊息。REST 常用名詞表示資源，例如 POST /records 新增，GET /records/1 讀取。Header 描述資料格式，本文承載 JSON，路徑的 1 指定資源。先用 TestClient 在程式內測試路由，再用 curl 檢查真正的本機連線。

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()
rows = []

class NewRecord(BaseModel):
    title: str = Field(min_length=1)

@app.post("/records", status_code=201)
def create(item: NewRecord):
    rows.append(item.title)
    return {"id": len(rows), "title": item.title}

if __name__ == "__main__":
    with TestClient(app) as client:
        for body in [{"title": "例行檢查"}, {}, {"title": ""}]:
            r = client.post("/records", json=body)
            print(r.status_code, r.json())
        assert rows == ["例行檢查"]
```

<details><summary>先預測結果，再看解說</summary>

預期依序得到 201、422、422，只有第一次會執行 create。少了 title 與傳入空字串是兩種錯誤，查看 detail 中的 loc 和 type。min_length 不會排除全空白。示範用清單長度編號，只適用於此單次新增實驗。整合作品時沿用 Phase 01 的唯一 ID，避免刪除後重複編號。

</details>

- [ ] AI04-05 【獨立必修 · 手繪】從 https://example.org/records/1 畫出 DNS、IP、TCP 443、TLS、HTTP 往返。圈出本機 http://127.0.0.1:8000 不需要的 DNS 查詢和 TLS 握手。
- [ ] AI04-06 【獨立必修 · 閱讀】辨認 POST /records、Content-Type: application/json、{"title":"巡檢"} 各自位於請求哪裡。先預測範例三次呼叫後 rows 有幾筆。
- [ ] AI04-07 【獨立必修 · 手寫】在虛擬環境執行 python -m pip install fastapi "pydantic>=2,<3" uvicorn httpx。將範例存成 practice.py，以 python practice.py 核對預測。
- [ ] AI04-01 【獨立必修 · 手寫】建立 FastAPI 應用與 Pydantic 輸入模型，將標題設為必填
- [ ] AI04-02 【獨立必修 · 手寫】實作 POST /records 呼叫新增函式並回傳 201，再做 GET /records/{id}
- [ ] AI04-08 【獨立必修 · 手寫】將自己的服務存為 api.py，啟動 python -m uvicorn api:app --host 127.0.0.1 --port 8000。另開終端機用 curl -i http://127.0.0.1:8000/docs 查看狀態與 Content-Type。
- [ ] AI04-03 【獨立必修 · 閱讀】用開發伺服器開啟 /docs，建立資料並用回傳 ID 取回
- [ ] AI04-04 【獨立必修 · 驗收】移除標題重送，保存 422 的欄位位置與成功回應
- [ ] AI04-09 【獨立必修 · 閱讀】在本機練習回應設定一個無敏感內容的 Cookie，例如 demo=blue。用同一個 TestClient 再次請求，對照第一次 response.headers.get("set-cookie") 與第二次 response.request.headers.get("cookie")。
- [ ] AI04-10 【獨立必修 · 除錯】先停掉本機服務，再用 curl -i 讀取剛才的網址。重啟後查詢一條不存在的路徑。比對連線遭拒與 HTTP 404，指出哪一次已抵達應用程式。
- [ ] AI04-11 【AI 協作】請 AI 產生純空白、缺欄位、錯誤型別三組 JSON。自己決定標題規則，先去除首尾空白再檢查長度，逐筆核對非預期資料沒有寫入。
- [ ] AI04-12 【進階選修】以 Postman 桌面版在本機重送有效的 POST，透過 GET 取回資料。將狀態碼及本文與 Swagger 的結果對照，不使用真實憑證。

### 作品練習（六選一）

- 工廠設備維修｜用同一設備 ID 建立兩張不同報修單，第三張缺少故障描述應回 422。
- 智慧倉儲與訂單｜建立庫存預留，限制數量必須為正整數。查回有效預留並驗證零件數為零時拒絕寫入。
- 企業 AI 知識庫｜提交文件名稱及格式，限制為 PDF 或 TXT。查回處理狀態，未知格式應被拒絕。
- 智慧客服與工單｜送出客服訊息並依序號查回，空白訊息不得入列。
- 智慧採購與審核｜新增報價版本，查回幣別與金額，移除幣別再送出應得到 422。
- DevOps 事故分析｜建立健康檢查與告警接收路由，保留服務名稱缺漏時的欄位位置。

### 獨立驗收

如何從請求與回應辨識路徑參數、本文欄位和驗證失敗的位置？缺標題時有沒有寫入資料？

附建立成功和缺欄位的 201、422 回應，說明路徑與本文差異

面試追問｜如果瀏覽器回報憑證名稱不符，會看到 FastAPI 的 422 嗎？從連線順序解釋。TestClient 成功又能排除哪些問題？

證據｜保留連線圖、有效資料的 POST 和 GET 結果、422 欄位及失敗前後筆數。獨立示範停止服務與錯誤路徑的差異，日誌遮蔽 Cookie 值。

### 核心參考

- [FastAPI Tutorial · Request Body · Create your data model，定義欄位](https://fastapi.tiangolo.com/tutorial/body/)
- [MDN · How browsers work · DNS lookup、TCP handshake、TLS negotiation，核對連線圖](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work)
- [FastAPI · Testing · Using TestClient，在程式內驗證請求](https://fastapi.tiangolo.com/tutorial/testing/)
- [MDN · Using HTTP cookies · Set-Cookie 與 Cookie，辨識往返方向](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

延伸閱讀｜OpenAPI Schema 用於核對資料型別（待查）

## AI05｜更新與錯誤處理

目標｜提供一致的 API 契約

前置｜能從 AI04 的服務新增和查回資料。準備可重設的練習資料，確認新增 API 可接收自訂唯一編號。

最低實作｜加入 PATCH、DELETE、分頁、排序與篩選，統一錯誤格式

查詢參數決定要看哪一批資料，例如 /records?state=open&page=2。先篩選，再固定排序，最後切頁。PATCH 只修改明示的欄位，未傳值和明確傳入 null 意義不同。用 404 表示找不到指定資源，409 表示請求和現有資料衝突，例如新增已存在的編號。

```python
def page(rows, number):
    if number < 1:
        raise ValueError("頁碼從 1 開始")
    matches = [r for r in rows if r["state"] == "open"]
    matches.sort(key=lambda r: (r["time"], r["id"]))
    start = (number - 1) * 2
    return [r["id"] for r in matches[start:start + 2]]

rows = [{"id": n, "state": "closed" if n == 3 else "open",
         "time": "09:00"} for n in [4, 3, 1, 2]]
print(page(rows, 1), page(rows, 2), page(rows, 3))
assert page(rows[::-1], 1) == [1, 2]
```

<details><summary>先預測結果，再看解說</summary>

預期是 [1, 2]、[4]、[]。相同時間要用唯一 ID 打破平手。拿掉 ID 後，反轉輸入再測會使結果依賴原始順序。這裡的時間是同日固定格式，實際跨日資料要用完整時間戳。分頁期間若有新增或刪除，固定排序仍無法保證頁碼不漂移。

</details>

- [ ] AI05-05 【獨立必修 · 閱讀】手算範例每頁的起點及結束位置。說明如果先切頁再過濾狀態，為什麼第一頁可能不足兩筆。
- [ ] AI05-01 【獨立必修 · 手寫】建立六筆含相同時間與不同狀態的樣本
- [ ] AI05-02 【獨立必修 · 手寫】讓列表先篩選狀態，再依時間及唯一 ID 排序，限制每頁兩筆
- [ ] AI05-06 【獨立必修 · 除錯】暫時拿掉 ID 排序條件，先跑反轉輸入的斷言，再比較原始與反轉資料的分頁結果。找出造成差異的同時刻資料並還原。
- [ ] AI05-07 【獨立必修 · 手寫】用 FastAPI 的 Query(ge=1) 限制頁碼，驗證 page=0 回 422，超出最後一頁時回 200 和空清單。
- [ ] AI05-08 【獨立必修 · 手寫】用 Pydantic 的 model_dump(exclude_unset=True) 取得 PATCH 有提供的欄位。比較 {}、{"title":null} 與只改標題三種結果，明確拒絕將必填標題設為 null。
- [ ] AI05-03 【獨立必修 · 手寫】實作 PATCH 只更新有傳入的欄位，DELETE 對不存在的 ID 回傳 404
- [ ] AI05-09 【AI 協作】請 AI 草擬一份錯誤格式，自己以 HTTPException 的 detail 放入 code 與 message。實作重複 ID 的 409，核對原紀錄仍在。
- [ ] AI05-04 【獨立必修 · 驗收】依序取前兩頁，重送重複 ID 取得 409，核對兩種錯誤回應都有代碼及訊息
- [ ] AI05-10 【獨立必修 · 驗收】不看解答，向同一筆資料連送兩次 DELETE。依本題規格核對第一次刪除成功、第二次 404，並用 GET 驗證最終狀態。

### 作品練習（六選一）

- 工廠設備維修｜依狀態分頁查報修單，PATCH 故障描述後核對設備編號不變。
- 智慧倉儲與訂單｜用預留 ID 測試重複建立與取消，確認第二次取消沒有重複釋放庫存。
- 企業 AI 知識庫｜依文件篩選版本，用相同上傳時間測試分頁。重複版本應回 409。
- 智慧客服與工單｜查詢指定序號之後的對話，連取兩頁，核對接續時沒有重複或遺漏。
- 智慧採購與審核｜只更新報價備註，保留原幣別和金額。重複建立同一報價版本應回 409。
- DevOps 事故分析｜分頁查未復原事件，變更單筆狀態後確認它已離開清單。

### 獨立驗收

時間相同時，少了第二個排序欄位可能怎麼影響翻頁？如何重現 404 與 409 的差別？

以兩頁資料展示排序穩定，能重現 404 與 409 並解釋原因

面試追問｜第二次 DELETE 的狀態碼和第一次不同，為什麼仍可能符合冪等性？翻頁之間若插入一筆較早的資料，原本的第二頁可能如何改變？

證據｜附固定資料集的兩頁 ID、反轉前後的比較、PATCH 前後差異，以及 404、409 回應。獨立說明未傳欄位與 null 的差異並驗證失敗不改原值。

### 核心參考

- [FastAPI Tutorial · Handling Errors · Use HTTPException，回傳錯誤](https://fastapi.tiangolo.com/tutorial/handling-errors/)
- [FastAPI · Body Updates · Using Pydantic’s exclude_unset parameter，保留未傳欄位](https://fastapi.tiangolo.com/tutorial/body-updates/)

延伸閱讀｜HTTP Semantics 用於選擇狀態碼（待查）

## AI06｜非同步與日誌

目標｜找出慢請求

前置｜能用 curl 檢查本機回應，能閱讀 Python 函式與日誌。以單一 Uvicorn worker 測試，所有延遲皆用本機模擬。

最低實作｜用 Middleware 加上請求 ID 和計時，對比兩個並行的模擬 I/O 請求

async def 宣告協程函式，await 讓協程等待結果。當它等待尚未完成的非同步 I/O，事件迴圈就有機會處理其他工作。若直接在同一事件迴圈執行 time.sleep，其他請求也會被拖住。Middleware 包住路由處理過程，讓你用同一個請求 ID 比對進出時間，區分用戶端等待與服務端處理。

```python
import asyncio
from time import perf_counter

async def wait_for_job(key, delay):
    start = perf_counter()
    await asyncio.sleep(delay)
    print(key, round(perf_counter() - start, 3))
    return key

async def main():
    keys = await asyncio.gather(wait_for_job("slow", 0.2),
                                wait_for_job("fast", 0.02))
    print(keys)
    assert keys == ["slow", "fast"]

asyncio.run(main())
```

<details><summary>先預測結果，再看解說</summary>

通常先看到 fast，再看到 slow。gather 回傳的清單依輸入順序排列，因此最後仍是 ['slow', 'fast']。實測秒數會波動。範例量測協程內部耗時，若協程尚未開始，排隊時間不會算進去，所以還要從用戶端量測整趟請求。

</details>

- [ ] AI06-05 【獨立必修 · 閱讀】將範例存成 waits.py，用 python waits.py 執行。比較印出順序、回傳順序和自己的預測。
- [ ] AI06-06 【獨立必修 · 手繪】在同一條時間軸標出慢、快請求送出、進入 Middleware、離開、收到回應四個位置，畫出等待能重疊的區段。
- [ ] AI06-01 【獨立必修 · 手寫】在 HTTP Middleware 建立請求 ID，使用單調時鐘記錄進出時間並回傳 ID
- [ ] AI06-02 【獨立必修 · 手寫】建立兩條本機模擬路由，分別以 await asyncio.sleep 等待 0.1 和 1 秒
- [ ] AI06-07 【獨立必修 · 手寫】用 httpx.AsyncClient 對本機路由發送請求。用 time.perf_counter 在送出前後計時，保存路徑、狀態、回應的 X-Request-ID 與總毫秒數。
- [ ] AI06-03 【獨立必修 · 手寫】用 asyncio.gather 同時送出兩個請求，按 ID 對照日誌與各自耗時
- [ ] AI06-04 【獨立必修 · 除錯】僅在本機練習版把長等待改為同步阻塞，再測一次並還原
- [ ] AI06-08 【獨立必修 · 除錯】在練習 API 加入 CORSMiddleware，只允許 http://localhost:5173 與 GET。以 OPTIONS /records 搭配 Origin 和 Access-Control-Request-Method: GET，分別用 5173、5174 兩個來源測試，核對 Access-Control-Allow-Origin。
- [ ] AI06-09 【AI 協作】請 AI 根據去識別化的計時表提出兩個慢請求假設。親自重跑三輪，以請求 ID 核對時間軸，指出哪些延遲無法只靠服務端耗時解釋。
- [ ] AI06-10 【獨立必修 · 面試】模擬面試，不看稿口頭說明瀏覽器跨來源讀取失敗與服務端阻塞的差別。附成功的普通 GET、失敗的預檢及一次恢復非同步後的測量。

### 作品練習（六選一）

- 工廠設備維修｜讓設備歷史查詢延遲，同時送出快速報修查詢，依請求 ID 比對。
- 智慧倉儲與訂單｜讓盤點統計延遲，觀察查詢預留狀態的回應是否一起變慢。
- 企業 AI 知識庫｜模擬讀取文件延遲，同時查詢處理狀態，保留兩筆日誌。
- 智慧客服與工單｜同時模擬慢速查詢對話歷史與讀取最新訊息，找出延遲來源。
- 智慧採購與審核｜模擬報價匯整等待，量測單筆請購查詢的用戶端耗時。
- DevOps 事故分析｜讓事故彙總延遲，觀察健康檢查受到的影響並比較修正前後。

### 獨立驗收

哪個請求拖慢了另一個？如何用開始時間、完成時間與請求 ID 排除單純網路延遲？

從日誌找出慢請求，解釋阻塞呼叫對 async 路由的影響

面試追問｜為何 curl 能讀取資料，但瀏覽器的跨來源 JavaScript 無法讀取？若快請求在 Middleware 內只花 5 毫秒，用戶端卻等了 1 秒，還要蒐集哪些證據？

證據｜附請求 ID、兩端計時、阻塞與還原後的比較表，以及兩種來源的預檢結果。說明 CORS 由瀏覽器執行，不能取代 API 授權。不可記錄原始 Cookie 或權杖。

### 核心參考

- [FastAPI Tutorial · Middleware · Before and after the response，記錄耗時](https://fastapi.tiangolo.com/tutorial/middleware/)
- [FastAPI · Concurrency and async / await · Asynchronous Code，辨識阻塞等待](https://fastapi.tiangolo.com/async/)
- [FastAPI · CORS preflight requests，辨認 OPTIONS 預檢](https://fastapi.tiangolo.com/tutorial/cors/)
- [Python 3 · asyncio.gather，對照輸入與回傳順序](https://docs.python.org/3/library/asyncio-task.html#asyncio.gather)
- [Python 3 · time.perf_counter，量測經過時間](https://docs.python.org/3/library/time.html#time.perf_counter)

延伸閱讀｜FastAPI Concurrency and async / await 用於判斷阻塞（待查）

## 階段驗收

從用戶端送出合法與缺欄位請求，解讀回應與日誌。畫出 DNS 到路由的過程，利用請求 ID 辨別驗證失敗和等待過久。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

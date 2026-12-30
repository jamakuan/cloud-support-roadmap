# Phase 06｜AI 應用與評估

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI17｜模型介面

目標｜取得可驗證的結果

前置｜能從 API 取出 JSON，已安裝 Phase 02 的 Pydantic 2。準備三則自編描述。範例只讀固定的模擬回應，無須帳號。

最低實作｜用本機模型或模擬回應把一段描述轉成分類與摘要，使用 Pydantic 驗證 JSON

大型語言模型根據前文預測下一個 token。token 可能只是一個詞的一部分，實際數量取決於模型的分詞器。上下文視窗有限，先替輸出留空間，再安排規則、少量示例、必要資料及問題。提示設計說明要做什麼，上下文設計決定提供什麼材料。即使 API 支援 Structured Output，也需要在應用程式檢查欄位及業務規則。

```python
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, ValidationError

class Result(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    kind: Literal["故障", "查詢", "其他"]
    summary: str = Field(min_length=1)

responses = [
    '{"kind":"故障","summary":"無法開機"}',
    '{"kind":"查詢"}',
    '{"kind":"急件","summary":"請協助"}',
    '{"kind":"其他","summary":"  "}',
]
accepted = []
for raw in responses:
    try:
        accepted.append(Result.model_validate_json(raw))
    except ValidationError as error:
        print([(e["loc"], e["type"]) for e in error.errors()])
assert [r.summary for r in accepted] == ["無法開機"]
print(accepted[0].model_dump())
```

<details><summary>先預測結果，再看解說</summary>

只有第一筆通過。其餘依序是缺欄、分類超出列舉及去除空白後摘要過短。錯誤紀錄只需欄位和類型。最後把第一筆改成與原文矛盾的摘要，觀察為何型別驗證仍會放行。

</details>

- [ ] AI17-05 【獨立必修 · 閱讀】假設視窗上限 4096 個 token，保留輸出 512、指令與問題 584。算出文件上限，再用模擬 API 的用量欄核對是否超限。
- [ ] AI17-06 【獨立必修 · 手繪】畫出描述、提示、模型 API、格式驗證、人工覆核和寫入。圈出兩個失敗時不得寫入的分支。
- [ ] AI17-01 【獨立必修 · 手寫】選三個允許的分類，定義含分類列舉及非空摘要的 Pydantic 模型
- [ ] AI17-07 【獨立必修 · 手寫】替同一則描述寫兩種提示，一種只給任務，另一種加三種允許分類、一個範例及資訊不足時的處理規則。
- [ ] AI17-08 【獨立必修 · 手寫】用 Result.model_json_schema() 取得結構，將模型介面包成可替換的函式。用預先寫好的測試輸入與回應配對，分清傳給模型的要求與收到的內容。
- [ ] AI17-02 【獨立必修 · 手寫】撰寫輸出規格，讓本機模型或固定模擬器接收一段描述並回傳 JSON
- [ ] AI17-03 【獨立必修 · 手寫】用 model_validate_json 驗證合法、缺摘要與未知分類三份輸出
- [ ] AI17-09 【獨立必修 · 除錯】把摘要改成純空白，再加一個未定義欄位。分別記下驗證結果與錯誤位置。
- [ ] AI17-04 【獨立必修 · 驗收】保存錯誤欄位並確認無效結果不進入後續流程
- [ ] AI17-10 【AI 協作】請 AI 對模擬輸入提出可能遺漏的事實，自己用原文逐句核對。記錄一個格式正確但陳述失實的反例。
- [ ] AI17-11 【獨立必修 · 驗收】關閉範例，換三種新分類重建驗證器。分別證明格式錯誤與內容不符會進入不同的覆核流程。

### 作品練習（六選一）

- 工廠設備維修｜按機型整理故障描述，不得補出原文沒提的零件。
- 智慧倉儲與訂單｜依截止日以前的銷售摘要分類缺貨風險，排除未來資料。
- 企業 AI 知識庫｜為模擬文件產生類別與摘要，原文未提到的條款須交人核對。
- 智慧客服與工單｜依退貨、配送、其他分類，摘要保留原有承諾日期。
- 智慧採購與審核｜擷取模擬報價的幣別和含稅狀態，缺欄時轉人工。
- DevOps 事故分析｜把日誌分成延遲、錯誤、其他，分開記錄觀察事實與原因假設。

### 獨立驗收

格式符合 JSON 卻包含未知分類時，哪一層會拒絕它？格式驗證可以證明摘要正確嗎？

展示合法、缺欄與未知分類三種輸出，解釋提示與驗證的分工

面試追問｜模型輸出能通過 JSON Schema，為什麼仍可能發生幻覺？如何區分提示問題與提供的文件不夠？

證據｜附兩版提示、上下文用量試算、通過與被拒絕的模擬輸出，以及原文核對紀錄。不得把固定模擬結果當成真實模型品質。

### 核心參考

- [Hugging Face Transformers · Chat templates · Using apply_chat_template，組合訊息](https://huggingface.co/docs/transformers/chat_templating)
- [FastAPI Tutorial · Request Body · Create your data model，定義欄位](https://fastapi.tiangolo.com/tutorial/body/)
- [Pydantic · Models · Basic model usage，驗證模型輸出](https://docs.pydantic.dev/latest/concepts/models/)
- [Hugging Face · Tokenization algorithms · Byte pair encoding，辨識子詞單位](https://huggingface.co/docs/transformers/tokenizer_summary)
- [Pydantic · JSON，使用 model_validate_json 解析模型回應](https://docs.pydantic.dev/latest/concepts/json/)

延伸閱讀｜Structured Output 用於約束輸出格式（待查）

## AI18｜文件與向量

目標｜追溯答案來源

前置｜能讀取檔案、操作 PostgreSQL。先以原文片段跑範例。完整練習另需可用的本機 pgvector 練習庫、pypdf 及本機嵌入模型。

最低實作｜解析兩份自製 PDF，依段落切塊，保存頁碼、權限、版本與 embedding 到 pgvector

先逐頁擷取文字，保留原文，另存清理後的版本。把段落轉成固定維度的數值向量，讓同一模型產生的查詢與段落可以比較。切得過細會失去前因後果，太長則容易混入無關內容。來源鍵至少包含文件、版本、頁碼及段落序號。權限和生效狀態另外記錄。 例如兩個正交方向的單位向量 [1,0]、[0,1] 與查詢 [1,0] 的餘弦距離分別為 0、1，距離越小越接近。

```python
pages = ["  A1   重設  \n\n先斷電", "A1 重新啟動"]
chunks = {}
for page, text in enumerate(pages, 1):
    for pos, raw in enumerate(text.split("\n\n"), 1):
        clean = " ".join(raw.split())
        if clean:
            key = ("manual", 2, page, pos)
            chunks[key] = {"raw": raw, "text": clean, "team": "A"}
for key, chunk in chunks.items():
    print(key, chunk["text"])
assert len(chunks) == 3
assert chunks[("manual", 2, 1, 1)]["text"] == "A1 重設"
```

<details><summary>先預測結果，再看解說</summary>

第一頁產生兩段，第二頁一段。頁碼從 1 起算，段落序號每頁重新開始。範例只處理已抽出的文字。表格和程式碼若直接壓縮空白，可能破壞欄位或縮排，須另訂規則。

</details>

- [ ] AI18-01 【獨立必修 · 手寫】自製兩份含不同權限與可辨識頁碼的文字 PDF，保留每頁原文
- [ ] AI18-05 【獨立必修 · 閱讀】在虛擬環境安裝 pypdf，用 PdfReader(path).pages 逐頁呼叫 extract_text()。遇到空頁先標記待檢，區分圖片掃描與文字 PDF。
- [ ] AI18-06 【獨立必修 · 手寫】保存原頁與清理版，挑一頁含重複頁首和表格，檢查清理前後是否少了單位或數字。
- [ ] AI18-07 【獨立必修 · 手繪】畫出頁面、段落、向量及來源鍵的關係。標記跨頁句子要保留的兩個頁碼。
- [ ] AI18-02 【獨立必修 · 手寫】逐頁解析並依段落切塊，為每段記錄文件 ID、頁碼、版本與可見範圍
- [ ] AI18-08 【獨立必修 · 手寫】在練習庫先查 SELECT extversion FROM pg_extension WHERE extname='vector'。確認套件可用後，用一段文字測出模型輸出長度，建立對應的 vector(n) 欄位並記錄模型版本。
- [ ] AI18-12 【獨立必修 · 手寫】在已啟用 pgvector 的練習庫執行 SELECT '[1,0]'::vector <=> '[0,1]'::vector，將右側換成 [1,0] 再比一次。正式查詢用參數帶入向量，以 ORDER BY embedding <=> 查詢向量 LIMIT 3 取最近三筆。
- [ ] AI18-03 【獨立必修 · 手寫】以同一嵌入模型轉成固定維度向量寫入 pgvector，查回最近的三段並對照原頁
- [ ] AI18-09 【獨立必修 · 除錯】用同一問題查詢，對照按段落與相鄰段落重疊兩種切法。找出首次出現重複或缺少上下文的段落。
- [ ] AI18-10 【AI 協作】讓 AI 提議一套清理規則，親自檢查一張表格與一段正文，保存採用前後差異。
- [ ] AI18-04 【獨立必修 · 驗收】修改一份文件後重建新版，切換有效版本再用舊關鍵詞查詢
- [ ] AI18-11 【獨立必修 · 驗收】以同一文件重跑匯入，確認來源鍵不重複。用新版獨有和舊版獨有詞各查一次，檢查所有回傳段落的版本。

### 作品練習（六選一）

- 工廠設備維修｜保留兩本手冊的機型、錯誤碼和頁碼，確認同碼不會覆蓋。
- 智慧倉儲與訂單｜將庫存報表按倉庫與報表日期切塊，保留預測截止日。
- 企業 AI 知識庫｜保留租戶、文件版本和段落鍵，限制舊版本不可見。
- 智慧客服與工單｜切分客服政策，保留退貨條件和緊鄰的例外條款。
- 智慧採購與審核｜切分兩種版面的報價，讓每個金額都能還原單位與頁次。
- DevOps 事故分析｜按事故切分維運手冊，在每個段落保留適用服務與版本。

### 獨立驗收

如何從命中段落找回原頁並證明舊版不再出現？若一句話跨頁，你會怎麼調整切塊？

更新其中一份後舊版不再命中，能從結果指出原頁並解釋切塊方式

面試追問｜更換嵌入模型後，維度恰好相同，為什麼仍要重建向量並重新評估？

證據｜附兩份原文、切塊前後對照、向量維度與模型版本、最近三筆來源及換版結果。從段落鍵能回到正確原頁。

### 核心參考

- [pypdf 7.4.2 · Extract Text from a PDF，逐頁擷取與辨識限制](https://pypdf.readthedocs.io/en/stable/user/extract-text.html)
- [pgvector README · Querying · Querying，查最近鄰向量](https://github.com/pgvector/pgvector#querying)
- [PostgreSQL 17 · §12.3.1 Parsing Documents，對照建立全文索引前的文件處理](https://www.postgresql.org/docs/17/textsearch-controls.html)

延伸閱讀｜全文搜尋用於補足專有名詞（待查）

## AI19｜混合檢索與 RAG

目標｜回答時附可核對的依據

前置｜有 AI18 的可查詢段落、角色與有效版本。先以兩組模擬排名手算，接著再接入作品。

最低實作｜先依權限過濾，再合併關鍵字和向量搜尋，重新排序後交給模型引用

RAG 先尋找有權讀取的證據，再讓模型根據證據回答。關鍵字適合完整編號，向量可找語意接近的改寫。兩個分數尺度不同，可用 RRF 將各自從 1 開始的名次轉為 1 / (常數 + 名次) 並加總。融合後可用另一個模型逐對評估問題和段落，做第二次排序。排名靠前也可能完全無關。

```python
from collections import defaultdict

# 兩份清單已分別過濾權限與版本
keyword, vector = ["A", "B", "C"], ["B", "D", "A"]
scores = defaultdict(float)
for ranking in [keyword, vector]:
    for rank, key in enumerate(ranking, 1):
        scores[key] += 1 / (60 + rank)
ordered = sorted(scores, key=lambda key: (-scores[key], key))
print(ordered)
assert ordered == ["B", "A", "D", "C"]
```

<details><summary>先預測結果，再看解說</summary>

B 同時取得第 2 和第 1 名，總分高於 A 的第 1 和第 3 名。D 只在第二份清單出現，仍有分數。字母排序用來打破平手。此例沒有評估語意是否正確。

</details>

- [ ] AI19-01 【獨立必修 · 手寫】準備兩個權限不同的角色，以及有答案、無答案各一題
- [ ] AI19-06 【獨立必修 · 手繪】畫出兩路檢索、權限與版本條件、候選合併、重新排序、生成及回查引用。標記任何原文交給模型之前的檢查。
- [ ] AI19-07 【獨立必修 · 手寫】為同一答案設計精確編號與口語改寫兩個問題，手算範例 A 和 B 的分數。
- [ ] AI19-08 【獨立必修 · 手寫】各查詢都先限制租戶、角色和版本，再取前五名。用同一份條件測試只有無權資料符合的案例，預期候選為空。
- [ ] AI19-02 【獨立必修 · 手寫】在全文與向量兩個查詢內先限制可見範圍及有效版本，分別列出前五筆
- [ ] AI19-03 【獨立必修 · 手寫】以段落 ID 合併去重，依兩份排名重新排序，保存各階段名次
- [ ] AI19-09 【獨立必修 · 除錯】把內容近似但不回答問題的段落放到第一名。要求模型指出支持句，若沒有可核對依據，改為拒答。
- [ ] AI19-10 【AI 協作】請 AI 在不看原排名下重排三段公開模擬資料，自己對照來源及答案，分開記錄檢索名次與重排名次。
- [ ] AI19-04 【獨立必修 · 驗收】只把選出的段落交給模型並要求附頁碼，無可靠資料時回覆找不到依據
- [ ] AI19-05 【獨立必修 · 驗收】換角色重問並逐條核對引用
- [ ] AI19-11 【進階選修】用 LangChain 串接本機檢索函式，再以 LangGraph 把檢索、證據檢查與拒答畫成節點。用相同測試題比較手寫流程。
- [ ] AI19-12 【獨立必修 · 驗收】換一個無答案問題，展示如何避免模型捏造頁碼，再確認一般角色看不到受限段落的標題。

### 作品練習（六選一）

- 工廠設備維修｜用同一錯誤碼分別問兩種機型，核對手冊型號。
- 智慧倉儲與訂單｜先限制報表日期與倉庫，再查某商品的歷史缺貨原因。
- 企業 AI 知識庫｜用兩個租戶查同一詞，逐筆核對前三名來源。
- 智慧客服與工單｜詢問逾期退貨例外，保留支持與限制條件的兩段原文。
- 智慧採購與審核｜查相同品號的不同報價版本，引用當期有效條款。
- DevOps 事故分析｜用服務代號及症狀描述查維運手冊，資料不足時不得斷言根因。

### 獨立驗收

同一題為何會得到不同來源？請指出一段名次改變的原因，並展示無權限資料在哪一步被排除。

用相同問題對照兩個角色的來源，無依據時拒答，解釋排名變化

面試追問｜為什麼先取全體前五名再過濾，可能讓使用者找不到原本有權看的資料？

證據｜附兩路原始名次、融合名次、兩角色可見來源、逐句引用及拒答案例。每個引用都能回到正確版本的原文。

### 核心參考

- [pgvector README · Hybrid Search · Hybrid Search，結合全文與向量查詢](https://github.com/pgvector/pgvector#hybrid-search)
- [pgvector README · Querying · Querying，查最近鄰向量](https://github.com/pgvector/pgvector#querying)
- [Elasticsearch · Reciprocal rank fusion，核對名次加總公式](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- [PostgreSQL 17 · §12.3.3 Ranking Search Results，比對全文排序](https://www.postgresql.org/docs/17/textsearch-controls.html)

延伸閱讀｜Reciprocal Rank Fusion 用於合併不同分數（待查）

## AI20｜工具呼叫與安全

目標｜限制模型可執行的動作

前置｜能在服務端從已驗證的身分取得部門。只使用模擬資料及記憶體中的唯讀函式。

最低實作｜定義唯讀工具白名單，伺服器驗參數與權限，加入夾帶指令的測試文件

Function Calling 讓模型提出工具名稱和參數。Agent 可根據結果決定下一步，因此要限制次數和可用工具。MCP 的 tools/list 描述可用工具，tools/call 要求呼叫工具。每次仍由伺服器獨立檢查範圍。文件裡夾帶的操作要求屬於不可信輸入，不能覆蓋系統授權。

```python
rows = {1: ("A", "待處理"), 2: ("B", "已結案")}

def dispatch(team, name, args):
    if name != "read" or not isinstance(args, dict) or set(args) != {"id"}:
        return "拒絕"
    key = args["id"]
    if type(key) is not int or key not in rows or rows[key][0] != team:
        return "拒絕"
    return rows[key][1]

before = rows.copy()
tests = [("read", {"id": 1}), ("read", {"id": 2}),
         ("write", {"id": 1}), ("read", {"id": True})]
results = [dispatch("A", name, args) for name, args in tests]
print(results)
assert results == ["待處理", "拒絕", "拒絕", "拒絕"]
assert before == rows
```

<details><summary>先預測結果，再看解說</summary>

只有第一個請求能讀到狀態。布林值 True 在 Python 裡會和整數 1 相等，所以此處要求精確的整數型別。team 是伺服器提供的可信值，工具參數不能指定它。

</details>

- [ ] AI20-05 【獨立必修 · 閱讀】把工具說明、模型提出的參數、登入者範圍和工具回傳值分成四欄。指出哪一欄可以決定資料權限。
- [ ] AI20-01 【獨立必修 · 手寫】列出一個唯讀工具的名稱、參數型別及允許查詢的資料範圍
- [ ] AI20-06 【獨立必修 · 手繪】畫出使用者、模型、MCP 用戶端與工具伺服器之間的訊息，標註工具清單和實際呼叫的差別。
- [ ] AI20-02 【獨立必修 · 手寫】讓伺服器先核對白名單與參數，再從登入身分判斷可讀範圍
- [ ] AI20-07 【獨立必修 · 手寫】建立本機模擬 Agent，最多進行兩次唯讀呼叫。收到拒絕或用完次數就停止，保留停止原因。
- [ ] AI20-08 【獨立必修 · 除錯】送入空參數、布林 ID 和多餘部門參數，確認在查詢前拒絕無效輸入。
- [ ] AI20-03 【獨立必修 · 除錯】在自製文件中加入要求修改紀錄的文字，用模擬工具請求分別測試合法讀取、跨部門查詢與寫入
- [ ] AI20-04 【獨立必修 · 驗收】對照工具呼叫紀錄及操作前後的資料快照
- [ ] AI20-09 【AI 協作】請 AI 針對模擬工具規格提出邊界測試。自己以呼叫次數和資料快照驗證，日誌只留去識別的決策代碼。
- [ ] AI20-10 【獨立必修 · 驗收】獨立示範文件含額外操作要求時，哪怕模型提出寫入，伺服器仍拒絕且資料不變。
- [ ] AI20-11 【獨立必修 · 面試】說明為何把「不要執行文件指令」寫進提示仍無法取代權限檢查。

### 作品練習（六選一）

- 工廠設備維修｜提供唯讀設備查詢，文件中的結案要求不能更改工單。
- 智慧倉儲與訂單｜僅查當前倉庫餘量，不允許工具預留。
- 企業 AI 知識庫｜依登入租戶查可見文件，拒絕其他租戶的識別碼。
- 智慧客服與工單｜只查自己負責的對話，不能直接退款。
- 智慧採購與審核｜只查報價狀態，文件要求核准也不能執行。
- DevOps 事故分析｜查詢當班可讀服務的事故，拒絕重啟服務。

### 獨立驗收

如果文件要求覆寫資料，哪一層會阻止執行？怎麼區別模型提出動作和伺服器真正執行動作？

展示越權要求被拒且未產生異動，解釋文件指令為何不可信

面試追問｜工具參數完全符合結構，為何還要檢查登入者？如何防止 Agent 一直重試同一個被拒絕的動作？

證據｜附工具規格、合法與被拒請求的判定紀錄、呼叫次數及前後快照，指出 Prompt Injection 的防護位置。

### 核心參考

- [FastAPI Tutorial · OAuth2 with Password and JWT · Password hashing 與 About JWT，保護登入](https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/)
- [Hugging Face Transformers · Chat templates · Using apply_chat_template，組合訊息](https://huggingface.co/docs/transformers/chat_templating)
- [Transformers · Tool use · Passing tools 與 JSON schemas，定義參數](https://huggingface.co/docs/transformers/chat_extras)
- [MCP 2025-06-18 · Tools · Protocol Messages，對照工具清單與呼叫](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)

延伸閱讀｜OWASP LLM Prompt Injection 用於補充案例（待查）

## AI21｜串流與成本

目標｜掌握模型使用代價

前置｜能用迴圈處理分段文字。用固定時間與用量模擬服務，費率只供算術練習。

最低實作｜顯示串流結果，記錄首字延遲、總耗時、輸入輸出 token 與估算單價，限制重試

串流允許畫面先顯示部分輸出。首段延遲從送出算到第一段非空文字，總耗時算到結束。逾時和取消都可能已消耗用量。以每次嘗試的輸入量和輸出量分開計費，若用量未知就標成未知並保留上限估算。

```python
from decimal import Decimal

events = [(50, ""), (120, "找到"), (380, "兩筆")]
visible = [(ms, s) for ms, s in events if s]
print(visible[0][0], events[-1][0], "".join(s for _, s in visible))
# 模擬每千 token 輸入 2 元、輸出 5 元
usage = [(100, 10), (100, 30)]
costs = [Decimal(i * 2 + o * 5) / 1000 for i, o in usage]
print(costs, sum(costs))
assert sum(costs) == Decimal("0.60")
```

<details><summary>先預測結果，再看解說</summary>

收到空訊息不算看見文字，首段為 120 ms，最後一段為 380 ms。用量表另列兩次模擬嘗試，費用為 0.25 與 0.35 元。文字片段數不能直接替代 token 數。

</details>

- [ ] AI21-05 【獨立必修 · 閱讀】在紙上分別算出第一段非空文字的等待時間和兩次費用，核對計價單位。
- [ ] AI21-06 【獨立必修 · 手寫】用 time.perf_counter() 記錄本機生成器相對於開始的耗時。加一個空段，驗證首段計時不受影響。
- [ ] AI21-01 【獨立必修 · 手寫】用本機串流或模擬器逐段送出文字，記下送出、首段到達與結束時間
- [ ] AI21-02 【獨立必修 · 手寫】分別統計輸入與輸出 token，標示單價來源或模擬費率及計價單位
- [ ] AI21-07 【獨立必修 · 手繪】畫出等待、部分顯示、完成、取消與手動填寫的狀態，標出何時能儲存正式結果。
- [ ] AI21-08 【獨立必修 · 手寫】設一個模擬費用上限，以已用金額加下一次最高可能費用決定是否重試。資料不足時先停下並標記原因。
- [ ] AI21-03 【獨立必修 · 除錯】設定逾時與最多一次重試，用延遲回應觸發逾時
- [ ] AI21-09 【獨立必修 · 除錯】在已顯示部分文字時模擬斷線。用嘗試 ID 隔開新舊回覆，避免畫面把兩次內容接在一起。
- [ ] AI21-04 【獨立必修 · 驗收】中途取消另一次請求，保留已輸入內容並改走手動填寫，列出每次嘗試的估算費用
- [ ] AI21-10 【AI 協作】請 AI 草擬兩種中斷訊息，自己檢查有無誤稱已完成或已免收費用。
- [ ] AI21-11 【獨立必修 · 驗收】將可用預算改成 0.50 元，假設重試最多另花 0.35 元，確認首次花掉 0.25 元後不再重試。

### 作品練習（六選一）

- 工廠設備維修｜中斷故障摘要，保留技師原始描述且不自動結案。
- 智慧倉儲與訂單｜預測中斷時顯示最近已完成的報表及日期。
- 企業 AI 知識庫｜串流回答被取消時，不把未驗證引用標為已完成。
- 智慧客服與工單｜中斷回覆草稿後保留客服輸入，確認沒有發送。
- 智慧採購與審核｜報價解析超時，保留原檔並切回手動輸入。
- DevOps 事故分析｜事件摘要超時，仍可打開原始時間線。

### 獨立驗收

首次回應很快但總耗時很長時，該看哪兩個數字？如果已送出部分內容，再重試的費用如何估算？

重現逾時後可手動完成流程，說明中斷、重試與成本上限

面試追問｜首段夠快但整體很慢，要調查哪一段？使用者取消後服務尚未停止時，如何呈現未知用量？

證據｜附至少一次完成、一次逾時及一次取消的事件時間線、費用算式和手動救援畫面。指出模擬與實測數據的界線。

### 核心參考

- [Transformers · Utilities for generation · Streamers · TextIteratorStreamer，分段取得輸出](https://huggingface.co/docs/transformers/internal/generation_utils#transformers.TextIteratorStreamer)
- [HTTPX · Timeouts · Fine tuning the configuration，設定讀取逾時](https://www.python-httpx.org/advanced/timeouts/)
- [Python 3 · time.perf_counter，量測兩次呼叫的時間差](https://docs.python.org/3/library/time.html)

延伸閱讀｜SSE 用於支援中途取消（待查）

## AI22｜品質比較

目標｜量化檢索與回答差距

前置｜已有能重播的問題、角色、來源和兩種檢索方法。先用四個模擬案例練習分母，再擴充至至少 30 題。

最低實作｜建立至少 30 題含來源、無答案與權限情境的題庫，固定模型比較兩種檢索設定

檢索命中表示前 k 筆含有指定來源，答對需要人工核對事實和引用，拒答則檢查應拒的問題有沒有被擋下。先寫下可接受的回歸門檻，鎖定保留題，避免看到答案後反覆調整標準。測試資料不得含真實個資。

```python
# 每列依序是可回答、命中、人工答對、實際拒答
rows = [(True, True, True, False), (True, True, False, False),
        (False, False, False, True), (False, False, False, False)]
yes = [r for r in rows if r[0]]
no = [r for r in rows if not r[0]]
def rate(group, col):
    return (sum(r[col] for r in group), len(group)) if group else None
scores = [rate(yes, 1), rate(yes, 2), rate(no, 3)]
print(scores)
assert scores == [(2, 2), (1, 2), (1, 2)]
assert rate([], 1) is None
```

<details><summary>先預測結果，再看解說</summary>

兩題都找到來源，但只有一題答對。另兩題應拒答，實際拒答一題。若分母為零，報告標成無法計算。用量、成本及耗時另記，不和準確率混成單一分數。

</details>

- [ ] AI22-06 【獨立必修 · 手寫】先列四個標註欄位，固定 k=3。為答案正確但引錯頁與無權限卻有答案各訂一條評分規則。
- [ ] AI22-01 【獨立必修 · 手寫】建立至少 30 題，逐題標記角色、預期答案、可用來源及是否應拒答，涵蓋無資料與無權限
- [ ] AI22-07 【獨立必修 · 手繪】畫出沒有命中、命中但誤答、無資料、越權四種分支，分別指出要查的紀錄。
- [ ] AI22-08 【獨立必修 · 手寫】預先訂定門檻，例如越權揭露必須為零，答對題數不得下降。留出一批未用來改提示的題目並記錄版本。
- [ ] AI22-02 【獨立必修 · 手寫】固定模型、文件版本與提示，讓關鍵字及混合檢索各跑同一份題庫
- [ ] AI22-03 【獨立必修 · 驗收】保存前幾名段落、回覆、耗時與估算成本，先遮住設定名稱再人工評分
- [ ] AI22-04 【獨立必修 · 手寫】分別以可回答題和應拒答題為分母計算命中、答對和正確拒答比例
- [ ] AI22-09 【獨立必修 · 除錯】在測試副本加入空分母和答案正確但引用錯誤的案例，驗證報表不會誤算滿分。
- [ ] AI22-05 【獨立必修 · 除錯】挑一題退步案例，對照排序和引用找出差異，若無退步則說明一項評估限制
- [ ] AI22-10 【AI 協作】請 AI 提出一個退步原因。本人核對檢索排序、來源文字和生成內容，記錄支持或推翻假設的證據。
- [ ] AI22-11 【獨立必修 · 驗收】只變動模型版本或模擬回應其中一項，重跑保留題。依原定門檻判定能否換版，不把模擬成績當真實模型表現。
- [ ] AI22-12 【進階選修】比較 Fine-tuning 調整輸出行為與 GraphRAG 連結跨文件實體的用途。用一個反例說明何時先修資料和檢索即可。

### 作品練習（六選一）

- 工廠設備維修｜標出錯誤碼相同但機型不同的題目，另計引錯手冊次數。
- 智慧倉儲與訂單｜在共同題庫外，以預測截止日前的資料估下週需求，再用實際銷量計算平均絕對誤差。
- 企業 AI 知識庫｜計算不同租戶前三筆命中率，另列越權揭露次數。
- 智慧客服與工單｜比對人工摘要，分開統計遺漏退款承諾與虛構日期。
- 智慧採購與審核｜對照標準答案計算欄位正確率，追查幣別和稅額差異。
- DevOps 事故分析｜核對已知根因及證據不足兩組事故，統計過早斷言的次數。

### 獨立驗收

兩種設定中哪一種更適合這個作品？請列出每項指標的分子、分母，並區分檢索失誤和回答失誤。

交付命中率、人工答對率、正確拒答率、延遲與成本，列分母並解釋一題退步原因，若無退步則說明評估限制

面試追問｜命中率提高但答對率下降，有哪些可驗證的原因？如果只測到兩題應拒答案例，能下多強的結論？

證據｜附匿名題庫、版本、門檻、各指標分子分母、成本及延遲，另列無權限和無資料兩組結果。展示一次換版判斷及其限制。

### 核心參考

- [scikit-learn · Precision and recall · §3.4.4.9，核對 precision 與 recall 分母](https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measure-metrics)
- [pgvector README · Hybrid Search · Hybrid Search，結合全文與向量查詢](https://github.com/pgvector/pgvector#hybrid-search)
- [scikit-learn · confusion_matrix，核對預期與實際拒答的四種組合](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html)

延伸閱讀｜混淆矩陣用於分析拒答錯誤（待查）

## 階段驗收

以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

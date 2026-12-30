# Phase 10｜高雄求職準備

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI32｜職缺對照

目標｜選出適合的投遞目標

前置｜可在開始學習前先做。準備一張空白表格和高雄地區職缺來源。若 104 動態頁受限，改用台灣就業通和公司職涯頁，無法核對時保留待查。

最低實作｜整理高雄後端與全端職缺，記錄日期、經歷門檻、必要技能、AI 用途與連結，依公司職務去重

先分開必要、加分與未揭露條件，再看自己的證據。使用 AI 寫程式和把模型能力整合進產品是兩種工作。跨站可能刊登同一份職缺，先找出候選重複，再人工比對職缺編號、地點與工作內容。

```python
postings = [
    ("甲公司", "Backend ", "高雄", "A"),
    ("甲公司", "backend", "高雄", "B"),
    ("甲公司", "backend", "台南", "C"),
]
groups = {}
for company, title, city, source in postings:
    key = (company.strip(), title.strip().casefold(), city.strip())
    groups.setdefault(key, []).append(source)
print([sources for sources in groups.values() if len(sources) > 1])
assert len(groups) == 2
```

<details><summary>先預測結果，再看解說</summary>

結果是 [['A', 'B']]。大小寫和尾端空白不影響分組，台南仍是另一組。同名職務可能分屬不同團隊，不能據此刪除來源。甲公司和代號是虛構資料。

</details>

- [ ] AI32-01 【獨立必修 · 閱讀】在職缺平台分別搜尋高雄後端、全端與 AI 應用，記下查詢日期、區域和篩選條件
- [ ] AI32-02 【獨立必修 · 手寫】建立表格填入公司、職務、地點、年資、必要技能、AI 用途和原始連結，未揭露欄位明列未知
- [ ] AI32-03 【獨立必修 · 除錯】依公司、職務及內容比對跨平台重複刊登，回公司職涯頁核對開放狀態
- [ ] AI32-05 【獨立必修 · 手繪】畫出三種工作內容的交集。以一條原文分辨開發工具、產品內的 AI 功能與模型訓練，資訊不足就寫未知。
- [ ] AI32-06 【AI 協作】請 AI 從去識別的職缺摘要分出必備與加分。逐條回看原文，找出推測或過度解讀並修正。
- [ ] AI32-07 【獨立必修 · 手寫】為每項能力填入能重現的任務 ID、作品路徑或待補強項。年資與學歷分欄，不能用練習時數換算工作年資。
- [ ] AI32-04 【獨立必修 · 驗收】挑三個目標，把每項必要能力連到作品證據或寫下一項補強動作
- [ ] AI32-08 【獨立必修 · 面試】任選一個目標職務，說明你能立刻展示的功能、一項未達條件和可驗證的補強計畫。

### 作品練習（六選一）

- 工廠設備維修｜找到製造業系統職缺，區分工單流程經驗和設備資料分析需求。
- 智慧倉儲與訂單｜將庫存一致性、交易與併發測試分別對應職缺原文。
- 企業 AI 知識庫｜核對職缺是否要求 RAG、存取權限或模型訓練，分類留下依據。
- 智慧客服與工單｜比對兩則全端職缺，分開即時通訊、前端互動與客服摘要需求。
- 智慧採購與審核｜區分文件辨識、簽核工作流和財務領域知識，未知項目留待查。
- DevOps 事故分析｜確認職務偏平台維護還是 AI 整合，標出值班與故障處理要求。

### 獨立驗收

哪一則要求把 AI 做進產品，哪一則只提開發輔助？請引用職缺文字說明，資訊不足時你會如何標示？

選三個目標，逐項指出作品證據及缺口，區分 AI 輔助開發與產品整合

面試追問｜兩個平台同名職缺的必要年資不同，會如何追查？哪一項能力有可操作的證據？

證據｜附三項核對目標、查詢日期、單筆來源、去重理由和技能差距。若有效樣本不足，保留實際筆數及待補欄，不把舊頁當成開放中的職缺。

### 核心參考

- [勞動部台灣就業通 · 找工作，選高雄市交叉比對職缺](https://job.taiwanjobs.gov.tw/internet/index/)
- [104 高雄後端職缺（動態頁待人工確認） · 核對工作內容與年資 · 動態職缺樣本，記下查詢日期與單筆網址](https://www.104.com.tw/jobs/search/?area=6001016000&jobcat=2007001016)
- [Python · String Methods，核對 strip 和 casefold 的作用](https://docs.python.org/3/library/stdtypes.html#string-methods)

延伸閱讀｜公司職涯頁用於核對刊登狀態，每兩週更新（待查）

## AI33｜作品交付

目標｜降低面試官體驗門檻

前置｜已選主作品，能在本機用模擬帳號跑完核心流程。整理可公開的程式版本、測試報告與失敗案例。分享前先檢查個資、授權和存取權限。

最低實作｜整理 GitHub Profile、README、架構圖、ER 圖、API 文件、示範帳號、短影片與 AI 評估

面試官應能從作品入口找到問題、架構和可重做的操作。圖上標出資料流向、決策位置和失敗分支。清單只能找出少掉的檔案，另一位讀者能否依說明重現，仍需實際測試。

```python
expected = {"README.md", "docs/architecture.md", "reports/eval.csv"}
tracked = {"README.md", "docs/architecture.md"}
missing = expected - tracked
print(sorted(missing))
assert missing == {"reports/eval.csv"}
tracked.add("reports/eval.csv")
assert not (expected - tracked)
```

<details><summary>先預測結果，再看解說</summary>

第一次列出缺少的 reports/eval.csv。加入檔名後集合差為空，但不代表檔案內容正確。換成自己的 git ls-files 清單，另以乾淨目錄核對連結與啟動方式。

</details>

- [ ] AI33-05 【獨立必修 · 閱讀】先以 git ls-files 核對要分享的檔案。檢查示範資料、截圖和影片，遮蔽通知、個資與密鑰。未發布時先在本機草擬入口。
- [ ] AI33-01 【獨立必修 · 手寫】在 GitHub Profile 放作品入口，README 先寫問題、示範帳號取得方式與啟動步驟
- [ ] AI33-02 【獨立必修 · 手繪】畫出請求流向與 ER 圖，連到 API 文件和故障處理紀錄
- [ ] AI33-06 【AI 協作】請 AI 扮演第一次使用者，只讀已去敏的說明，列出三個無法照做的位置。親自測試後再修訂。
- [ ] AI33-07 【獨立必修 · 除錯】在練習副本故意把一個檔案路徑改錯。以訪客視角逐一檢查 README 連結，在另一個目錄重做啟動流程並修正。
- [ ] AI33-08 【獨立必修 · 驗收】把同一組測試的基準版和修改版並排，附資料量、環境、重跑指令與原始結果。無改善時照實說明。在 README 記錄技術決策，列出候選方案、取捨與改選條件。
- [ ] AI33-03 【獨立必修 · 手寫】錄製從建立到驗收的短片，附 AI 評估表及效能量測條件
- [ ] AI33-04 【獨立必修 · 驗收】請另一人依文件在乾淨環境操作，記錄卡住的位置並修正指引
- [ ] AI33-09 【進階選修】為展示影片製作字幕與時間索引，另外準備斷網時可用的去識別截圖，清楚標明錄製版本。

### 作品練習（六選一）

- 工廠設備維修｜展示從報修、派工到驗收，連到避免重複扣料的測試。
- 智慧倉儲與訂單｜錄下兩人搶最後一件庫存的結果，提供重現條件和交易時間線。
- 企業 AI 知識庫｜示範撤權後重問，附來源頁碼及檢索評估，不使用真實公司文件。
- 智慧客服與工單｜錄下自動摘要轉人工接手，標記訊息補送與去重的畫面。
- 智慧採購與審核｜示範報價金額不一致如何進入人工覆核，附原始測試表。
- DevOps 事故分析｜重播延遲升高到告警解除，連結同時間軸的日誌與修復報告。

### 獨立驗收

面試官從哪裡能重現一項效能改善？請指出比較基準、資料量、測量方式與適用限制。

請他人照文件完成核心操作，能說明一項效能改善的量測條件

面試追問｜若只能看一分鐘的影片，你會展示哪個決策與失敗情境？如何讓對方自行核對？

證據｜附入口、文件、圖、短片、比較結果及他人實測回饋。沒有第二位測試者時標記待驗收，避免將 AI 閱讀意見當作真人試用。

### 核心參考

- [GitHub Docs · About READMEs · About READMEs，交代使用與啟動步驟](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub Docs · Profile README · Adding a profile README，展示作品](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme)
- [GitHub Docs · Creating Mermaid diagrams，繪製可放入 README 的流程圖](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)

延伸閱讀｜Mermaid 用於維護架構圖（待查）

## AI34｜履歷與投遞

目標｜讓履歷對應職缺需求

前置｜完成 AI32 職缺對照，備妥 AI33 作品證據。履歷草稿和投遞紀錄保存在個人環境，核對個資後再決定是否送出。

最低實作｜寫後端與全端兩版中文履歷，附作品連結、可核實數據與投遞追蹤表

每句成果要能說出你做的調整、測量方式與限制。比較相同負載下兩版延遲時，先定義統計量和單位。練習數字留在練習紀錄，真實履歷只能使用自己的可查證結果。

```python
from statistics import median

before = [120, 90, 100, 100, 110]
after = [80, 70, 75, 85, 90]
base = median(before)
current = median(after)
if base <= 0:
    raise ValueError("基準必須大於零")
change = (base - current) / base
print(f"{base} ms → {current} ms，下降 {change:.0%}")
assert round(change, 2) == 0.20
```

<details><summary>先預測結果，再看解說</summary>

範例中位數由 100 ms 降為 80 ms，差 20 ms，相對降低 20%。只有兩組模擬樣本，未控制實際負載，不能推論正式環境也有相同效果。若結果為負，描述應改成上升。

</details>

- [ ] AI34-01 【獨立必修 · 閱讀】挑一則後端和一則全端職缺，逐條標註必要能力及作品連結
- [ ] AI34-05 【獨立必修 · 手寫】選一項真實成果，以問題、個人行動、可重現結果和限制寫成一句話。能用原始資料重算才保留數字。
- [ ] AI34-02 【獨立必修 · 手寫】後端版優先寫交易、權限和效能，全端版展示畫面、錯誤處理與 API 串接
- [ ] AI34-06 【AI 協作】請 AI 僅根據去識別的真實經歷改寫兩個版本。圈出不在證據內的詞句，保留自己的工作與團隊貢獻界線。
- [ ] AI34-07 【獨立必修 · 除錯】在練習副本把比較基準設為零，再把新版延遲調高。改寫輸出以分辨無法比較、持平、改善與退步。
- [ ] AI34-03 【獨立必修 · 驗收】每項成果加上可重現的量測條件，確認作品網址可開啟並移除個資與敏感資料
- [ ] AI34-04 【獨立必修 · 手寫】建立公司、職缺、履歷版本、實際投遞日與回覆欄，未送出的日期留白
- [ ] AI34-08 【獨立必修 · 驗收】每兩週按公司、職缺編號和履歷版本核對投遞紀錄。分開未送出、已送出待回覆和已收到結果，為下一輪選一項具體改動。

### 作品練習（六選一）

- 工廠設備維修｜後端版說明工單狀態驗證，全端版呈現誤操作被阻擋的畫面。
- 智慧倉儲與訂單｜附訂單測試的併發數和成功筆數，區分庫存正確性與速度。
- 企業 AI 知識庫｜附題庫規模、命中率分母和拒答案例，標示模型與資料版本。
- 智慧客服與工單｜用斷線補送測試說明後端順序保證與前端重試提示。
- 智慧採購與審核｜從原始標註重算報價欄位正確率，交代人工覆核範圍。
- DevOps 事故分析｜用演練時間線區分偵測耗時和恢復耗時，勿宣稱正式服務績效。

### 獨立驗收

同一項功能在兩版履歷中如何呈現不同價值？請選一個數字，從原始紀錄重算並解釋。

對照一則職缺逐條說明履歷證據，未投遞項目保留空白

面試追問｜如果量測結果只在本機較快，履歷怎麼寫才準確？請展示一筆原始紀錄和計算式。

證據｜附兩份去識別履歷、各自對照的職缺、可重算結果及空白或實際的投遞表。未投遞也能驗收版面和證據，禁止虛構投遞。

### 核心參考

- [104 高雄後端職缺（動態頁待人工確認） · 核對工作內容與年資 · 動態職缺樣本，記下查詢日期與單筆網址](https://www.104.com.tw/jobs/search/?area=6001016000&jobcat=2007001016)
- [GitHub Docs · About READMEs · About READMEs，交代使用與啟動步驟](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub Docs · Profile README · Adding a profile README，展示作品](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme)
- [Python · statistics.median，核對中位數的計算](https://docs.python.org/3/library/statistics.html#statistics.median)
- [GitHub Projects · Adding a date field，規劃投遞與追蹤日期欄位](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-date-fields)

延伸閱讀｜職缺回饋用於調整下一輪優先序（待查）

## AI35｜模擬面試

目標｜能獨立解釋關鍵決策

前置｜準備可錄音環境、白紙、Python 和練習資料庫。先遮住下方解法，獨立完成手寫及口述，再用範例校對。面試練習使用模擬資料。

最低實作｜錄製自介，手寫一題 SQL 和一題資料結構題，畫出系統故障時的資料流

回答設計題前，先確認流量、允許延遲、資料一致性與失敗情境。手寫題先說輸入和輸出，再選資料結構。若要求保留第一次出現的事件，後來遇到相同 ID 不應直接覆寫。

<details><summary>先獨立作答，再看範例與解說</summary>

```python
def first_events(events):
    first = {}
    for key, value in events:
        if key not in first:
            first[key] = value
    return list(first.items())

data = [(2, "open"), (1, "pending"), (2, "done")]
print(first_events(data))
assert first_events([]) == []
assert first_events(data) == [(2, "open"), (1, "pending")]
```

結果保留編號 2 的 open 和編號 1 的 pending，順序依首次出現。假設雜湊及鍵比較的平均成本固定，掃過 n 筆平均 O(n)，儲存 k 個不同鍵需 O(k)。如果需求改成最新事件，需先定義事件時間和同時刻的排序。

</details>

- [ ] AI35-01 【獨立必修 · 手寫】錄下簡短自介，說清楚目標職務、作品問題和自己完成的部分
- [ ] AI35-06 【獨立必修 · 面試】錄一段英文自介。用 I built…、My role was…、I verified… 交代作品、責任與驗證方式。接著用中文回答一題技術追問。
- [ ] AI35-02 【獨立必修 · 手寫】不看範例寫出包含零事件使用者的 SQL，手算三筆預期結果再執行比對
- [ ] AI35-03 【獨立必修 · 手寫】用字典完成事件去重，列出空輸入和重複 ID 的結果及時間空間複雜度
- [ ] AI35-09 【獨立必修 · 除錯】將去重題改成按照事件時間保留最新一筆，加入亂序和同時間案例。先說明舊解法為何失敗，再獨立修正。
- [ ] AI35-07 【獨立必修 · 手繪】白板設計一個非同步任務服務，標出送出、佇列、工作程序、結果與查詢 API。說明重送、逾時及重複執行的處理方式。
- [ ] AI35-04 【獨立必修 · 手繪】畫出模型逾時時的資料流，依一次實作紀錄說明症狀、假設、修復與複測
- [ ] AI35-08 【AI 協作】請 AI 扮演面試官，依去敏架構圖一次只追問一題。自己先回答，再查原始測試結果，補上一個替代方案與取捨。另外回到 AI22，說清楚檢索命中和正確拒答各用哪批題目作分母。
- [ ] AI35-05 【獨立必修 · 驗收】回放錄音，標出需要查證的說法和下一個練習
- [ ] AI35-10 【獨立必修 · 驗收】不看稿重做一次。自介、SQL、Python、系統設計、故障說明各記 0 至 2 分。0 為未完成，1 為需提示，2 為獨立重現且能回答追問。低於 2 的項目另排複測。

### 作品練習（六選一）

- 工廠設備維修｜白板解釋同工單重送時如何避免重複扣料，再口述一次故障修復。
- 智慧倉儲與訂單｜用兩條時間線解釋搶最後一件商品的鎖定範圍和吞吐量取捨。
- 企業 AI 知識庫｜畫出撤權後再次檢索的路徑，回答模型逾時與快取失效問題。
- 智慧客服與工單｜手寫去重函式，追問訊息亂序與斷線時如何決定補送起點。
- 智慧採購與審核｜口述辨識金額有誤時如何停止自動簽核並保留追蹤紀錄。
- DevOps 事故分析｜依一次實際演練說明如何排除錯誤假設，附原始觀測與複測結果。

### 獨立驗收

如果面試官要求改成背景處理，你會怎麼調整資料流和錯誤回報？請用一次實際遇到的問題支持選擇。

不看稿說明複雜度、替代架構與一個真實失敗案例，記錄待補強處

面試追問｜若處理速度變慢十倍，你會先量什麼？哪個證據會讓你放棄目前的設計？

證據｜附中英文錄音、SQL 和 Python 手寫原稿與執行輸出、架構圖、故障複測及自評。能不看稿解釋取捨、指出 AI 協助和個人貢獻，仍需提示的題目保留待驗收。

### 核心參考

- [PostgreSQL 17 · Joins Between Tables · §2.6，保留無事件的列](https://www.postgresql.org/docs/17/tutorial-join.html)
- [Python 3 Tutorial · Data Structures · §5.5 Dictionaries，依 ID 查找紀錄](https://docs.python.org/3/tutorial/datastructures.html)
- [AWS Well-Architected Framework · Architecture，練習解釋架構選擇](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

延伸閱讀｜作品事故紀錄用於演練追問（待查）

## 階段驗收

挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

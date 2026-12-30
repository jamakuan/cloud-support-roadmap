# Phase 05｜React 全端介面

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI14｜型別與表單

目標｜讓使用者建立資料

前置｜會用 API 新增資料。準備 Node.js、npm、瀏覽器。可執行 npm create vite@latest web -- --template react-ts，在 web 內執行 npm install，再把範例替換到 src/App.tsx，以 npm run dev 啟動。先用本機模擬表單學習，串接時再接上 Phase 02 服務。

最低實作｜以 React、TypeScript 和 Tailwind 製作表單與列表，顯示 API 欄位錯誤

HTML 賦予標籤和欄位語意，CSS 控制排列，JavaScript 透過 DOM 事件回應輸入。React 元件依狀態產生畫面，受控欄位用 value 讀取狀態、onChange 更新狀態。TypeScript 在開發時限制型別，執行時仍須驗證輸入和伺服器回應。

```tsx
import { useState, type FormEvent } from "react"

type Row = { id: number; title: string }

export default function App() {
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")
  const [rows, setRows] = useState<Row[]>([])
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const text = title.trim()
    if (!text) return setError("請輸入標題")
    setRows(old => [...old, { id: old.length + 1, title: text }])
    setTitle("")
    setError("")
  }
  return <>
    <form onSubmit={submit}>
      <label>標題<input value={title} onChange={e => setTitle(e.target.value)} /></label>
      <button type="submit">新增</button>
      <p role="alert">{error}</p>
    </form>
    <ul>{rows.map(r => <li key={r.id}>{r.title}</li>)}</ul>
  </>
}
```

<details><summary>先預測結果，再看解說</summary>

輸入空白時，函式在更新清單之前返回，錯誤顯示在 alert 區。合法值先去除首尾空白，再用上一次清單建立新陣列。這份記憶體示範只能新增，重整後會消失；接上後端請使用回傳的 ID。

</details>

- [ ] AI14-05 【獨立必修 · 閱讀】用瀏覽器檢查器找到 form、label、input、button，確認點選標籤能聚焦欄位，按 Enter 可以送出。
- [ ] AI14-06 【獨立必修 · 手寫】先做不依賴 React 的 HTML 練習。為表單綁定 submit 事件，用 preventDefault 阻止跳頁並讀取輸入值。
- [ ] AI14-07 【獨立必修 · 手繪】畫出鍵盤輸入、onChange、更新狀態、重新渲染、提交、伺服器回應的順序，替失敗分支標出應保留的值。
- [ ] AI14-01 【獨立必修 · 手寫】建立 React 與 TypeScript 頁面，替新增本文、成功結果和欄位錯誤各定義型別
- [ ] AI14-08 【獨立必修 · 手寫】把範例的輸入欄位拆成子元件，將 value 和變更函式設成有型別的 props，確認父元件仍能清空輸入。
- [ ] AI14-09 【AI 協作】依 Tailwind 的 Vite 安裝說明接上樣式。請 AI 草擬手機優先的 CSS，自己檢查預設單欄、md 以上雙欄與鍵盤焦點。
- [ ] AI14-02 【獨立必修 · 手寫】用受控欄位收集標題和狀態，以 Tailwind 設定窄螢幕單欄排列
- [ ] AI14-10 【獨立必修 · 除錯】讓測試 API 拒絕一個前端允許的標題，檢查 422 的 detail、loc 與 msg。找不到對應欄位時顯示表單層級訊息。
- [ ] AI14-03 【獨立必修 · 手寫】送出表單，將 API 的 422 訊息對應到欄位，僅成功時清空
- [ ] AI14-11 【獨立必修 · 手寫】加入送出中狀態，等待期間停用按鈕並在 finally 復原。測試網路中斷時清單不增加且輸入保留。
- [ ] AI14-04 【獨立必修 · 驗收】在 390 px 寬度先送無效值，再修正送出並確認列表新增一列
- [ ] AI14-12 【獨立必修 · 面試】解釋瀏覽器驗證、TypeScript 和 API 驗證各能發現哪些錯誤。用一次失敗請求作證。

### 作品練習（六選一）

- 工廠設備維修｜建立設備報修表，缺故障描述時保留設備編號。
- 智慧倉儲與訂單｜建立品號、倉別與數量欄位，數量錯誤時保留倉別。
- 企業 AI 知識庫｜新增文件標題與版本，未知格式時保留標題。
- 智慧客服與工單｜建立回覆表單，空訊息顯示提示，送出失敗保留草稿。
- 智慧採購與審核｜在原始報價旁顯示擷取的幣別與金額，標出需要覆核的欄位。
- DevOps 事故分析｜新增事故紀錄，失敗時保留服務名稱和嚴重程度。

### 獨立驗收

TypeScript 已通過檢查，為什麼伺服器仍能拒絕輸入？請展示失敗後未遺失的欄位。

在手機寬度建立資料，展示錯誤後保留輸入並說明型別邊界

面試追問｜為何在送出前就清掉輸入會讓使用者難以復原？React 何時應該用函式形式更新狀態？

證據｜附窄螢幕與桌機的表單、422 回應和重試結果。使用鍵盤能完成新增，成功只新增一列，失敗不遺失輸入。

### 核心參考

- [React Learn · Using TypeScript · TypeScript with React Components，定義 props](https://react.dev/learn/typescript)
- [React · input · Props 與 Usage，控制輸入欄位](https://react.dev/reference/react-dom/components/input)
- [React · useState · Updating state based on the previous state，依先前清單新增](https://react.dev/reference/react/useState)
- [Tailwind CSS · Responsive design · Working mobile-first，設定斷點](https://tailwindcss.com/docs/responsive-design)
- [Tailwind CSS · Using Vite，安裝樣式外掛](https://tailwindcss.com/docs/installation/using-vite)

延伸閱讀｜React Router 用於保留詳情網址（待查）

## AI15｜查詢狀態

目標｜讓畫面正確反映伺服器資料

前置｜能讀懂 useState 與型別。在 React 專案執行 npm install @tanstack/react-query@5。沿用 AI14 的啟動方式，先用離線範例，再換成自己的 API。

最低實作｜用 TanStack Query 串接篩選、詳情與更新，處理載入、空值及重試

Promise 代表尚待完成的結果，await 等待它成功或失敗。查詢鍵決定哪幾次讀取能共用結果。把角色範圍、篩選條件和頁碼放進對應的鍵，才能避免不同條件混用資料。異動成功後讓相關查詢失效，正在顯示的查詢會重新取得資料。

```tsx
import { useState } from "react"
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query"

const client = new QueryClient()

function List() {
  const [filter, setFilter] = useState("待辦")
  const q = useQuery({
    queryKey: ["records", filter],
    retry: false,
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200))
      if (filter === "失敗") throw new Error("模擬中斷")
      return filter === "待辦" ? ["巡檢"] : []
    }
  })
  return <>
    {["待辦", "結案", "失敗"].map(s =>
      <button key={s} onClick={() => setFilter(s)}>{s}</button>)}
    <p role="status">{q.isPending ? "載入中" : q.isError
      ? q.error.message : q.data.join("、") || "沒有資料"}</p>
    {q.isError && <button onClick={() => q.refetch()}>重試</button>}
  </>
}

export default function App() {
  return <QueryClientProvider client={client}><List /></QueryClientProvider>
}
```

<details><summary>先預測結果，再看解說</summary>

待辦、結案、失敗各有不同的查詢鍵。第一次查詢會短暫顯示載入中，之後分別顯示巡檢、沒有資料或模擬中斷。失敗分支固定拋錯，按重試仍會失敗。要驗證網路恢復，先將模擬函式換成真正的本機請求。

</details>

- [ ] AI15-05 【獨立必修 · 閱讀】在範例中切換三個按鈕，記錄 Promise 完成前後的文字。分辨零筆資料、首次載入和請求失敗。
- [ ] AI15-06 【獨立必修 · 手繪】畫出列表與詳情的 queryKey。用兩個部門、兩個狀態及相同數字 ID 逐組確認不會誤用快取。
- [ ] AI15-07 【獨立必修 · 手寫】寫一個 async 函式，以 fetch 讀取本機列表。先檢查 response.ok，再解讀 JSON。讓 404 進入錯誤分支。
- [ ] AI15-01 【獨立必修 · 手寫】建立 QueryClient，把篩選值放入列表查詢鍵、ID 放入詳情查詢鍵
- [ ] AI15-08 【獨立必修 · 手寫】用 URLSearchParams 組合搜尋、狀態與頁碼。讓查詢鍵也包含這些條件，切換篩選時把頁碼重設為第一頁。
- [ ] AI15-02 【獨立必修 · 手寫】分別呈現載入中、零筆結果及失敗重試畫面
- [ ] AI15-09 【獨立必修 · 除錯】在本機副本暫時移除查詢鍵的狀態欄位，切換條件觀察錯誤資料。還原後對照畫面與 Network 紀錄。
- [ ] AI15-10 【AI 協作】請 AI 列出更新紀錄時可能過期的畫面。自行挑出列表、詳情與摘要，逐一說明哪些要重抓。
- [ ] AI15-03 【獨立必修 · 手寫】用更新操作修改狀態，成功後讓相關列表與詳情快取失效
- [ ] AI15-04 【獨立必修 · 除錯】透過瀏覽器開發工具模擬離線，再恢復網路重試，對照兩處資料
- [ ] AI15-11 【獨立必修 · 驗收】把一筆待辦改成結案，確認原篩選清單移除它、詳情顯示新狀態，切回結案清單只出現一次。
- [ ] AI15-12 【進階選修】讓 fetch 使用查詢函式提供的 AbortSignal。快速切換篩選條件，在 Network 觀察取消的請求和最後保留的結果。

### 作品練習（六選一）

- 工廠設備維修｜切換待派工與處理中，完成派工後查回工單詳情。
- 智慧倉儲與訂單｜顯示分倉庫存和缺貨原因，離線再恢復時核對庫存清單。
- 企業 AI 知識庫｜以公司、文件、版本分開查詢鍵，顯示對應的引用片段。
- 智慧客服與工單｜讓未讀清單和工單詳情同步，切換客服時不可共用上一人的資料。
- 智慧採購與審核｜按審核狀態篩選，完成覆核後確認清單與詳情內容一致。
- DevOps 事故分析｜按服務與時間範圍查事故，故障時保留重試入口。

### 獨立驗收

若更新後只刷新詳情，切回篩選列表會發生什麼？如何從網路請求確認哪些快取重新抓取？

模擬斷線再恢復，展示成功更新後列表同步並解釋快取失效

面試追問｜fetch 收到 404 時為什麼仍可能成功回傳 Response？查詢失效後哪些資料會立即重抓？

證據｜附三種畫面、查詢鍵、網路請求與修改前後兩個畫面的結果。關閉 AI 示範從失敗重試到恢復的全程。

### 核心參考

- [React Learn · Managing State · Choosing the state structure，安排跨畫面資料](https://react.dev/learn/managing-state)
- [TanStack Query v5 · Query Invalidation · Query Matching with invalidateQueries，指定失效範圍](https://tanstack.com/query/v5/docs/framework/react/guides/query-invalidation)
- [MDN · Using Fetch · Checking response status，判定 HTTP 錯誤](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [TanStack Query v5 · Query Keys，辨識快取相依的變數](https://tanstack.com/query/v5/docs/framework/react/guides/query-keys)

延伸閱讀｜Query Invalidation 用於整理重新抓取條件（待查）

## AI16｜完整操作流程

目標｜讓兩個角色協作

前置｜能使用 React 表單與查詢快取。沿用 AI14 專案，執行 npm install react-router-dom@7。範例以模擬角色示範切換，不接觸真實登入資料。

最低實作｜加入登入、導覽、統計圖與角色操作，從建立一路走到結案

React Router 用網址描述目前頁面，React 的 key 決定元件狀態是否保留。切換帳號要同時處理尚未完成的請求、查詢快取、欄位草稿及伺服器 Session。隱藏按鈕只改變畫面，每次讀寫仍由 API 做授權判斷。

```tsx
import { useState } from "react"
import { HashRouter, Link, Route, Routes, useParams } from "react-router-dom"

function Detail() {
  const { id } = useParams()
  return id ? <Draft key={id} id={id} /> : null
}

function Draft({ id }: { id: string }) {
  const [draft, setDraft] = useState("")
  return <label>單號 {id} 備註
    <input value={draft} onChange={e => setDraft(e.target.value)} />
  </label>
}

export default function App() {
  const [user, setUser] = useState("")
  return <HashRouter>
    {user ? <>
      <button onClick={() => setUser("")}>登出</button>
      <p>{user}</p>
      <Link to="/records/7">單號 7</Link>
      <Link to="/records/8">單號 8</Link>
      <Routes key={user}>
        <Route path="/records/:id" element={<Detail />} />
        <Route path="*" element={<p>請選一筆</p>} />
      </Routes>
    </> : ["申請者", "主管"].map(name =>
      <button key={name} onClick={() => setUser(name)}>{name}</button>)}
  </HashRouter>
}
```

<details><summary>先預測結果，再看解說</summary>

申請者在單號 7 填入草稿後切到 8，Draft 的 key 跟著單號改變，React 會重建欄位並捨棄舊草稿。登出後詳情元件卸載，主管登入時不會看到先前的輸入。網址仍可能指向原本的單號，實際系統必須重新授權後才載入資料。

</details>

- [ ] AI16-05 【獨立必修 · 閱讀】在單號 7 輸入草稿，切換到單號 8，確認欄位已清空。再輸入新內容並切換角色，記錄網址與欄位的變化。重整後應回到角色選擇。
- [ ] AI16-06 【獨立必修 · 手繪】把未登入、登入中、已登入、身分過期畫成狀態圖，標出哪些狀態不能顯示舊資料。
- [ ] AI16-01 【獨立必修 · 手寫】建立兩個測試角色的登入、導覽與登出入口
- [ ] AI16-07 【獨立必修 · 手寫】把模擬角色改為真實練習帳號，登入後向 API 讀取身分。未確認前不顯示受保護內容。
- [ ] AI16-08 【獨立必修 · 手寫】用 Router 建立清單與詳情路由，以 useParams 取得單號。分別處理不存在的單號、未登入及無權限回應。
- [ ] AI16-09 【獨立必修 · 手寫】用來源一致的統計資料畫出各狀態的橫條圖，旁邊加上文字筆數。以空資料和三筆混合狀態核對總數。
- [ ] AI16-02 【獨立必修 · 手寫】以申請者建立資料，讓統計圖依狀態列出筆數
- [ ] AI16-10 【AI 協作】請 AI 替跨角色操作列出檢查表。自行加上登出時尚有慢請求的情境，取消查詢、清除快取並撤銷 Session。
- [ ] AI16-03 【獨立必修 · 手寫】登出時清除身分、查詢快取及畫面狀態，改由主管登入處理到結案
- [ ] AI16-11 【獨立必修 · 除錯】在慢速網路下登出再切帳號，確認前一位使用者的晚到回應不會寫回目前頁面。
- [ ] AI16-12 【獨立必修 · 驗收】用瀏覽器返回、直接輸入詳情網址和重整三種方式驗證角色限制，核對畫面、API 狀態及統計圖一致。
- [ ] AI16-04 【獨立必修 · 驗收】錄製角色切換、結案前後的統計與上一頁行為

### 作品練習（六選一）

- 工廠設備維修｜手機報修後切換主管派工，對照派工前後的狀態圖表。
- 智慧倉儲與訂單｜從建立訂單到揀貨出貨，比對分倉數量及狀態統計。
- 企業 AI 知識庫｜上傳文件後改以一般成員開啟引用，確認可見版本與原文吻合。
- 智慧客服與工單｜使用兩個隔離瀏覽器情境展示接手、未讀筆數與輸入中提示。
- 智慧採購與審核｜申請者送出請購，換主管查看待審筆數並完成簽核。
- DevOps 事故分析｜將延遲與部署事件放上同一條時間軸，切換主管確認復原。

### 獨立驗收

如何證明登出後看不到前一位使用者的資料？請示範瀏覽器返回與重新整理的差異。

以兩個帳號錄製完整流程，解釋登出後如何清除前一人的畫面資料

面試追問｜清空 React 區域狀態後，哪些地方還可能保存前一個帳號的資料？網址上保留 ID 代表有讀取權限嗎？

證據｜附錄影或逐步截圖、統計數字、返回與重整結果。換帳號後不顯示舊資料，沒有權限時 API 也要拒絕。

### 核心參考

- [React Learn · Managing State · Choosing the state structure，安排跨畫面資料](https://react.dev/learn/managing-state)
- [React Router · Routing · Dynamic Segments，取得詳情 ID](https://reactrouter.com/start/declarative/routing)
- [React · Preserving and Resetting State · Resetting state with a key，重建元件狀態](https://react.dev/learn/preserving-and-resetting-state)

延伸閱讀｜React Preserving and Resetting State 用於切換帳號（待查）

## 階段驗收

在手機寬度新增資料，從欄位錯誤恢復。模擬斷線再重試，切換身分後確認上一位使用者的資料未殘留。用開發工具指出哪次請求更新了列表。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

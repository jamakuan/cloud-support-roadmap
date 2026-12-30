# Phase 08｜測試與品質

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI26｜單元測試

目標｜保護業務規則

前置｜準備 AI13 的合法轉換表。在作品的虛擬環境安裝 pytest。將下例存成 test_rules.py，可以直接執行，也能用 python -m pytest -q test_rules.py 收集兩個測試。

最低實作｜用 pytest 參數化涵蓋合法、非法與邊界轉換

單元測試先隔離一條規則。準備輸入、執行一次動作、核對輸出及副作用。即使狀態沒有改變，也可能多寫一筆歷程，因此要一起斷言狀態和事件數。先用可讀的測試名稱描述業務結果，再抽出重複的部分。

```python
def transition(state: str, target: str) -> tuple[str, int]:
    allowed = {"new": "working", "working": "done"}
    return (target, 1) if allowed.get(state) == target else (state, 0)


def test_start() -> None:
    assert transition("new", "working") == ("working", 1)


def test_skip() -> None:
    assert transition("new", "done") == ("new", 0)


if __name__ == "__main__":
    test_start()
    test_skip()
    print("兩個案例通過")
```

<details><summary>先預測結果，再看解說</summary>

第一題允許開始處理，第二題拒絕跳步。函式回傳的是預期新增的事件數，尚未寫入資料庫。用 pytest 跑這個檔案時，測試收集器會直接呼叫兩個 test_ 函式。資料庫究竟寫了幾筆交給下一個整合實驗確認。

</details>

- [ ] AI26-05 【獨立必修 · 閱讀】先用紙筆計算兩個測試的回傳值，在每個案例旁標出準備、執行和斷言的位置。
- [ ] AI26-01 【獨立必修 · 手寫】從合法轉換表挑出正常、跳步、重送和最後狀態四種案例
- [ ] AI26-02 【獨立必修 · 手寫】以 pytest.mark.parametrize 列出初始值、動作、預期結果及事件數
- [ ] AI26-06 【獨立必修 · 手寫】將兩個案例改成參數化測試，每列附一個可辨識的 id，例如 skip-to-done。用 -k 選跑其中一列。
- [ ] AI26-07 【獨立必修 · 手繪】在轉換圖上標記哪些箭頭已有測試。為已結案再結案與未知狀態各補一列，預期都不新增事件。
- [ ] AI26-08 【AI 協作】把模擬規則交給 AI 提議邊界值，自己挑一個未涵蓋的案例，先預測再執行。
- [ ] AI26-03 【獨立必修 · 除錯】執行 pytest -q，暫時修改練習分支中的一條規則並重跑
- [ ] AI26-04 【獨立必修 · 驗收】讀取失敗斷言，還原規則後保留前後輸出
- [ ] AI26-09 【獨立必修 · 驗收】只把失敗案例的事件數改成錯誤值，確認即使狀態相同，斷言仍會失敗，再還原重跑。
- [ ] AI26-10 【獨立必修 · 面試】解釋同一個動作重送與不同請求跳步的差異，說明純函式測試還缺少哪些持久化證據。

### 作品練習（六選一）

- 工廠設備維修｜待派工不能直接驗收，已驗收的工單不新增事件。
- 智慧倉儲與訂單｜同一筆預留重複取消，只有第一次可釋放庫存。
- 企業 AI 知識庫｜區分草稿、已核准與已撤銷三種可見性。
- 智慧客服與工單｜已接手的工單不能再由另一名客服直接領取。
- 智慧採購與審核｜測試簽核門檻前後各一分與剛好等於門檻的結果。
- DevOps 事故分析｜同一事故重複收到復原訊號，只建立一次結案事件。

### 獨立驗收

哪一個案例最先發現規則錯誤？只檢查回傳狀態，會漏掉什麼資料異動？

刻意改壞一條規則再修復，附紅綠結果並解釋斷言

面試追問｜如果測試照抄實作中的判斷式，哪一類錯誤可能一直通過？如何從規格獨立推導預期值？

證據｜附測試表、失敗節點名稱、預期與實際差值、修復後輸出。關閉範例後能新增一個會抓到重複事件的測試。

### 核心參考

- [pytest stable · How to parametrize fixtures and test functions · @pytest.mark.parametrize，覆蓋多組案例](https://docs.pytest.org/en/stable/how-to/parametrize.html)
- [pytest · How to write and report assertions，從 assert 差異定位失敗](https://docs.pytest.org/en/stable/how-to/assert.html)

延伸閱讀｜Fixtures 用於重用測試資料（待查）

## AI27｜整合與回歸

目標｜讓錯誤可重現

前置｜能寫 pytest 測試並啟動隔離的練習 API 和資料庫。下例只需 Python 標準函式庫，存成 test_fallback.py。瀏覽器練習使用另備妥的本機 Playwright 測試專案。

最低實作｜用隔離資料庫測試 API、越權和回滾，以 mock 模擬模型逾時與格式錯誤

Fixture 準備資料並在結束後清理。整合測試透過真正的 API 和練習庫驗證交易，外部模型則以可預測的替身模擬。端到端測試從瀏覽器執行一條重要流程；先重現一個錯誤，再把它留下來當成回歸案例。

```python
from unittest.mock import Mock


def summary(model):
    try:
        result = model("模擬資料")
    except TimeoutError:
        return "改由人工填寫"
    if not isinstance(result, dict):
        return "格式有誤"
    text = result.get("summary")
    return text.strip() if isinstance(text, str) and text.strip() else "格式有誤"


def test_fallback():
    model = Mock(side_effect=[TimeoutError(), {}, {"summary": " 完成 "}])
    assert summary(model) == "改由人工填寫"
    assert summary(model) == "格式有誤"
    assert summary(model) == "完成"
    assert model.call_count == 3


if __name__ == "__main__":
    test_fallback()
    print("三種模型回應皆符合預期")
```

<details><summary>先預測結果，再看解說</summary>

Mock 每次被呼叫時依序拋出例外、回傳空物件及有效摘要。驗證呼叫次數能發現額外重試。這只能證明應用程式如何處理回應，效果好壞還要回到 AI22 的固定題庫評估。

</details>

- [ ] AI27-05 【獨立必修 · 手繪】把瀏覽器、API、測試資料庫和模型畫在同一張圖，標出每種測試使用的真實元件與替身。
- [ ] AI27-06 【獨立必修 · 閱讀】用直接執行和 pytest 各跑一次範例。將第二次回應換成空白字串的摘要，驗證仍顯示格式錯誤。
- [ ] AI27-07 【獨立必修 · 手寫】讓 fixture 在連線前檢查預期的本機測試庫名稱，設定不符就停止。用 yield 後的清理步驟確認兩次執行起點一致。
- [ ] AI27-01 【獨立必修 · 手寫】用 pytest fixture 建立隔離測試庫及兩個部門帳號，每次案例結束還原初始狀態
- [ ] AI27-02 【獨立必修 · 手寫】讓測試用戶端走過正常新增、越權讀取與事件寫入失敗，直接查表核對回滾
- [ ] AI27-03 【獨立必修 · 手寫】以 mock 取代模型呼叫，分別回傳逾時和缺欄位資料，檢查錯誤提示及備援流程
- [ ] AI27-08 【獨立必修 · 手寫】在 Playwright 以 getByRole 找到新增按鈕，填寫模擬紀錄並送出，以可見文字斷言結果。重整後再確認只剩一筆相同 ID。
- [ ] AI27-09 【AI 協作】請 AI 根據匿名的失敗輸出提議最短重現步驟。自己移除不相關輸入，保留修復前失敗、修復後通過的回歸測試。
- [ ] AI27-04 【獨立必修 · 驗收】停用外部連線，連跑兩次並比對結果
- [ ] AI27-10 【進階選修】以兩個隔離瀏覽器 context 同時登入不同角色，核對同一頁面的可見資料範圍，不共用登入狀態。

### 作品練習（六選一）

- 工廠設備維修｜模擬領料事件寫入失敗，直接查表確認庫存及工單狀態都回滾。
- 智慧倉儲與訂單｜重播取消事件，確認庫存只增加一次且清單重整後一致。
- 企業 AI 知識庫｜以兩間公司同名文件測試查詢與引用隔離。
- 智慧客服與工單｜用兩個登入情境同時接單，最終資料庫只有一位負責人。
- 智慧採購與審核｜核准後改版報價，畫面與資料庫都應恢復待審。
- DevOps 事故分析｜回放重複、延遲及亂序事件，檢查事故數與復原時間。

### 獨立驗收

哪些斷言能證明 API 沒留下半筆資料？模擬模型測試通過後，還有哪些品質需要用真實輸出衡量？

離線重跑結果一致，解釋哪些模型品質仍需實際評估

面試追問｜當 UI 已顯示錯誤，為何還要從另一連線檢查資料？如果只 mock 掉資料庫，哪個重要性質就驗不到？

證據｜附隔離設定、重跑兩次的結果、主表和事件表比對、瀏覽器流程證據。測試期間不接觸正式資料或付費模型。

### 核心參考

- [pytest stable · Monkeypatching · Monkeypatching functions，替換外部服務](https://docs.pytest.org/en/stable/how-to/monkeypatch.html)
- [pytest stable · How to parametrize fixtures and test functions · @pytest.mark.parametrize，覆蓋多組案例](https://docs.pytest.org/en/stable/how-to/parametrize.html)
- [FastAPI · Testing · Using TestClient，呼叫測試 API](https://fastapi.tiangolo.com/tutorial/testing/)
- [pytest · Yield fixtures，處理測試資料生命週期](https://docs.pytest.org/en/stable/how-to/fixtures.html)
- [Playwright · Locators · Locate by role，依可存取角色定位操作](https://playwright.dev/docs/locators)

延伸閱讀｜FastAPI Testing 用於組裝測試用戶端（待查）

## AI28｜持續整合

目標｜在 PR 及早發現錯誤

前置｜已有可離線重跑的測試與練習分支。準備 Python 3.10 以上、Ruff、mypy 和 pytest。範例存成 test_label.py。本機可以先完成三項檢查，遠端工作流程限獲授權的練習儲存庫。

最低實作｜設定 GitHub Actions 執行 Ruff、型別檢查與 pytest，撰寫自我審查紀錄

持續整合把審查拆成可重現的檢查。Ruff 找常見程式問題，mypy 檢查型別契約，pytest 驗證行為。重構時先用測試固定可觀察的結果，再提取函式及改善命名。人工審查還要確認需求、資料範圍和錯誤處理。

```python
def label(count: int) -> str:
    if count < 0:
        raise ValueError("數量不可為負")
    return "無待辦" if count == 0 else f"待辦 {count} 筆"


def test_label() -> None:
    assert label(0) == "無待辦"
    assert label(2) == "待辦 2 筆"


if __name__ == "__main__":
    test_label()
    print(label(2))
```

<details><summary>先預測結果，再看解說</summary>

輸出為待辦 2 筆。把呼叫暫時改成 label("2") 時，型別檢查能指出參數錯誤；改成 label(3) 卻還期待兩筆，型別仍正確，行為測試才會失敗。範例未測負數，請自己補足。

</details>

- [ ] AI28-05 【獨立必修 · 閱讀】先執行 ruff check test_label.py、mypy --strict test_label.py、python -m pytest -q test_label.py，逐一記錄結束碼。
- [ ] AI28-06 【獨立必修 · 手寫】在檔案頂端加入 import pytest，新增 def test_negative() -> None:，在函式內用 with pytest.raises(ValueError): 包住 label(-1)。重構判斷但保留既有輸出，再跑三項檢查。
- [ ] AI28-07 【AI 協作】請 AI 對去識別化的範例提出一份重構。以負數、零、正數逐一審查差異，記錄一項採納或拒絕理由。
- [ ] AI28-08 【獨立必修 · 手繪】畫出 PR 觸發、安裝、靜態分析、型別檢查、測試與報告，註明前一步失敗時哪些步驟會跳過。
- [ ] AI28-01 【獨立必修 · 手寫】在作品 repo 建立 pull_request 工作流程，設定唯讀內容權限及 Python 版本
- [ ] AI28-02 【獨立必修 · 手寫】依鎖定版本安裝依賴，拆成 Ruff、型別檢查與 pytest 三步
- [ ] AI28-09 【獨立必修 · 除錯】在本機練習分支分別加入錯誤型別和錯誤預期值。每次只改一處，找出最先發現問題的工具再還原。
- [ ] AI28-03 【獨立必修 · 除錯】在練習 PR 留下一個可重現的型別錯誤，從失敗日誌定位檔案與行號
- [ ] AI28-04 【獨立必修 · 驗收】修復後對照兩次執行結果，在自我審查寫下影響範圍及未覆蓋情境
- [ ] AI28-10 【獨立必修 · 驗收】換一個乾淨環境依鎖定檔安裝，依 CI 相同順序重跑。將尚未執行的檢查標為未執行，分開記錄本機與遠端結果。

### 作品練習（六選一）

- 工廠設備維修｜將驗收權限判斷抽成函式，驗證非主管仍不能結案。
- 智慧倉儲與訂單｜審查 AI 建議中可能重複釋放預留量的分支，補回歸案例。
- 企業 AI 知識庫｜把部門條件提取為可測試函式，確認不同公司的同名文件不混用。
- 智慧客服與工單｜為客服接單條件補型別，讓未指派狀態也有測試。
- 智慧採購與審核｜重構含稅計算，核對小數精度與邊界金額。
- DevOps 事故分析｜重構告警合併函式，驗證復原後的新事件能另立事故。

### 獨立驗收

如果前面的靜態檢查失敗，後續測試沒有執行代表什麼？請指出修復前後兩份工作日誌的差異。

展示一次失敗和修復後的工作紀錄，說明如何定位錯誤

面試追問｜若 CI 全綠但 AI 建議取消部門條件，會如何審查及補測？為什麼工作流程只需要讀取程式碼？

證據｜附本機三項檢查、授權練習 PR 的工作紀錄和一則具體審查意見。能指出失敗行、修復理由、未涵蓋的情境及重跑結果。

### 核心參考

- [GitHub Actions · Building and testing Python · Using a Python workflow template，建立工作流程](https://docs.github.com/en/actions/tutorials/build-and-test-code/python)
- [Ruff · The Ruff Linter · ruff check，檢查指定檔案](https://docs.astral.sh/ruff/linter/)
- [mypy · Installing and running mypy，核對型別](https://mypy.readthedocs.io/en/stable/getting_started.html)
- [GitHub Actions · Workflow syntax · permissions，限制工作權限](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)

延伸閱讀｜GitHub Actions 權限用於縮小工作流程存取範圍（待查）

## 階段驗收

在練習分支引入一個狀態轉換錯誤，指出哪個測試攔下它。修復後重跑單元、整合及瀏覽器流程，說明 CI 仍未涵蓋的風險。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

# Phase 09｜部署與維運

六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。

## AI29｜容器與啟動

目標｜讓他人重建作品

前置｜會用終端機啟動 API、執行遷移及測試。先跑離線 Python 範例，再到獨立的 Linux 練習目錄準備 Docker 與 Compose v2。僅使用模擬資料。

最低實作｜撰寫 Dockerfile、Compose、環境範本、健康檢查與模擬資料初始化

映像檔包住程式與依賴，容器是執行中的實例。程序存在不代表資料庫已能接受連線。Compose 可等資料庫通過健康檢查，再讓遷移工作執行。遷移成功後才啟動 API。應用程式仍要能處理運行途中斷線。

```python
def next_step(db_ready, migrated, api_ready):
    if not db_ready:
        return "等待資料庫"
    if not migrated:
        return "執行遷移"
    if not api_ready:
        return "檢查 API"
    return "測試讀寫"

for sample in [(False, False, False), (True, False, False),
               (True, True, False), (True, True, True)]:
    print(next_step(*sample))
assert next_step(False, True, True) == "等待資料庫"
```

<details><summary>先預測結果，再看解說</summary>

依序印出等待資料庫、執行遷移、檢查 API、測試讀寫。最後的斷言示範已啟動後資料庫又失聯。這是判斷順序的模型，沒有操作容器。實務需以版本表確認遷移結果，避免每個 API 副本同時遷移。

</details>

- [ ] AI29-05 【獨立必修 · 閱讀】在 Linux 練習目錄執行 pwd、id、ls -l 和 df -h .，指出執行身分、資料路徑、寫入權限與可用空間。不要在紀錄中貼出環境變數值。
- [ ] AI29-06 【獨立必修 · 手繪】畫出瀏覽器、主機連接埠、API 和資料庫。標出容器內的 localhost 指向誰，說明 API 為何以 Compose 服務名稱連資料庫。
- [ ] AI29-01 【獨立必修 · 手寫】為作品 API 撰寫 Dockerfile，加入依賴安裝及啟動命令，用 .dockerignore 排除本機設定
- [ ] AI29-02 【獨立必修 · 手寫】用 Compose 定義 API、資料庫和必要的背景服務，為資料庫設定健康檢查
- [ ] AI29-07 【獨立必修 · 手寫】設計最小的就緒回應。分別模擬資料庫未就緒與遷移未完成，驗證兩者都不會誤報可用，回應不可含連線字串。
- [ ] AI29-08 【獨立必修 · 手寫】依序串起 service_healthy、一次性遷移和 service_completed_successfully。用 docker compose config --quiet 檢查語法，把展示入口綁到 127.0.0.1。
- [ ] AI29-03 【獨立必修 · 手寫】提供不含密鑰的環境範本、遷移與模擬資料初始化步驟
- [ ] AI29-10 【AI 協作】請 AI 審查只有變數名稱的設定範本。自行將練習用假密鑰以 Compose secrets 掛載給指定服務，確認未納入映像檔、Git 或日誌。
- [ ] AI29-04 【獨立必修 · 驗收】在新的練習專案目錄依 README 啟動，檢查服務狀態並經 API 建立及讀回第一筆資料
- [ ] AI29-09 【獨立必修 · 除錯】在練習副本故意填錯 API 目標埠。用 ss -ltn、docker compose ps、curl 和服務日誌區分未監聽、映射錯誤與應用回覆錯誤，再還原設定。
- [ ] AI29-11 【獨立必修 · 驗收】重建 API 容器，重新讀取先前建立的模擬紀錄。說明資料實際存放位置，確認 README 有啟動、檢查及停止方式。
- [ ] AI29-12 【獨立必修 · 面試】資料庫在服務啟動十分鐘後失聯，為何啟動依賴仍不足？說明就緒檢查、重試上限與使用者提示各自的作用。

### 作品練習（六選一）

- 工廠設備維修｜以模擬設備建立工單，重建 API 後依單號讀回設備與狀態。
- 智慧倉儲與訂單｜先啟動資料庫與佇列，再啟動揀貨程序，核對只建立一筆揀貨任務。
- 企業 AI 知識庫｜在乾淨目錄確認向量擴充套件與遷移已完成，再匯入兩份測試文件。
- 智慧客服與工單｜確認兩個本機用戶端可透過展示入口交換訊息，另測服務未就緒時的提示。
- 智慧採購與審核｜以一筆模擬請購單驗證 API 與文件處理程序都可讀到指定版本。
- DevOps 事故分析｜在儀表板標出模擬服務從啟動到第一次通過健康檢查的時間。

### 獨立驗收

容器已啟動為何仍可能無法連線？從健康檢查和服務日誌指出何時適合執行遷移。

在乾淨環境依 README 啟動並建立第一筆資料，說明服務啟動順序

面試追問｜在主機能連資料庫，API 容器卻連不到。你會先檢查哪個主機名稱、連接埠與網路？

證據｜附去敏後的啟動順序、就緒狀態、連接埠排查及重建前後同一筆資料。由乾淨目錄重現，資料庫未就緒時不可誤報成功。

### 核心參考

- [Docker Compose · Quickstart · Step 2，定義並啟動服務](https://docs.docker.com/compose/gettingstarted/)
- [Docker Compose · Control startup，查閱依賴條件與健康檢查](https://docs.docker.com/compose/how-tos/startup-order/)
- [Docker Compose · Use secrets，限制可讀取密鑰的服務](https://docs.docker.com/compose/how-tos/use-secrets/)

延伸閱讀｜Compose Healthcheck 用於等待資料庫就緒（待查）

## AI30｜發布與回滾

目標｜讓展示環境可恢復

前置｜能從 AI29 重建展示服務，已備妥兩個不同版本、練習用 HTTPS 憑證和測試讀取路徑。以下用本機隔離環境，AWS 部分先做紙上演練。

最低實作｜在練習環境用 Nginx 代理 HTTPS，記錄版本、日誌及部署與回滾指令

CI 驗證修改，CD 使用同一份已測試的映像檔推進發布。代理日誌描述用戶端收到什麼，應用日誌可解釋上游為何失敗。以版本、請求 ID 和時間串接兩者，再用連續失敗次數觸發告警。回滾前先確認舊版能讀取目前的資料格式。

```python
def decide(samples):
    failures = 0
    for status in samples:
        failures = failures + 1 if status >= 500 else 0
        if failures >= 2:
            return "告警並暫停發布"
    return "繼續觀察"

print(decide([200, 503, 200]))
print(decide([200, 503, 503]))
assert decide([503, 200, 503]) == "繼續觀察"
```

<details><summary>先預測結果，再看解說</summary>

單次失敗後恢復會繼續觀察，連續兩次 5xx 才暫停。這是固定間隔、有回應的練習規則，無法推斷沒有樣本、連線逾時或回傳錯誤內容的 200。真實門檻要依流量和服務目標調整。

</details>

- [ ] AI30-05 【獨立必修 · 手繪】畫出提交、CI 測試、映像版本、核准、切換流量與回滾的路徑。指出資料表變更可能讓哪一步無法安全回退。
- [ ] AI30-01 【獨立必修 · 手寫】在隔離展示環境為穩定版和候選版標記不同版本號，準備回傳版本的健康路由
- [ ] AI30-02 【獨立必修 · 手寫】設定 Nginx 使用練習憑證代理 HTTPS，先驗證設定並記下穩定版回應
- [ ] AI30-06 【獨立必修 · 閱讀】對照 Nginx 與應用日誌，列出時間、請求 ID、回應碼、上游狀態與耗時。核對時區，遮蔽 Cookie、權杖及個資。
- [ ] AI30-07 【獨立必修 · 手寫】在本機為兩個版本各送一組固定請求，記錄成功數、5xx 比例與延遲。明列取樣間隔、分母、告警門檻及缺資料時的處理方式。
- [ ] AI30-08 【獨立必修 · 除錯】在隔離副本將代理指向未監聽的練習埠，對照連線錯誤與上游自行回報 503 的日誌。修回代理後再進行版本切換。
- [ ] AI30-03 【獨立必修 · 除錯】切到會回傳 503 的模擬候選版，按時間比對代理和應用日誌
- [ ] AI30-04 【獨立必修 · 驗收】依記錄切回穩定版，重查版本、健康狀態與核心讀取功能
- [ ] AI30-09 【獨立必修 · 驗收】重播兩次連續失敗和一次恢復。核對本機告警記錄中的服務、版本、觸發時間、處理人與解除時間，不寄出外部通知。
- [ ] AI30-10 【AI 協作】請 AI 依去敏時間線草擬復原說明。自己指出一項缺乏證據的推論，補上停止條件及回滾失敗時的處理方式。
- [ ] AI30-11 【獨立必修 · 手繪】將本機架構映射至 AWS。標出 ECR 映像、ECS 服務與任務、負載平衡器、私有資料庫、IAM 角色和 CloudWatch 告警。寫下更新任務版本、檢查健康、切回舊版及成本清理順序，先不建立雲端資源。
- [ ] AI30-12 【進階選修】對照 Kubernetes Deployment 的版本歷史與 Terraform plan 的變更預覽，圈出會重建資源的變更，解釋應用回滾和基礎設施復原的差別。僅讀範例。
- [ ] AI30-13 【獨立必修 · 面試】若健康路由顯示 200，核心查詢卻失敗，你會暫停發布嗎？列出必須核對的舊版本、資料相容性和使用者操作。

### 作品練習（六選一）

- 工廠設備維修｜讓候選版工單查詢失敗，切回後核對同一設備的維修歷程。
- 智慧倉儲與訂單｜切回前要求暫停新訂單，檢查舊版能否讀取新版建立的預留資料。
- 企業 AI 知識庫｜回滾檢索服務後，重問同一道題並核對文件版本及租戶權限。
- 智慧客服與工單｜比對代理逾時與應用斷線日誌，切回後檢查補送的訊息沒有重複。
- 智慧採購與審核｜用同一張模擬報價驗證回滾前後的含稅金額與覆核狀態。
- DevOps 事故分析｜將候選版的錯誤比例、告警與回滾時間疊在同一張時間軸。

### 獨立驗收

如何區分代理無法連到服務及服務自己回傳 503？哪些輸出能證明已回到原版本？

模擬健康檢查失敗，從日誌定位並還原上一版，附前後版本與回應

面試追問｜為何代理回傳的狀態碼不足以判定根因？若舊版已不能讀取新資料，還有哪些止損方式？

證據｜附穩定版、候選版和復原後的版本、HTTPS 回應、去敏日誌、告警與核心讀取結果。AWS 圖標記為設計演練，僅在實際驗證後才能宣稱已上雲。

### 核心參考

- [Nginx · Configuring HTTPS servers · SSL certificate chains，檢查憑證鏈](https://nginx.org/en/docs/http/configuring_https_servers.html)
- [Docker Compose · Quickstart · Step 2，定義並啟動服務](https://docs.docker.com/compose/gettingstarted/)
- [GitHub Actions · Using environments，檢視部署環境與核准](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments)
- [Amazon ECS · Terminology and components，辨認服務與任務](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html)
- [CloudWatch · Common features of CloudWatch alarms，認識告警狀態](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)
- [Kubernetes · Rolling Back a Deployment，理解回滾範圍](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [Terraform plan · Usage，閱讀變更預覽](https://developer.hashicorp.com/terraform/cli/commands/plan)

延伸閱讀｜Nginx 日誌格式用於追查上游連線失敗（待查）

## AI31｜備份還原

目標｜確認備份可用

前置｜具備有關聯資料的 PostgreSQL 練習庫及另建空白驗證庫的權限。能辨識資料庫名稱及執行身分。只使用自己產生的模擬資料和可信封存檔。

最低實作｜將模擬資料備份後還原至另一個空庫，核對筆數及關聯

備份是某個時間點的資料快照。RPO 表示可接受的資料遺失時間，RTO 表示可接受的恢復時間。檔案成功產生只證明備份程序完成，應另外還原並核對主鍵、關聯與核心讀取功能。

```python
def audit(records, events):
    orphans = [event for event, owner in events if owner not in records]
    return len(records), len(events), orphans

records = {10, 20}
original = [(1, 10), (2, 20)]
restored = [(1, 10), (2, 30)]
print(audit(records, original))
print(audit(records, restored))
assert audit(records, restored)[2] == [2]
```

<details><summary>先預測結果，再看解說</summary>

兩組都是兩筆主紀錄和兩筆事件，第二組的事件 2 指向不存在的 30。這是用假資料示範校對，不代表正常啟用外鍵的資料庫會接受孤兒紀錄。若錯指另一個存在的 ID，還要比對事件與主鍵的配對。

</details>

- [ ] AI31-05 【獨立必修 · 手繪】畫出來源庫、封存檔與驗證庫，分別標記備份快照、備份結束、後續寫入、開始還原及恢復讀取。設定一組練習用 RPO 和 RTO。
- [ ] AI31-06 【獨立必修 · 手寫】用 SELECT current_database(), current_user 確認來源庫。記下主機與連接埠，規劃一個尚未使用的驗證庫名稱。來源不符時停止。
- [ ] AI31-01 【獨立必修 · 閱讀】先記下練習庫的主紀錄與事件筆數、最大時間及孤兒紀錄數
- [ ] AI31-07 【獨立必修 · 閱讀】閱讀 pg_dump -Fc 的用途，確保下一步在無其他寫入的時段執行。先寫下檔案存取權限、保留期限和還原者身分，避免將檔案提交到 Git。
- [ ] AI31-02 【獨立必修 · 手寫】使用 pg_dump 自訂格式備份，記錄起訖時間，備份後新增一筆可識別的模擬紀錄
- [ ] AI31-08 【獨立必修 · 驗收】用 pg_restore --list 確認封存檔內有表、資料和約束。下一步建好空庫後，以 SELECT current_database(), current_user 核對目標。確認與來源不同且沒有既有資料，再以 --exit-on-error 執行一次還原。
- [ ] AI31-03 【獨立必修 · 手寫】另建空白驗證庫，核對連線目標後用 pg_restore 還原並計時
- [ ] AI31-04 【獨立必修 · 驗收】在驗證庫重跑同一組查詢，對照備份後新增的資料是否存在
- [ ] AI31-09 【獨立必修 · 除錯】在離線範例把 30 換成 10。先說明為何孤兒筆數歸零仍有錯，再手寫一個比較事件與主紀錄配對的檢查。
- [ ] AI31-10 【AI 協作】請 AI 依虛構的表結構草擬校對查詢。自己用一組關聯錯誤樣本驗證，記錄查詢漏掉的情況。不可上傳封存檔。
- [ ] AI31-11 【獨立必修 · 驗收】在驗證庫以唯讀方式走一次核心查詢。用備份快照到模擬故障的間隔、復原開始到功能驗證的耗時，比較練習目標，註明只是模擬。
- [ ] AI31-12 【獨立必修 · 面試】若要求回到誤操作前一分鐘，單次邏輯備份能否做到？解釋還需要的實體基礎備份和連續 WAL 歸檔。

### 作品練習（六選一）

- 工廠設備維修｜還原維修單和領料紀錄，逐筆核對設備與維修歷程的關聯。
- 智慧倉儲與訂單｜核對各倉庫的實際量、預留量和未完成的揀貨任務。
- 企業 AI 知識庫｜核對文件版本及段落數，確認向量索引可用，再重跑同一組查詢。
- 智慧客服與工單｜依對話比對最後一筆訊息、已讀序號和未讀數。
- 智慧採購與審核｜比對已核准請購單的報價版本、簽核順序及金額。
- DevOps 事故分析｜核對事故開始、確認與復原時間，找出沒有對應事故的事件。

### 獨立驗收

若只保留這份備份，哪一段時間的資料可能遺失？總筆數相同為何仍需核對主外鍵關聯？

附校對查詢與耗時，解釋可恢復的時間點及資料缺口

面試追問｜備份花了十分鐘，備份結束前一分鐘提交的資料一定存在嗎？如何以實際時間線解釋快照邊界？

證據｜附兩個不同的練習庫識別、封存清單摘要、還原耗時與前後查詢。指出故意留在快照外的那筆資料，分別說明資料缺口與停機時間。

### 核心參考

- [PostgreSQL 17 · pg_restore Options，自訂封存格式與錯誤處理](https://www.postgresql.org/docs/17/app-pgrestore.html)
- [PostgreSQL 17 · SQL Dump · §25.1.1 Restoring the Dump，還原空庫](https://www.postgresql.org/docs/17/backup-dump.html)
- [PostgreSQL 17 · pg_dump Options，使用自訂封存格式](https://www.postgresql.org/docs/17/app-pgdump.html)
- [PostgreSQL 17 · §25.3 Continuous Archiving and Point-in-Time Recovery，辨識還原條件](https://www.postgresql.org/docs/17/continuous-archiving.html)
- [AWS Reliability Pillar · Plan for Disaster Recovery，對照復原目標](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html)

延伸閱讀｜Continuous Archiving 用於評估時間點還原（待查）

## 階段驗收

在隔離環境重建服務，以健康檢查和日誌辨識候選版故障，回復穩定版。將備份還原到另一個空庫，核對筆數、關聯、還原時間及資料落差。

關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。

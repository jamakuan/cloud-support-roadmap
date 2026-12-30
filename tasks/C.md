# 容器 · 25h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## C01 起 · 容器生命週期

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| C01 | 1h | 容器生命週期 | 判讀容器退出原因 | 在個人 VM 用指定版映像執行短命指令 | 記錄標籤與退出碼 | [run](https://docs.docker.com/engine/containers/run/) | docker logs 查程序輸出 |
| C02 | 1h | 容器生命週期 | 判讀容器退出原因 | 查摘要並以 digest 重跑 | 摘要相符 | [run](https://docs.docker.com/engine/containers/run/) | docker logs 查程序輸出 |
| C03 | 1h | 容器生命週期 | 判讀容器退出原因 | 啟動具名背景工作 | 能從名稱找到容器 ID | [run](https://docs.docker.com/engine/containers/run/) | docker logs 查程序輸出 |
| C04 | 1h | 容器生命週期 | 判讀容器退出原因 | 執行不存在的命令 | 辨別 127 與應用錯誤 | [run](https://docs.docker.com/engine/containers/run/) | docker logs 查程序輸出 |
| C05 | 1h | 容器生命週期 | 判讀容器退出原因 | 停止並移除練習容器 | 清單無指定容器 | [run](https://docs.docker.com/engine/containers/run/) | docker logs 查程序輸出 |

- **run** [Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status](https://docs.docker.com/engine/containers/run/)

## C06 起 · Dockerfile

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| C06 | 1h | Dockerfile | 建置最小測試站 | 寫 FROM 與 WORKDIR | 建置成功且工作目錄正確 | [build](https://docs.docker.com/reference/dockerfile/)、[docker](https://docs.docker.com/reference/cli/docker/image/build/)、[run](https://docs.docker.com/engine/containers/run/) | Docker build cache 查分層重用 |
| C07 | 1h | Dockerfile | 建置最小測試站 | 用 COPY 加入靜態頁 | 映像內檔案一致 | [build](https://docs.docker.com/reference/dockerfile/)、[docker](https://docs.docker.com/reference/cli/docker/image/build/)、[run](https://docs.docker.com/engine/containers/run/) | Docker build cache 查分層重用 |
| C08 | 1h | Dockerfile | 建置最小測試站 | 用 exec 形式 CMD 啟動服務 | 僅綁主機 loopback 可取頁面 | [build](https://docs.docker.com/reference/dockerfile/)、[docker](https://docs.docker.com/reference/cli/docker/image/build/)、[run](https://docs.docker.com/engine/containers/run/) | Docker build cache 查分層重用 |
| C09 | 1h | Dockerfile | 建置最小測試站 | 設 USER 為非 root 並用高埠 | 容器 UID 非零且服務可讀 | [build](https://docs.docker.com/reference/dockerfile/)、[docker](https://docs.docker.com/reference/cli/docker/image/build/)、[run](https://docs.docker.com/engine/containers/run/) | Docker build cache 查分層重用 |
| C10 | 1h | Dockerfile | 建置最小測試站 | 修改頁面後重建新版 | 兩個標籤輸出可辨 | [build](https://docs.docker.com/reference/dockerfile/)、[docker](https://docs.docker.com/reference/cli/docker/image/build/)、[run](https://docs.docker.com/engine/containers/run/) | Docker build cache 查分層重用 |

- **build** [Docker Docs 線上版 · Dockerfile reference › FROM ／ COPY ／ CMD ／ USER ／ WORKDIR](https://docs.docker.com/reference/dockerfile/)
- **docker** [Docker Docs 線上版 · docker image build › Description ／ Options](https://docs.docker.com/reference/cli/docker/image/build/)
- **run** [Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status](https://docs.docker.com/engine/containers/run/)

## C11 起 · 容器網路

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| C11 | 1h | 容器網路 | 驗證服務名稱解析 | 建立專用 bridge | 列出網段與名稱 | [net](https://docs.docker.com/engine/network/drivers/bridge/)、[run](https://docs.docker.com/engine/containers/run/) | Docker DNS services 查內嵌解析器 |
| C12 | 1h | 容器網路 | 驗證服務名稱解析 | 在橋上啟動測試站 | 檢視端點對應 | [net](https://docs.docker.com/engine/network/drivers/bridge/)、[run](https://docs.docker.com/engine/containers/run/) | Docker DNS services 查內嵌解析器 |
| C13 | 1h | 容器網路 | 驗證服務名稱解析 | 從同網用戶端以名稱請求 | 未發布主機埠仍能取頁面 | [net](https://docs.docker.com/engine/network/drivers/bridge/)、[run](https://docs.docker.com/engine/containers/run/) | Docker DNS services 查內嵌解析器 |
| C14 | 1h | 容器網路 | 驗證服務名稱解析 | 斷開用戶端的該網路再測 | 無法沿原路連線 | [net](https://docs.docker.com/engine/network/drivers/bridge/)、[run](https://docs.docker.com/engine/containers/run/) | Docker DNS services 查內嵌解析器 |
| C15 | 1h | 容器網路 | 驗證服務名稱解析 | 接回復測並清理 | 接回成功且清理後網路不存在 | [net](https://docs.docker.com/engine/network/drivers/bridge/)、[run](https://docs.docker.com/engine/containers/run/) | Docker DNS services 查內嵌解析器 |

- **net** [Docker Docs 線上版 · Bridge network driver › Manage a user-defined bridge ／ Connect a container to a user-defined bridge ／ Disconnect a container from a user-defined bridge](https://docs.docker.com/engine/network/drivers/bridge/)
- **run** [Docker Docs 線上版 · Running containers › Image digests ／ Foreground and background ／ Container identification ／ Exit status](https://docs.docker.com/engine/containers/run/)

## C16 起 · Volume

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| C16 | 1h | Volume | 驗證資料生命週期 | 建立專用具名卷 | inspect 顯示名稱 | [vol](https://docs.docker.com/engine/storage/volumes/) | Bind mounts 比較主機依賴 |
| C17 | 1h | Volume | 驗證資料生命週期 | 掛入短命容器寫標記 | 內容與預期相同 | [vol](https://docs.docker.com/engine/storage/volumes/) | Bind mounts 比較主機依賴 |
| C18 | 1h | Volume | 驗證資料生命週期 | 移除容器換新實例讀取 | 跨容器標記仍在 | [vol](https://docs.docker.com/engine/storage/volumes/) | Bind mounts 比較主機依賴 |
| C19 | 1h | Volume | 驗證資料生命週期 | 改唯讀掛載並嘗試修改 | 寫入失敗且內容不變 | [vol](https://docs.docker.com/engine/storage/volumes/) | Bind mounts 比較主機依賴 |
| C20 | 1h | Volume | 驗證資料生命週期 | 備份至另一測試卷再清理 | 備份可讀並只移除本次測試卷 | [vol](https://docs.docker.com/engine/storage/volumes/) | Bind mounts 比較主機依賴 |

- **vol** [Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume](https://docs.docker.com/engine/storage/volumes/)

## C21 起 · Compose

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| C21 | 1h | Compose | 整合多服務故障復原 | 依 Quickstart 建本機限定的 web 與 Redis | config 顯示兩服務且無公開埠 | [compose](https://docs.docker.com/compose/gettingstarted/)、[vol](https://docs.docker.com/engine/storage/volumes/) | Compose startup order 查健康與啟動差異 |
| C22 | 1h | Compose | 整合多服務故障復原 | 啟動並重複請求 | 計數遞增 | [compose](https://docs.docker.com/compose/gettingstarted/)、[vol](https://docs.docker.com/engine/storage/volumes/) | Compose startup order 查健康與啟動差異 |
| C23 | 1h | Compose | 整合多服務故障復原 | 加入健康檢查與啟動條件 | 依賴健康後才啟動 | [compose](https://docs.docker.com/compose/gettingstarted/)、[vol](https://docs.docker.com/engine/storage/volumes/) | Compose startup order 查健康與啟動差異 |
| C24 | 1h | Compose | 整合多服務故障復原 | 停止 Redis 觀察並修復 | 日誌對應故障且恢復可寫 | [compose](https://docs.docker.com/compose/gettingstarted/)、[vol](https://docs.docker.com/engine/storage/volumes/) | Compose startup order 查健康與啟動差異 |
| C25 | 1h | Compose | 整合多服務故障復原 | 重建堆疊驗證持久化再清理 | 具名卷保留測試值且練習資源已清除 | [compose](https://docs.docker.com/compose/gettingstarted/)、[vol](https://docs.docker.com/engine/storage/volumes/) | Compose startup order 查健康與啟動差異 |

- **compose** [Docker Docs 線上版 · Docker Compose Quickstart › Steps 1–3（含 Fix the startup race with health checks）、5 Persist data with named volumes、7 Inspect and debug your running stack](https://docs.docker.com/compose/gettingstarted/)
- **vol** [Docker Docs 線上版 · Volumes › Create and manage volumes ／ Start a container with a volume ／ Use a read-only volume](https://docs.docker.com/engine/storage/volumes/)

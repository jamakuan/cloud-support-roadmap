# Cloud Support Roadmap

目標：Cloud Support、Linux 維運、網路工程師、NOC、雲端基礎設施；進階 AWS CSE / SAA。近期年薪目標 70–100 萬元。

540 小時為初始預算，非固定期限。已會的技能直接驗收跳過；現在即可投遞，依市場及面試回饋調整。

- [規格書](SPEC.md)
- [技能路線](ROADMAP.md) · [540 個逐小時任務與來源](tasks/README.md) · [從 L01 開始](labs/L01-plan.md)
- [學習進度](PROGRESS.md)
- [實作紀錄](labs/README.md)
- [市場追蹤](job-market/README.md) · [2026 Q4 抽樣](job-market/2026-12-26.md) · [薪資與面試自述](job-market/experience.md)
- [跨對話規則](AGENTS.md)
- [儀表板設定與 Issues](PROJECTS.md) · [交接紀錄](HANDOFF.md)

每次學習：確認目標 → 實作 → 故障排查 → 獨立驗收 → 留存證據 → 更新進度。AI 提供提示，不代替人工驗證。禁止提交公司資料、帳密及金鑰。

## CloudPath 網頁

[網站原始檔](docs/index.html) · [GitHub Pages 設定](https://github.com/jamakuan/cloud-support-roadmap/settings/pages)

在 Pages 選 Deploy from a branch → `roadmap-540h` → `/docs` → Save。合併後可改用 `main` 的 `/docs`。私人儲存庫須有支援 Pages 的方案，網站可能公開。首次啟用請確認可見範圍。目前整合啟用 Pages 回傳 HTTP 403。

進度與筆記只存於瀏覽器，可從「進度管理」匯出及匯入 JSON。正式驗收仍記在 PROGRESS 與 labs。請勿把個人備份放入 docs。

更新任務或市場資料後執行 `python3 scripts/build_web.py`，再以 `python3 scripts/build_web.py --check` 驗證。預覽可用 `python3 -m http.server 8192 --directory docs`。

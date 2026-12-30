# 跨平台查詢紀錄與複查方式

2026-12-26 使用公開網頁搜尋，以 `site:網域` 逐站找台灣職缺與可見內頁，未登入、未送出履歷。屬目的性抽樣，搜尋快取可能過期，欠缺可比較的全站分母。入樣明細及平台計數見[本期快照](2026-12-26.md)。

|站點|檢索詞或補查條件|本期處理|
|---|---|---|
|104、1111、518、Cake、Yourator|Taiwan 網路工程師 維運 Linux 月薪，另查 NOC、雲端工程師與公司名|104 以公司頁交叉確認，1111、Cake、Yourator 取職缺內頁。518 主要返回混合職稱列表，未採計|
|LinkedIn、Indeed、Glassdoor|Taiwan Network Engineer OR Cloud Support Engineer Taipei|SD-WAN 重複刊登以 Indeed 內頁為主。[IPEVO Cloud Engineer](https://tw.linkedin.com/jobs/view/cloud-engineer-at-ipevo-taiwan-4491393145) 台北，摘要見日誌、IAM 及 API 排查，未核實收件或薪資，暫不計。Glassdoor 綜合列表不計|
|Amazon Jobs、Microsoft Careers、Google Careers|同上，補查 technical support、AWS 台灣維運|AWS 取 DCO 編號 10553163。另一同名編號 10483620 無法開啟，未重複計入。Microsoft 地區頁與 Google 系統實驗室職缺未提供足夠相符證據|
|Canonical、Wellfound、Remote OK、We Work Remotely|同上，補查 Linux support、Worldwide、APAC|Canonical 單列。Wellfound 命中開發職，[Remote OK 的 L2 NOC](https://remoteok.com/remote-jobs/remote-l2-noc-network-engineer-anovia-1138412) 未確認台灣資格，We Work Remotely 連結回到搜尋頁|
|PTT、Dcard、Threads、GoodJob、面試趣|網路工程師 OR 維運工程師 OR 雲端工程師 薪水 面試 年薪，先加 after:2026-09-27，後放寬至 after:2025-12-25，另查職稱及 2026.10、11、12|按頁面日期再篩，搜尋器仍會回傳舊文。PTT 命中舊文或徵才，Threads 兩網域未取到可核實自述。另三站與 Medium 的結果詳見[真人紀錄](experience.md)|

未入樣或無法存取皆不表示該站零缺額。歷史公司線索蓋亞、鴻海、聚選匯雲與 AWS 均已附本期來源，不能證明與前次為同一職缺。

## 每兩週複查

1. 下次 2027-01-09（台灣時間），依相同條件重查並逐一開啟舊網址，建立新的日期檔，保留舊快照。分開記錄新見、仍可見、明示截止及無法判定，不將搜尋消失當成關缺。未啟用排程。
2. 優先以雇主職缺編號比對。無共同編號時，比對公司、正規化職稱、地區與職責，班別或聘期不同則人工複核，保留所有來源。Millennium 兩站公司名稱略異，職稱、地區、SD-WAN 支援職責相符，暫併一筆。若有不同 requisition 再拆分。
3. 分列不限、最低 1 年、超過 1 年、未量化。AI 分成服務對象、能力必備、加分，另註是否明列生成式 AI 工具。季度以最後一次快照作截面，另用整季去重 ID 計新見職缺，不累加各期存量。平台範圍變更時另列同平台比較。2026 Q1–Q3 無快照，Q4 僅一期，無法回推整季新增或季變化。
4. 僅在收到本人回饋後填入 [投遞表](README.md)。依卡關環節調整練習次序，維持總時數。匿名面試資訊不作個人投遞證據。

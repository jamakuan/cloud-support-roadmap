# 網路 · 70h

[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。

## N01 起 · CIDR

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N01 | 1h | CIDR | 判讀子網邊界 | 手算 192.0.2.64/27 範圍再用 ipaddress 核對 | 列網路與廣播位址 | [cidr](https://docs.python.org/3.12/howto/ipaddress.html)、[sub](https://docs.python.org/3.12/library/ipaddress.html) | RFC 3021 理解點對點例外 |
| N02 | 1h | CIDR | 判讀子網邊界 | 列可用主機 | 首尾及數量正確 | [cidr](https://docs.python.org/3.12/howto/ipaddress.html)、[sub](https://docs.python.org/3.12/library/ipaddress.html) | RFC 3021 理解點對點例外 |
| N03 | 1h | CIDR | 判讀子網邊界 | 檢查相鄰位址歸屬 | .63 與 .64 結果不同 | [cidr](https://docs.python.org/3.12/howto/ipaddress.html)、[sub](https://docs.python.org/3.12/library/ipaddress.html) | RFC 3021 理解點對點例外 |
| N04 | 1h | CIDR | 判讀子網邊界 | 把 /24 分成四個 /26 | 四段不重疊且完整覆蓋 | [cidr](https://docs.python.org/3.12/howto/ipaddress.html)、[sub](https://docs.python.org/3.12/library/ipaddress.html) | RFC 3021 理解點對點例外 |
| N05 | 1h | CIDR | 判讀子網邊界 | 比較 IPv6 /64 與 /128 | 以位元數說明容量且不枚舉全段 | [cidr](https://docs.python.org/3.12/howto/ipaddress.html)、[sub](https://docs.python.org/3.12/library/ipaddress.html) | RFC 3021 理解點對點例外 |

- **cidr** [Python 3.12 · ipaddress HOWTO › Defining Networks ／ Inspecting Address/Network/Interface Objects ／ Comparisons](https://docs.python.org/3.12/howto/ipaddress.html)
- **sub** [Python 3.12 · ipaddress › Network objects · hosts() ／ subnets()](https://docs.python.org/3.12/library/ipaddress.html)

## N06 起 · 介面位址

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N06 | 1h | 介面位址 | 管理臨時 IP | 在隔離 VM 列介面與範圍 | 區分 lo 與實體介面 | [ipaddr](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html)、[ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/) | man ip-link 查介面旗標 |
| N07 | 1h | 介面位址 | 管理臨時 IP | 建立測試 dummy 介面並啟用 | 顯示管理狀態 UP | [ipaddr](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html)、[ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/) | man ip-link 查介面旗標 |
| N08 | 1h | 介面位址 | 管理臨時 IP | 掛 192.0.2.1/24 | 位址及前綴正確 | [ipaddr](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html)、[ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/) | man ip-link 查介面旗標 |
| N09 | 1h | 介面位址 | 管理臨時 IP | 再加第二位址並指定來源測試 | 兩個本機位址皆有回應 | [ipaddr](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html)、[ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/) | man ip-link 查介面旗標 |
| N10 | 1h | 介面位址 | 管理臨時 IP | 先刪第二位址再移除介面 | 清單恢復基線 | [ipaddr](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html)、[ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/) | man ip-link 查介面旗標 |

- **ipaddr** [Ubuntu 24.04 LTS · ip-address(8) › ip address add ／ ip address delete ／ ip address show](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-address.8.html)
- **ip** [Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)

## N11 起 · 路由

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N11 | 1h | 路由 | 預測核心選路 | 查 ip route 與預設閘道 | 標出直連網段 | [route](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html) | man ip-rule 理解策略路由 |
| N12 | 1h | 路由 | 預測核心選路 | 用 route get 檢視來源 | 列出口與來源 IP | [route](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html) | man ip-rule 理解策略路由 |
| N13 | 1h | 路由 | 預測核心選路 | 在隔離 dummy 加文件用 /24 路由 | 該段改走 dummy | [route](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html) | man ip-rule 理解策略路由 |
| N14 | 1h | 路由 | 預測核心選路 | 另加同段更精確 /32 黑洞路由 | 僅指定目的地查詢失敗 | [route](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html) | man ip-rule 理解策略路由 |
| N15 | 1h | 路由 | 預測核心選路 | 撤回兩條規則並清理介面 | 路由表回復原狀 | [route](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html) | man ip-rule 理解策略路由 |

- **route** [Ubuntu 24.04 LTS · ip-route(8) › DESCRIPTION · blackhole ／ ip route get ／ EXAMPLES](https://manpages.ubuntu.com/manpages/noble/en/man8/ip-route.8.html)

## N16 起 · TCP 插槽

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N16 | 1h | TCP 插槽 | 定位服務監聽 | 用 ss 查空閒高埠 | 基線無 LISTEN | [ss](https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9293 核對 TCP 狀態 |
| N17 | 1h | TCP 插槽 | 定位服務監聽 | 在 loopback 啟動測試 HTTP | 列出正確 PID 與綁定位址 | [ss](https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9293 核對 TCP 狀態 |
| N18 | 1h | TCP 插槽 | 定位服務監聽 | 建立保持連線的用戶端 | 兩端四元組互為反向 | [ss](https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9293 核對 TCP 狀態 |
| N19 | 1h | TCP 插槽 | 定位服務監聽 | 關閉用戶端觀察狀態 | 對照關閉前後狀態 | [ss](https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9293 核對 TCP 狀態 |
| N20 | 1h | TCP 插槽 | 定位服務監聽 | 停止 HTTP 重試 | 無監聽且連線被拒 | [ss](https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9293 核對 TCP 狀態 |

- **ss** [Ubuntu 24.04 LTS · ss(8) › OPTIONS ／ STATE-FILTER ／ USAGE EXAMPLES](https://manpages.ubuntu.com/manpages/noble/en/man8/ss.8.html)
- **http** [Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations](https://docs.python.org/3.12/library/http.server.html)

## N21 起 · DNS 查詢

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N21 | 1h | DNS 查詢 | 判斷名稱解析結果 | 用 dig 查 example.org A | 標出回應狀態與 TTL | [dns](https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html) | RFC 1035 查資源紀錄格式 |
| N22 | 1h | DNS 查詢 | 判斷名稱解析結果 | 比較 AAAA | 分辨地址族與空答案 | [dns](https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html) | RFC 1035 查資源紀錄格式 |
| N23 | 1h | DNS 查詢 | 判斷名稱解析結果 | 查 NS | 指出授權伺服器 | [dns](https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html) | RFC 1035 查資源紀錄格式 |
| N24 | 1h | DNS 查詢 | 判斷名稱解析結果 | 查保留的 .invalid 名稱 | 辨識 NXDOMAIN 或記錄攔截異常 | [dns](https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html) | RFC 1035 查資源紀錄格式 |
| N25 | 1h | DNS 查詢 | 判斷名稱解析結果 | 改用 TCP 重查 A | 對照傳輸與狀態差異 | [dns](https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html) | RFC 1035 查資源紀錄格式 |

- **dns** [Ubuntu 24.04 LTS · dig(1) › SIMPLE USAGE ／ QUERY OPTIONS](https://manpages.ubuntu.com/manpages/noble/en/man1/dig.1.html)

## N26 起 · 本機解析

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N26 | 1h | 本機解析 | 分離 NSS 與 DNS | 記下 hosts 的 NSS 順序 | 指出優先來源 | [ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)、[get](https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html) | man nsswitch.conf 查回傳規則 |
| N27 | 1h | 本機解析 | 分離 NSS 與 DNS | 查 lab.test 基線 | 記錄原查詢狀態 | [ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)、[get](https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html) | man nsswitch.conf 查回傳規則 |
| N28 | 1h | 本機解析 | 分離 NSS 與 DNS | 在 VM hosts 加 loopback 對應 | getent 命中預設位址 | [ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)、[get](https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html) | man nsswitch.conf 查回傳規則 |
| N29 | 1h | 本機解析 | 分離 NSS 與 DNS | 對比 getent 與 dig | 說明 DNS 未同步原因 | [ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)、[get](https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html) | man nsswitch.conf 查回傳規則 |
| N30 | 1h | 本機解析 | 分離 NSS 與 DNS | 移除專用條目再查 | 結果回復基線且無其他變更 | [ip](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)、[get](https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html) | man nsswitch.conf 查回傳規則 |

- **ip** [Ubuntu Server 線上版 · Configuring networks › Name resolution · Static hostnames ／ Name Service Switch (NSS) configuration](https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/)
- **get** [Ubuntu 24.04 LTS · getent(1) › DESCRIPTION · hosts ／ EXIT STATUS](https://manpages.ubuntu.com/manpages/noble/en/man1/getent.1.html)

## N31 起 · HTTP

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N31 | 1h | HTTP | 分開協定與傳輸問題 | 啟動本機靜態站並 curl GET | 內容與原檔吻合 | [curl](https://curl.se/docs/manpage.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9110 查狀態碼語義 |
| N32 | 1h | HTTP | 分開協定與傳輸問題 | 送 HEAD | 列長度與類型 | [curl](https://curl.se/docs/manpage.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9110 查狀態碼語義 |
| N33 | 1h | HTTP | 分開協定與傳輸問題 | 請求不存在的檔 | 404 與退出碼並列 | [curl](https://curl.se/docs/manpage.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9110 查狀態碼語義 |
| N34 | 1h | HTTP | 分開協定與傳輸問題 | 加 --fail 重試 | HTTP 失敗轉非零 | [curl](https://curl.se/docs/manpage.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9110 查狀態碼語義 |
| N35 | 1h | HTTP | 分開協定與傳輸問題 | 停站再試 | 辨別連線錯誤與 HTTP 錯誤 | [curl](https://curl.se/docs/manpage.html)、[http](https://docs.python.org/3.12/library/http.server.html) | RFC 9110 查狀態碼語義 |

- **curl** [curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes](https://curl.se/docs/manpage.html)
- **http** [Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations](https://docs.python.org/3.12/library/http.server.html)

## N36 起 · HTTP 延遲

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N36 | 1h | HTTP 延遲 | 拆解回應時間 | 對自有站用 -w 記總耗時 | 列秒數與 HTTP 碼 | [curl](https://curl.se/docs/manpage.html) | curl --trace-time 查事件順序 |
| N37 | 1h | HTTP 延遲 | 拆解回應時間 | 加 DNS 與連線時間 | 算出連線階段差值 | [curl](https://curl.se/docs/manpage.html) | curl --trace-time 查事件順序 |
| N38 | 1h | HTTP 延遲 | 拆解回應時間 | 加入首位元組時間 | 區分累計與分段值 | [curl](https://curl.se/docs/manpage.html) | curl --trace-time 查事件順序 |
| N39 | 1h | HTTP 延遲 | 拆解回應時間 | 對本機延遲服務設 --max-time | 記錄逾時退出碼 | [curl](https://curl.se/docs/manpage.html) | curl --trace-time 查事件順序 |
| N40 | 1h | HTTP 延遲 | 拆解回應時間 | 調高時限重測三次 | 列三筆與中位數並說明限制 | [curl](https://curl.se/docs/manpage.html) | curl --trace-time 查事件順序 |

- **curl** [curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes](https://curl.se/docs/manpage.html)

## N41 起 · TLS 驗證

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N41 | 1h | TLS 驗證 | 定位主機名稱不符 | 對 example.org:443 指定 SNI 連線 | 列協定與加密套件 | [tls](https://docs.openssl.org/3.0/man1/openssl-s_client/) | openssl-x509 查 SAN 與有效期 |
| N42 | 1h | TLS 驗證 | 定位主機名稱不符 | 加 -showcerts | 區分葉與中繼憑證 | [tls](https://docs.openssl.org/3.0/man1/openssl-s_client/) | openssl-x509 查 SAN 與有效期 |
| N43 | 1h | TLS 驗證 | 定位主機名稱不符 | 指定正確驗證名稱與嚴格錯誤處理 | 列驗證碼及退出狀態 | [tls](https://docs.openssl.org/3.0/man1/openssl-s_client/) | openssl-x509 查 SAN 與有效期 |
| N44 | 1h | TLS 驗證 | 定位主機名稱不符 | 改以 wrong.invalid 驗證同一連線 | 保留名稱不符證據 | [tls](https://docs.openssl.org/3.0/man1/openssl-s_client/) | openssl-x509 查 SAN 與有效期 |
| N45 | 1h | TLS 驗證 | 定位主機名稱不符 | 恢復正確名稱再測 | 在未略過驗證下成功 | [tls](https://docs.openssl.org/3.0/man1/openssl-s_client/) | openssl-x509 查 SAN 與有效期 |

- **tls** [OpenSSL 3.0 · openssl-s_client › OPTIONS · -servername ／ -showcerts ／ -verify_hostname ／ -verify_return_error](https://docs.openssl.org/3.0/man1/openssl-s_client/)

## N46 起 · 主機防火牆

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N46 | 1h | 主機防火牆 | 限制測試服務來源 | 從隔離 VM 主控台記 UFW 基線並啟動私網服務 | 記介面來源及原政策 | [ufw](https://documentation.ubuntu.com/server/how-to/security/firewalls/) | man ufw 查規則次序 |
| N47 | 1h | 主機防火牆 | 限制測試服務來源 | 預演限來源許可規則 | 預演不改現況 | [ufw](https://documentation.ubuntu.com/server/how-to/security/firewalls/) | man ufw 查規則次序 |
| N48 | 1h | 主機防火牆 | 限制測試服務來源 | 套用並啟用 UFW | 狀態列出正確 CIDR 與埠 | [ufw](https://documentation.ubuntu.com/server/how-to/security/firewalls/) | man ufw 查規則次序 |
| N49 | 1h | 主機防火牆 | 限制測試服務來源 | 從兩台測試端連線 | 僅允許來源成功且服務持續監聽 | [ufw](https://documentation.ubuntu.com/server/how-to/security/firewalls/) | man ufw 查規則次序 |
| N50 | 1h | 主機防火牆 | 限制測試服務來源 | 撤銷測試規則與服務並恢復基線 | 比對規則無殘留 | [ufw](https://documentation.ubuntu.com/server/how-to/security/firewalls/) | man ufw 查規則次序 |

- **ufw** [Ubuntu Server 線上版 · Firewall › Allow access from specific hosts ／ The --dry-run option ／ Check the status](https://documentation.ubuntu.com/server/how-to/security/firewalls/)

## N51 起 · 封包擷取

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N51 | 1h | 封包擷取 | 保留最少必要證據 | 列 tcpdump 介面 | 選出本機流量介面 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | man pcap-filter 查條件組合 |
| N52 | 1h | 封包擷取 | 保留最少必要證據 | 限制 lo 及自建 HTTP 埠抓取固定筆數 | 無其他埠流量且擷取自停 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | man pcap-filter 查條件組合 |
| N53 | 1h | 封包擷取 | 保留最少必要證據 | 用 -w 寫入權限受限的測試檔 | 檔案僅本人可讀 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | man pcap-filter 查條件組合 |
| N54 | 1h | 封包擷取 | 保留最少必要證據 | 用 -r -nn 回讀 | 來源目的埠與測試吻合 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | man pcap-filter 查條件組合 |
| N55 | 1h | 封包擷取 | 保留最少必要證據 | 只保留去識別旗標摘要並移除原檔 | 摘要無負載且原檔不存在 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)、[http](https://docs.python.org/3.12/library/http.server.html) | man pcap-filter 查條件組合 |

- **dump** [Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)
- **http** [Python 3.12 · http.server › Command-line interface · --bind ／ Security considerations](https://docs.python.org/3.12/library/http.server.html)

## N56 起 · TCP 時序

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N56 | 1h | TCP 時序 | 用封包驗證連線故障 | 捕捉自建服務成功連線 | 列出單一連線四元組 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html) | RFC 9293 查重設行為 |
| N57 | 1h | TCP 時序 | 用封包驗證連線故障 | 標記交握三步 | SYN 與 ACK 順序合理 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html) | RFC 9293 查重設行為 |
| N58 | 1h | TCP 時序 | 用封包驗證連線故障 | 追蹤正常關閉 | 標出首個 FIN 或解釋異常 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html) | RFC 9293 查重設行為 |
| N59 | 1h | TCP 時序 | 用封包驗證連線故障 | 停站擷取拒連 | 找出 RST 與用戶端錯誤對應 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html) | RFC 9293 查重設行為 |
| N60 | 1h | TCP 時序 | 用封包驗證連線故障 | 重啟後重做並整理時間線 | 恢復後交握與請求皆成功 | [dump](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html) | RFC 9293 查重設行為 |

- **dump** [Ubuntu 24.04 LTS · tcpdump(8) › OPTIONS · -i -c -w -r ／ EXAMPLES ／ OUTPUT FORMAT](https://manpages.ubuntu.com/manpages/noble/en/man8/tcpdump.8.html)

## N61 起 · Nginx 靜態站

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N61 | 1h | Nginx 靜態站 | 安全更新站點 | 在 VM 配 loopback 高埠與測試 root | 列出 server 與 root | [ng](https://nginx.org/en/docs/beginners_guide.html)、[curl](https://curl.se/docs/manpage.html) | ngx_http_core_module 查 location 優先序 |
| N62 | 1h | Nginx 靜態站 | 安全更新站點 | 檢查配置再 reload | 回應符合首頁內容 | [ng](https://nginx.org/en/docs/beginners_guide.html)、[curl](https://curl.se/docs/manpage.html) | ngx_http_core_module 查 location 優先序 |
| N63 | 1h | Nginx 靜態站 | 安全更新站點 | 另設圖片 location | 兩條路徑命中預計檔案 | [ng](https://nginx.org/en/docs/beginners_guide.html)、[curl](https://curl.se/docs/manpage.html) | ngx_http_core_module 查 location 優先序 |
| N64 | 1h | Nginx 靜態站 | 安全更新站點 | 請求不存在檔並查日誌 | 404 對應同一 URI | [ng](https://nginx.org/en/docs/beginners_guide.html)、[curl](https://curl.se/docs/manpage.html) | ngx_http_core_module 查 location 優先序 |
| N65 | 1h | Nginx 靜態站 | 安全更新站點 | 用錯誤副本做語法檢查並修復 | 錯誤副本未上線且修正後檢查通過 | [ng](https://nginx.org/en/docs/beginners_guide.html)、[curl](https://curl.se/docs/manpage.html) | ngx_http_core_module 查 location 優先序 |

- **ng** [NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content](https://nginx.org/en/docs/beginners_guide.html)
- **curl** [curl 8.25.0 · Options › --head ／ --fail ／ --write-out ／ --max-time ／ Exit codes](https://curl.se/docs/manpage.html)

## N66 起 · 反向代理

| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |
|---|---:|---|---|---|---|---|---|
| N66 | 1h | 反向代理 | 分辨上游與前端錯誤 | 啟動本機回顯上游並直連 | 記錄上游原始路徑 | [proxy](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)、[ng](https://nginx.org/en/docs/beginners_guide.html) | Nginx access_log 查上游回應時間 |
| N67 | 1h | 反向代理 | 分辨上游與前端錯誤 | 設 proxy_pass 再由前端請求 | 前後端內容一致 | [proxy](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)、[ng](https://nginx.org/en/docs/beginners_guide.html) | Nginx access_log 查上游回應時間 |
| N68 | 1h | 反向代理 | 分辨上游與前端錯誤 | 比較有無尾斜線的 URI | 列出兩次上游實收路徑 | [proxy](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)、[ng](https://nginx.org/en/docs/beginners_guide.html) | Nginx access_log 查上游回應時間 |
| N69 | 1h | 反向代理 | 分辨上游與前端錯誤 | 用 proxy_set_header 傳遞測試標頭 | 回顯值與設定一致 | [proxy](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)、[ng](https://nginx.org/en/docs/beginners_guide.html) | Nginx access_log 查上游回應時間 |
| N70 | 1h | 反向代理 | 分辨上游與前端錯誤 | 停上游重現 502 後恢復 | 以錯誤日誌與恢復後 200 證明根因 | [proxy](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)、[ng](https://nginx.org/en/docs/beginners_guide.html) | Nginx access_log 查上游回應時間 |

- **proxy** [NGINX 線上版 · ngx_http_proxy_module › Directives · proxy_pass ／ proxy_set_header](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)
- **ng** [NGINX 線上版 · Beginner’s Guide › Starting, Stopping, and Reloading Configuration ／ Serving Static Content](https://nginx.org/en/docs/beginners_guide.html)

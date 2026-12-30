"""Build web lessons and printable/issue checklists from the same step IDs."""
import json
import re

LEVELS = {mode: '獨立必修' for mode in ('閱讀', '手寫', '手繪', '除錯', '驗收', '面試')}
LEVELS.update(協作='AI 協作', 選修='進階選修')
ISSUES = {"10":63,"01":54,"02":55,"03":56,"04":57,"05":58,"06":59,"07":60,"08":61,"09":62}
ISSUE_URL = 'https://github.com/jamakuan/cloud-support-roadmap/issues'
FINALS = {
    '01': '從乾淨目錄啟動 CLI，新增兩筆、拒絕重複 ID、修改再刪除一筆。重啟後核對剩餘資料，證明損壞的副本未被覆寫。',
    '02': '從用戶端送出合法與缺欄位請求，解讀回應與日誌。畫出 DNS 到路由的過程，利用請求 ID 辨別驗證失敗和等待過久。',
    '03': '從空白練習庫套用遷移，查出零事件使用者。讓第二筆寫入失敗並從另一連線確認回滾，再說明一份索引前後的執行計畫。',
    '04': '用兩個部門的帳號完成一次合法結案，拒絕跨部門下載及跳步操作。重送同一請求，確認只新增一筆稽核事件，解釋身分與授權的差異。',
    '05': '在手機寬度新增資料，從欄位錯誤恢復。模擬斷線再重試，切換身分後確認上一位使用者的資料未殘留。用開發工具指出哪次請求更新了列表。',
    '06': '以同一組至少 30 題比較兩版檢索。展示有來源、無答案及無權限案例，核對引用、拒答、延遲與成本，說明一個失敗案例和可接受的回歸門檻。',
    '07': '在本機練習環境讓 100 筆請求競爭 10 個名額，確認最多 10 筆成功且餘額正確。模擬快取失聯和背景工作重送，比對結果、事件數與第 95 百分位延遲。',
    '08': '在練習分支引入一個狀態轉換錯誤，指出哪個測試攔下它。修復後重跑單元、整合及瀏覽器流程，說明 CI 仍未涵蓋的風險。',
    '09': '在隔離環境重建服務，以健康檢查和日誌辨識候選版故障，回復穩定版。將備份還原到另一個空庫，核對筆數、關聯、還原時間及資料落差。',
    '10': '挑一則目標職缺，逐條連結作品證據，標示仍缺的能力。限時示範作品，手寫一題 Python 和 SQL，再畫出資料流並回答故障追問。未投遞時保留空白紀錄。',
}
FIELDS = ('before', 'lesson', 'code', 'explain', 'interview', 'evidence')


def tag(mode):
    level = LEVELS[mode]
    return dict(mode=mode, level=level, label=level if mode in level else f'{level} · {mode}')


def enrich(career, root, checked):
    projects = re.findall(r"id:'([A-F])', name:'([^']+)'", (root/'docs/projects.js').read_text())
    if [key for key, _ in projects] != list('ABCDEF'):
        raise ValueError('請核對六種作品 ID')
    epic = ['# AI 求職總計畫｜高雄後端與全端',
            '選一個作品，從命令列工具做到可重現的展示。時數和日期自行安排。先做一次 AI32 職缺對照，找出目標職務需要的能力，每兩週依面試回饋調整。',
            '## 彈性時間分配',
            '可先按實際學習時間估計，AI 協作 40%、獨立手寫 25%、閱讀範例 15%、手繪 10%、獨立驗收及面試 10%。這是參考比例，依當週需要調整，不設配額，也不用步數推算時間。除錯時有使用 AI 就計入協作，獨立除錯則依實際活動歸入手寫、閱讀或驗收，同一段時間只計一次。',
            '## 階段追蹤',
            '[GitHub 總計畫 #53](https://github.com/jamakuan/cloud-support-roadmap/issues/53) · 每一階段通過獨立驗收並附上證據後再勾選。']
    rows = []
    for number, final in FINALS.items():
        source = root / 'tasks/lessons' / f'{number}.json'
        lessons = json.loads(source.read_text())
        tasks = [t for t in career['tasks'] if t['stage'] == 'S'+number]
        if lessons.keys() != {t['id'] for t in tasks}:
            raise ValueError(f'{source} 任務與階段不符')
        for t in tasks:
            key = t['id']
            raw = lessons[key]
            lesson = checked(**{field: raw[field] for field in FIELDS})
            cases = dict(zip((pid for pid, _ in projects), raw['cases'], strict=True))
            lesson['cases'] = checked(**cases)
            lesson['final'] = final
            lesson['language'] = {'03': 'sql', '05': 'tsx'}.get(number, 'python')
            t['lesson'] = lesson
            t['refs'].extend(checked(label=name, url=url) for name, url in raw['refs'])
            steps = {sid: (mode, body) for sid, mode, body in
                     zip(t['stepIds'], raw['modes'], t['steps'], strict=True)}
            for suffix, mode, body in raw['extra']:
                sid = f'{key}-{suffix}'
                if sid in steps or not re.fullmatch(r'[0-9]{2,}', suffix):
                    raise ValueError(f'{sid} 步驟 ID 無效或重複')
                steps[sid] = mode, checked(body=body)['body']
            order = [f'{key}-{suffix}' for suffix in raw['order']]
            if len(order) != len(steps) or set(order) != steps.keys():
                raise ValueError(f'{key} 步驟排序缺漏或重複')
            t['stepIds'] = order
            t['steps'] = [steps[sid][1] for sid in order]
            t['tags'] = [tag(steps[sid][0]) for sid in order]
        title = next(s['name'] for s in career['stages'] if s['id'] == 'S'+number)
        count = sum(len(t['steps']) for t in tasks)
        rows.append(f"- [ ] Phase {number}｜[{title}](phase-{number}.md) · {tasks[0]['id']}–{tasks[-1]['id']} · {count} 步 · [追蹤 #{ISSUES[number]}]({ISSUE_URL}/{ISSUES[number]}) · [清單](phase-{number}-issue.md)\n  - {final}")
        for issue in (False, True):
            name = f"phase-{number}{'-issue' if issue else ''}.md"
            yield root/'tasks/career'/name, markdown(number, title, tasks, projects, final, issue)


    epic.extend(['\n'.join(rows), '## 學習與交付',
                 '每次先讀懂範例，關閉提示後手寫或手繪。採用 AI 建議前先預測行為，再以反例驗證。保留步驟 ID、實際分鐘、程式或圖、測試結果和待補強事項。選修不影響階段通過。',
                 '投遞前請另一人從乾淨環境重建作品，核對權限、資料一致性及 AI 回答品質。履歷只列可重現的成果。勾選與分鐘保存在瀏覽器，GitHub 清單需手動更新。'])
    yield root/'tasks/career/epic.md', '\n\n'.join(epic)+'\n'


def markdown(number, title, tasks, projects, final, issue):
    blocks = [f'# Phase {number}｜{title}',
              '六種作品選一種貫穿練習。依清單順序操作，ID 用來核對網頁進度。獨立必修先關閉 AI，協作要留下自行驗證的紀錄。選修不影響人工驗收。']
    if issue:
        blocks.append(f'教材路徑 `tasks/career/phase-{number}.md`。請手動同步勾選，網頁紀錄只存在本機。')
    for t in tasks:
        l = t['lesson']
        blocks.extend([f"## {t['id']}｜{t['topic']}", '目標｜'+t['goal'], '前置｜'+l['before'], '最低實作｜'+t['action']])
        if not issue:
            blocks.append(l['lesson'])
            code = f"```{l['language']}\n{l['code'].rstrip()}\n```"
            if t['id'] == 'AI35':
                summary = '先獨立作答，再看範例與解說'
                answer = code+'\n\n'+l['explain']
            else:
                blocks.append(code)
                summary = '先預測結果，再看解說'
                answer = l['explain']
            blocks.append(f'<details><summary>{summary}</summary>\n\n{answer}\n\n</details>')
        blocks.append('\n'.join(f"- [ ] {sid} 【{tag['label']}】{step}"
                                for sid, tag, step in zip(t['stepIds'], t['tags'], t['steps'], strict=True)))
        blocks.append('### 作品練習（六選一）\n\n'+'\n'.join(f"- {name}｜{l['cases'][pid]}" for pid, name in projects))
        blocks.extend(['### 獨立驗收', t['question'], t['proof'], '面試追問｜'+l['interview'], '證據｜'+l['evidence'],
                       '### 核心參考\n\n'+'\n'.join(f"- [{r['label']}]({r['url']})" for r in t['refs']), '延伸閱讀｜'+t['reading']])
    blocks.extend(['## 階段驗收', final, '關閉範例和 AI，換一組輸入重做。附步驟 ID、日期、實際分鐘、流程圖或程式、預期與實際輸出、AI 協助與複測結果。能獨立重現並解釋才由本人標記通過。'])
    return '\n\n'.join(blocks)+'\n'

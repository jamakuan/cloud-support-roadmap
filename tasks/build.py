"""Regenerate the task tables. No network or GitHub writes."""
import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STAGES = {
    'L': ('Linux', 80), 'N': ('網路', 70), 'A': ('AWS', 120),
    'T': ('自動化', 90), 'C': ('容器', 25), 'M': ('監控資安', 45),
    'S': ('SAA', 70), 'J': ('求職', 40),
}


def records(path, fields):
    for number, line in enumerate(path.read_text(encoding='utf8').splitlines(), 1):
        if not line.strip():
            continue
        values = [value.strip() for value in line.split('|')]
        if len(values) != fields or not all(values):
            raise ValueError(f'{path}:{number} 欄位缺漏')
        yield values


def generate():
    sources = {}
    for path in sorted(ROOT.glob('refs-*.txt')):
        for key, label, url in records(path, 3):
            if key in sources or not url.startswith('https://'):
                raise ValueError((key, url))
            sources[key] = (label, url)
    used = set()
    ids = set()
    pages = {}
    for prefix, (name, hours) in STAGES.items():
        lines = [f'# {name} · {hours}h', '',
                 '[任務索引與驗收方式](README.md) · 每列預估 1h。須獨立完成、解釋判斷依據並保存去識別證據。各組末列出操作與驗收依據，查證日為 2026-12-26，待查項目另註。', '']
        count = 0
        for topic, goal, actions, proofs, keys, reading in records(ROOT / f'{prefix}.txt', 6):
            steps = actions.split('；')
            refs = keys.split(',')
            used.update(refs)
            lines.extend([f'## {prefix}{count+1:02} 起 · {topic}', '',
                          '| ID | 預估 | 技能主題 | 目標 | 最低實作 | 驗收證據 | 核心參考 | 延伸閱讀與用途 |',
                          '|---|---:|---|---|---|---|---|---|'])
            for action, proof in zip(steps, proofs.split('；'), strict=True):
                count += 1
                code = f'{prefix}{count:02}'
                if not action.strip() or not proof.strip() or code in ids:
                    raise ValueError(code)
                ids.add(code)
                links = '、'.join(f'[{key}]({sources[key][1]})' for key in refs)
                lines.append(f'| {code} | 1h | {topic} | {goal} | {action} | {proof} | {links} | {reading} |')
            lines.extend(['', *[f'- **{key}** [{sources[key][0]}]({sources[key][1]})' for key in refs], ''])
        if count != hours:
            raise ValueError((prefix, count, hours))
        pages[prefix] = '\n'.join(lines)
    if len(ids) != 540 or used != sources.keys():
        raise ValueError((len(ids), sources.keys() - used))
    print(f'{len(ids)} unique IDs / {len(used)} reference keys')
    return pages


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for prefix, page in generate().items():
        path = ROOT / f'{prefix}.md'
        if args.check:
            if path.read_text(encoding='utf8') != page:
                raise SystemExit(f'{path} 需重新產生')
        else:
            path.write_text(page, encoding='utf8')

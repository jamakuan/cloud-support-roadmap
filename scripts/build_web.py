"""Generate the static dashboard dataset from the roadmap and dated market tables."""
import argparse
import hashlib
import json
import re
import runpy
from pathlib import Path
from lessons import enrich
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
TASKS = ROOT / 'tasks'
MARKET = ROOT / 'job-market'
SNAPSHOT = '2026-12-26'
OUTPUT = ROOT / 'docs/data.js'
roadmap = runpy.run_path(str(TASKS / 'build.py'))


def checked(**fields):
    for name, value in fields.items():
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f'{name} 欄位缺漏 {fields}')
        if name == 'url':
            url = urlsplit(value)
            if url.scheme != 'https' or not url.hostname or re.search(r'\s', value):
                raise ValueError(value)
    return fields


def curriculum():
    roadmap['generate']()  # Check budgets, IDs, references and action/proof pairs.
    records = roadmap['records']
    sources = {}
    for path in sorted(TASKS.glob('refs-*.txt')):
        for key, label, url in records(path, 3):
            sources[key] = checked(key=key, label=label, url=url)
    stages, tasks = [], []
    for stage, (name, hours) in roadmap['STAGES'].items():
        stages.append(dict(**checked(id=stage, name=name), hours=hours))
        number = 0
        for topic, goal, actions, proofs, keys, reading in records(TASKS / f'{stage}.txt', 6):
            refs = [sources[key] for key in keys.split(',')]
            for action, proof in zip(actions.split('；'), proofs.split('；'), strict=True):
                number += 1
                task = checked(id=f'{stage}{number:02}', stage=stage, topic=topic,
                               goal=goal, action=action, proof=proof, reading=reading)
                tasks.append(dict(**task, refs=refs))
    return stages, tasks


def rows(filename, header):
    active = False
    for line in (MARKET / filename).read_text(encoding='utf8').splitlines():
        if not line.startswith('|'):
            active = False
            continue
        cells = [v.strip().replace('**', '') for v in line.strip('|').split('|')]
        if cells[0] == header:
            active = True
        elif active and not re.fullmatch('[:-]+', cells[0]):
            # Keep the primary posting when several platforms list one role.
            match = re.match(r'(.+?)\s+\[([^]]+)\]\(([^)]+)\)', cells[0])
            if not match:
                raise ValueError(line)
            yield (*match.groups(), *cells[1:])


def market():
    jobs, cases = [], []
    for num, _, url, role, pay, years, skills, date in rows(f'{SNAPSHOT}.md', '編號與來源'):
        if int(num) != len(jobs) + 1:
            raise ValueError(f'職缺編號錯誤 {num}')
        company, title, location = role.split('／')
        jobs.append(checked(company=company, title=title, location=location, pay=pay,
                            years=years, skills=skills, date=date, url=url))
    for date, platform, url, title, month, bonus, year, work, interview, evidence in rows(
            'experience.md', '分享日期與來源'):
        if re.fullmatch(r'\d\d-\d\d', date):
            date = SNAPSHOT[:5] + date
        cases.append(checked(date=date, title=title, month=month, bonus=bonus, year=year,
                             work=work, interview=interview, source=f'{platform} · {evidence}', url=url))
    if len(jobs) != 10 or len({job['url'] for job in jobs}) != 10 or len(cases) != 8:
        raise ValueError(f'請核對 {SNAPSHOT} 樣本數與去重結果')
    return jobs, cases


def career():
    records = roadmap['records']
    sources = {key: checked(label=label, url=url)
               for key, label, url in records(TASKS / 'career-sources.txt', 3)}
    guides = {}
    for key, instructions, question in records(TASKS / 'career-steps.txt', 3):
        ids, steps = [], []
        for part in instructions.split('；'):
            step_id, _, instruction = part.strip().partition(' ')
            if not re.fullmatch(re.escape(key) + r'-[0-9]{2,}', step_id) or step_id in ids:
                raise ValueError(f'求職步驟 ID 無效或重複 {step_id}')
            ids.append(step_id)
            steps.append(instruction.strip())
        if key in guides or len(steps) < 3 or not all(steps) or '？' not in question:
            raise ValueError(f'請核對求職步驟、驗收題與重複 ID {key}')
        guides[key] = dict(stepIds=ids, steps=steps, question=question)
    stages, tasks, seen = {}, [], set()
    for key, group, hours, topic, goal, action, proof, refs, reading in records(
            TASKS / 'career.txt', 9):
        number, name = group.split(' ', 1)
        stage = f'S{number}'
        if (not re.fullmatch(r'AI[0-9]{2,}', key) or key in seen or int(hours) <= 0
                or stages.setdefault(stage, name) != name):
            raise ValueError(f'求職任務 ID、階段或時數錯誤 {key}')
        seen.add(key)
        task = checked(id=key, stage=stage, topic=topic, goal=goal, action=action,
                       proof=proof, reading=reading + '（待查）')
        if key not in guides:
            raise ValueError(f'缺少求職任務步驟 {key}')
        tasks.append(dict(**task, **guides[key], hours=int(hours), refs=[sources[k] for k in refs.split(',')]))
    if seen != guides.keys():
        raise ValueError(f'多餘的求職任務步驟 {sorted(guides.keys() - seen)}')
    if list(stages) != [f'S{i:02}' for i in range(1, 11)]:
        raise ValueError('請核對求職路線十階段的順序')
    return dict(stages=[dict(id=k, name=v) for k, v in stages.items()], tasks=tasks)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    stages, tasks = curriculum()
    jobs, cases = market()
    data = dict(stages=stages, tasks=tasks, jobs=jobs, cases=cases, career=career())
    materials = list(enrich(data["career"], ROOT, checked))
    content = 'window.DATA=' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'
    index = OUTPUT.with_name('index.html')
    html = index.read_text(encoding='utf8')

    # Keep old Pages cache entries from mixing scripts and data across releases.
    updated = html
    for name in ('app.js', 'data.js', 'market.js', 'projects.js', 'style.css', 'market.css',
                 'activity.js', 'activity.css'):
        source = content if name == OUTPUT.name else index.with_name(name).read_text(encoding='utf8')
        digest = hashlib.sha256(source.encode('utf8')).hexdigest()[:16]
        attr = 'src' if name.endswith('.js') else 'href'
        pattern = rf'(?<=\s){attr}="(?:[.]/)?{re.escape(name)}(?:[?][^"]*)?"'
        updated, count = re.subn(pattern, f'{attr}="{name}?v={digest}"', updated)
        if count != 1:
            raise ValueError(f'index.html 必須引用一次 {name}，找到 {count} 次')
    for path, expected in [(OUTPUT, content), (index, updated), *materials]:
        if path.exists() and path.read_text(encoding='utf8') == expected:
            continue
        if args.check:
            raise SystemExit(f'請執行 python3 scripts/build_web.py 更新 {path.relative_to(ROOT)}')
        path.write_text(expected, encoding='utf8')
    print({key: len(value) for key, value in data.items() if key != 'career'},
          'career tasks:', len(data['career']['tasks']))


if __name__ == '__main__':
    main()

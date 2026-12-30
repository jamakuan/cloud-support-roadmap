window.renderMarket = function renderMarket(container) {
  const {jobs, cases} = window.DATA;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };
  const market = container;
  market.classList.add('market');
  const header = el('div', 'mk-header');
  const tabs = el('div', 'mk-tabs');
  const panel = el('div', 'mk-panel');
  header.append(el('h1', '', '求職市場'), tabs);
  market.replaceChildren(header, panel);

  // Match the categories in job-market/2026-12-26.md, counting each job once.
  const skills = [
    ['網路', /網路|CDN|WAF|路由|VPN/i],
    ['雲端', /雲端|AWS|GCP|Google Cloud/i],
    ['Linux', /Linux|Ubuntu/i],
    ['Shell / Python', /Shell|Python/i],
    ['容器', /容器|Docker|Kubernetes/i]
  ];
  const entry = jobs.filter(job => /不限|^1\s*年/.test(job.years));
  const jobColumns = ['公司與職缺', '刊登月薪（NT$）', '最低年資', '工作內容與技能', '更新與狀態'];
  const caseColumns = ['職務與來源', '月薪（NT$）', '獎金', '年薪', '工作內容', '面試紀錄'];

  function record(item, isJobs, labels) {
    const row = el('tr');
    const name = el('td');
    const link = el('a', '', item.title);
    if (/^https?:\/\//i.test(item.url)) {
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    name.append(link, el('small', '', isJobs
      ? [item.company, item.location].filter(Boolean).join(' · ')
      : [item.date, item.source].filter(Boolean).join(' · ')));
    row.append(name);
    const values = isJobs ? [item.pay, item.years, item.skills, item.date]
      : [item.month, item.bonus, item.year, item.work, item.interview];
    values.forEach((value, i) => {
      const cell = el('td');
      cell.dataset.label = labels[i+1];
      if (i === 0) {
        const [pay, ...notes] = (value || '—').replaceAll('**', '').split('，');
        cell.append(el('strong', '', pay));
        if (notes.length) cell.append(el('small', '', notes.join('，')));
      } else cell.textContent = value || '—';
      row.append(cell);
    });
    return row;
  }

  function show(isJobs) {
    for (const [i, button] of [...tabs.children].entries()) {
      button.setAttribute('aria-pressed', (i === 0) === isJobs);
    }
    panel.replaceChildren();
    const labels = isJobs ? jobColumns : caseColumns;
    const items = isJobs ? jobs : cases;
    const card = el('div', 'mk-card');
    const toolbar = el('div', 'mk-tools');
    const count = el('h2');
    count.setAttribute('aria-live', 'polite');
    const reset = el('button', 'mk-reset', '清除篩選');
    reset.type = 'button';
    toolbar.append(count, reset);
    const table = el('table', isJobs ? 'mk-jobs' : 'mk-cases');
    const head = table.createTHead().insertRow();
    for (const label of labels) {
      const th = el('th', '', label);
      th.scope = 'col';
      head.append(th);
    }
    const body = table.createTBody();
    card.append(toolbar, table);
    const filters = [];
    let active = null;
    function select(filter) {
      active = filter === active ? null : filter;
      for (const button of filters) button.setAttribute('aria-pressed', button === active);
      reset.hidden = !active;
      const data = active ? active.records : items;
      count.textContent = [active ? active.label : (isJobs ? '職缺明細' : '薪資與面試紀錄'), data.length + ' 筆'].join(' · ');
      body.replaceChildren(...data.map(item => record(item, isJobs, labels)));
    }
    reset.onclick = () => select(null);
    if (isJobs) {
      const overview = el('div', 'mk-overview');
      const summary = el('div', 'mk-card mk-summary');
      summary.append(el('h2', '', '台灣職缺抽樣'), el('small', '', '2026-12-26 · 跨平台去重'));
      const stats = el('div', 'mk-stats');
      for (const [label, data] of [['職缺', jobs], ['初階', entry], ['免經驗', entry.filter(j => j.years.includes('不限'))]]) {
        const stat = el('div');
        stat.append(el('strong', '', data.length), el('span', '', label));
        stats.append(stat);
      }
      summary.append(stats, el('small', '', '初階含免經驗及最低年資 1 年的職缺。'));
      const chart = el('div', 'mk-card mk-chart');
      chart.append(el('h2', '', '技能提及次數'), el('small', '', '含加分項，點選橫條可篩選職缺'));
      for (const [label, pattern] of skills) {
        const button = el('button', 'mk-bar');
        button.type = 'button';
        button.label = label;
        button.records = jobs.filter(job => pattern.test(job.title + " " + job.skills));
        button.onclick = () => select(button);
        const track = el('span', 'mk-track');
        const bar = el('span');
        bar.style.width = (100 * button.records.length / (jobs.length || 1)) + '%';
        track.append(bar);
        button.append(el('span', '', label), track, el('strong', '', button.records.length));
        filters.push(button);
        chart.append(button);
      }
      overview.append(summary, chart);
      panel.append(overview);
    } else {
      panel.append(el('p', 'mk-note', '2026-12-26 複核 · 本人自述，面試報價未確認實領。未披露金額以「—」表示。'));
    }
    panel.append(card);
    select(null);
  }

  for (const label of ['台灣職缺', '真人案例']) {
    const tab = el('button', '', label);
    tab.type = 'button';
    tab.onclick = () => show(tab === tabs.firstElementChild);
    tabs.append(tab);
  }
  show(true);
};

'use strict';

// Use UTC arithmetic on Taiwan calendar dates, independent of the device's timezone.
(() => {
  const localDate = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Taipei'});
  const dayMs = 86400000;
  const iso = day => new Date(day * dayMs).toISOString().slice(0, 10);
  const weekdays = '一二三四五六日';
  const selections = new WeakMap();
  const thresholds = [1, 30, 60, 120];

  window.renderActivity = function renderActivity(container, tasks, progress, openTask) {
    const today = localDate.format(new Date());
    const end = Date.parse(today) / dayMs;
    const monday = end - (new Date(today).getUTCDay() + 6) % 7;
    const start = monday - 15 * 7;
    const totals = new Map();
    let undated = 0;
    for (const task of tasks) {
      const record = progress[task.id];
      if (!record) continue;
      undated += record.minutes;
      for (const [date, minutes] of Object.entries(record.daily || {})) {
        totals.set(date, (totals.get(date) || 0) + minutes);
        undated -= minutes;
      }
    }
    let week = 0, streak = 0;
    for (let day = monday; day <= end; day++) week += totals.get(iso(day)) || 0;
    // Today is still open, so yesterday's streak remains until midnight.
    for (let day = totals.has(today) ? end : end - 1; totals.has(iso(day)); day--) streak++;

    container.classList.add('activity', 'panel');
    container.innerHTML = `
      <div class="activityOverview">
        <h2>學習紀錄</h2>
        <dl>
          <div><dt>今日</dt><dd><b id="activityToday"></b> 分鐘</dd></div>
          <div><dt>本週</dt><dd><b id="activityWeek"></b> 分鐘</dd></div>
          <div><dt>連續學習</dt><dd><b id="activityStreak"></b> 天</dd></div>
        </dl>
      </div>
      <div class="activityChart">
        <div class="activityCaption"><strong>近 16 週</strong><span>台灣時間 · 週一起算</span></div>
        <div class="activityGrid" role="group" aria-label="選取日期，可用方向鍵移動"></div>
        <div class="activityKey">
          <span>未分配日期 <b id="activityUndated"></b> 分鐘</span>
          <span class="activityScale" aria-label="顏色由淺至深，分別為 0、1 至 29、30 至 59、60 至 119、120 分鐘以上">
            <i data-level="0"></i>0 <i data-level="1"></i>1 <i data-level="2"></i>30
            <i data-level="3"></i>60 <i data-level="4"></i>120+ 分
          </span>
        </div>
      </div>
      <div class="activityLog">
        <div class="activityCaption">
          <input type="date" id="activityDate" aria-label="查看學習日期">
          <button class="activityReset">回到今天</button>
        </div>
        <div id="activityDetails" aria-live="polite"></div>
        <div class="activityControls">
          <select id="activityTask" aria-label="選擇要記錄的任務"></select>
          <button id="activityAdd">＋ 登記時間</button>
        </div>
      </div>`;
    const get = selector => container.querySelector(selector);
    get('#activityToday').textContent = totals.get(today) || 0;
    get('#activityWeek').textContent = week;
    get('#activityStreak').textContent = streak;
    get('#activityUndated').textContent = undated;
    const grid = get('.activityGrid');
    const dateInput = get('#activityDate');
    dateInput.max = today;
    dateInput.min = '0001-01-01';
    const picker = get('#activityTask');
    const initial = selections.get(tasks);
    const preferred = initial?.task || tasks.find(t => progress[t.id]?.state === '進行中')?.id;
    for (const task of tasks) picker.add(new Option(task.id + ' ' + task.topic, task.id, false, task.id === preferred));
    picker.onchange = () => selections.set(tasks, {date:dateInput.value, task:picker.value});
    get('#activityAdd').onclick = () => openTask(tasks[picker.selectedIndex], dateInput.value);

    function select(date) {
      selections.set(tasks, {date, task:picker.value});
      dateInput.value = date;
      get('.activityReset').disabled = date === today;
      const visible = date >= iso(start) ? date : today;
      for (const cell of grid.querySelectorAll('button')) {
        cell.setAttribute('aria-pressed', cell.dataset.date === date);
        cell.tabIndex = cell.dataset.date === visible ? 0 : -1;
      }
      const details = get('#activityDetails');
      const summary = document.createElement('strong');
      const entries = tasks.filter(t => progress[t.id]?.daily?.[date]);
      summary.textContent = entries.length ? entries.length + ' 項任務 · ' + totals.get(date) + ' 分鐘' : '這天還沒記錄時間';
      details.replaceChildren(summary);
      details.scrollTop = 0;
      for (const task of entries) {
        const button = document.createElement('button');
        button.className = 'activityEntry';
        button.dataset.taskId = task.id;
        const title = document.createElement('span');
        title.textContent = task.id + ' ' + task.topic;
        const amount = document.createElement('b');
        amount.textContent = progress[task.id].daily[date] + ' 分鐘';
        button.append(title, amount);
        button.onclick = () => openTask(task, date);
        details.append(button);
      }
    }

    const label = (text, col, row) => {
      const element = document.createElement('span');
      element.textContent = text;
      if (row === 1) element.className = 'activityMonth';
      element.style.gridColumn = col;
      element.style.gridRow = row;
      grid.append(element);
    };
    for (let i = 0; i < 7; i++) label(weekdays[i], 1, i + 2);
    for (let day = start; day <= end; day++) {
      const date = iso(day);
      const col = Math.floor((day - start) / 7) + 2;
      const row = (day - start) % 7;
      const minutes = totals.get(date) || 0;
      // Skip a very short first month so its label does not overlap the next one.
      if (date.endsWith('-01') || (day === start && date.slice(0,7) === iso(day + 13).slice(0,7)))
        label(Number(date.slice(5,7)) + '月', col, 1);
      const cell = document.createElement('button');
      cell.className = 'activityDay';
      cell.dataset.date = date;
      cell.dataset.level = thresholds.filter(bound => minutes >= bound).length;
      cell.style.gridColumn = col;
      cell.style.gridRow = row + 2;
      cell.title = date + ' 週' + weekdays[row] + ' · ' + minutes + ' 分鐘';
      cell.setAttribute('aria-label', cell.title);
      if (date === today) cell.setAttribute('aria-current', 'date');
      cell.onclick = () => select(date);
      cell.onkeydown = event => {
        const shift = {ArrowUp:-1, ArrowDown:1, ArrowLeft:-7, ArrowRight:7}[event.key];
        if (!shift) return;
        event.preventDefault();
        const next = iso(Math.min(end, Math.max(start, day + shift)));
        select(next);
        get('[data-date="' + next + '"]').focus();
      };
      grid.append(cell);
    }
    dateInput.onchange = () => select(dateInput.value && dateInput.validity.valid ? dateInput.value : selections.get(tasks).date);
    get('.activityReset').onclick = () => select(today);
    select(initial?.date && initial.date <= today ? initial.date : today);
  };
})();

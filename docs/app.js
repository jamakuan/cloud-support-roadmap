'use strict';
const $ = id => document.getElementById(id);
const icons = {
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16',
 chart:'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
 sync:'M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6M4 14a8 8 0 0 0 14 4l3-3m0 6v-6h-6',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',up:'M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 filter:'M3 7h4m4 0h10M7 5h4v4H7zM3 17h10m4 0h4m-8-2h4v4h-4z',
 close:'M5 5l14 14M19 5 5 19', right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',arrow:'M4 12h16m-6-6 6 6-6 6',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 L:'M2 4h20v16H2zM6 9l3 3-3 3m6 0h5',
 N:'M9 2h6v6H9zM3 16h6v6H3zm12 0h6v6h-6zM12 8v4M6 16v-4h12v4',
 A:'M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8z',
 T:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18',
 C:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
 M:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6',
 S:'M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0M8 15l-1 7 5-3 5 3-1-7',
 J:'M2 7h20v13H2zM8 7V4h8v3M2 12q10 4 20 0M12 13v3'
};
function icon(key){
 return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));

// Draw stacked contour lines from a continuous elevation profile.
function drawTerrain(){
 const peak=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
 let svg='<defs><linearGradient id="ridge" x2="0" y2="1"><stop stop-color="#66cafa"/><stop offset=".27" stop-color="#296ee9"/><stop offset="1" stop-color="#142d87"/></linearGradient></defs>';
 for(let n=0;n<90;n++) svg+='<circle fill="#ccedff" opacity=".6" cx="'+(n*173%760)+'" cy="'+(n*n*47%185)+'" r="'+(.35+n%4*.21)+'"/>';
 for(let layer=0;layer<3;layer++){
  let prev=[];
  for(let i=0;i<46;i++){
   const points=[];
   for(let x=0;x<=760;x+=4){
    const u=x+i*.9;
    const base=layer===0?126-46*peak(u,296,87)-48*peak(u,710,115):
      layer===1?169-59*peak(u,340,58)-114*peak(u,588,79)-52*peak(u,775,60):
      213-59*peak(u,170,95)-52*peak(u,461,77)-68*peak(u,788,103);
    const y=base+Math.sin(u*.041+i*.085)*5+Math.sin(u*.09)*1.5+i*2.8;
    points.push(x+','+y.toFixed(1));
   }
   if(!i)svg+='<path fill="url(#ridge)" opacity="'+[.34,.97,1][layer]+'" d="M'+points.join(' ')+'V240H0Z"/>';
   svg+='<polyline fill="none" stroke="#8fdcff" stroke-width="'+(i?'.65':'1.6')+'" opacity="'+(.52-i*.009)+'" points="'+points.join(' ')+'"/>';
   if(i%3===0 && i)svg+='<path stroke="#91eaff" stroke-width=".45" opacity=".35" d="'+points.map((p,j)=>j%3?'':'M'+prev[j]+'L'+p).join('')+'"/>';
   if(i%3===0)prev=points;
  }
 }
 svg+='<path d="M104 193Q180 115 255 150T390 134Q417 110 472 109T588 51" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="5 6"/><path stroke="white" stroke-width="2" d="M588 51V14"/><path fill="#ffb84e" d="M589 14q7-3 15 0t15 0v15q-7 3-15 0t-15 0Z"/>';
 for(const [x,y] of [[255,150],[390,134],[472,109],[588,51]])svg+='<g transform="translate('+x+' '+y+')"><circle r="12" fill="#fff" opacity=".2"/><circle r="5" fill="#2663e2" stroke="white" stroke-width="3"/></g>';
 $('terrain').innerHTML=svg;
}
drawTerrain();

const paths={
 cloud:{...window.DATA, title:'Cloud Support 轉職地圖', key:'cloud-support-roadmap-v1'},
 career:{...window.DATA.career, title:'高雄 AI 後端・全端求職', key:'cloudpath-career-v1'}
};
const projects=window.CAREER_PROJECTS;
let active, tasks, stages, taskMap;
const isCareer=()=>active===paths.career;
const states=['未開始','進行中','待驗收','通過','需補強'];
const pageSize=12;
let stage='all', page=1, current, progress={}, timer;
const esc=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function notify(text){
 clearTimeout(timer);
 $('toast').textContent=text;
 $('toast').hidden=false;
 timer=setTimeout(()=>$('toast').hidden=true,3200);
}
const validMinutes=value=>Number.isInteger(value)&&value>=0&&value<=999999;
const stepMinutes=steps=>Object.values(steps||{}).reduce((sum,step)=>sum+step.minutes,0);
const stepsDone=steps=>Object.values(steps||{}).filter(step=>step.done).length;
function validateSteps(steps,task,minutes){
 if(!task.stepIds||!steps||typeof steps!=='object'||Array.isArray(steps))throw Error();
 for(const [id,entry] of Object.entries(steps)){
  if(!task.stepIds.includes(id)||!entry||typeof entry.done!=='boolean'||
     !validMinutes(entry.minutes)||Object.keys(entry).length!==2)throw Error();
 }
 if(stepMinutes(steps)>minutes)throw Error();
}
const taipeiDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date());
const sumDays=days=>Object.values(days).reduce((sum,n)=>sum+n,0);
function validDay(day){
 const d=new Date(day+'T00:00:00Z');
 return /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(day)&&day>='0001-01-01'&&
  Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===day;
}
function validateDays(days,total){
 if(!days||typeof days!=='object'||Array.isArray(days))throw Error();
 const today=taipeiDay();
 for(const [date,n] of Object.entries(days)){
  if(!validDay(date)||date>today||!validMinutes(n)||!n)throw Error();
 }
 if(sumDays(days)>total)throw Error();
}
function validate(obj,path){
 if(!obj||Array.isArray(obj)||typeof obj!=='object')throw Error();
 for(const [id,v] of Object.entries(obj)){
  if(path===paths.career && v.estimate!==undefined &&
     (!Number.isFinite(v.estimate)||v.estimate<0||v.estimate>9999||Number(v.estimate.toFixed(2))!==v.estimate))throw Error();
  if(!path.map.has(id)||!states.includes(v.state)||!validMinutes(v.minutes)||typeof v.note!=='string'||v.note.length>5000||(v.state==='通過'&&!v.note.trim()))throw Error();
  if(v.daily!==undefined)validateDays(v.daily,v.minutes);
  if(v.stepProgress!==undefined)validateSteps(v.stepProgress,path.map.get(id),v.minutes);
 }
 return obj;
}
function readCareer(data){
 const project=projects.find(p=>p.id===data?.project);
 if(!project)throw Error();
 return {project,progress:validate(data.progress,paths.career)};
}
for(const path of Object.values(paths)){
 path.map=new Map(path.tasks.map(t=>[t.id,t]));
 path.progress={};
 path.project=projects[0];
 try{
  const raw=localStorage.getItem(path.key);
  if(raw===null)continue;
  const data=JSON.parse(raw);
  if(path===paths.career)Object.assign(path,readCareer(data));
  else path.progress=validate(data,path);
 }catch{path.unreadable=true;notify(path.title+'無法讀取本機進度，請匯入備份')}
}
function snapshot(path){
 return path===paths.career?{project:path.project.id,progress:path.progress}:path.progress;
}
function persist(value,project=active.project,replacing=false){
 if(active.unreadable&&!replacing&&!confirm('無法讀取「'+active.title+'」原有進度。繼續會覆寫原資料，取消可先匯入備份。確定取代？'))return false;
 active.project=project;
 active.progress=progress=value;
 try{localStorage.setItem(active.key,JSON.stringify(snapshot(active)));active.unreadable=false;notify('已儲存進度')}
 catch{notify('無法儲存至瀏覽器，請匯出備份')}
 render();
 return true;
}
function selectPath(path){
 if(active===path)return;
 active=path;
 ({tasks,stages,map:taskMap,progress}=active);
 $('projectPanel').hidden=$('stepSummary').hidden=$('timeSummary').hidden=!isCareer();
 $('minutesLabel').textContent=isCareer()?'其他分鐘':'實際分鐘';
 $('pathTitle').textContent=active.title;
 $('total').textContent=$('bar').max=tasks.length;
 $('estimateLabel').hidden=$('estimate').disabled=!isCareer();
 $('reset').click();
}
for(const project of projects){
 const button=document.createElement('button');
 button.innerHTML='<strong>'+project.id+' · '+esc(project.name)+'</strong><span>'+esc(project.focus)+'</span>';
 button.onclick=()=>persist(progress,project);
 $('choices').append(button);
}
function renderProject(){
 const project=active.project;
 $('stepCount').textContent=tasks.reduce((n,t)=>n+stepsDone(progress[t.id]?.stepProgress),0);
 $('stepTotal').textContent=tasks.reduce((n,t)=>n+t.stepIds.length,0);
 $('stepsSpent').textContent=tasks.reduce((n,t)=>n+stepMinutes(progress[t.id]?.stepProgress),0);
 const estimate=tasks.reduce((sum,t)=>sum+(progress[t.id]?.estimate??t.hours),0);
 $('estimates').textContent='共通任務預估合計 '+Number(estimate.toFixed(2))+' 小時 · 在各任務調整預估，通過前請親自驗收並留下證據。';
 [...$('choices').children].forEach((el,i)=>el.setAttribute('aria-pressed',projects[i]===project));
 $('brief').innerHTML=[['核心流程',project.flow],['AI 應用',project.ai],['工程驗收',project.challenge]]
  .map(([label,text])=>'<dt>'+label+'</dt><dd>'+esc(text)+'</dd>').join('');
}
for(const s of ['全部狀態',...states])$('status').add(new Option(s,s==='全部狀態'?'':s));
states.forEach(s=>$('state').add(new Option(s,s)));
const statusOf=t=>progress[t.id]?.state||states[0];
function render(){
 window.renderActivity($('activity'),tasks,progress,openTask);
 if(isCareer())renderProject();
 const passed=tasks.filter(t=>statusOf(t)==='通過');
 $('count').textContent=$('bar').value=passed.length;
 $('percent').textContent=Number((passed.length*100/tasks.length).toFixed(1))+'%';
 $('spent').textContent=Number((Object.values(progress).reduce((a,v)=>a+v.minutes,0)/60).toFixed(2));
 const next=tasks.find(t=>statusOf(t)==='進行中')||tasks.find(t=>statusOf(t)!=='通過');
 $('next').innerHTML=next?(progress[next.id]?'繼續學習':'開始學習')+'<span>'+next.id+' '+esc(next.topic)+'</span>'+icon('arrow'):'已全部通過';
 $('next').disabled=!next;
 $('next').onclick=()=>openTask(next);
 $('stages').innerHTML=[{id:'all',name:'全部任務'},...stages].map(s=>{
  const done=s.id==='all'?passed.length:passed.filter(t=>t.stage===s.id).length;
  const total=s.id==='all'?tasks.length:tasks.filter(t=>t.stage===s.id).length;
  const symbol=isCareer()&&s.id!=='all'?['L','N','A','M','T','S','C','M','A','J'][stages.indexOf(s)]:s.id;
  return '<button data-stage="'+s.id+'" aria-pressed="'+(stage===s.id)+'">'+icon(symbol)+esc(s.name)+'<span>'+done+' / '+total+'</span></button>';
 }).join('');
 renderRows();
}
function renderRows(){
 const q=$('query').value.trim().toLowerCase(),status=$('status').value;
 const list=tasks.filter(t=>(stage==='all'||stage===t.stage)&&(!status||statusOf(t)===status)&&
  (!q||[t.id,t.topic,t.goal,t.action,t.proof,...(t.steps||[]),...(t.stepIds||[]),t.question,t.lesson?.lesson,t.lesson?.interview,t.lesson?.cases[active.project?.id],...(t.tags||[]).map(tag=>tag.level+tag.mode),stages.find(s=>s.id===t.stage).name].join(' ').toLowerCase().includes(q)));
 const pages=Math.max(1,Math.ceil(list.length/pageSize));
 page=Math.min(page,pages);
 const start=(page-1)*pageSize;
 $('results').textContent=list.length;
 $('empty').hidden=!!list.length;
 $('rows').innerHTML=list.slice(start,start+pageSize).map(t=>
  '<tr data-id="'+t.id+'"><td>'+t.id+'</td><td><button>'+esc(t.topic)+'</button>'+
  (isCareer()?'<small class="rowSteps">'+stepsDone(progress[t.id]?.stepProgress)+' / '+t.stepIds.length+' 步 · '+(progress[t.id]?.minutes??0)+' 分鐘</small>':'')+
  '</td><td title="'+esc(t.action)+'">'+esc(t.action)+'</td><td><span class="badge b'+states.indexOf(statusOf(t))+'">'+statusOf(t)+'</span></td><td>'+icon('right')+'</td></tr>').join('');
 $('pager').hidden=!list.length;
 $('pager').innerHTML='<span>'+(start+1)+'–'+Math.min(start+pageSize,list.length)+' / '+list.length+' 項</span><button aria-label="上一頁" '+(page===1?'disabled':'')+'>'+icon('left')+'</button>'+page+' / '+pages+'<button aria-label="下一頁" '+(page===pages?'disabled':'')+'>'+icon('right')+'</button>';
}
$('stages').onclick=e=>{
 const el=e.target.closest('button');
 if(el){stage=el.dataset.stage;page=1;render()}
};
$('status').onchange=$('query').oninput=()=>{page=1;renderRows()};
$('reset').onclick=()=>{stage='all';page=1;$('status').value=$('query').value='';render()};
$('pager').onclick=e=>{
 const el=e.target.closest('button');
 if(!el||el.disabled)return;
 page+=el===el.parentElement.lastElementChild?1:-1;
 renderRows();
 document.querySelector('.listing').scrollIntoView();
};
$('rows').onclick=e=>openTask(taskMap.get(e.target.closest('tr').dataset.id));
function lessonView(t){
 const l=t.lesson;
 if(!l)return '';
 const code='<pre><code>'+esc(l.code)+'</code></pre>';
 const example=t.id==='AI35'
  ? '<details><summary>先獨立作答，再看範例與解說</summary>'+code+esc(l.explain)+'</details>'
  : code+'<details><summary>先預測結果，再看解說</summary>'+esc(l.explain)+'</details>';
 return '<section class="lesson"><h3>開始前</h3>'+esc(l.before)+
  '<h3>'+esc(active.project.name)+' · 本次練習</h3>'+esc(l.cases[active.project.id])+
  '<h3>閱讀範例 · '+esc(l.language)+'</h3>'+esc(l.lesson)+
  example+'</section>';
}
function assessment(t){
 const l=t.lesson;
 if(!l)return '';
 return '<h3>面試追問</h3>'+esc(l.interview)+'<h3>學習證據</h3>'+esc(l.evidence)+
  '<details class="phaseExam"><summary>階段驗收 · 完成本階段後練習</summary>'+esc(l.final)+'</details>';
}
function stepEditor(task){
 const saved=progress[task.id]?.stepProgress;
 const rows=task.stepIds.map((id,index)=>{
  const step=saved?.[id];
  const tag=task.tags?.[index];
  const badge=tag?'<span class="stepTag">'+esc(tag.label)+'</span>':'';
  return '<li data-step-id="'+esc(id)+'">'+
   '<label class="stepAction"><input type="checkbox" class="stepDone" '+(step?.done?'checked':'')+'>'+
   '<span><strong>'+esc(id)+'</strong>'+badge+'<span class="stepText">'+esc(task.steps[index])+'</span></span></label>'+
   '<label class="stepTime"><input class="stepMinutes" type="number" aria-label="'+esc(id)+' 實際分鐘" '+
   'min="0" max="999999" step="1" inputmode="numeric" required value="'+(step?.minutes??0)+'">分鐘</label></li>';
 });
 return '<h3>操作步驟 <span id="taskStepCount"></span> / '+rows.length+'</h3>'+
  (task.lesson?'<p class="stepHint">請按畫面順序操作。獨立必修先關閉 AI，協作請記下驗證方式。步數含選修，選修不影響人工驗收。GitHub 勾選需手動更新。</p>':'')+
  '<p class="stepHint">可先記時間，完成後再勾選。儲存進度後生效，任務通過仍需人工驗收。</p>'+
  '<ol class="stepList">'+rows.join('')+'</ol>';
}
function readSteps(){
 const steps={};
 for(const row of $('detail').querySelectorAll('[data-step-id]')){
  const done=row.querySelector('.stepDone').checked;
  const minutes=Number(row.querySelector('.stepMinutes').value);
  if(done||minutes)steps[row.dataset.stepId]={done,minutes};
 }
 return steps;
}
// Dates and steps are separate breakdowns of the same total.
let dayDraft, baseTotal, baseDay;
function resetDayBase(){
 baseTotal=formTotal();
 baseDay=dayDraft[$('logDate').value]||0;
}
const canLog=date=>validDay(date)&&date<=taipeiDay();
function formTotal(){
 return Number($('minutes').value)+(isCareer()?stepMinutes(readSteps()):0);
}
function updateTime(){
 const date=$('logDate').value;
 const total=formTotal();
 if(canLog(date)&&Number.isInteger(total)&&$('logMode').value==='add'){
  $('logMinutes').value=Math.max(0,baseDay+total-baseTotal);
 }

 refreshDaily();
}
function refreshDaily(){
 const date=$('logDate').value, total=formTotal();
 const value=Number($('logMinutes').value);
 if(canLog(date)&&validMinutes(value)){
  if(value)dayDraft[date]=value;
  else delete dayDraft[date];
 }
 const spare=total-sumDays(dayDraft);
 const steps=isCareer()?readSteps():{};
 if(isCareer()){
  $('taskStepCount').textContent=stepsDone(steps);
  $('stepMinutesTotal').textContent=stepMinutes(steps);
  $('taskMinutes').textContent=total;
 }
 const error=total>999999?'本任務合計不可超過 999999 分鐘':
   spare<0?'日期合計超出任務總數 '+(-spare)+' 分鐘，請調整日期分配或增加總分鐘。':'';
 $('minutes').setCustomValidity(total>999999?error:'');
 $('logMinutes').setCustomValidity(spare<0?error:'');
 $('logHint').classList.toggle('error',!!error);
 $('logHint').textContent=error||'任務共 '+total+' 分鐘，未分配 '+spare+' 分鐘。'+
  ($('logMode').value==='assign'?'填入該日應有的累計時間。':'修改當日分鐘會同步調整下方非步驟時間。');
}
$('logDate').onchange=()=>{
 $('logMinutes').disabled=!canLog($('logDate').value);
 resetDayBase();
 $('logMinutes').value=baseDay;
 refreshDaily();
};
$('logMode').onchange=()=>{resetDayBase();refreshDaily()};
$('logMinutes').oninput=()=>{
 const date=$('logDate').value, value=Number($('logMinutes').value);
 if(!canLog(date)||!validMinutes(value))return;
 if($('logMode').value==='add'){
  const other=Number($('minutes').value)+value-(dayDraft[date]||0);
  if(other<0){
   $('logMinutes').setCustomValidity('請先調低對應步驟分鐘，或改用分配既有時間。');
   $('logHint').textContent=$('logMinutes').validationMessage;
   $('logHint').classList.add('error');
   return;
  }
  $('minutes').value=other;
 }
 refreshDaily();
 resetDayBase();
};
$('detail').oninput=$('minutes').oninput=updateTime;
function openTask(t,date=taipeiDay()){
 current=t.id;
 const index=stages.findIndex(s=>s.id===t.stage);
 $('taskCode').textContent=t.id+'  /  '+stages[index].name+(isCareer()?'':'  ·  預估 1 小時');
 $('estimate').value=progress[t.id]?.estimate??t.hours??'';
 $('estimate').required=isCareer();
 $('taskName').textContent=t.topic;
 $('detail').innerHTML='<h3>學習目標</h3>'+esc(t.goal)+'<h3>最低實作</h3>'+esc(t.action)+
 (isCareer()?lessonView(t)+stepEditor(t)+
 '<h3>'+esc(active.project.name)+' · 階段練習</h3>'+esc(active.project.prompts[index]):'')+
 '<h3>驗收標準</h3>'+esc(t.proof)+
 (isCareer()?'<h3>獨立驗收題</h3>'+esc(t.question)+assessment(t):'')+'<h3>核心參考</h3>'+
 t.refs.map(r=>'<a target="_blank" rel="noopener" href="'+esc(r.url)+'">'+esc(r.label)+' ↗</a>').join('')+'<h3>延伸閱讀</h3>'+esc(t.reading);
 $('state').value=statusOf(t);
 // v1 stores the task total, including every recorded step exactly once.
 $('minutes').value=(progress[t.id]?.minutes??0)-stepMinutes(progress[t.id]?.stepProgress);
 dayDraft={...progress[t.id]?.daily};
 $('logDate').max=taipeiDay();
 $('logDate').value=date;
 $('logMode').value='add';
 $('logMinutes').value=dayDraft[date]||0;
 $('logMinutes').disabled=false;
 resetDayBase();
 refreshDaily();
 $('note').value=progress[t.id]?.note||'';
 $('drawer').showModal();
 $('drawer').scrollTop=0;
}
$('editor').onsubmit=e=>{
 e.preventDefault();
 const item={state:$('state').value,minutes:Number($('minutes').value),note:$('note').value.trim()};
 if(isCareer()){
  item.estimate=Number($('estimate').value);
  const steps=readSteps();
  if(Object.keys(steps).length)item.stepProgress=steps;
  item.minutes+=stepMinutes(steps);
  if(!validMinutes(item.minutes)){updateTime();$('minutes').reportValidity();return}
 }
 if(Object.keys(dayDraft).length){
  try{validateDays(dayDraft,item.minutes)}
  catch{notify('請檢查日期與分配分鐘');return}
  item.daily={...dayDraft};
 }
 if(item.state==='通過'&&!item.note){$('note').setCustomValidity('請留下人工驗收證據');$('note').reportValidity();return}
 if(persist({...progress,[current]:item}))$('drawer').close();
};
$('state').onchange=$('note').oninput=$('drawer').onclose=()=>$('note').setCustomValidity('');
$('closeDrawer').onclick=()=>$('drawer').close();
$('drawer').onclick=e=>{if(e.target===$('drawer')&&e.clientX<$('drawer').getBoundingClientRect().left)$('drawer').close()};
document.addEventListener('click',e=>{if(!e.target.closest('details'))$('backup').open=false});
$('saveFile').onclick=()=>{
 const a=document.createElement('a');
 const data=isCareer()?{version:1,path:'career',...snapshot(active)}:{version:1,progress};
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 a.download=(isCareer()?'cloudpath-career-':'cloudpath-')+new Date().toISOString().slice(0,10)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 $('backup').open=false;
};
$('loadFile').onclick=()=>{$('backup').open=false;$('file').click()};
$('file').onchange=async e=>{
 const file=e.target.files[0];
 if(!file)return;
 const target=active;
 try{
  const data=JSON.parse(await file.text());
  if(target!==active){notify('已切換路線，請重新選擇備份');return}
  if(data.version!==1)throw Error();
  if(data.path!==(isCareer()?'career':undefined)){notify('請切換到備份所屬路線再匯入');return}
  const value=isCareer()?readCareer(data):{progress:validate(data.progress,active)};
  if(confirm('以備份取代「'+active.title+'」本機進度？（'+Object.keys(value.progress).length+' 筆）'))persist(value.progress,value.project,true);
 }catch{notify('備份格式錯誤，未變更進度')}
 finally{e.target.value=''}
};
function route(){
 if($('drawer').open)$('drawer').close();
 const market=location.hash==='#market', career=location.hash==='#career';
 selectPath(career?paths.career:paths.cloud);
 $('backupScope').textContent=(career?'AI 求職':'Cloud Support')+' · 僅存於本機';
 $('market').hidden=!market;$('roadmap').hidden=market;
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(market?'#market':career?'#career':'#roadmap')));
 if(market&&!$('market').children.length)window.renderMarket($('market'));
 window.scrollTo(0,0);
}
window.onhashchange=route;
route();

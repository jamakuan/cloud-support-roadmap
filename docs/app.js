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

const {tasks,stages}=window.DATA;
const taskMap=new Map(tasks.map(t=>[t.id,t]));
const states=['未開始','進行中','待驗收','通過','需補強'];
const storageKey='cloud-support-roadmap-v1';
const pageSize=12;
let stage='all', page=1, current, progress={}, timer;
const esc=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function notify(text){
 clearTimeout(timer);
 $('toast').textContent=text;
 $('toast').hidden=false;
 timer=setTimeout(()=>$('toast').hidden=true,3200);
}
function validate(obj){
 if(!obj||Array.isArray(obj)||typeof obj!=='object')throw Error();
 for(const [id,v] of Object.entries(obj)){
  if(!taskMap.has(id)||!states.includes(v.state)||!Number.isInteger(v.minutes)||v.minutes<0||v.minutes>999999||typeof v.note!=='string'||v.note.length>5000||(v.state==='通過'&&!v.note.trim()))throw Error();
 }
 return obj;
}
try{progress=validate(JSON.parse(localStorage.getItem(storageKey)||'{}'))}
catch{notify('無法讀取本機進度，請匯入備份')}
function persist(value){
 progress=value;
 try{localStorage.setItem(storageKey,JSON.stringify(progress));notify('已儲存進度')}
 catch{notify('無法儲存至瀏覽器，請匯出備份')}
 render();
}
for(const s of ['全部狀態',...states])$('status').add(new Option(s,s==='全部狀態'?'':s));
states.forEach(s=>$('state').add(new Option(s,s)));
const statusOf=t=>progress[t.id]?.state||states[0];
function render(){
 const passed=tasks.filter(t=>statusOf(t)==='通過');
 $('count').textContent=$('bar').value=passed.length;
 $('percent').textContent=Number((passed.length*100/tasks.length).toFixed(1))+'%';
 $('spent').textContent=Number((Object.values(progress).reduce((a,v)=>a+v.minutes,0)/60).toFixed(2));
 const next=tasks.find(t=>statusOf(t)==='進行中')||tasks.find(t=>statusOf(t)!=='通過');
 $('next').innerHTML=next?(progress[next.id]?'繼續學習':'開始學習')+'<span>'+next.id+' '+esc(next.topic)+'</span>'+icon('arrow'):'已全部通過';
 $('next').disabled=!next;
 $('next').onclick=()=>openTask(next);
 $('stages').innerHTML=[{id:'all',name:'全部任務',hours:540},...stages].map(s=>{
  const done=s.id==='all'?passed.length:passed.filter(t=>t.stage===s.id).length;
  return '<button data-stage="'+s.id+'" aria-pressed="'+(stage===s.id)+'">'+icon(s.id)+s.name+'<span>'+done+' / '+s.hours+'</span></button>';
 }).join('');
 renderRows();
}
function renderRows(){
 const q=$('query').value.trim().toLowerCase(),status=$('status').value;
 const list=tasks.filter(t=>(stage==='all'||stage===t.stage)&&(!status||statusOf(t)===status)&&
  (!q||[t.id,t.topic,t.goal,t.action,t.proof,stages.find(s=>s.id===t.stage).name].join(' ').toLowerCase().includes(q)));
 const pages=Math.max(1,Math.ceil(list.length/pageSize));
 page=Math.min(page,pages);
 const start=(page-1)*pageSize;
 $('results').textContent=list.length;
 $('empty').hidden=!!list.length;
 $('rows').innerHTML=list.slice(start,start+pageSize).map(t=>
  '<tr data-id="'+t.id+'"><td>'+t.id+'</td><td><button>'+esc(t.topic)+'</button></td><td title="'+esc(t.action)+'">'+esc(t.action)+'</td><td><span class="badge b'+states.indexOf(statusOf(t))+'">'+statusOf(t)+'</span></td><td>'+icon('right')+'</td></tr>').join('');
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
function openTask(t){
 current=t.id;
 $('taskCode').textContent=t.id+'  /  '+stages.find(s=>s.id===t.stage).name+'  ·  預估 1 小時';
 $('taskName').textContent=t.topic;
 $('detail').innerHTML='<h3>學習目標</h3>'+esc(t.goal)+'<h3>最低實作</h3>'+esc(t.action)+'<h3>驗收標準</h3>'+esc(t.proof)+'<h3>核心參考</h3>'+
 t.refs.map(r=>'<a target="_blank" rel="noopener" href="'+esc(r.url)+'">'+esc(r.label)+' ↗</a>').join('')+'<h3>延伸閱讀</h3>'+esc(t.reading);
 $('state').value=statusOf(t);
 $('minutes').value=progress[t.id]?.minutes??0;
 $('note').value=progress[t.id]?.note||'';
 $('drawer').showModal();
 $('drawer').scrollTop=0;
}
$('editor').onsubmit=e=>{
 e.preventDefault();
 const item={state:$('state').value,minutes:Number($('minutes').value),note:$('note').value.trim()};
 if(item.state==='通過'&&!item.note){$('note').setCustomValidity('請留下人工驗收證據');$('note').reportValidity();return}
 $('drawer').close();
 persist({...progress,[current]:item});
};
$('state').onchange=$('note').oninput=$('drawer').onclose=()=>$('note').setCustomValidity('');
$('closeDrawer').onclick=()=>$('drawer').close();
$('drawer').onclick=e=>{if(e.target===$('drawer')&&e.clientX<$('drawer').getBoundingClientRect().left)$('drawer').close()};
document.addEventListener('click',e=>{if(!e.target.closest('details'))$('backup').open=false});
$('saveFile').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,progress},null,2)],{type:'application/json'}));
 a.download='cloudpath-'+new Date().toISOString().slice(0,10)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 $('backup').open=false;
};
$('loadFile').onclick=()=>{$('backup').open=false;$('file').click()};
$('file').onchange=async e=>{
 const file=e.target.files[0];
 if(!file)return;
 try{
  const data=JSON.parse(await file.text());
  if(data.version!==1)throw Error();
  const value=validate(data.progress);
  if(confirm('以備份取代本機進度？（'+Object.keys(value).length+' 筆）'))persist(value);
 }catch{notify('備份格式錯誤，未變更進度')}
 e.target.value='';
};
function route(){
 const market=location.hash==='#market';
 $('market').hidden=!market;$('roadmap').hidden=market;
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(market?'#market':'#roadmap')));
 if(market&&!$('market').children.length)window.renderMarket($('market'));
 window.scrollTo(0,0);
}
window.onhashchange=route;
render();route();

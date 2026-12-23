import {calculateSaju, todayKST} from './saju.js';
import {castReading, readingFromLines, hexagrams} from './iching.js';
import {lunarMonthDays, lunarToSolar} from './lunar.js';

const id = key => document.getElementById(key);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = number => String(number).padStart(2,'0');
const shapes = {
  book:'<path d="M3 5c3.2-1.1 6-.8 9 1.2 3-2 5.8-2.3 9-1.2v14c-3.2-1.2-6.2-.7-9 1-2.8-1.7-5.8-2.2-9-1z"/><path d="M12 6.4v13"/>',
  bookmark:'<path d="M6 4.5c0-.8.7-1.5 1.5-1.5h9c.8 0 1.5.7 1.5 1.5V21l-6-4-6 4z"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 4"/><path d="M12 17h.01"/>',
  scroll:'<path d="M6 20h11a3 3 0 0 0 3-3v-1h-4V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2h4V5a2 2 0 0 0-2-2m2 4v10a3 3 0 0 1-2 3m10-4v1a3 3 0 0 0 2 3"/><path d="M10.5 8.3h3m-3 3.3h3"/>',
  sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  casting:'<path d="M3 6h7m4 0h7M3 12h18M3 18h7m4 0h7" stroke-width="2.3"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+shapes[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML=icon(el.dataset.icon));

function chart(bits) {
  return '<div class="hex" aria-hidden="true">'+[...bits].reverse().map(b => b ? '<span class="hex-line"><b></b></span>' : '<span class="hex-line yin"><b></b><b></b></span>').join('')+'</div>';
}
function drawDaily() {
  const today=todayKST();
  const dayNumber=Date.parse(today+'T00:00:00Z')/86400000;
  const gua=hexagrams[dayNumber%64];
  id('daily-date').textContent=today.replaceAll('-','.');
  id('daily-date').dateTime=today;
  id('daily-card').innerHTML='<div class="daily-center"><div class="medallion">'+chart(gua.bits)+'</div><div class="seq">제'+gua.number+'괘</div><h3 class="daily-name">'+gua.name+'<small>'+gua.hanja+'</small></h3><p class="daily-key">'+gua.keyword+'</p></div><p class="daily-fragment">'+gua.advice+'</p>';
}
drawDaily();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)drawDaily()});
for(const name of ['guide-top','guide-side','guide-foot']) id(name).onclick=()=>id('guide').showModal();
id('close-guide').onclick=()=>id('guide').close();
id('guide').addEventListener('click',e=>{if(e.target===id('guide'))id('guide').close()});

const year=id('by'),month=id('bm'),day=id('bd'),hour=id('bh'),minute=id('bmin');
function options(select,items,unit,placeholder,format=String){
  const previous=select.value;
  select.replaceChildren(new Option(placeholder,''));
  items.forEach(n=>select.add(new Option(format(n)+unit,String(n))));
  if([...select.options].some(x=>x.value===previous))select.value=previous;
}
const range=(start,count,step=1)=>Array.from({length:count},(_,i)=>start+step*i);
const topYear=Number(todayKST().slice(0,4));
options(year,range(topYear,topYear-1899,-1),'년','연도');
options(month,range(1,12),'월','월');
options(hour,range(0,24),'시','시',pad);
options(minute,range(0,60),'분','분',pad);
let isLunar=false;
function updateDate(){
  const y=Number(year.value),m=Number(month.value);
  const possibleLeap=isLunar && y>0 && m>0 && lunarMonthDays(y,m,true)>0;
  id('leap-label').hidden=!possibleLeap;
  if(!possibleLeap)id('leap').checked=false;
  const lastDay=y&&m?(isLunar?lunarMonthDays(y,m,id('leap').checked):new Date(Date.UTC(y,m,0)).getUTCDate()):(isLunar?30:31);
  options(day,range(1,lastDay),'일','일');
  const show=isLunar && !!(y&&m&&day.value);
  id('conversion').hidden=!show;
  if(show)id('conversion').textContent='양력 '+prettyDate(lunarToSolar(y,m,Number(day.value),id('leap').checked));
}
function setCalendar(lunar){
  isLunar=lunar;
  id('solar').setAttribute('aria-pressed',String(!lunar));
  id('lunar').setAttribute('aria-pressed',String(lunar));
  updateDate();
}
id('solar').onclick=()=>setCalendar(false);
id('lunar').onclick=()=>setCalendar(true);
for(const input of [year,month,day,id('leap')])input.addEventListener('change',updateDate);
updateDate();
function toggleTime(){
  const unknown=id('unknown-time').checked;
  hour.disabled=minute.disabled=unknown;
  hour.required=minute.required=!unknown;
  if(!unknown&&!minute.value)minute.value='0';
}
id('unknown-time').onchange=toggleTime;
const examples={work:'지금 하는 일에서 다음 단계로 가려면 무엇을 준비할까요?',people:'가까운 사람과의 관계에서 내가 먼저 살펴볼 것은 무엇일까요?',start:'새로운 일을 시작하기 전에 어떤 점을 돌아보면 좋을까요?'};
function count(){id('counter').textContent=id('question').value.length+' / 240'}
id('question').addEventListener('input',count);
document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{
  id('question').value=examples[b.dataset.example];count();id('question').focus();
});
function prettyDate(iso){
  const [y,m,d]=iso.split('-').map(Number);return y+'년 '+m+'월 '+d+'일';
}
function showError(message){id('error').textContent=message;id('error').hidden=false}
id('reading-form').addEventListener('input',()=>id('error').hidden=true);

const memory=new Map(),storeKey='gyeoldam.readings.v1';
function readStored(){
  const values=JSON.parse(localStorage.getItem(storeKey)||'[]');
  if(!Array.isArray(values))throw new Error('보관 형식을 확인해 주세요.');
  return values;
}
function loadJournal(){try{return {records:readStored(),problem:false}}catch{return {records:[],problem:true}}}
function recordKey(){return crypto.randomUUID?.() ?? Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
id('reading-form').addEventListener('submit',event=>{
  event.preventDefault();id('error').hidden=true;
  const question=id('question').value.trim();
  if(!question){showError('마음에 담은 질문을 한 문장 적어 주세요.');id('question').focus();return}
  try{
    const birthInput=[year.value,pad(month.value),pad(day.value)].join('-');
    const leap=isLunar && id('leap').checked;
    const date=isLunar?lunarToSolar(Number(year.value),Number(month.value),Number(day.value),leap):birthInput;
    const time=id('unknown-time').checked?null:pad(hour.value)+':'+pad(minute.value);
    calculateSaju(date,time);
    const record={id:recordKey(),created:new Date().toISOString(),date,time,birthInput,lunar:isLunar,leap,question,lines:castReading().lines};
    memory.set(record.id,record);location.hash='result/'+record.id;
  }catch(error){showError(error.message)}
});

const colors={목:'#568064',화:'#b65e46',토:'#a78a49',금:'#7b8185',수:'#48748b'};
const elements={목:'성장',화:'표현',토:'돌봄',금:'분별',수:'관찰'};
const reflections={
  '하늘':{목:'이번 일을 오래 키우려면 첫걸음을 어느 방향으로 내디딜까요?',화:'먼저 뜻을 밝힌다면 누구에게 어떤 말로 시작할까요?',토:'내가 앞장서도 주변이 안심할 수 있도록 무엇을 마련할까요?',금:'직접 시작할 일과 남겨 둘 일을 어떤 기준으로 가를까요?',수:'움직이기 전 한 번 더 관찰하고 싶은 흐름은 무엇인가요?'},
  '못':{목:'서로의 성장을 돕는 대화를 어디서 시작할까요?',화:'먼저 꺼내면 대화가 편해질 말은 무엇인가요?',토:'상대가 마음을 놓고 말하도록 어떤 자리를 마련할까요?',금:'내 뜻을 분명히 전하면서도 상대의 말을 들을 여지는 어디에 둘까요?',수:'상대의 말 사이에서 더 귀 기울이고 싶은 부분은 무엇인가요?'},
  '불':{목:'앞으로 키울 일 가운데 지금 가장 또렷하게 보이는 것은 무엇인가요?',화:'밝혀야 할 내 뜻을 한 문장으로 말한다면 무엇인가요?',토:'지금 드러난 문제를 보살피기 위해 무엇을 먼저 챙길까요?',금:'지금 보이는 것 가운데 판단의 근거로 삼을 사실은 무엇인가요?',수:'겉으로 잘 보이는 장면 뒤에 더 알아볼 사정이 있나요?'},
  '우레':{목:'상황이 달라져도 이어 가고 싶은 작은 성장은 무엇인가요?',화:'갑자기 달라진 상황에서 내 마음을 어떻게 전할까요?',토:'변화가 왔을 때 생활을 받쳐 줄 익숙한 습관은 무엇인가요?',금:'갑작스러운 일 앞에서 먼저 확인할 기준 한 가지는 무엇인가요?',수:'바로 반응하기 전에 어떤 변화를 한 번 더 살펴볼까요?'},
  '바람':{목:'자라나는 가지처럼 조금씩 방향을 바꿔 볼 곳은 어디인가요?',화:'내 뜻이 부드럽게 전해지려면 어떤 표현을 골라야 할까요?',토:'꾸준히 보살피면 서서히 달라질 일은 무엇인가요?',금:'방식을 유연하게 바꾸면서도 지키고 싶은 기준은 무엇인가요?',수:'작은 신호가 반복되는 곳에서 어떤 흐름을 읽을 수 있나요?'},
  '물':{목:'길이 굽어져도 다음 걸음을 이어 갈 여지는 어디에 있나요?',화:'앞이 또렷하지 않을 때 누구와 상황을 말로 정리할까요?',토:'흐름이 불확실해도 발을 디딜 수 있는 자리는 어디인가요?',금:'상황을 건너가기 전에 확인해야 할 조건을 무엇으로 정할까요?',수:'흐름을 잠시 따라가 본 뒤 결정해도 되는 일은 무엇인가요?'},
  '산':{목:'한 번 멈추어 뿌리를 돌봐야 할 일은 무엇인가요?',화:'말을 꺼내기 전 잠시 멈추면 어떤 마음이 보이나요?',토:'지금 멈춰 서서 돌보고 싶은 일상의 기반은 무엇인가요?',금:'여기까지라고 정할 경계는 어디인가요?',수:'한 걸음 물러나 관찰하면 무엇이 더 잘 보일까요?'},
  '땅':{목:'내가 키우려는 일이 뿌리내리려면 어떤 조건이 필요한가요?',화:'내 뜻을 나누기 전에 누구의 이야기를 먼저 들을까요?',토:'지금 품을 수 있는 몫과 도움을 청할 몫을 어떻게 나눌까요?',금:'여러 의견을 받아들인 뒤 어떤 기준으로 정리할까요?',수:'아직 드러나지 않은 필요를 어떤 질문으로 알아볼까요?'}
};
function guaBox(label,g){
  return '<div class="gua">'+chart(g.bits)+'<div><small>'+label+' · 제'+g.number+'괘</small><strong>'+g.name+' <small style="display:inline">'+g.hanja+'</small></strong><span>'+g.keyword+'</span></div></div>';
}
function birthSummary(r){
  const parts=[prettyDate(r.birthInput||r.date)+' '+(r.lunar?(r.leap?'음력 윤달':'음력 평달'):'양력'),r.time||'출생 시간 모름'];
  if(r.lunar)parts.push('양력 '+prettyDate(r.date));
  return parts.join(' · ');
}
function showResult(record){
  const s=calculateSaju(record.date,record.time), r=readingFromLines(record.lines),dm=s.dayMaster;
  const saved=loadJournal().records.some(v=>v.id===record.id);
  const stems=s.pillars.map((p,i)=>p?'<div class="pillar '+(i===2?'master':'')+'"><label>'+p.label+'</label><b>'+p.han+'</b><span>'+p.ko+'</span></div>':'<div class="pillar"><label>시주</label><b>―</b><small>시간 미상</small></div>').join('');
  const parts=Object.entries(s.counts).map(([e,n])=>'<span><i style="background:'+colors[e]+'"></i>'+e+' '+n+'</span>').join('');
  const dayName=dm.ko+dm.element;
  id('result-view').innerHTML='<div class="page-heading"><div><h1>나의 통합 풀이</h1><p>'+esc(birthSummary(record))+'</p></div><a class="backlink" href="#read">입력 화면으로</a></div>'+
  '<section class="result-hero"><p class="over">마음에 담은 질문</p><h2>'+esc(record.question)+'</h2><p>일간 '+dayName+' · 본괘 '+r.primary.name+' · '+r.primary.keyword+'</p></section>'+
  '<section class="panel combo"><h2>명리와 주역, 함께 읽기</h2><p>'+dayName+'의 상징은 ‘'+dm.image+'’입니다. 본괘 '+r.primary.name+'의 주제인 ‘'+r.primary.keyword+'’에 일간의 관점인 ‘'+elements[dm.element]+'’을 겹쳐 보세요.</p><p class="focus-q">'+reflections[r.primary.upper][dm.element]+'</p></section>'+
  '<section class="panel"><h2>나의 사주</h2>'+s.warnings.map(w=>'<p class="boundary">'+w+'</p>').join('')+'<div class="pillars">'+stems+'</div><h3>일간 '+dayName+' · '+dm.image+'</h3><p class="saju-note">'+dm.meaning+'</p><div class="elements">'+parts+'</div><p class="subdued">천간과 지지에 나타난 오행 '+s.total+'글자를 셌습니다.</p></section>'+
  '<section class="panel gua-info"><h2>질문으로 뽑은 괘</h2><div class="gua-grid">'+guaBox('본괘',r.primary)+(r.moving.length?guaBox('지괘',r.changed):'')+'</div><p><b>본괘 풀이</b> '+r.primary.advice+'</p>'+(r.moving.length?'<p><b>변효</b> 아래에서 '+r.moving.map(n=>n+'효').join('·')+'가 변합니다. 지괘는 ‘'+r.changed.name+'’입니다.</p><p><b>지괘 풀이</b> '+r.changed.advice+'</p>':'<p><b>변효 없음</b> 여섯 효가 그대로여서 이번에는 본괘의 주제에 머물러 읽습니다.</p>')+'</section>'+
  '<div class="actions"><button id="save-reading" class="primary" '+(saved?'disabled':'')+'>'+icon(saved?'check':'bookmark')+(saved?'기록 저장됨':'기록 저장')+'</button><a class="secondary" href="#journal">나의 기록 보기</a></div><p id="save-state" class="save-state" role="status"></p>';
  id('save-reading').onclick=()=>{
    try{
      const records=readStored();if(!records.some(v=>v.id===record.id)){records.unshift(record);localStorage.setItem(storeKey,JSON.stringify(records))}
      id('save-reading').disabled=true;id('save-reading').innerHTML=icon('check')+'기록 저장됨';id('save-state').textContent='이 브라우저의 나의 기록에 저장했습니다.';
    }catch{id('save-state').textContent='이 브라우저에 기록을 저장할 수 없습니다. 저장 공간과 브라우저 설정을 확인해 주세요.'}
  };
}
function showJournal(){
  const {records,problem}=loadJournal();
  const rows=records.map(v=>'<div class="history-row"><a class="history-open" href="#result/'+encodeURIComponent(v.id)+'"><span>'+esc(new Date(Date.parse(v.created)+9*3600000).toISOString().slice(0,10))+' · '+esc(readingFromLines(v.lines).primary.name)+'</span><b>'+esc(v.question)+'</b></a><button class="danger" data-remove="'+esc(v.id)+'">삭제</button></div>').join('');
  id('journal-view').innerHTML='<div class="page-heading"><div><h1>나의 기록</h1><p>이 브라우저에 저장한 질문과 풀이를 다시 읽어 보세요.</p></div><a class="secondary" href="#read">통합 풀이 하기</a></div><div class="panel history-list">'+(rows||'<div class="empty">'+icon('bookmark')+'<h2>'+(problem?'기록을 읽을 수 없어요':'아직 저장한 풀이가 없어요')+'</h2><p>'+(problem?'브라우저의 저장 공간 설정을 확인해 주세요.':'풀이 결과에서 ‘기록 저장’을 누르면 이곳에 모입니다.')+'</p><a class="primary" href="#read">나의 통합 풀이 시작</a></div>')+'</div><p id="journal-status" role="status"></p>';
  id('journal-view').querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
    if(b.dataset.armed!=='1'){
      id('journal-view').querySelectorAll('[data-remove]').forEach(other=>{if(other!==b){other.dataset.armed='';other.textContent='삭제'}});
      b.dataset.armed='1';b.textContent='정말 삭제';id('journal-status').textContent='한 번 더 누르면 이 풀이를 기록에서 삭제합니다.';
      return;
    }
    try{const key=b.dataset.remove;localStorage.setItem(storeKey,JSON.stringify(readStored().filter(v=>v.id!==key)));memory.delete(key);showJournal();id('journal-status').textContent='기록을 삭제했습니다.'}
    catch{id('journal-status').textContent='기록을 삭제할 수 없습니다. 브라우저 설정을 확인해 주세요.'}
  });
}
function route(moveFocus=false){
  const hash=location.hash.slice(1);
  let view='reading';
  if(hash==='journal'){showJournal();view='journal'}
  else if(hash.startsWith('result/')){
    const key=hash.slice(7),record=memory.get(key)||loadJournal().records.find(v=>v.id===key);
    if(record){showResult(record);view='result'}
    else {location.replace('#read');id('announce').textContent='저장하지 않은 풀이는 새로고침하면 초기화됩니다.';return}
  }
  for(const name of ['reading','journal','result'])id(name+'-view').hidden=(name!==view);
  for(const [name,on] of [['read',view!=='journal'],['journal',view==='journal']]){
    if(on)id('nav-'+name).setAttribute('aria-current','page');else id('nav-'+name).removeAttribute('aria-current');
  }
  document.title=({reading:'운명선생 · 명리와 주역',journal:'나의 기록 · 운명선생',result:'나의 통합 풀이 · 운명선생'})[view];
  if(moveFocus){window.scrollTo(0,0);id('content').focus({preventScroll:true})}
}
window.addEventListener('hashchange',()=>route(true));
window.addEventListener('storage',e=>{if(e.key===storeKey && (location.hash==='#journal'||location.hash.startsWith('#result/')))route()});
route();

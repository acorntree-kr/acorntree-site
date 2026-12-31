import {calculateSaju, todayKST, analyzeSaju, dayFortune, ELEMENTS} from './saju.js';
import {castReading, readingFromLines, hexagrams} from './iching.js';
import {lunarMonthDays, lunarToSolar} from './lunar.js';
import {DAY_MASTER_DETAIL, buildSajuSections, buildIChingReading, yongsinReason, dayGuidance, TIERS, PURPOSE_LABELS} from './insight.js';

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
  check:'<path d="m4 12 5 5L20 6"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>'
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
function fillOptions(select,items,unit,placeholder,format=String){
  const previous=select.value;
  select.replaceChildren(new Option(placeholder,''));
  items.forEach(n=>select.add(new Option(format(n)+unit,String(n))));
  if([...select.options].some(x=>x.value===previous))select.value=previous;
}
function options(select,items,unit,placeholder,format=String){fillOptions(select,items,unit,placeholder,format)}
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

const memory=new Map(),storeKey='gyeoldam.readings.v1',profileKey='gyeoldam.profile.v1';
function readStored(){
  const values=JSON.parse(localStorage.getItem(storeKey)||'[]');
  if(!Array.isArray(values))throw new Error('보관 형식을 확인해 주세요.');
  return values;
}
function loadJournal(){try{return {records:readStored(),problem:false}}catch{return {records:[],problem:true}}}
function recordKey(){return crypto.randomUUID?.() ?? Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
function saveProfile(profile){try{localStorage.setItem(profileKey,JSON.stringify(profile))}catch{}}
function loadProfile(){
  try{
    const value=JSON.parse(localStorage.getItem(profileKey)||'null');
    if(value && typeof value.date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value.date))return value;
  }catch{}
  const latest=loadJournal().records[0];
  if(latest)return profileFromRecord(latest);
  return null;
}
function profileFromRecord(record){
  return {date:record.date,time:record.time??null,birthInput:record.birthInput||record.date,lunar:!!record.lunar,leap:!!record.leap};
}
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
    saveProfile({date,time,birthInput,lunar:isLunar,leap});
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

function pillarCard(analysis,i){
  const p=analysis.saju.pillars[i], info=analysis.pillarInfo[i];
  if(!p)return '<div class="pillar"><label>시주</label><b>―</b><small>시간 미상</small></div>';
  return '<div class="pillar '+(i===2?'master':'')+'"><label>'+p.label+'</label><b>'+p.han+'</b><span>'+p.ko+'</span>'+
    '<div class="pgods"><em>'+info.stemGod+'</em><em>'+info.branchGod+'</em></div>'+
    '<small class="pstage">'+info.stage+'</small></div>';
}
function elementBars(analysis){
  const counts=analysis.elementCounts;
  const max=Math.max(1,...Object.values(counts));
  const yong=analysis.yongsin.element, hee=analysis.yongsin.heesin;
  const rows=ELEMENTS.map(e=>{
    const n=counts[e], pct=Math.round(n/max*100);
    const tag=e===yong?'<span class="eb-tag yong">보완</span>':e===hee?'<span class="eb-tag hee">희신</span>':'<span></span>';
    return '<div class="elem-bar'+(e===yong?' is-yong':'')+'"><span class="eb-name">'+e+'</span><span class="eb-track"><i style="width:'+Math.max(5,pct)+'%;background:'+colors[e]+'"></i></span><span class="eb-count">'+n+'</span>'+tag+'</div>';
  }).join('');
  return '<div class="elem-bars">'+rows+'</div>';
}
function relationChips(analysis){
  if(!analysis.relations.length)return '<p class="subdued">사주 안에 두드러진 합·충 관계는 없습니다.</p>';
  const goodTypes=['육합','삼합','천간합'];
  return '<ul class="rel-chips">'+analysis.relations.map(r=>'<li class="rel '+(goodTypes.includes(r.type)?'good':'caution')+'"><b>'+esc(r.label)+'</b><span>'+esc(r.text)+'</span></li>').join('')+'</ul>';
}

function showResult(record){
  const a=analyzeSaju(record.date,record.time), s=a.saju;
  const r=readingFromLines(record.lines),dm=s.dayMaster;
  const detail=DAY_MASTER_DETAIL[a.dayStemIdx];
  const ic=buildIChingReading(r,a);
  const sections=buildSajuSections(a);
  const saved=loadJournal().records.some(v=>v.id===record.id);
  const dayName=dm.ko+dm.element;
  const counts=a.elementCounts;
  const insText=a.insufficient.length?a.insufficient.map(e=>e+'('+counts[e]+')').join(' · '):'없음';
  const exText=a.excessive.length?a.excessive.map(e=>e+'('+counts[e]+')').join(' · '):'없음';
  const parts=Object.entries(counts).map(([e,n])=>'<span><i style="background:'+colors[e]+'"></i>'+e+' '+n+'</span>').join('');
  const pillarHtml=[0,1,2,3].map(i=>pillarCard(a,i)).join('');
  const hiddenHtml=a.pillarsBasic.map((p,i)=>p?'<li><b>'+p.slot+' '+p.ko.slice(1)+'</b> '+a.pillarInfo[i].hidden.map(h=>h.ko+'('+h.god+')').join(' · ')+'</li>':'').join('');
  const nobleHtml=a.noble.length?'<p class="noble-line"><b>천을귀인</b> '+a.noble.map(n=>n.slot+' '+n.ko+'('+n.han+')').join(', ')+'</p>':'<p class="noble-line none"><b>천을귀인</b> 이 사주에는 천을귀인 자리가 드러나 있지 않습니다.</p>';
  const yearsHtml=sections.years.map(y=>'<div class="year-block"><h4>'+esc(y.title)+'</h4><p>'+esc(y.text)+'</p></div>').join('');
  const linesHtml=ic.lines.length?'<ul class="line-notes">'+ic.lines.map(l=>'<li><b>'+l.name+'</b> '+esc(l.text)+'</li>').join('')+'</ul>':'';

  id('result-view').innerHTML=
  '<div class="page-heading"><div><h1>나의 통합 풀이</h1><p>'+esc(birthSummary(record))+'</p></div><a class="backlink" href="#read">입력 화면으로</a></div>'+
  '<section class="result-hero"><p class="over">마음에 담은 질문</p><h2>'+esc(record.question)+'</h2><p>일간 '+dayName+' · 본괘 '+r.primary.name+' · '+r.primary.keyword+'</p></section>'+
  '<section class="panel combo"><h2>명리와 주역, 함께 읽기</h2><p>'+dayName+'의 상징은 ‘'+dm.image+'’입니다. 본괘 '+r.primary.name+'의 주제인 ‘'+r.primary.keyword+'’에 일간의 관점인 ‘'+elements[dm.element]+'’을 겹쳐 보세요.</p><p>'+esc(ic.lens)+'</p><p class="focus-q">'+reflections[r.primary.upper][dm.element]+'</p></section>'+

  '<section class="panel saju-core"><h2>나의 사주</h2>'+s.warnings.map(w=>'<p class="boundary">'+esc(w)+'</p>').join('')+
  '<div class="pillars">'+pillarHtml+'</div><p class="pillar-legend">각 칸 아래: 천간 십신 · 지지 십신 / 12운성</p>'+
  '<details class="hidden-details"><summary>지장간 간단 보기</summary><ul>'+hiddenHtml+'</ul></details>'+
  '<h3 class="dm-title">일간 '+esc(detail.title)+'</h3><p class="saju-note">'+esc(detail.text)+'</p>'+
  '<h3 class="sub-h">오행 균형</h3>'+elementBars(a)+
  '<div class="elements">'+parts+'</div><p class="subdued">천간과 지지에 나타난 오행 '+s.total+'글자를 셌습니다. 적은 오행: '+esc(insText)+' · 많은 오행: '+esc(exText)+'</p>'+
  '<div class="strength-box"><div class="sb-head"><span>신강 · 신약 간이 판정</span><b>'+a.strength.level+'</b></div>'+
  '<p>월령 '+(a.strength.monthFed?'득령':'실령')+' · 비겁·인성 '+a.strength.supportCount+'자리 / 식상·재성·관성 '+a.strength.otherCount+'자리 → 간이 '+a.strength.ratio+'% 기준으로 ‘'+a.strength.level+'’으로 봅니다.</p>'+
  '<p>보완 오행(용신 참고) <b>'+a.yongsin.element+'</b> · 희신 참고 <b>'+a.yongsin.heesin+'</b></p><p>'+esc(yongsinReason(a))+'</p></div>'+
  '<h3 class="sub-h">사주 안의 합 · 충</h3>'+relationChips(a)+nobleHtml+
  '</section>'+

  '<section class="panel fortune"><h2>5대 영역 풀이</h2><div class="fortune-grid">'+
  '<article class="fortune-card"><h3>성격·기질</h3><p>'+esc(sections.personality)+'</p></article>'+
  '<article class="fortune-card"><h3>일·사업·재물</h3><p>'+esc(sections.work)+'</p></article>'+
  '<article class="fortune-card"><h3>인간관계·인연</h3><p>'+esc(sections.people)+'</p></article>'+
  '<article class="fortune-card"><h3>컨디션·휴식</h3><p>'+esc(sections.health)+'</p></article>'+
  '<article class="fortune-card wide"><h3>2026~2027 세운 흐름</h3>'+yearsHtml+'</article>'+
  '</div></section>'+

  '<section class="panel gua-info"><h2>질문으로 뽑은 주역 괘</h2><div class="gua-grid">'+guaBox('본괘',r.primary)+(r.moving.length?guaBox('지괘',r.changed):'')+'</div>'+
  '<div class="iching-flow">'+
  '<div class="flow-block"><h3>지금의 형세</h3><p>'+esc(ic.situation)+'</p></div>'+
  '<div class="flow-block caution"><h3>유의할 점</h3><p>'+esc(ic.caution)+'</p></div>'+
  '<div class="flow-block next"><h3>다음 한 걸음</h3><p>'+esc(ic.next)+'</p></div>'+
  '</div>'+linesHtml+'</section>'+

  '<section class="cal-cta"><a class="primary cal-cta-btn" href="#calendar" id="open-calendar">'+icon('calendar')+'내 좋은 날 · 나쁜 날 보기</a>'+
  '<p>이 생년월일을 기준으로 매일의 일진을 내 사주와 비교해 ‘좋은 날 · 무난한 날 · 조심할 날’을 달력으로 보여 드립니다.</p></section>'+

  '<div class="actions"><button id="save-reading" class="primary" '+(saved?'disabled':'')+'>'+icon(saved?'check':'bookmark')+(saved?'기록 저장됨':'기록 저장')+'</button><a class="secondary" href="#journal">나의 기록 보기</a></div><p id="save-state" class="save-state" role="status"></p>';

  id('open-calendar').onclick=()=>{saveProfile(profileFromRecord(record))};
  id('save-reading').onclick=()=>{
    try{
      const records=readStored();if(!records.some(v=>v.id===record.id)){records.unshift(record);localStorage.setItem(storeKey,JSON.stringify(records))}
      id('save-reading').disabled=true;id('save-reading').innerHTML=icon('check')+'기록 저장됨';id('save-state').textContent='이 브라우저의 나의 기록에 저장했습니다.';
    }catch{id('save-state').textContent='이 브라우저에 기록을 저장할 수 없습니다. 저장 공간과 브라우저 설정을 확인해 주세요.'}
  };
}

// ---------- 좋은 날 · 나쁜 날 달력 ----------
const cal={ready:false,birth:null,analysis:null,y:0,m:0,selected:null,purpose:'all',lunar:false};
const PURPOSE_THRESHOLD=70;

function buildCalendarView(){
  const now=todayKST().split('-').map(Number);
  cal.y=now[0];cal.m=now[1];
  id('calendar-view').innerHTML=
  '<div class="page-heading"><div><h1>좋은 날 · 나쁜 날</h1><p>내 사주와 그날의 일진을 비교해 달마다 좋은 날과 조심할 날을 골라 드립니다.</p></div><a class="backlink" href="#read">통합 풀이로</a></div>'+
  '<section class="panel cal-profile">'+
  '<div class="cal-profile-head"><h2>내 사주 기준</h2><p>태어난 날을 알려주면 그날그날의 일진을 내 일간·일주와 비교합니다. 입력은 이 기기에만 저장돼요.</p></div>'+
  '<div class="field-top"><span class="flabel" aria-hidden="true">생년월일</span><div class="seg" role="group" aria-label="달력 종류"><button type="button" id="c-solar" aria-pressed="true">양력</button><button type="button" id="c-lunar" aria-pressed="false">음력</button></div></div>'+
  '<div class="date-fields"><select id="c-year" aria-label="태어난 연도"><option value="">연도</option></select><select id="c-month" aria-label="태어난 월"><option value="">월</option></select><select id="c-day" aria-label="태어난 일"><option value="">일</option></select></div>'+
  '<label id="c-leap-label" class="check leap" hidden><input id="c-leap" type="checkbox">윤달이에요</label><p id="c-conversion" class="small-note" aria-live="polite" hidden></p>'+
  '<div class="cal-time-row"><div class="time-fields"><select id="c-hour" aria-label="출생 시" disabled><option value="">시</option></select><select id="c-min" aria-label="출생 분" disabled><option value="">분</option></select></div><label class="check"><input id="c-unknown" type="checkbox" checked>시간 모름</label></div>'+
  '<p id="c-result" class="cal-saju-line" aria-live="polite"></p>'+
  '</section>'+
  '<section class="panel cal-main">'+
  '<div class="cal-top"><button type="button" class="cal-nav" id="cal-prev" aria-label="이전 달">◀ 이전 달</button><div class="cal-month" id="cal-month" aria-live="polite"></div><button type="button" class="cal-nav" id="cal-next" aria-label="다음 달">다음 달 ▶</button></div>'+
  '<div class="cal-tools"><button type="button" class="cal-today-btn" id="cal-today">오늘로</button></div>'+
  '<div id="cal-summary" class="cal-summary"></div>'+
  '<div class="cal-filters" id="cal-filters" role="group" aria-label="활동별로 보기"></div>'+
  '<div class="cal-week" aria-hidden="true"><span class="dow-0">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="dow-6">토</span></div>'+
  '<div id="cal-grid" class="cal-grid" role="group" aria-label="월별 달력"></div>'+
  '<p id="cal-filter-note" class="cal-filter-note" aria-live="polite"></p>'+
  '<p class="cal-legend"><span class="lg good">●</span> 좋은 날 <span class="lg neutral">●</span> 무난한 날 <span class="lg caution">●</span> 조심할 날 · 날짜를 누르면 자세한 이유를 볼 수 있어요.</p>'+
  '</section>'+
  '<section class="panel cal-detail" id="cal-detail" aria-live="polite"></section>'+
  '<p class="cal-note">전통 명리학의 일진·합충 규칙을 간이 점수로 계산한 참고용 달력입니다. 미래의 단정이나 의학·법률·투자 조언이 아니며, 중요한 일정은 다른 조건과 함께 살펴보세요.</p>';

  const cYear=id('c-year'),cMonth=id('c-month'),cDay=id('c-day'),cHour=id('c-hour'),cMin=id('c-min');
  fillOptions(cYear,range(topYear,topYear-1899,-1),'년','연도');
  fillOptions(cMonth,range(1,12),'월','월');
  fillOptions(cHour,range(0,24),'시','시',pad);
  fillOptions(cMin,range(0,60),'분','분',pad);

  id('c-solar').onclick=()=>{cal.lunar=false;setCalSeg();cUpdateDate();commitCalendarBirth()};
  id('c-lunar').onclick=()=>{cal.lunar=true;setCalSeg();cUpdateDate();commitCalendarBirth()};
  for(const input of [cYear,cMonth,cDay,id('c-leap')])input.addEventListener('change',()=>{cUpdateDate();commitCalendarBirth()});
  id('c-unknown').onchange=toggleCalTime;
  for(const input of [cHour,cMin])input.addEventListener('change',commitCalendarBirth);
  id('cal-prev').onclick=()=>shiftMonth(-1);
  id('cal-next').onclick=()=>shiftMonth(1);
  id('cal-today').onclick=jumpToday;
  cal.ready=true;
}
function setCalSeg(){
  id('c-solar').setAttribute('aria-pressed',String(!cal.lunar));
  id('c-lunar').setAttribute('aria-pressed',String(cal.lunar));
}
function cUpdateDate(){
  const cYear=id('c-year'),cMonth=id('c-month'),cDay=id('c-day');
  const y=Number(cYear.value),m=Number(cMonth.value);
  const possibleLeap=cal.lunar && y>0 && m>0 && lunarMonthDays(y,m,true)>0;
  id('c-leap-label').hidden=!possibleLeap;
  if(!possibleLeap)id('c-leap').checked=false;
  const lastDay=y&&m?(cal.lunar?lunarMonthDays(y,m,id('c-leap').checked):new Date(Date.UTC(y,m,0)).getUTCDate()):(cal.lunar?30:31);
  const prevDay=cDay.value;
  fillOptions(cDay,range(1,lastDay),'일','일');
  if(prevDay && Number(prevDay)<=lastDay && [...cDay.options].some(x=>x.value===prevDay))cDay.value=prevDay;
  const show=cal.lunar && !!(y&&m&&cDay.value);
  id('c-conversion').hidden=!show;
  if(show)id('c-conversion').textContent='양력 '+prettyDate(lunarToSolar(y,m,Number(cDay.value),id('c-leap').checked));
}
function toggleCalTime(){
  const unknown=id('c-unknown').checked;
  id('c-hour').disabled=id('c-min').disabled=unknown;
  if(!unknown&&!id('c-min').value)id('c-min').value='0';
}
function commitCalendarBirth(){
  const y=Number(id('c-year').value),m=Number(id('c-month').value),d=Number(id('c-day').value);
  if(!(y&&m&&d))return;
  const birthInput=[y,pad(m),pad(d)].join('-');
  let date;
  try{date=cal.lunar?lunarToSolar(y,m,d,id('c-leap').checked):birthInput}catch{return}
  const unknown=id('c-unknown').checked;
  const time=unknown||!id('c-hour').value||!id('c-min').value?null:pad(id('c-hour').value)+':'+pad(id('c-min').value);
  let analysis;
  try{analysis=analyzeSaju(date,time)}catch{return}
  cal.birth={date,time,birthInput,lunar:cal.lunar,leap:cal.lunar && id('c-leap').checked};
  cal.analysis=analysis;
  saveProfile(cal.birth);
  renderCalendar();
}
function loadBirthIntoCalendar(birth){
  cal.birth=birth;cal.lunar=!!birth.lunar;
  const cYear=id('c-year'),cMonth=id('c-month'),cDay=id('c-day');
  const source=String(birth.lunar?(birth.birthInput||birth.date):birth.date);
  const parts=source.split('-').map(Number);
  cYear.value=String(parts[0]);cMonth.value=String(parts[1]);
  setCalSeg();
  id('c-leap').checked=!!(birth.lunar && birth.leap);
  cUpdateDate();
  cDay.value=String(parts[2]);
  cUpdateDate();
  if(birth.time){
    id('c-unknown').checked=false;
    const [hh,mm]=birth.time.split(':');
    id('c-hour').value=String(Number(hh));id('c-min').value=String(Number(mm));
  }else{
    id('c-unknown').checked=true;id('c-hour').value='';id('c-min').value='';
  }
  toggleCalTime();
  try{cal.analysis=analyzeSaju(birth.date,birth.time??null)}catch{cal.analysis=null}
  cal.selected=null;
  renderCalendar();
}
function shiftMonth(delta){
  let m=cal.m+delta,y=cal.y;
  if(m<1){m=12;y--}else if(m>12){m=1;y++}
  cal.y=y;cal.m=m;cal.selected=null;
  renderCalendar();
}
function jumpToday(){
  const [y,m]=todayKST().split('-').map(Number);
  cal.y=y;cal.m=m;cal.selected=todayKST();
  renderCalendar();
}
function renderCalendar(){
  id('cal-month').textContent=cal.y+'년 '+cal.m+'월';
  id('cal-filters').innerHTML=Object.entries(PURPOSE_LABELS).map(([k,label])=>'<button type="button" data-purpose="'+k+'" aria-pressed="'+(cal.purpose===k)+'">'+label+'</button>').join('');
  id('cal-filters').querySelectorAll('[data-purpose]').forEach(b=>b.onclick=()=>{cal.purpose=b.dataset.purpose;renderCalendar()});

  if(!cal.analysis){
    id('cal-summary').innerHTML='<p class="cal-empty-note">생년월일을 선택하면 이 달의 좋은 날과 조심할 날이 나타납니다.</p>';
    id('cal-grid').innerHTML='';id('cal-detail').innerHTML='';id('cal-filter-note').textContent='';
    id('c-result').textContent='';
    return;
  }
  const today=todayKST();
  const first=new Date(Date.UTC(cal.y,cal.m-1,1));
  const startDow=first.getUTCDay();
  const daysInMonth=new Date(Date.UTC(cal.y,cal.m,0)).getUTCDate();
  const days=[];
  for(let d=1;d<=daysInMonth;d++){
    const ds=cal.y+'-'+pad(cal.m)+'-'+pad(d);
    days.push({d,ds,dow:(startDow+d-1)%7,f:dayFortune(ds,cal.analysis)});
  }
  if(!cal.selected||!days.some(x=>x.ds===cal.selected)){
    const sameMonthToday=today.slice(0,7)===cal.y+'-'+pad(cal.m);
    const topGood=[...days].filter(x=>x.f.group==='good').sort((x,y)=>y.f.score-x.f.score)[0];
    cal.selected=sameMonthToday?today:(topGood?topGood.ds:days[0].ds);
  }

  const a=cal.analysis;
  const bp=a.pillarsBasic[2],bm=a.pillarsBasic[1],by=a.pillarsBasic[0];
  id('c-result').textContent='기준 사주: 일주 '+bp.ko+'('+bp.han+') · 일간 '+a.dayMaster.ko+'('+a.dayMaster.element+') · 월지 '+bm.ko.slice(1)+' · 연지 '+by.ko.slice(1)+' — 보완 오행 '+a.yongsin.element;

  const goodTop=days.filter(x=>x.f.group==='good').sort((x,y)=>y.f.score-x.f.score).slice(0,3);
  const cautionTop=days.filter(x=>x.f.group==='caution').sort((x,y)=>x.f.score-y.f.score).slice(0,3);
  const fmt=x=>x.d+'일('+'일월화수목금토'[x.dow]+')';
  id('cal-summary').innerHTML=
    '<div class="cal-sum good"><span class="cs-label">좋은 날</span><p>'+(goodTop.length?goodTop.map(fmt).join(' · '):'이 달에는 눈에 띄는 좋은 날이 적어요')+'</p></div>'+
    '<div class="cal-sum caution"><span class="cs-label">조심할 날</span><p>'+(cautionTop.length?cautionTop.map(fmt).join(' · '):'이 달에는 눈에 띄는 조심할 날이 적어요')+'</p></div>';

  let cells='';
  for(let i=0;i<startDow;i++)cells+='<span class="cal-cell cal-empty" aria-hidden="true"></span>';
  for(const x of days){
    const f=x.f;
    const match=cal.purpose!=='all' && f.purposes[cal.purpose]>=PURPOSE_THRESHOLD;
    cells+='<button type="button" class="cal-cell tier-'+f.group+' dow-'+x.dow+(x.ds===today?' is-today':'')+(x.ds===cal.selected?' is-selected':'')+(match?' is-match':'')+'" data-date="'+x.ds+'" aria-pressed="'+(x.ds===cal.selected)+'" aria-label="'+cal.m+'월 '+x.d+'일, 일진 '+f.ko+', '+f.tier+'">'+
      '<span class="cal-d">'+x.d+'</span><span class="cal-j">'+f.ko+'</span><span class="cal-badge">'+f.tier+'</span></button>';
  }
  id('cal-grid').innerHTML=cells;
  id('cal-grid').querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{cal.selected=b.dataset.date;renderCalendar()});
  id('cal-filter-note').textContent=cal.purpose==='all'?'':'‘'+PURPOSE_LABELS[cal.purpose]+'’에 잘 맞는 날('+PURPOSE_THRESHOLD+'점 이상)을 테두리로 표시했습니다.';

  const sel=days.find(x=>x.ds===cal.selected);
  renderDayDetail(sel,days);
}
function renderDayDetail(x,days){
  if(!x){id('cal-detail').innerHTML='';return}
  const f=x.f,g=dayGuidance(f),t=TIERS[f.tier];
  const dowName='일월화수목금토'[x.dow];
  const goodList=f.good.length?'<div class="cd-block good"><h3>좋은 점</h3><ul>'+f.good.map(v=>'<li><b>'+esc(v.label)+'</b> '+esc(v.text)+'</li>').join('')+'</ul></div>':'';
  const cauList=f.caution.length?'<div class="cd-block caution"><h3>조심할 점</h3><ul>'+f.caution.map(v=>'<li><b>'+esc(v.label)+'</b> '+esc(v.text)+'</li>').join('')+'</ul></div>':'';
  const neither=!f.good.length&&!f.caution.length?'<p class="cd-none">이날은 두드러진 합·충이나 십신의 치우침 없이 담담한 일진입니다.</p>':'';
  id('cal-detail').innerHTML=
    '<div class="cal-detail-head"><div><h2>'+cal.m+'월 '+x.d+'일 ('+dowName+')</h2><p class="cal-detail-sub">일진 '+f.ko+'('+f.han+') · '+t.label+'</p></div><span class="tier-badge tier-'+f.group+'">'+f.tier+'</span></div>'+
    '<div class="cal-detail-stats">'+
    '<div class="cd-stat"><span>일간 기준 십신</span><b>천간 '+f.stemGod+' · 지지 '+f.branchGod+'</b></div>'+
    '<div class="cd-stat"><span>12운성</span><b>'+f.stage+'</b></div>'+
    '<div class="cd-stat"><span>활동 적합도</span><b>계약 '+f.purposes.contract+' · 만남 '+f.purposes.people+' · 금전 '+f.purposes.money+' · 휴식 '+f.purposes.rest+'</b></div>'+
    '</div>'+neither+goodList+cauList+
    '<div class="cd-block"><h3>추천 활동</h3><p>'+esc(g.acts.join(' · '))+'</p></div>'+
    (g.avoid.length?'<div class="cd-block avoid"><h3>미루면 좋은 일</h3><p>'+esc(g.avoid.join(' · '))+'</p></div>':'');
}
function showCalendar(){
  if(!cal.ready)buildCalendarView();
  const p=loadProfile();
  if(p && (!cal.birth || cal.birth.date!==p.date || (cal.birth.time??null)!==(p.time??null)))loadBirthIntoCalendar(p);
  else renderCalendar();
}

function showJournal(){
  const {records,problem}=loadJournal();
  const rows=records.map(v=>'<div class="history-row"><a class="history-open" href="#result/'+encodeURIComponent(v.id)+'"><span>'+esc(new Date(Date.parse(v.created)+9*3600000).toISOString().slice(0,10))+' · '+esc(readingFromLines(v.lines).primary.name)+'</span><b>'+esc(v.question)+'</b></a><button class="danger" data-remove="'+esc(v.id)+'">삭제</button></div>').join('');
  const backupPanel='<section class="panel backup-panel" aria-labelledby="backup-title"><div class="backup-text"><h2 id="backup-title">기기 백업</h2><p>기기를 바꾸거나 기록을 안전하게 보관할 때 사용해요. 백업 파일에는 이 기기에 저장된 나의 기록과 마지막 생년월일 정보가 담겨요.</p></div><div class="backup-actions"><button type="button" class="secondary" id="backup-save">백업 저장</button><button type="button" class="secondary" id="backup-load">백업 불러오기</button></div></section>';
  id('journal-view').innerHTML='<div class="page-heading"><div><h1>나의 기록</h1><p>이 브라우저에 저장한 질문과 풀이를 다시 읽어 보세요.</p></div><a class="secondary" href="#read">통합 풀이 하기</a></div>'+backupPanel+'<div class="panel history-list">'+(rows||'<div class="empty">'+icon('bookmark')+'<h2>'+(problem?'기록을 읽을 수 없어요':'아직 저장한 풀이가 없어요')+'</h2><p>'+(problem?'브라우저의 저장 공간 설정을 확인해 주세요.':'풀이 결과에서 ‘기록 저장’을 누르면 이곳에 모입니다.')+'</p><a class="primary" href="#read">나의 통합 풀이 시작</a></div>')+'</div><p id="journal-status" role="status"></p>';
  const backupSaveBtn=id('backup-save'),backupLoadBtn=id('backup-load');
  if(backupSaveBtn)backupSaveBtn.onclick=saveBackup;
  if(backupLoadBtn)backupLoadBtn.onclick=()=>id('backup-file').click();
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

/* ---------- 기기 백업 (저장 · 불러오기) ---------- */
const BACKUP_APP='gyeoldam-unmyeong',BACKUP_VERSION=1;
let pendingBackup=null,backupAction=null;
function backupDownloadFile(name,text){
  try{
    const blob=new Blob([text],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download=name;a.style.display='none';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>{try{URL.revokeObjectURL(url)}catch{}},4000);
    return true;
  }catch{return false}
}
function storedProfileRaw(){
  try{
    const value=JSON.parse(localStorage.getItem(profileKey)||'null');
    if(value && typeof value==='object' && typeof value.date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value.date))return value;
  }catch{}
  return null;
}
function saveBackup(){
  let records;
  try{records=readStored()}catch{
    id('journal-status').textContent='저장된 기록을 읽을 수 없어 백업 파일을 만들지 못했습니다.';
    return;
  }
  const data={app:BACKUP_APP,version:BACKUP_VERSION,exportedAt:new Date().toISOString(),profile:storedProfileRaw(),records};
  const ok=backupDownloadFile('운명선생_백업_'+todayKST()+'.json',JSON.stringify(data,null,2));
  id('journal-status').textContent=ok?'백업 파일을 저장했어요':'백업 파일을 만들지 못했습니다.';
  if(ok){const b=id('backup-save');if(b){b.textContent='저장했어요';setTimeout(()=>{const again=id('backup-save');if(again)again.textContent='백업 저장'},1800)}}
}
function validateBackup(obj){
  if(!obj || typeof obj!=='object' || Array.isArray(obj))return {ok:false,reason:'broken'};
  if(obj.app!==BACKUP_APP)return {ok:false,reason:typeof obj.app==='string'?'other':'broken'};
  if(obj.version!==BACKUP_VERSION)return {ok:false,reason:'broken'};
  if(!Array.isArray(obj.records))return {ok:false,reason:'broken'};
  let profile=null;
  if(obj.profile!==null && obj.profile!==undefined){
    const p=obj.profile;
    if(typeof p!=='object' || Array.isArray(p))return {ok:false,reason:'broken'};
    if(typeof p.date!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(p.date))return {ok:false,reason:'broken'};
    if(p.time!==null && p.time!==undefined && !(typeof p.time==='string' && /^\d{2}:\d{2}$/.test(p.time)))return {ok:false,reason:'broken'};
    profile={date:p.date,time:typeof p.time==='string'?p.time:null,birthInput:typeof p.birthInput==='string'?p.birthInput:p.date,lunar:!!p.lunar,leap:!!p.leap};
  }
  const records=[],seen=new Set();
  for(const r of obj.records){
    if(!r || typeof r!=='object' || Array.isArray(r))return {ok:false,reason:'broken'};
    const rid=typeof r.id==='string'?r.id:'';
    if(!/^[A-Za-z0-9_-]{1,80}$/.test(rid) || seen.has(rid))return {ok:false,reason:'broken'};
    if(typeof r.created!=='string' || !Number.isFinite(Date.parse(r.created)))return {ok:false,reason:'broken'};
    if(typeof r.date!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(r.date))return {ok:false,reason:'broken'};
    if(typeof r.question!=='string' || !r.question.trim())return {ok:false,reason:'broken'};
    if(r.time!==null && r.time!==undefined && !(typeof r.time==='string' && /^\d{2}:\d{2}$/.test(r.time)))return {ok:false,reason:'broken'};
    if(!Array.isArray(r.lines) || r.lines.length!==6 || !r.lines.every(v=>Number.isInteger(v)&&v>=6&&v<=9))return {ok:false,reason:'broken'};
    seen.add(rid);
    records.push({id:rid,created:r.created,date:r.date,time:typeof r.time==='string'?r.time:null,birthInput:typeof r.birthInput==='string'?r.birthInput:r.date,lunar:!!r.lunar,leap:!!r.leap,question:r.question,lines:r.lines.slice()});
  }
  return {ok:true,profile,records};
}
function snapshotUnmyeongStorage(){
  const snap=[];
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k===storeKey||k===profileKey)snap.push([k,localStorage.getItem(k)])}}catch{}
  return snap;
}
function restoreUnmyeongStorage(snap){
  try{
    localStorage.removeItem(storeKey);localStorage.removeItem(profileKey);
    for(const [k,v] of snap)localStorage.setItem(k,v);
  }catch{}
}
function applyBackup(data){
  const snap=snapshotUnmyeongStorage();
  try{
    localStorage.setItem(storeKey,JSON.stringify(data.records));
    if(data.profile)localStorage.setItem(profileKey,JSON.stringify(data.profile));
    else localStorage.removeItem(profileKey);
  }catch{
    restoreUnmyeongStorage(snap);
    return false;
  }
  memory.clear();
  return true;
}
function openBackupDialog({title,message,okLabel='확인',cancelLabel='',onOk=null,danger=false}){
  id('backup-dialog-title').textContent=title;
  id('backup-dialog-msg').textContent=message;
  const ok=id('backup-dialog-ok'),cancel=id('backup-dialog-cancel');
  ok.textContent=okLabel;
  ok.className=danger?'danger-solid':'primary';
  cancel.hidden=!cancelLabel;
  cancel.textContent=cancelLabel||'취소';
  backupAction=onOk;
  const d=id('backup-dialog');
  if(!d.open)d.showModal();
  try{(cancelLabel?cancel:ok).focus()}catch{}
}
function closeBackupDialog(){
  backupAction=null;pendingBackup=null;
  const d=id('backup-dialog');
  if(d.open)d.close();
}
function handleBackupFile(file){
  if(!file)return;
  const input=id('backup-file');
  const reader=new FileReader();
  reader.onload=()=>{
    let obj=null;
    try{obj=JSON.parse(String(reader.result))}catch{obj=null}
    const v=validateBackup(obj);
    if(!v.ok){
      openBackupDialog({title:'알려 드려요',message:v.reason==='other'?'다른 앱의 백업 파일이에요. 운명선생에서 저장한 백업 파일을 골라 주세요.':'불러올 수 없는 파일이에요. 운명선생에서 저장한 백업 파일인지 확인해 주세요.',okLabel:'확인'});
      if(input)input.value='';
      return;
    }
    pendingBackup=v;
    openBackupDialog({title:'백업 불러오기',message:'지금 이 기기에 있는 기록이 백업 내용으로 바뀌어요. 나의 기록 '+v.records.length+'건을 백업 파일 내용으로 바꿀까요?',okLabel:'불러오기',cancelLabel:'취소',danger:true,onOk:()=>{
      const data=pendingBackup;pendingBackup=null;
      if(!data)return;
      const ok=applyBackup(data);
      showJournal();
      id('journal-status').textContent=ok?'백업을 불러왔어요':'저장 공간이 부족해 불러오지 못했어요. 기존 기록은 그대로 있어요.';
    }});
    if(input)input.value='';
  };
  reader.onerror=()=>{openBackupDialog({title:'알려 드려요',message:'파일을 읽지 못했어요. 다시 한 번 골라 주세요.',okLabel:'확인'})};
  reader.readAsText(file);
}
id('backup-dialog-ok').onclick=()=>{
  const fn=backupAction;
  backupAction=null;
  const d=id('backup-dialog');if(d.open)d.close();
  if(fn)fn();
};
id('backup-dialog-cancel').onclick=closeBackupDialog;
id('backup-dialog-close').onclick=closeBackupDialog;
id('backup-dialog').addEventListener('click',e=>{if(e.target===id('backup-dialog'))closeBackupDialog()});
id('backup-dialog').addEventListener('cancel',()=>{backupAction=null;pendingBackup=null});
id('backup-file').addEventListener('change',()=>{
  const input=id('backup-file');
  const file=input.files && input.files[0];
  if(file)handleBackupFile(file);
});

function route(moveFocus=false){
  const hash=location.hash.slice(1);
  let view='reading';
  if(hash==='journal'){showJournal();view='journal'}
  else if(hash==='calendar'||hash.startsWith('calendar')){showCalendar();view='calendar'}
  else if(hash.startsWith('result/')){
    const key=hash.slice(7),record=memory.get(key)||loadJournal().records.find(v=>v.id===key);
    if(record){showResult(record);view='result'}
    else {location.replace('#read');id('announce').textContent='저장하지 않은 풀이는 새로고침하면 초기화됩니다.';return}
  }
  for(const name of ['reading','calendar','journal','result'])id(name+'-view').hidden=(name!==view);
  for(const [name,on] of [['read',view==='reading'||view==='result'],['calendar',view==='calendar'],['journal',view==='journal']]){
    if(on)id('nav-'+name).setAttribute('aria-current','page');else id('nav-'+name).removeAttribute('aria-current');
  }
  document.title=({reading:'운명선생 · 명리와 주역',calendar:'좋은 날 · 운명선생',journal:'나의 기록 · 운명선생',result:'나의 통합 풀이 · 운명선생'})[view];
  if(moveFocus){window.scrollTo(0,0);id('content').focus({preventScroll:true})}
}
window.addEventListener('hashchange',()=>route(true));
window.addEventListener('storage',e=>{if(e.key===storeKey && (location.hash==='#journal'||location.hash.startsWith('#result/')))route()});
route();

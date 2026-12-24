const icons = {
 cat:'<path d="M5 13 6 4l6 5 6-5 1 9c4 7-1 9-7 9s-11-2-7-9Z"/><path d="M9 13h.1M15 13h.1M8 19q4-5 8 0"/>',
 run:'<circle cx="16" cy="4" r="2.5"/><path d="m5 12 4-4 6 2 3 4 4-2M14 10l-4 6 5 3 2 4M10 16l-4 5H2"/>',
 user:'<circle cx="12" cy="8" r="5.5"/><path d="M3 23c0-5 4-8 9-8s9 3 9 8M10 8h.1M14 8h.1"/>',
 cloud:'<path d="M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 0 11Z"/><path d="m9 13 2 2 5-5"/>',
 list:'<rect x="5" y="5" width="14" height="17" rx="2"/><path d="M9 3h6v4H9zM8 11h8M8 15h8M8 19h5"/>',
 case:'<path d="m4 12 9-9 5 5-9 9zM13 12l8 8M3 22h13"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 4M12 18h.1"/>',
 settings:'<path d="m10 3 4 0 1 3 3 1 3-1 2 4-2 2 0 3 2 2-2 4-3-1-3 1-1 2h-4l-1-3-3-1-3 1-2-4 2-2v-3L1 9l2-4 3 1 3-1z"/><circle cx="12" cy="12" r="3"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>', back:'<path d="m15 5-7 7 7 7"/>',
 send:'<path d="M21 3 3 10.7l7.6 2.7L13.3 21Z" fill="currentColor" stroke="none"/>',
 target:'<circle cx="12" cy="12" r="7.4" stroke-width="2.2"/><circle cx="12" cy="12" r="2.7" fill="currentColor" stroke="none"/>',
 pin:'<path d="M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0Z"/><circle cx="12" cy="9" r="2.5"/>',
 fire:'<path d="M12 2c2 6 8 8 8 14a8 8 0 0 1-16 0c0-5 4-8 5-11 0 5 3 6 3 6s2-4 0-9Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q5 4 0 8M19 5q8 7 0 14"/>',
 cloudFill:'<path fill="currentColor" stroke="none" d="M6.5 19a4.5 4.5 0 0 1-.6-8.96 6.8 6.8 0 0 1 12.8-.9A4.7 4.7 0 0 1 18 19Z"/><path stroke="#fff" stroke-width="2" d="m9 13.6 2.2 2.2 4.4-4.6"/>',
 listFill:'<rect x="5" y="4" width="14" height="17" rx="2.5" fill="currentColor" stroke="none"/><rect x="9" y="2.5" width="6" height="3.2" rx="1" fill="currentColor" stroke="none"/><path stroke="#fff" stroke-width="1.6" d="M8.5 10.5h7M8.5 14h7M8.5 17.5h4.5"/>',
 caseFill:'<path fill="currentColor" stroke="none" d="M14.5 4.2 19.8 9.5l-2.3 2.3-5.3-5.3z"/><path fill="currentColor" stroke="none" d="m9.8 9 2.2 2.2-5.6 5.6-2.2-2.2z"/><path fill="currentColor" stroke="none" d="M3 18.5h13v1.8H3zM5 21h9v1.2H5z"/>',
 userFill:'<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/><circle cx="12" cy="9.2" r="2.6" fill="#fff" stroke="none"/><path fill="#fff" stroke="none" d="M7.2 17.6c.5-2.6 2.3-4 4.8-4s4.3 1.4 4.8 4a6.9 6.9 0 0 1-9.6 0Z"/>',
 helpFill:'<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/><path stroke="#fff" stroke-width="2" d="M9.5 9.3a2.6 2.6 0 1 1 4.4 1.9c-1.1.9-1.9 1.4-1.9 2.8"/><circle cx="12" cy="17" r="1" fill="#fff" stroke="none"/>',
 settingsFill:'<path fill="currentColor" stroke="none" d="M19.4 13.5a7.6 7.6 0 0 0 0-3l1.8-1.4-1.8-3.1-2.2.9a7.5 7.5 0 0 0-2.6-1.5L14.2 3H9.8l-.4 2.4a7.5 7.5 0 0 0-2.6 1.5l-2.2-.9L2.8 9.1l1.8 1.4a7.6 7.6 0 0 0 0 3l-1.8 1.4 1.8 3.1 2.2-.9a7.5 7.5 0 0 0 2.6 1.5l.4 2.4h4.4l.4-2.4a7.5 7.5 0 0 0 2.6-1.5l2.2.9 1.8-3.1z"/><circle cx="12" cy="12" r="3.1" fill="#fff" stroke="none"/>',
 routeFill:'<path fill="currentColor" stroke="none" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.8" fill="#fff" stroke="none"/>',
 gauge:'<circle cx="12" cy="13" r="8.5" fill="currentColor" stroke="none"/><path stroke="#fff" stroke-width="1.6" d="M6.3 14a5.7 5.7 0 0 1 11.4 0"/><path stroke="#fff" stroke-width="1.8" d="M12 13 15.5 9"/><circle cx="12" cy="13" r="1.4" fill="#fff" stroke="none"/>',
 fit:'<rect x="2.5" y="4" width="19" height="16" rx="3" fill="currentColor" stroke="none"/><path stroke="#fff" stroke-width="1.6" d="m6.5 15 3-4 3 2 4-5"/><circle cx="16.5" cy="8" r="1.2" fill="#fff" stroke="none"/>',
 bookFill:'<path fill="currentColor" stroke="none" d="M6 3h10a2 2 0 0 1 2 2v16l-7-4-7 4V5a2 2 0 0 1 2-2Z"/><path stroke="#fff" stroke-width="1.4" d="M9 8h6M9 11h4"/>',
 up:'<path d="m6 14 6-6 6 6"/>',
 runnerBig:'<circle cx="15.5" cy="4" r="2.2" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M13.8 7.2 9 9l-2.6 3.4 1.7 1.3L9 11.5l2.6-.6-1.8 4.3-3.6 2.2 1.1 1.7 4.4-2.6 2.2-4.6 2.4 2.2 1.2 5 2-.5-1.3-5.6-3-3.2 1.8-3.6-1.2-1z"/>',
 userSolid:'<rect x="7.6" y="3.4" width="8.8" height="9.4" rx="4.2" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M3.8 21c0-4.9 3.6-7.6 8.2-7.6s8.2 2.7 8.2 7.6Z"/>',
 routePin:'<path fill="currentColor" stroke="none" d="M11 2.5a6 6 0 0 0-6 6c0 4.4 6 11.5 6 11.5s6-7.1 6-11.5a6 6 0 0 0-6-6Z"/><circle cx="11" cy="8.5" r="2.3" fill="#fff" stroke="none"/><path fill="currentColor" stroke="none" d="m16.5 14.5 5 2-2.6 1.2L17.6 20z"/>',
 sat:'<g fill="currentColor" stroke="none"><rect x="9.4" y="8.6" width="5.2" height="6.8" rx="1.6" transform="rotate(45 12 12)"/><rect x="3" y="2" width="6" height="4.4" rx="1" transform="rotate(45 6 4.2)"/><rect x="15" y="17.6" width="6" height="4.4" rx="1" transform="rotate(45 18 19.8)"/></g>',
 lock:'<rect x="4.5" y="10" width="15" height="11" rx="2.6" fill="currentColor" stroke="none"/><path stroke="currentColor" stroke-width="2.2" d="M8 10V7.2a4 4 0 0 1 8 0V10"/><circle cx="12" cy="15.4" r="1.8" fill="#fff" stroke="none"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||''}</svg>`}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const main=document.querySelector('main');
const key='sunrun-v1';
function demoRecords(){
 return Array.from({length:30},(_,i)=>{
  let d=new Date(2026,10,30-i);
  let time=['10:46:26','11:35:42','20:04:11'][i%3];
  let seconds=[774,778,778,765,790,772][i%6];
  let distance=i===0?1.67:i<3?1.66:i<13?1.67:1.66;
  let [h,m,s]=time.split(':').map(Number),end=h*3600+m*60+s+seconds;
  let endTime=[Math.floor(end/3600)%24,Math.floor(end/60)%60,end%60].map(v=>String(v).padStart(2,'0')).join(':');
  return {date:localDate(d),time,endTime,distance,seconds,kcal:Math.round(distance*55),task:'阳光跑',demo:true};
 });
}
function initial(){return {profile:{name:'喻仁欢',campus:'渝北校区',school:'重庆外语外事学院',id:'202513008178'},records:demoRecords(),demoVersion:4,requests:[]}}
let state;try{state=JSON.parse(localStorage.getItem(key))||initial()}catch{state=initial()}
if((state.demoVersion||0)<4){if(state.records.some(r=>r.demo))state.records=[...state.records.filter(r=>!r.demo),...demoRecords()];state.demoVersion=4;try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
if(state.profile.name==='校园跑者'&&state.profile.school==='校园运动'){Object.assign(state.profile,{name:'喻仁欢',school:'重庆外语外事学院',campus:'渝北校区',id:'202513008178'});try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
if(!state.profile.id){state.profile.id='202513008178';try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
if(state.profile.name==='汪语桐'){state.profile.name='喻仁欢';try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('浏览器无法保存，请检查存储空间')}}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let timer;function toast(s){let n=document.querySelector('#notice');n.textContent=s;clearTimeout(timer);timer=setTimeout(()=>n.textContent='',2800)}
const num=n=>new Intl.NumberFormat('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
function duration(s){s=Math.max(0,Math.floor(s));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')}
function localDate(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function today(){return localDate(new Date())}
function sum(rs,k){return rs.reduce((a,r)=>a+Number(r[k]||0),0)}
function head(title,capsule){return `<div class="page-head"><a class="back${capsule?' plain':''}" href="#me" aria-label="返回我的">${icon('back')}</a><h1>${title}</h1>${capsule?`<div class="capsule" aria-hidden="true"><span>${icon('send')}</span><span>${icon('target')}</span></div>`:''}</div>`}
function metric(value,label){return `<div><strong>${value}</strong><span>${label}</span></div>`}
function home(){
 let rs=state.records,day=rs.filter(r=>r.date===today()),dist=sum(rs,'distance'),sec=sum(rs,'seconds'),pace=dist?Math.round(sec/dist):0;
 main.innerHTML=`<div class="intro"><h1>开启元气满满的一天 ～</h1><p class="sub">更新于 ${new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())} · 校园运动空间</p></div>
 <section class="glass stats"><div class="stat"><div class="label">${icon('pin')}今日里程</div><div class="value">${num(sum(day,'distance'))}<span class="unit">km</span></div></div><div class="stat"><div class="label">${icon('fire')}消耗热量</div><div class="value">${Math.round(sum(day,'kcal'))}<span class="unit">kcal</span></div></div></section>
 <section class="glass hero"><h2 class="section-title">${icon('run')}阳光跑</h2><div class="distance">${num(dist)}<span class="unit">km</span></div><div class="metrics">${metric(duration(sec),'累计用时')}${metric(dist?Math.floor(pace/60)+':'+String(pace%60).padStart(2,'0'):'—','平均配速 / km')}${metric(Math.round(sum(rs,'kcal')),'累计消耗 / kcal')}</div>
 <div class="actions"><a class="action primary" href="#run">开始跑步</a><a class="action" href="#records">查看成绩</a></div></section>`;
}
const menus=[['cloudFill','云端成绩','records'],['listFill','本地记录','local'],['caseFill','成绩申诉','appeal'],['caseFill','免跑申请','exempt'],['userFill','跑步制证','certificate']];
function rows(items){return `<div class="glass rows">${items.map(([i,t,p])=>`<a class="row" href="#${p}"><span class="ico">${icon(i)}</span>${t}<span class="arrow">${icon('arrow')}</span></a>`).join('')}</div>`}
function me(){let p=state.profile;main.innerHTML=`<div class="stack"><section class="glass profile"><div class="avatar"><img src="avatar.png" alt="" style="width:100%;height:100%;border-radius:50%;display:block"></div><div><h1>${esc(p.name)}</h1><p class="sub">${esc(p.school)} ${esc(p.campus)}</p></div></section>${rows(menus)}${rows([['helpFill','常见问题','faq'],['settingsFill','基础设置','settings']])}<div class="version">V 1.0.0</div></div>`}
function oldRecords(local=false){
 let params=new URLSearchParams(location.search),month=params.get('month')||'',year=params.get('year')||'',task=params.get('task')||'';
 let all=state.records,months=[...new Set(all.map(r=>r.date.slice(0,7)))].sort().reverse(),years=[...new Set(all.map(r=>r.date.slice(0,4)))].sort().reverse();
 let rs=all.filter(r=>(!month||r.date.slice(0,7)===month)&&(!year||r.date.startsWith(year))&&(!task||r.task===task)).sort((a,b)=>b.date.localeCompare(a.date));
 function opts(arr,sel,first){return `<option value="">${first}</option>`+arr.map(v=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(v)}</option>`).join('')}
 let p=state.profile;
 main.innerHTML=head(local?'本地记录':'云端成绩')+`<div class="stack"><div class="banner">${icon('sound')}<span>跑步记录保存在当前浏览器。示例成绩可在基础设置中清除。</span></div>
 <div class="glass filters"><label><select aria-label="月份" data-filter="month">${opts(months,month,'全部月份')}</select></label><label><select aria-label="年份" data-filter="year">${opts(years,year,'全部年份')}</select></label><label><select aria-label="任务" data-filter="task">${opts(['阳光跑'],task,'全部任务')}</select></label></div>
 <section class="glass summary"><div class="muted">公里数累计</div><div class="total">${num(sum(rs,'distance'))}<span class="unit">km</span></div><div class="identity">${esc(p.name)} · ${esc(p.campus)} · ${esc(p.id)}</div></section>
 <section class="glass metrics counts">${metric('<span class="green">'+rs.length+'</span>','已记录')}${metric('—','未完成')}${metric('30','达标要求（示例）')}</section>
 ${rs.length?rs.map(r=>`<article class="record"><div class="date">${esc(r.date)}</div><div class="glass record-card"><div class="record-head"><b>${esc(r.task)} <span class="muted">${esc(r.time)}</span></b><span class="tag">${r.demo?'示例':'本地'}</span></div><div class="record-distance">${num(r.distance)}<span class="unit">km</span></div><div class="record-foot"><span>◷ 用时 ${duration(r.seconds)}</span><span>消耗 ${Math.round(r.kcal)} kcal</span></div></div></article>`).join(''):'<div class="glass empty">暂无符合条件的记录</div>'}</div>`;
 main.querySelectorAll('[data-filter]').forEach(el=>el.onchange=()=>{let q=new URLSearchParams(location.search);el.value?q.set(el.dataset.filter,el.value):q.delete(el.dataset.filter);history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash);records(local)});
}
function term(date){let [y,m]=date.split('-').map(Number);if(m>=9)return (y)+'-'+(y+1)+'第一学期';if(m>=2)return (y-1)+'-'+y+'第二学期';return (y-1)+'-'+y+'第一学期'}
const filterNames={month:'月份',term:'学期',task:'任务'};
function taskLabel(t){return t==='阳光跑'?'重外两江校区（26-27第一学期）':t}
function records(local=false){
 let q=new URLSearchParams(location.search), all=state.records;
 let terms=[...new Set(['2025-2026第一学期','2025-2026第二学期',...all.map(r=>term(r.date))])].sort();
 let months=[...new Set(all.map(r=>r.date.slice(0,7)))].sort();
 let tasks=[...new Set(all.map(r=>r.task))];
 let options={month:['',...months],term:['',...terms],task:['',...tasks]};
 let selected={};['month','term','task'].forEach(k=>{let v=q.get(k);selected[k]=v===null?(k==='term'?term(today()):k==='task'?(tasks[0]||''):''):(v==='all'?'':v)});
 let label=(k,v)=>v?(k==='month'?v.replace('-','.'):k==='task'?taskLabel(v):v):'全部'+filterNames[k];
 let rs=all.filter(r=>(!selected.month||r.date.startsWith(selected.month))&&(!selected.term||term(r.date)===selected.term)&&(!selected.task||r.task===selected.task)).sort((a,b)=>b.date.localeCompare(a.date));
 let p=state.profile;
 main.innerHTML=head(local?'本地记录':'云端成绩',true)+`<div class="stack results">
 <div class="banner">${icon('sound')}<span>跑步结束后成绩计算需0-5分钟左右，如无成绩请稍后查看。</span></div>
 <div class="glass filters">${Object.keys(selected).map(k=>`<button class="filter-button" data-picker="${k}" aria-label="选择${filterNames[k]}"><span>${esc(label(k,selected[k]))}</span><i></i></button>`).join('')}</div>
 <section class="glass summary"><div class="muted">公里数累计</div><div class="sum-row"><div class="total">${num(sum(rs,'distance'))}<span class="unit">km</span></div><div class="identity"><b>${esc(p.name)}</b><span>${esc(p.campus)}</span>${p.id?`<i>${esc(p.id)}</i>`:''}</div></div></section>
 <section class="glass metrics counts">${metric('<b class="green">'+rs.length+'</b>','已完成')}${metric('<b class="red">'+Math.max(0,30-rs.length)+'</b>','未完成')}${metric('30','达标要求')}</section>
 ${rs.length?rs.map(r=>`<article class="record"><div class="date">${esc(r.date.slice(0,8))}<br>${esc(r.date.slice(8))}</div><div class="glass record-card">
 <div class="record-head"><b>${esc(r.task)} <span class="muted">${esc(r.time)}${r.endTime?'~'+esc(r.endTime):''}</span></b><span class="tag">有效</span></div>
 <div class="record-distance">${num(r.distance)}<span class="unit">km</span></div>
 <div class="record-foot"><span>${icon('clock')} 用时 ${duration(r.seconds)}</span><span>${icon('pin')} 拟合度 ${(r.fit??1).toFixed(2)}</span></div></div></article>`).join(''):'<div class="glass empty">暂无符合条件的记录</div>'}</div>`;
 main.querySelectorAll('[data-picker]').forEach(b=>b.onclick=()=>picker(b.dataset.picker,options[b.dataset.picker],selected[b.dataset.picker],label,local));
}
function picker(k,values,current,label,local){
 let dialog=document.createElement('dialog');dialog.className='sheet';
 dialog.innerHTML=`<div class="sheet-inner"><h2 class="sheet-title">选择${filterNames[k]}</h2><div class="wheel" role="group" aria-label="${filterNames[k]}">${values.map((v,i)=>`<button class="wheel-item" data-index="${i}">${esc(label(k,v))}</button>`).join('')}</div><div class="sheet-actions"><button data-cancel>取消</button><button data-confirm>确定</button></div></div>`;
 document.body.append(dialog);
 let wheel=dialog.querySelector('.wheel'),items=[...wheel.children],index=Math.max(0,values.indexOf(current));
 function highlight(){items.forEach((el,i)=>{el.classList.toggle('chosen',i===index);el.setAttribute('aria-pressed',String(i===index))})}
 function go(i){index=Math.max(0,Math.min(values.length-1,i));wheel.scrollTop=index*56;highlight()}
 items.forEach((el,i)=>el.onclick=()=>go(i));
 wheel.onscroll=()=>{index=Math.max(0,Math.min(values.length-1,Math.round(wheel.scrollTop/56)));highlight()};
 dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
 dialog.querySelector('[data-confirm]').onclick=()=>{let q=new URLSearchParams(location.search);q.set(k,values[index]||'all');history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash);dialog.close();records(local)};
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.showModal();go(index);
}
let session=null,watch=null,interval=null;
function distance(a,b){let rad=x=>x*Math.PI/180,dlat=rad(b.latitude-a.latitude),dlon=rad(b.longitude-a.longitude),h=Math.sin(dlat/2)**2+Math.cos(rad(a.latitude))*Math.cos(rad(b.latitude))*Math.sin(dlon/2)**2;return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))}
function run(){
 let p=state.profile,km=session?session.km:0,sec=session?(Date.now()-session.start)/1000:0;
 main.innerHTML=`<div class="run-topbar"><div class="run-capsule"><b>${esc(p.name)}</b><span>${esc(p.campus)}</span><span class="run-id">${esc(p.id)}</span><i></i></div><div class="run-tools"><span>${icon('target')}</span></div></div>
 <section class="run-card"><div class="run-card-head">阳光跑</div><div class="run-body">
 <div class="run-timer" id="run-timer">${duration(sec)}</div>
 <div class="run-metrics"><div><span class="run-ico">${icon('routeFill')}</span><span>里程KM</span></div><div><span class="run-ico">${icon('gauge')}</span><span>配速</span></div><div><span class="run-ico">${icon('fit')}</span><span>拟合度</span></div></div>
 <div class="run-values"><div id="run-km">${num(km)}/1.60</div><div id="run-pace">${paceText(km,sec)}</div><div id="run-fit">0</div></div>
 <div class="run-task" id="run-task-toggle"><span class="run-ico">${icon('bookFill')}</span><b>重外两江校区（26-27第一学期）- 1.60KM</b><span class="run-up">${icon('up')}</span></div>
 <div class="run-details" id="run-details"><div><span>公里数：</span><b>1.60KM</b></div><div><span>要求配速：</span><b>2'30" ~ 10'38"</b></div><div><span>拟合度：</span><b>0.90</b></div><div><span>开放时段：</span><b>06:30 ~ 22:00</b></div><div><span>有效期：</span><b>2026-09-01 ~ 2026-12-31</b></div></div>
 <details class="manual-wrap"><summary>手动补录</summary><form class="form" id="manual"><label>日期<input name="date" type="date" value="${today()}" required></label><label>距离（km）<input name="km" type="number" min="0.01" max="500" step="0.01" required></label><label>用时（分钟）<input name="minutes" type="number" min="0.1" max="10000" step="0.1" required></label><button class="action" type="submit">保存本地记录</button></form></details>
 </div></section>
 <div class="run-side"><button type="button" data-side="route"><span>${icon('routePin')}</span>路线</button><button type="button" data-side="sat"><span>${icon('sat')}</span>卫星地图</button><button type="button" data-side="lock"><span>${icon('lock')}</span>锁屏</button></div>
 <button class="run-fab" id="toggle">${icon('runnerBig')}<span>${session?'结束并保存':'开始跑步'}</span></button>
 <p id="gps-status" class="run-gps" role="status"></p>`;
 document.querySelector('#toggle').onclick=toggle;
 document.querySelector('#run-task-toggle').onclick=()=>document.querySelector('#run-details').classList.toggle('collapsed');
 main.querySelectorAll('.run-side button').forEach(b=>b.onclick=()=>toast({route:'当前位置：重外两江校区 · 盛兴大道',sat:'卫星地图为示意地图',lock:'锁屏功能暂未开放'}[b.dataset.side]));
 document.querySelector('#manual').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);addRecord(f.get('date'),Number(f.get('km')),Number(f.get('minutes'))*60);e.target.reset();toast('已保存本地记录')};
 if(session)tick();
}
function addRecord(date,km,seconds){state.records.unshift({date,time:new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false}),distance:km,seconds:Math.round(seconds),kcal:Math.round(km*55),task:'阳光跑'});save()}
function paceText(km,sec){if(!(km>0.01))return "0'00\"";let p=sec/km;return Math.floor(p/60)+"'"+String(Math.floor(p%60)).padStart(2,'0')+'"'}
function tick(){let el=document.querySelector('#run-timer');if(el&&session)el.textContent=duration((Date.now()-session.start)/1000);let d=document.querySelector('#run-km');if(d&&session){let km=session.km,sec=(Date.now()-session.start)/1000;d.textContent=num(km)+'/1.60';let p=document.querySelector('#run-pace');if(p)p.textContent=paceText(km,sec)}}
function toggle(){
 if(session){let s=session;if(watch!==null)navigator.geolocation.clearWatch(watch);clearInterval(interval);session=null;watch=null;if(s.km>=0.01){addRecord(localDate(new Date(s.start)),s.km,(Date.now()-s.start)/1000);toast('跑步记录已保存')}else toast('距离不足 0.01 km，未保存');run();return}
 if(!navigator.geolocation){toast('浏览器不支持定位');return}
 session={start:Date.now(),km:0,last:null};run();document.querySelector('#gps-status').textContent='正在等待定位…';
 watch=navigator.geolocation.watchPosition(pos=>{if(!session)return;let c=pos.coords;if(c.accuracy>50)return;if(session.last){let d=distance(session.last,c);if(d<0.2&&d>0.003)session.km+=d}session.last=c;let el=document.querySelector('#gps-status');if(el)el.textContent='定位中';tick()},err=>{if(!session)return;if(watch!==null)navigator.geolocation.clearWatch(watch);clearInterval(interval);session=null;if(location.hash==='#run')run();toast('定位失败，请检查定位权限或使用手动记录')},{enableHighAccuracy:true,timeout:15000,maximumAge:0});
 interval=setInterval(tick,1000);
}
function settings(){
 let p=state.profile;
 main.innerHTML=head('基础设置')+`<section class="glass panel"><form class="form" id="profile-form">
 <label>姓名<input name="name" value="${esc(p.name)}" maxlength="30" required></label>
 <label>学校<input name="school" value="${esc(p.school)}" maxlength="60" required></label>
 <label>校区<input name="campus" value="${esc(p.campus)}" maxlength="30" required></label>
 <label>学号<input name="id" value="${esc(p.id)}" maxlength="30" required></label>
 <button class="action primary">保存资料</button></form><div class="actions"><button class="action" id="clear-demo">清除示例记录</button></div></section>`;
 document.querySelector('#profile-form').onsubmit=e=>{e.preventDefault();state.profile=Object.fromEntries(new FormData(e.target));save();toast('资料已保存')};
 document.querySelector('#clear-demo').onclick=()=>{if(confirm('清除全部示例记录？你的本地运动记录会保留。')){state.records=state.records.filter(r=>!r.demo);save();toast('示例记录已清除')}};
}
function requestPage(type){
 let title=type==='appeal'?'成绩申诉':'免跑申请';
 main.innerHTML=head(title)+`<section class="glass panel"><p class="sub">填写申请并保存到本机。请按学校要求自行提交。</p><form class="form" id="request-form">
 <label>相关日期<input type="date" name="date" value="${today()}" required></label>
 <label>申请说明<textarea name="reason" rows="4" maxlength="1000" required></textarea></label><button class="action primary">保存申请草稿</button></form></section>
 <div class="stack" style="margin-top:16px">${state.requests.filter(r=>r.type===type).map(r=>`<article class="glass panel"><b>${esc(r.date)} · 草稿</b><p>${esc(r.reason)}</p></article>`).join('')}</div>`;
 document.querySelector('#request-form').onsubmit=e=>{e.preventDefault();state.requests.unshift({type,...Object.fromEntries(new FormData(e.target))});save();requestPage(type);toast('申请草稿已保存')};
}
function faq(){main.innerHTML=head('常见问题')+`<section class="glass panel">
 <details><summary>记录保存在哪里？</summary><p>记录保存在当前浏览器的本地存储中。清除浏览器数据会删除记录。</p></details>
 <details><summary>如何使用定位跑步？</summary><p>打开跑步页，授权位置权限并保持页面开启。定位需要 HTTPS 或 localhost。</p></details>
 <details><summary>如何补充运动记录？</summary><p>在跑步页填写日期、距离和用时，保存后可在本地记录中查看。</p></details>
 <details><summary>如何提交申请？</summary><p>在我的页面保存申请草稿，再按学校要求提交。</p></details></section>`}
function certificate(){let p=state.profile;main.innerHTML=head('跑步制证')+`<section class="glass panel"><h2>运动记录凭证</h2><p>${esc(p.name)} · ${esc(p.id)}</p><p>累计里程 ${num(sum(state.records,'distance'))} km</p><p>记录数量 ${state.records.length}</p><p class="sub">包含示例及本地记录，供个人查看。</p><button class="action" id="print">打印凭证</button></section>`;document.querySelector('#print').onclick=()=>window.print()}
function render(){
 let page=location.hash.slice(1)||'home';
 document.body.dataset.page=page;
 document.querySelectorAll('.nav a').forEach(a=>{if(a.dataset.page===(['home','run'].includes(page)?page:'me'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 let meIco=document.querySelector('.nav a[data-page=me] span');if(meIco)meIco.innerHTML=icon(['home','run'].includes(page)?'user':'userSolid');
 if(page==='home')home();else if(page==='run')run();else if(page==='me')me();else if(page==='records'||page==='local')records(page==='local');else if(page==='settings')settings();else if(page==='appeal'||page==='exempt')requestPage(page);else if(page==='faq')faq();else if(page==='certificate')certificate();else{location.hash='home';return}
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
window.addEventListener('beforeunload',e=>{if(session){e.preventDefault();e.returnValue=''}});
render();

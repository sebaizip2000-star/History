// The Timeline window, opened from the button in the top right corner (it stays there on every page).
// Views: all = a timetable of everything, events = the story in order, people = how each person's role changed.
addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog'); d.id='tl'; d.setAttribute('aria-labelledby','tl-h');
const VIEW=[['all','Everything'],['events','Events'],['people','People']];
d.innerHTML=`<header><h2 id="tl-h">Timeline</h2><div class="pick" id="tl-s" role="group" aria-label="Section">${Object.values(HIST).map(H=>`<button data-k="${H.key}">${H.S.name}</button>`).join('')}</div><button id="tl-x" aria-label="Close the timeline" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="tl-ctl"><div class="seg" id="tl-v" role="group" aria-label="View">${VIEW.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><select id="tl-p" aria-label="Period"></select><div class="seg" id="tl-c" role="group" aria-label="Colour by"><span>Colour by</span><button data-k="theme">Theme</button><button data-k="period">Period</button></div><label class="tl-key"><input type="checkbox" id="tl-big"> Key events only</label><input id="tl-q" type="search" placeholder="Find a name or event" aria-label="Find in the timeline" autocomplete="off" spellcheck="false"></div>
<div class="tl-th" id="tl-t" role="group" aria-label="Themes"></div><div class="tl-in"><div class="tl-main" id="tl-b" tabindex="-1"></div><aside class="tl-say" id="tl-d" aria-live="polite"></aside></div>`;
const bar=document.createElement('div'); bar.id='ptbar'; bar.innerHTML='<div><button id="pt-open" aria-haspopup="dialog" aria-label="Timeline" title="Timeline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H22M6 12V6M12 12V18M18 12V6"/><circle cx="6" cy="4.500" r="1.500"/><circle cx="12" cy="19.500" r="1.500"/><circle cx="18" cy="4.500" r="1.500"/></svg><span>Timeline</span></button></div>';
document.body.append(bar,d);
const $=s=>d.querySelector(s), $$=s=>[...d.querySelectorAll(s)], open=bar.querySelector('button'), esc=t=>t.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'), keys=Object.keys(HIST);
let key=keys[0], view='all', per='', colour='theme', big=false, q='', from=null; const off={}, H=()=>HIST[key];
for(const k of keys) off[k]=new Set();
const tn=(h,t)=>h.ths.indexOf(t)+1, on=t=>!off[key].has(t), hue=(t,p)=>`data-h="${colour==='theme'?tn(H(),t):p+1}"`;
const hit=(...t)=>!q||t.join(' ').toLowerCase().includes(q);
const evs=()=>H().events.filter(e=>on(e.theme)&&(per===''||e.period===+per)&&(!big||e.big)&&hit(e.name,e.date,e.why,e.what,e.led));
const inPer=r=>{ if(per==='') return true; const p=H().periods[per]; return r.b>=p[1]&&r.a<p[2]+1; }, perOf=y=>{const P=H().periods,i=P.findIndex(p=>y<p[2]+1);return i<0?P.length-1:i;};
const ppl=()=>H().people.filter(p=>on(p.theme)&&p.roles.some(inPer)&&hit(p.name,p.role,p.why,...p.roles.map(r=>r.r)));
const yrs=r=>{const a=Math.floor(r.a),b=Math.floor(r.b);return a===b?a:`${a}–${String(b).slice(0,2)===String(a).slice(0,2)?String(b).slice(2):b}`;};
const chip=e=>`<button class="ev${e.big?' big':''}" data-e="${H().events.indexOf(e)}" ${hue(e.theme,e.period)}><b>${e.name}</b><small>${e.date}</small></button>`;
const pchip=(p,r)=>`<button class="ev pp" data-n="${H().people.indexOf(p)}" ${hue(p.theme,perOf(r.a))}><b>${p.name}</b><small>${r.r}</small></button>`;
const none='<p class="tl-none">Nothing matches. Switch a theme back on, choose all periods, or clear the search.</p>';
function all(){
 const E=evs(), P=ppl(), T=H().ths.filter(on), ys={}, cell=(y,k,h)=>((ys[y]??={})[k]??=[]).push(h);
 E.forEach(e=>cell(Math.floor(e.at),e.theme,chip(e))); if(!big) P.forEach(p=>p.roles.filter(r=>r.a!==H().periods[0][1]&&(per===''||perOf(r.a)===+per)).forEach(r=>cell(Math.floor(r.a),'who',pchip(p,r))));
 const Y=Object.keys(ys).map(Number).sort((a,b)=>a-b); if(!Y.length) return none; let last=-1;
 return `<table class="tt"><thead><tr><th>Year</th>${T.map(t=>`<th data-h="${colour==='theme'?tn(H(),t):''}">${H().themes[t]}</th>`).join('')}${big?'':'<th>People: new roles</th>'}</tr></thead><tbody>${Y.map(y=>{const p=perOf(y);let h='';if(p!==last){last=p;h=`<tr class="pr"><th colspan="${T.length+2}" ${colour==='period'?`data-h="${p+1}"`:''}><span>${H().periods[p][0]}, ${H().periods[p][1]}–${H().periods[p][2]}</span></th></tr>`;}return h+`<tr><th>${y}</th>${[...T,...(big?[]:['who'])].map(k=>`<td data-l="${k==='who'?'People':H().themes[k]}">${(ys[y][k]||[]).join('')}</td>`).join('')}</tr>`;}).join('')}</tbody></table>`;
}
function events(){
 const E=evs(); if(!E.length) return none; let last=-1;
 return `<ol class="story">${E.map(e=>{const h=e.period!==last?`<li class="pr"><h3>${H().periods[e.period][0]} <small>${H().periods[e.period][1]}–${H().periods[e.period][2]}</small></h3></li>`:'';last=e.period;return h+`<li ${hue(e.theme,e.period)} class="${e.big?'big':''}"><button data-e="${H().events.indexOf(e)}"><time>${e.date}</time><b>${e.name}</b><span>${inline(e.what)}</span></button></li>`;}).join('')}</ol>`;
}
function people(){
 const P=ppl(); if(!P.length) return none; const p=per===''?null:H().periods[per], a=p?p[1]:H().periods[0][1], b=(p?p[2]:H().periods.at(-1)[2])+1, X=y=>(Math.min(b,Math.max(a,y))-a)/(b-a)*100, step=b-a>40?10:b-a>16?5:b-a>8?2:1, T=[]; for(let y=Math.ceil(a/step)*step;y<=b;y+=step) T.push(y);
 return `<div class="gantt"><div class="gx"><span></span><div>${T.map(y=>`<i style="left:${X(y)}%">${y}</i>`).join('')}</div></div>${P.map(p=>`<button class="gr" data-n="${H().people.indexOf(p)}"><span><b>${p.name}</b><small>${p.role}</small></span><div>${T.map(y=>`<u style="left:${X(y)}%"></u>`).join('')}${p.roles.filter(inPer).map(r=>{const l=X(r.a),w=Math.max(1.2,X(r.b)-l);return `<i ${hue(p.theme,perOf(r.a))} style="left:min(${l}%,calc(100% - 12px));width:calc(${w}% - 2px)" title="${esc(r.r)}, ${yrs(r)}">${w>9?`<em>${r.r}</em>`:''}</i>`;}).join('')}</div></button>`).join('')}</div>`;
}
const go=t=>{const s=H().S.subs.find(x=>x.id===t);return TOPICS[t]?`<a class="golink" href="#${t}-learn">Open the notes: ${s.name}</a>`:'';};
function say(h){ $('#tl-d').innerHTML=h||`<div class="hint"><b>${H().S.full}</b><p>${view==='people'?'Each bar is one role. Choose a person to see how their role changed and why they matter.':'Choose any event to see why it happened and what it led to, or a person to see how their role changed.'}</p><p>${H().events.length} events and ${H().people.length} people. Larger, bolder events come up most.</p></div>`; d.classList.toggle('has',!!h); }
const sayE=e=>`<p class="when">${e.date} · ${H().themes[e.theme]}</p><h3 data-h="${tn(H(),e.theme)}">${e.name}</h3><p>${inline(e.what)}</p><h4>Why it happened</h4><p>${inline(e.why)}</p><h4>What it led to</h4><p>${inline(e.led)}</p>${go(e.topic)}`;
const sayP=p=>`<p class="when">${p.life}</p><h3 data-h="${tn(H(),p.theme)}">${p.name}</h3><p>${p.role}</p><h4>How their role changed</h4><ol class="roles">${p.roles.map(r=>`<li><b>${yrs(r)}</b> ${r.r}</li>`).join('')}</ol><h4>Why they matter</h4><p>${inline(p.why)}</p>${p.extra?`<h4>Extra to use</h4><p>${inline(p.extra)}</p>`:''}${go(p.topic)}`;
function draw(){
 d.dataset.sec=H().S.n; d.dataset.view=view;
 $$('#tl-s button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===key)); $$('#tl-v button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===view)); $$('#tl-c button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===colour));
 $('#tl-p').innerHTML=`<option value="">All periods</option>${H().periods.map((p,i)=>`<option value="${i}">${p[1]}–${p[2]}: ${p[0]}</option>`).join('')}`; $('#tl-p').value=per;
 $('#tl-t').innerHTML=H().ths.map((t,i)=>view==='people'&&!H().people.some(p=>p.theme===t)?'':`<button data-t="${t}" ${colour==='theme'?`data-h="${i+1}"`:''} aria-pressed="${on(t)}"><i></i>${H().themes[t]}</button>`).join('')+(off[key].size?'<button data-t="">Show all</button>':'')+(colour==='period'?`<span class="pk">${H().periods.map((p,i)=>`<span data-h="${i+1}"><i></i>${p[0]}</span>`).join('')}</span>`:'');
 $('.tl-key').hidden=view==='people'; $('#tl-b').innerHTML=({all,events,people})[view]();
}
const fresh=()=>{ draw(); $('#tl-b').scrollTop=0; };
$('#tl-s').onclick=e=>{const b=e.target.closest('button');if(b){key=b.dataset.k;per='';fresh();say();}};
$('#tl-v').onclick=e=>{const b=e.target.closest('button');if(b){view=b.dataset.k;fresh();say();}};
$('#tl-c').onclick=e=>{const b=e.target.closest('button');if(b){colour=b.dataset.k;draw();}};
$('#tl-t').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;if(!t)off[key].clear();else off[key].has(t)?off[key].delete(t):off[key].add(t);draw();($(`#tl-t [data-t="${t}"]`)||$('#tl-t button')).focus({preventScroll:true});};
$('#tl-p').onchange=e=>{per=e.target.value;fresh();}; $('#tl-big').onchange=e=>{big=e.target.checked;fresh();}; $('#tl-q').oninput=e=>{q=e.target.value.trim().toLowerCase();fresh();};
$('#tl-b').onclick=e=>{const b=e.target.closest('[data-e],[data-n]');if(!b)return;say(b.dataset.e?sayE(H().events[b.dataset.e]):sayP(H().people[b.dataset.n]));$('#tl-d').scrollTop=0;$$('.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');};
// Opening and closing never moves the page underneath, and hands the keyboard back to whatever had it. On a topic page it opens at that section.
open.addEventListener('pointerdown',()=>{ from=document.activeElement; });
const show=k=>{ const n=k||SPEC.find(s=>String(s.n)===document.getElementById('app').dataset.sec)?.key; if(n&&n!==key&&HIST[n]){key=n;per='';} draw(); if(!d.classList.contains('has')||k) say(); if(!d.open) d.showModal(); $('#tl-x').focus({preventScroll:true}); };
open.onclick=()=>{ const f=document.activeElement; if(f!==open) from=f; show(); };
document.addEventListener('click',e=>{const b=e.target.closest('[data-timeline]');if(b){from=b;show(b.dataset.timeline);}});
$('#tl-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{ if(e.target===d) d.close(); });
d.addEventListener('close',()=>{ (from&&from!==document.body&&from.isConnected?from:open).focus({preventScroll:true}); from=null; });
d.addEventListener('click',e=>{ if(e.target.closest('.golink')) d.close(); }); addEventListener('hashchange',()=>{ if(d.open) d.close(); });
});

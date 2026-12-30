// The facts behind the Timeline window, the Quick learn pages and the "put in order" game. Each section has a file in data/.
// period: [name, first year, last year]. theme: id -> name (up to five; the colour follows the order).
// events: "sort date | date shown | event | theme | topic id | why it happened | what happened | what it led to". "* " in front marks a key event.
// people: "## page name", then "# name | theme | years | short role | topic id", "why ..." = why they matter, "extra ..." = more to use,
//         and one line for each role: "1923.6-1923.9 | Chancellor". Dates are years with a decimal part.
// stats:  "# page name | theme", then "what it measures | the figure | what it proves in an essay".
// terms:  "word | meaning".
const HIST={};
const history=(key,d)=>{
 const S=SPEC.find(s=>s.key===key), rows=t=>t.trim().split('\n').map(x=>x.trim()).filter(Boolean), ths=Object.keys(d.themes), per=y=>d.periods.findIndex((p,i)=>y<p[2]+1||i===d.periods.length-1);
 const need=(c,n,l)=>{ if(c.length!==n) throw Error(`${key}: ${c.length} parts, wanted ${n}: ${l}`); return c; }, theme=(t,l)=>{ if(!ths.includes(t)) throw Error(key+' theme: '+l); return t; }, topicOk=(t,l)=>{ if(!S.subs.some(s=>s.id===t)) throw Error(key+' topic: '+l); return t; };
 const events=rows(d.events).map(l=>{const big=l.startsWith('* '),c=need((big?l.slice(2):l).split(' | '),8,l);return {at:+c[0],date:c[1],name:c[2],theme:theme(c[3],l),topic:topicOk(c[4],l),why:c[5],what:c[6],led:c[7],big,period:per(+c[0])};});
 events.forEach((e,i)=>{ if(!e.at||i&&e.at<events[i-1].at) throw Error(key+' out of order: '+e.name); });
 const people=[]; let page='';
 for(const l of rows(d.people)){ const p=people.at(-1); if(l.startsWith('## ')) page=l.slice(3); else if(l.startsWith('# ')){const c=need(l.slice(2).split(' | '),5,l);people.push({page,name:c[0],theme:theme(c[1],l),life:c[2],role:c[3],topic:topicOk(c[4],l),roles:[],why:'',extra:''});} else if(l.startsWith('why ')) p.why=l.slice(4); else if(l.startsWith('extra ')) p.extra=l.slice(6); else {const [w,r]=need(l.split(' | '),2,l),[a,b]=w.split('-').map(Number);if(!(b>=a))throw Error(key+' role: '+l);p.roles.push({a,b,r});} }
 people.forEach(p=>{ if(!p.why||!p.roles.length) throw Error(key+' person: '+p.name); });
 const stats=[]; for(const l of rows(d.stats)){ if(l.startsWith('# ')){const c=need(l.slice(2).split(' | '),2,l);stats.push({name:c[0],theme:theme(c[1],l),rows:[]});} else stats.at(-1).rows.push(need(l.split(' | '),3,l)); }
 HIST[key]={S,key,...d,events,people,stats,terms:rows(d.terms).map(l=>need(l.split(' | '),2,l)),ths};
};

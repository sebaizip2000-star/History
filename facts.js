// The "Quick learn" pages, made from data/: key people, events, statistics and key words for each section, each page with a self-test.
const FACTS=[], FPAGES=[];
{
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const add=(H,kind,name,why,lead,heads,pages)=>{ const x={id:H.key+'-'+kind,sec:H.S.n,kind,name:`${H.S.name}: ${name.toLowerCase()}`,short:name,why,lead,pages:[],groups:[]};
 for(const [t,say,rows,flip] of pages){ const g={t,was:t,heads,say:say?[say]:[],rows:rows.map(c=>({c}))}, y={id:x.id+'-'+slug(t),name:t,set:x,groups:[g]}; x.groups.push(g); x.pages.push(y); FPAGES.push(y); }
 FACTS.push(x); };
for(const H of Object.values(HIST)){
 const by=[...new Set(H.people.map(p=>p.page))];
 add(H,'people','Key people','Who they were and why they matter','Know what each person did, and one thing it changed.',['Person','Role','Why they matter'],by.map(b=>[b,'',H.people.filter(p=>p.page===b).map(p=>[p.name,p.role,p.why+(p.extra?`<small class="plus">${p.extra}</small>`:'')])]));
 add(H,'events','Events','Why they happened and what they led to','Every cause and consequence question starts here.',['Event','Why it happened','What it led to'],H.periods.map((p,i)=>[p[0],`${p[1]}–${p[2]}. For the full story of each event, use the Timeline button or the notes.`,H.events.filter(e=>e.period===i).map(e=>[`${e.name}<small class="plus">${e.date}</small>`,e.why,e.led])]));
 add(H,'stats','Statistics','Figures to prove your points, by theme','A figure only earns marks if you say what it proves. “Textbook figure” means that school books use it, but it could not be confirmed in another source.',['What it measures','Figure','What it proves'],H.stats.map(s=>[s.name,'',s.rows]));
 add(H,'words','Key words','Terms you need to use correctly','Using these exactly makes an answer sound precise.',['Word','Meaning'],[['Key words','',H.terms]]);
}
}

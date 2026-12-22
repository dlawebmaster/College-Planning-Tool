/* FINDER: search, profiles, compare, and deadlines. Facts are in data/, dates in deadlines.js. */
(function(){
"use strict";
const F=FIGURES,E=ENGINE,D=COLLEGE_DATA,DL=DEADLINES,$=id=>document.getElementById(id);
const money=n=>n==null?"Not reported":"$"+Math.round(Math.max(0,n)).toLocaleString("en-US");
const pct=n=>n==null?"Not reported":n+"%";
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const C=D.rows.map(r=>{const o={};D.fields.forEach((f,i)=>o[f]=r[i]);return o;});
const byId=new Map(C.map(c=>[c.id,c]));
const INCOME=["$30,000 or less","$30,001 to $48,000","$48,001 to $75,000","$75,001 to $110,000","More than $110,000"];
const LEVEL={4:"4-year",2:"2-year",1:"Trade or certificate"}, CONTROL={1:"Public",2:"Private",3:"For-profit"}, SET=["","City","Suburb","Town","Rural"];
const ONLY=["","Men only.","Women only."];
const REGION_ORDER=DL.regions;
const dead=new Map(DL.schools.map(d=>[d.id,d]));
const day=(iso,y)=>new Date(iso+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",...(y?{year:"numeric"}:{})});
const daysTo=iso=>Math.ceil((new Date(iso+"T23:59:59")-new Date())/864e5);
const read=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==="object"?v:null}catch(e){return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};

/* ---------- what we know about the student ---------- */
const old=read("kl-finder")||{}, plan0=read("kl-plan")||{};
const me={state:F.states[plan0.state]?plan0.state:F.states[old.state]?old.state:"TX",
  income:[0,1,2,3,4].includes(plan0.income)?plan0.income:[0,1,2,3,4].includes(old.income)?old.income:null,
  sat:E.clamp(old.sat||0,0,1600), act:E.clamp(old.act||0,0,36), cmp:(Array.isArray(old.cmp)?old.cmp:[]).filter(i=>byId.has(i)).slice(0,4)};
const keep=()=>{write("kl-finder",me);const p=read("kl-plan");if(p){p.state=me.state;p.income=me.income;write("kl-plan",p);}};
const Q={q:"",st:me.state,level:"4",control:"",major:"",net:"",chance:"",setting:"",size:"",hbcu:false,sort:"size",n:20};

const inState=c=>c.control!==1||c.st===me.state;
const price=c=>inState(c)?c.tin:c.tout;
/* After-aid price is published for in-state students only at public colleges. */
const net=c=>!inState(c)?null:me.income!=null?c["n"+(me.income+1)]:c.net;
const netLabel=()=>me.income!=null?"after aid at your income":"average after aid";
function chance(c){
  if(c.open) return ["open","Open to all"];
  if(c.adm==null) return null;
  const useSat=me.sat>=400&&c.sat25, useAct=me.act>=1&&c.act25;
  const v=useSat?me.sat:me.act, lo=useSat?c.sat25:c.act25, hi=useSat?c.sat75:c.act75;
  if(c.adm<20) return ["reach","Reach"];
  if(useSat||useAct){
    if(v<lo) return c.adm>=70?["match","Match"]:["reach","Reach"];
    if(v>=hi&&c.adm>=50) return ["likely","Likely"];
    return ["match","Match"];
  }
  return c.adm<40?["reach","Reach"]:c.adm<75?["match","Match"]:["likely","Likely"];
}
const kind=c=>`${LEVEL[c.level]} ${CONTROL[c.control].toLowerCase()}`.replace("certificate public","certificate, public").replace("certificate private","certificate, private").replace("certificate for-profit","certificate, for-profit");
const size=n=>n<2000?"s":n<10000?"m":n<20000?"l":"x";

/* ---------- load extra data only when needed ---------- */
const VER="?v="+encodeURIComponent(D.release); /* new data gets a new address, so browsers do not reuse the old file */
const loads={};
const load=src=>loads[src]||(loads[src]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>{delete loads[src];no()};document.head.append(s)}));
let majorSet=null, majorText="";
async function pickMajor(t){
  t=t.trim().toLowerCase(); if(t===majorText) return;
  if(!t){majorSet=null;majorText="";return;}
  await load("data/majors.js"+VER); majorText=t; majorSet=new Set();
  const words=t.split(/\s+/);
  for(const [cip,name] of Object.entries(MAJOR_DATA.names)){
    const n=name.toLowerCase(); if(!words.every(w=>n.includes(w))) continue;
    let at=0; for(const g of MAJOR_DATA.schools[cip]||[]){at+=g;majorSet.add(C[at].id);}
  }
}

/* ---------- search ---------- */
function results(){
  const words=Q.q.toLowerCase().split(/\s+/).filter(Boolean);
  const out=C.filter(c=>{
    if(words.length){const t=(c.name+" "+c.city+" "+(F.states[c.st]?F.states[c.st].n:c.st)).toLowerCase().replace(/&/g," and "); if(!words.every(w=>t.includes(w)||c.name.toLowerCase().includes(w))) return false;}
    if(Q.st&&c.st!==Q.st) return false;
    if(Q.level&&c.level!==+Q.level) return false;
    if(Q.control&&c.control!==+Q.control) return false;
    if(Q.setting&&c.setting!==+Q.setting) return false;
    if(Q.size&&size(c.size)!==Q.size) return false;
    if(Q.hbcu&&!c.hbcu) return false;
    if(Q.net){const n=net(c);if(n==null||n>+Q.net) return false;}
    if(Q.chance){const k=chance(c);if(!k||(k[0]==="open"?"likely":k[0])!==Q.chance) return false;}
    if(majorSet&&!majorSet.has(c.id)) return false;
    return true;});
  const last=v=>v==null?Infinity:v, by={size:(a,b)=>b.size-a.size,net:(a,b)=>last(net(a))-last(net(b)),grad:(a,b)=>(b.grad??-1)-(a.grad??-1),
    adm:(a,b)=>last(a.open?101:a.adm)-last(b.open?101:b.adm),earn:(a,b)=>(b.earn??-1)-(a.earn??-1),name:(a,b)=>a.name.localeCompare(b.name)};
  return out.sort(by[Q.sort]);
}
const inPlan=id=>((read("kl-plan")||{}).opts||[]).some(o=>o&&o.cid===id);
const buttons=c=>`<div class="does"><button type="button" class="btn small" data-act="add" data-id="${c.id}" ${inPlan(c.id)?"disabled":""}>${inPlan(c.id)?"In my plan":"Add to my plan"}<span class="sr"> ${esc(c.name)}</span></button>
  <button type="button" class="btn line small" data-act="cmp" data-id="${c.id}" aria-pressed="${me.cmp.includes(c.id)}">${me.cmp.includes(c.id)?"Comparing":"Compare"}<span class="sr"> ${esc(c.name)}</span></button></div>`;
function row(c){
  const k=chance(c),d=dead.get(c.id),next=d&&d.dates.find(x=>daysTo(x[0])>0);
  return `<li class="col"><div><h3><a href="#c=${c.id}">${esc(c.name)}</a></h3><p class="hint">${esc(c.city)}, ${esc(c.st)}. ${kind(c)}, ${c.size.toLocaleString("en-US")} undergraduates${c.hbcu?", HBCU":""}${c.gender===1?", men only":c.gender===2?", women only":""}</p>
  <p class="facts">${net(c)!=null?`<span><b>${money(net(c))}</b> a year ${me.income!=null&&c.level===1?"after aid":netLabel()}</span>`:`<span><b>${money(price(c))}</b> tuition and fees${inState(c)?"":", out of state"}</span>`}<span><b>${pct(c.grad)}</b>${c.grad==null?" graduation rate":" graduate"}</span>${c.open?"":`<span><b>${pct(c.adm)}</b>${c.adm==null?" admission rate":" admitted"}</span>`}${k?`<span class="tag ${k[0]}">${k[1]}</span>`:""}</p>
  ${next?`<p class="hint" style="margin-top:6px">Next date: ${day(next[0],1)}, ${esc(next[1])}</p>`:d&&!d.rolling?`<p class="hint" style="margin-top:6px">Dates for ${DL.entry} have passed.</p>`:""}${d&&d.texan&&me.state==="TX"?`<p style="margin-top:6px"><a class="tag open" style="text-decoration:none" href="#c=${c.id}">Texan discount</a></p>`:""}</div>${buttons(c)}</li>`;
}
const opt=(list,v)=>list.map(([k,t])=>`<option value="${k}" ${String(v)===String(k)?"selected":""}>${esc(t)}</option>`).join("");
const sel=(id,label,list,v)=>`<div class="f"><div class="frow"><label for="${id}">${label}</label></div><select id="${id}">${opt(list,v)}</select></div>`;
const states=Object.entries(F.states).map(([k,v])=>[k,v.n]).sort((a,b)=>a[1].localeCompare(b[1]));
const aboutMe=()=>`<details class="panel filters" ${me.income==null&&!me.sat&&!me.act?"open":""}><summary>About me: ${esc(F.states[me.state].n)}${me.income!=null?", "+INCOME[me.income]:""}${me.sat?", SAT "+me.sat:me.act?", ACT "+me.act:""}</summary>
  <p class="hint">Optional. This changes the prices and the reach, match, and likely labels. It stays in this browser.</p>
  <div class="grid">${sel("me-state","Home state",states,me.state)}${sel("me-income","Family income",[["","Rather not say"],...INCOME.map((t,i)=>[i,t])],me.income==null?"":me.income)}
  <div class="f"><div class="frow"><label for="me-sat">SAT total</label></div><input class="txt" id="me-sat" type="number" min="400" max="1600" step="10" inputmode="numeric" value="${me.sat||""}" placeholder="400 to 1600"></div>
  <div class="f"><div class="frow"><label for="me-act">or ACT</label></div><input class="txt" id="me-act" type="number" min="1" max="36" inputmode="numeric" value="${me.act||""}" placeholder="1 to 36"></div></div></details>`;
const V={};
V.search=()=>`<h1>Find a college</h1><p class="lead">Search ${C.length.toLocaleString("en-US")} colleges and career schools. Add the ones you like to your plan at their real prices.</p>
  ${aboutMe()}
  <div class="search"><div class="f"><div class="frow"><label for="q">College name or city</label></div><input class="txt" id="q" type="search" value="${esc(Q.q)}" autocomplete="off"></div>
  <div class="f"><div class="frow"><label for="major">Major or career field</label></div><input class="txt" id="major" type="search" value="${esc(Q.major)}" placeholder="Nursing, computer, welding" autocomplete="off"></div></div>
  <details class="filters" id="more" ${window.innerWidth>760?"open":""}><summary>Filters</summary><div class="grid" style="margin-top:0">
  ${sel("f-st","Where",[["","Any state"],...states],Q.st)}${sel("f-level","Kind of school",[["","All"],["4","4-year"],["2","2-year"],["1","Trade or certificate"]],Q.level)}
  ${sel("f-control","Public or private",[["","Either"],["1","Public"],["2","Private"],["3","For-profit"]],Q.control)}
  ${sel("f-net","Yearly price after aid",[["","Any"],["10000","Under $10,000"],["15000","Under $15,000"],["20000","Under $20,000"],["30000","Under $30,000"]],Q.net)}
  ${sel("f-chance","My chances",[["","Any"],["likely","Likely"],["match","Match"],["reach","Reach"]],Q.chance)}
  ${sel("f-size","Size",[["","Any"],["s","Under 2,000"],["m","2,000 to 9,999"],["l","10,000 to 19,999"],["x","20,000 or more"]],Q.size)}
  ${sel("f-setting","Setting",[["","Any"],["1","City"],["2","Suburb"],["3","Town"],["4","Rural"]],Q.setting)}
  ${sel("f-sort","Sort by",[["size","Largest first"],["net","Lowest price after aid"],["grad","Highest graduation rate"],["adm","Hardest to get into"],["earn","Highest pay after 10 years"],["name","Name"]],Q.sort)}</div>
  <label class="check"><input type="checkbox" id="f-hbcu" ${Q.hbcu?"checked":""}><span>HBCUs only</span></label></details>
  <div id="hits"></div>`;
function hits(){
  const el=$("hits"); if(!el) return; const r=results();
  el.innerHTML=`<p class="sumline" role="status">${r.length.toLocaleString("en-US")} ${r.length===1?"school":"schools"}</p>${r.length?`<ul class="list" style="margin-top:14px">${r.slice(0,Q.n).map(row).join("")}</ul>${r.length>Q.n?`<button type="button" class="btn line" data-act="more">Show 20 more</button>`:""}`
    :`<div class="notice" style="margin-top:14px">No schools match all of that. ${Q.st?`Try searching any state, or`:"Try"} removing a filter. <button type="button" class="textbtn" data-act="clear">Clear filters</button></div>`}
  <p class="hint" style="margin-top:22px">Reach, match, and likely are a rough guide based on the admission rate and test scores. They do not look at grades, class rank, or essays, and they are not a prediction.</p>`;
}

/* ---------- deadlines ---------- */
/* daysTo counts the due date itself, so take one off for the label */
const left=iso=>{const n=daysTo(iso)-1;return n<1?"due today":n===1?"1 day left":n+" days left"};
const dates=d=>`${d.dates.length?`<ul class="dl">${d.dates.map(([iso,t])=>`<li class="${daysTo(iso)>0?"":"past"}"><time datetime="${iso}">${day(iso)}</time><span>${esc(t)}${daysTo(iso)>0?(daysTo(iso)<=30?` <b>(${left(iso)})</b>`:""):" (passed)"}</span></li>`).join("")}</ul>`:""}${d.rolling?`<p style="margin-top:6px">${esc(d.rolling)}.</p>`:""}`;
const TEST={optional:"SAT or ACT optional",required:"SAT or ACT required",maybe:"SAT or ACT"};
const terms=d=>`<p class="hint" style="margin-top:6px">${TEST[d.test]}${d.testNote?": "+esc(d.testNote):""}. ${d.feeNote?esc(d.feeNote):d.fee===0?"No application fee":d.fee?`$${d.fee} application fee`:"Check the site for the application fee"}. <a href="${esc(d.src)}" target="_blank" rel="noopener">Check on the college’s site</a></p>`;
const texan=d=>d.texan&&me.state==="TX"?`<div class="good"><b>For Texans:</b> ${esc(d.texan)}${d.texanSrc?` <a href="${esc(d.texanSrc)}" target="_blank" rel="noopener">See the rules</a>`:""}</div>`:"";
/* Where we have no dates, send people to a search of the college's own site. */
const lookup=c=>{let h="";try{h=new URL(c.web).hostname.replace(/^www\d?\./,"")}catch(e){}
  return "https://www.google.com/search?q="+encodeURIComponent((h?"site:"+h+" ":c.name+" ")+`first-year application deadline ${DL.entry}`)};
let dlMore=false;
const dlLink=(st,id)=>`#deadlines=${st}${id?"-"+id:""}`;
V.deadlines=(id,st)=>{
  st=st||me.state; const inSt=C.filter(c=>c.st===st&&c.level!==1),known=DL.schools.filter(d=>byId.get(d.id).st===st),pick=id&&byId.get(id);
  const rest=inSt.filter(c=>!dead.has(c.id)),four=rest.filter(c=>c.level===4),two=rest.filter(c=>c.level===2);
  const og=(t,L)=>L.length?`<optgroup label="${t}">${L.map(c=>`<option value="${c.id}" ${c.id===id?"selected":""}>${esc(c.name)}</option>`).join("")}</optgroup>`:"";
  const item=d=>{const c=byId.get(d.id);return `<li class="col"><div><h3><a href="#c=${d.id}">${esc(c.name)}</a></h3>${c.hbcu||c.gender?`<p class="hint">${[c.hbcu?"HBCU.":"",ONLY[c.gender]].filter(Boolean).join(" ")}</p>`:""}${dates(d)}${terms(d)}${texan(d)}</div>${buttons(c)}</li>`};
  const plain=c=>`<li class="col"><div><h3><a href="#c=${c.id}">${esc(c.name)}</a></h3><p class="hint">${esc(c.city)}. ${c.open?"Open admission, so there may be no deadline. Check the start date for classes.":c.adm!=null?`${c.adm}% admitted.`:""} <a href="${esc(lookup(c))}" target="_blank" rel="noopener">Look up its deadline<span class="sr"> for ${esc(c.name)}</span></a></p></div>${pick?buttons(c):""}</li>`;
  const big=[...four].sort((a,b)=>b.size-a.size),show=dlMore?big:big.slice(0,12),name=F.states[st].n;
  return `<h1>College deadlines by state</h1><p class="lead">For first-year students starting ${DL.entry}. Pick a state, then a college.</p>
  <div class="panel"><div class="grid" style="margin-top:0">${sel("dl-st","State",states,st)}
    <div class="f" style="grid-column:span 2"><div class="frow"><label for="dl-col">College</label></div><select id="dl-col"><option value="">All colleges in ${esc(name)}</option>${og("Dates checked",known.map(d=>byId.get(d.id)))}${og("4-year colleges",four)}${og("Community and 2-year colleges",two)}</select></div></div>
    <button type="button" class="textbtn" data-act="dl-copy">Copy a link to this list</button></div>
  <div class="due"><b>${esc(name)} financial aid (${DL.aidYear} FAFSA)</b><br>${esc(DL.aid[st])} <a href="https://studentaid.gov/apply-for-aid/fafsa/fafsa-deadlines" target="_blank" rel="noopener">Check StudentAid.gov</a>${me.state!==st?`<br>State grants are mostly for people who live in that state. As a ${esc(F.states[me.state].n)} resident, follow your own state’s date too. Pell and federal loans go with you.`:""}</div>
  ${pick?`<section class="panel"><ul class="list">${dead.has(id)?item(dead.get(id)):plain(pick)}</ul>${dead.has(id)?"":`<p class="hint">We have not checked this college’s dates yet. The link searches its own website.</p>`}</section>`
  :`${known.length?REGION_ORDER.map((r,i)=>[r,known.filter(d=>d.region===i)]).filter(x=>x[1].length).map(([r,L])=>`<section class="panel"><h2>${r===name?"Dates we checked":r}</h2><ul class="list">${L.map(item).join("")}</ul></section>`).join(""):""}
  ${big.length?`<section class="panel"><h2>${known.length?"More":"Largest"} 4-year colleges in ${esc(name)}</h2><p class="hint">We have not checked these dates. Each link searches the college’s own website.</p><ul class="list" style="margin-top:12px">${show.map(plain).join("")}</ul>${big.length>show.length?`<button type="button" class="btn line small" data-act="dl-more">Show all ${big.length}</button>`:""}</section>`:""}
  ${two.length?`<p class="hint" style="margin-bottom:12px">Community and 2-year colleges are in the College menu above. Most take applications until classes start.</p>`:""}`}
  <p class="hint">${known.length?`We read the dates on each college’s own site on ${DL.checked}. They can change, so confirm before you count on one. `:""}Application fees can often be waived if money is tight. Ask your counselor or the admission office.</p>`;
};

/* ---------- compare ---------- */
V.compare=()=>{
  const cs=me.cmp.map(i=>byId.get(i));
  if(!cs.length) return `<h1>Compare colleges</h1><p class="lead">Pick up to four from the search page and they will line up here.</p><a class="btn" href="#search">Search colleges</a>`;
  const line=(t,f,show,best)=>{const v=cs.map(f),nums=v.filter(x=>typeof x==="number"),b=best&&nums.length>1&&new Set(nums).size>1?Math[best](...nums):null;
    return `<tr><th scope="row">${t}</th>${v.map(x=>`<td class="${b!==null&&x===b?"best":""}">${show(x)}</td>`).join("")}</tr>`};
  const grp=t=>`<tr class="grp"><th scope="row" colspan="${cs.length+1}">${t}</th></tr>`, text=x=>x==null||x===""?"Not reported":esc(x);
  return `<h1>Compare colleges</h1><p class="lead">${me.income!=null?`Prices after aid are for families earning ${INCOME[me.income]}.`:`Add your family income on the <a href="#search">search page</a> to see prices for families like yours.`}</p>
  <div class="panel scroll" tabindex="0" role="region" aria-label="College comparison"><table class="cmp"><thead><tr><td></td>${cs.map(c=>`<th scope="col"><a href="#c=${c.id}">${esc(c.name)}</a></th>`).join("")}</tr></thead><tbody>
  ${line("Place",c=>c.city+", "+c.st,text)}${line("Kind",kind,text)}${line("Undergraduates",c=>c.size,x=>x.toLocaleString("en-US"))}${line("Setting",c=>SET[c.setting],text)}
  ${grp("Cost for one year")}${line("Tuition and fees for you",price,money,"min")}${line("Housing and food",c=>c.on??c.off,money,"min")}${line("After aid",net,x=>x==null?"Not published for you":money(x),"min")}
  ${grp("Getting in")}${line("Your chances",c=>{const k=chance(c);return k?k[1]:null},text)}${line("Admitted",c=>c.open?"Open to all":c.adm,x=>typeof x==="string"?x:pct(x))}${line("Middle SAT scores",c=>c.sat25?`${c.sat25} to ${c.sat75}`:null,text)}${line("Middle ACT scores",c=>c.act25?`${c.act25} to ${c.act75}`:null,text)}
  ${line("Next deadline",c=>{const d=dead.get(c.id);if(!d)return "See its site";const n=d.dates.find(x=>daysTo(x[0])>0);return n?`${day(n[0],1)}: ${n[1]}`:d.rolling||"Passed for "+DL.entry},text)}
  ${grp("How students do")}${line("Graduate",c=>c.grad,pct,"max")}${line("Pell students who graduate",c=>c.gradPell,pct,"max")}${line("Black students who graduate",c=>c.gradBlack,pct,"max")}${line("Come back for year two",c=>c.keep,pct,"max")}
  ${line("Typical pay 10 years after starting",c=>c.earn,money,"max")}${line("Typical federal debt at graduation",c=>c.debt,money,"min")}
  <tr><th scope="row"><span class="sr">Actions</span></th>${cs.map(c=>`<td><button type="button" class="btn small" data-act="add" data-id="${c.id}" ${inPlan(c.id)?"disabled":""}>${inPlan(c.id)?"In my plan":"Add to my plan"}</button><br><button type="button" class="textbtn" data-act="cmp" data-id="${c.id}">Remove</button></td>`).join("")}</tr></tbody></table></div>`;
};

/* ---------- profile ---------- */
V.profile=id=>{
  const c=byId.get(id); if(!c) return `<h1>We could not find that college</h1><p class="lead">It may have closed or merged.</p><a class="btn" href="#search">Search colleges</a>`;
  const k=chance(c),d=dead.get(c.id),ns=[c.n1,c.n2,c.n3,c.n4,c.n5],mx=Math.max(...ns.map(n=>n||0),1),per=c.level===1?"":" a year";
  const li=(t,v)=>`<li>${t}<b>${v}</b></li>`;
  return `<p style="margin-bottom:14px"><a href="#search">Back to search</a></p><h1>${esc(c.name)}</h1>
  <p class="lead" style="margin-bottom:14px">${esc(c.city)}, ${esc(F.states[c.st]?F.states[c.st].n:c.st)}. ${kind(c)}${SET[c.setting]?", "+SET[c.setting].toLowerCase():""}, ${c.size.toLocaleString("en-US")} undergraduates${c.hbcu?", historically Black college":""}${c.gender===1?", men only":c.gender===2?", women only":""}.</p>
  ${buttons(c)}<p style="margin:16px 0 22px">${c.web?`<a href="${esc(c.web)}" target="_blank" rel="noopener">College website</a> &nbsp; `:""}${c.calc?`<a href="${esc(c.calc)}" target="_blank" rel="noopener">Net price calculator</a> &nbsp; `:""}<a href="https://collegescorecard.ed.gov/school/?${c.id}" target="_blank" rel="noopener">College Scorecard</a></p>
  ${c.control===3?`<div class="warn" style="margin-bottom:20px">This is a for-profit school. Compare its price, graduation rate, and pay with a public community college before you sign anything.</div>`:""}
  ${d?`<section class="panel"><h2>Deadlines for ${DL.entry}</h2>${dates(d)}${terms(d)}${texan(d)}</section>`:""}
  <section class="panel"><h2>What it costs</h2><p class="hint">Published prices for ${esc(D.year.replace("-","–"))}, before aid.</p><div class="detail"><ul class="amt">
    ${c.control===1&&c.level!==1?li("Tuition and fees, in state",money(c.tin))+li("Tuition and fees, out of state",money(c.tout)):li(c.level===1?"Tuition and fees for the program":"Tuition and fees",money(c.tin))}
    ${li("Books and supplies",money(c.books))}${c.on!=null?li("Housing and food on campus",money(c.on)):""}${li("Housing and food off campus",money(c.off))}${li("Personal and transportation",money(c.oon))}</ul>
    <div><h3>What families really pay${per}</h3><p class="hint">Average after grants and scholarships${c.control===1?", in-state students":""}, by family income.</p>${ns.some(n=>n!=null)?`<ul class="inc">${ns.map((n,i)=>`<li class="${me.income===i?"me":""}"><span>${INCOME[i]}</span>${n==null?"<span></span>":`<span><i style="width:${Math.max(0,n)/mx*100}%"></i></span>`}<b>${n==null?"n/a":money(n)}</b></li>`).join("")}</ul>`:`<p style="margin-top:8px">Not reported.</p>`}
    ${c.level===2&&c.control===1?`<p class="hint" style="margin-top:8px">Tuition may be lower if you live in the college’s district.</p>`:""}</div></div></section>
  <section class="panel"><h2>Getting in</h2>${c.open?`<p style="margin-top:8px">Open admission. Anyone with a high school diploma or GED can enroll, though some programs have their own requirements.</p>`:`<ul class="amt" style="margin-top:8px">${li("Applicants admitted",pct(c.adm))}${c.sat25?li("Middle half of SAT scores",`${c.sat25} to ${c.sat75}`):""}${c.act25?li("Middle half of ACT scores",`${c.act25} to ${c.act75}`):""}${k?li(me.sat||me.act?"Your chances, a rough guide":"Your chances, by admission rate only",k[1]):""}</ul>
    <p class="hint" style="margin-top:10px">${c.st==="TX"&&c.control===1&&c.level===4?"Texas public universities also admit some students automatically by class rank. Ask your counselor where you stand. ":""}Check the college’s site for its test policy, essays, and required classes.</p>`}</section>
  <section class="panel"><h2>How students do</h2><ul class="amt" style="margin-top:8px">${li("Graduate",pct(c.grad))}${li("Pell Grant students who graduate",pct(c.gradPell))}${li("Black students who graduate",pct(c.gradBlack))}${li("Hispanic students who graduate",pct(c.gradHisp))}${li("Come back for a second year",pct(c.keep))}${li("Typical pay 10 years after starting",money(c.earn))}${li("Typical federal debt at graduation",money(c.debt))}${li("Students for each teacher",c.ratio??"Not reported")}</ul>
    <p class="hint" style="margin-top:10px">Graduation counts full-time students who started here and finished within one and a half times the normal length, such as six years for a four-year degree. Transfers out are not counted as finishing. Rates for small groups can swing a lot.</p></section>
  <section class="panel"><h2>Majors and programs</h2><div id="progs"><p class="hint">Loading programs…</p></div></section>`;
};
let progAll=false;
async function programs(id){
  const c=byId.get(id),el=$("progs"); if(!c||!el) return;
  try{await Promise.all([load(`data/programs-${c.st}.js`+VER),load("data/majors.js"+VER)]);}catch(e){ if($("progs"))$("progs").innerHTML=`<p class="hint">Programs did not load. Check your connection and open this page again.</p>`;return;}
  if(!$("progs")||route().id!==id) return;
  const L=(PROGRAMS[c.st]||{})[id]||[],CR={3:"Bachelor’s",2:"Associate",1:"Certificate"};
  if(!L.length){$("progs").innerHTML=`<p class="hint">No programs reported.</p>`;return;}
  const show=progAll?L:L.slice(0,12);
  $("progs").innerHTML=`<p class="hint">Most popular first. Pay is the typical amount five years after graduating.</p><div class="scroll" tabindex="0" role="region" aria-label="Majors table"><table class="majors"><thead><tr><th scope="col">Program</th><th scope="col">Award</th><th scope="col">Graduates a year</th><th scope="col">Pay, from here</th><th scope="col">Pay, nationwide</th></tr></thead><tbody>
  ${show.map(([cip,cr,n,e])=>`<tr><td>${esc(MAJOR_DATA.names[cip]||cip)}</td><td>${CR[cr]}</td><td>${n.toLocaleString("en-US")}</td><td>${e?money(e):"n/a"}</td><td>${MAJOR_DATA.national[cip+cr]?money(MAJOR_DATA.national[cip+cr]):"n/a"}</td></tr>`).join("")}</tbody></table></div>
  ${L.length>show.length?`<button type="button" class="btn line small" style="margin-top:14px" data-act="progs">Show all ${L.length} programs</button>`:""}<p class="hint" style="margin-top:10px">Pay is left out when too few graduates reported.</p>`;
}

/* ---------- running the page ---------- */
const route=()=>{const h=location.hash.slice(1),m=h.match(/^c=(\d+)$/);const d=h.match(/^deadlines=([A-Z]{2})(?:-(\d+))?$/); if(d&&F.states[d[1]]){const x=byId.get(+d[2]);return {v:"deadlines",st:d[1],id:x&&x.st===d[1]?x.id:0};}
  return m?{v:"profile",id:+m[1]}:{v:["search","deadlines","compare"].includes(h)?h:"search"}};
const nav=r=>$("nav").innerHTML=[["search","Search"],["deadlines","Deadlines"],["compare",`Compare (${me.cmp.length})`]].map(([k,t])=>`<li><a href="#${k}" ${k===r.v?'aria-current="page"':""}>${t}</a></li>`).join("");
function draw(move){const r=route();$("view").innerHTML=V[r.v](r.id,r.st);nav(r);if(r.v==="search")hits();if(r.v==="profile"){progAll=false;programs(r.id);}
  if(move){window.scrollTo(0,0);$("main").focus({preventScroll:true});}}
let tt;function toast(h){const t=$("toast");t.innerHTML=h;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,6000)}
function addToPlan(id){
  const c=byId.get(id),p=read("kl-plan")||{},opts=Array.isArray(p.opts)?p.opts:[];
  if(opts.some(o=>o&&o.cid===id)) return true;
  if(opts.length>=4){toast(`Your plan already has four. <a style="color:#fff" href="planner.html#schools">Remove one first</a>`);return false;}
  opts.push(E.fromCollege(c,me.state,me.income,Math.max(0,...opts.map(o=>+o.id||0))+1));
  if(!write("kl-plan",{...p,opts,state:me.state,income:me.income})){toast("This browser is blocking saves, so we could not add it.");return false;}
  toast(`Added. <a style="color:#fff" href="planner.html#schools">Open my plan</a>`);return true;
}
let wait;
document.addEventListener("input",e=>{
  const id=e.target.id;
  if(id==="q"||id==="major"){clearTimeout(wait);wait=setTimeout(async()=>{if(!$("q"))return;Q.q=$("q").value;Q.major=$("major").value;Q.n=20;
    {try{await pickMajor(Q.major)}catch(x){toast("The list of majors did not load. Try again.")}} hits();},200);}
});
document.addEventListener("change",e=>{
  const el=e.target,id=el.id;
  if(id==="dl-st"||id==="dl-col"){dlMore=false;history.replaceState(null,"",dlLink($("dl-st").value,id==="dl-col"?el.value:""));draw();$(id).focus({preventScroll:true});return;}
  if(id.startsWith("f-")){const k=id.slice(2);Q[k]=k==="hbcu"?el.checked:el.value;Q.n=20;hits();}
  if(id.startsWith("me-")){const k=id.slice(3);
    if(k==="state"){if(Q.st===me.state&&Q.st){Q.st=el.value;if($("f-st"))$("f-st").value=Q.st;}me.state=el.value;}
    if(k==="income") me.income=el.value===""?null:+el.value;
    if(k==="sat") {me.sat=el.value?E.clamp(+el.value,400,1600):0;el.value=me.sat||"";}
    if(k==="act") {me.act=el.value?E.clamp(+el.value,1,36):0;el.value=me.act||"";}
    keep();hits();}
});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]"); if(!b) return; const a=b.dataset.act,id=+b.dataset.id;
  if(a==="add"&&addToPlan(id)){b.disabled=true;b.firstChild.textContent="In my plan";}
  if(a==="cmp"){const on=me.cmp.includes(id);
    if(!on&&me.cmp.length>=4) return toast(`You can compare four at a time. <a style="color:#fff" href="#compare">Open compare</a>`);
    me.cmp=on?me.cmp.filter(x=>x!==id):[...me.cmp,id];keep();
    if(route().v==="compare") return draw();
    b.setAttribute("aria-pressed",!on);b.firstChild.textContent=on?"Compare":"Comparing";nav(route());}
  if(a==="more"){const at=Q.n;Q.n+=20;hits();const x=document.querySelectorAll("#hits .col h3 a")[at];if(x)x.focus({preventScroll:true});}
  if(a==="clear"){Object.assign(Q,{q:"",st:"",level:"",control:"",major:"",net:"",chance:"",setting:"",size:"",hbcu:false,n:20});majorSet=null;majorText="";draw();}
  if(a==="dl-more"){dlMore=true;draw();}
  if(a==="dl-copy"){const u=location.href.split("#")[0]+dlLink($("dl-st").value,$("dl-col").value);
    (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Link copied"),()=>toast(`Copy this link: ${esc(u)}`));}
  if(a==="progs"){progAll=true;programs(route().id);}
});
window.addEventListener("hashchange",()=>{if(location.hash!=="#main")draw(true)});
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});
document.querySelector("[data-checked]").textContent=F.checked;$("rel").textContent=D.release;$("yr").textContent=D.year.replace("-","–");
draw();
})();

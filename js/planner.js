/* PLANNER: screens, saving, sharing, printing. Math is in engine.js, figures in figures.js. */
(function(){
"use strict";
const F=FIGURES, E=ENGINE, $=id=>document.getElementById(id);
const money=n=>(n<-.5?"-$":"$")+Math.abs(Math.round(n)).toLocaleString("en-US");
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const day=iso=>new Date(iso+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
const daysTo=iso=>Math.ceil((new Date(iso+"T23:59:59")-new Date())/864e5);
const KEY="kl-plan";
const TYPES={uniIn:"Public university, in state",uniOut:"Public university, out of state",private:"Private college",
  transfer:"Community college, then transfer",cc:"Community college",trade:"Trade or career program"};
const COST={tuition:["Tuition and fees","The published price for classes and required fees. Many students pay less after aid."],
  living:["Housing and food","Dorm and meal plan, or rent and groceries. If you live at home, count only what it adds to the family budget."],
  books:["Books and supplies","Textbooks, a laptop, tools, uniforms, and class materials."],
  transport:["Transportation","Gas, bus passes, parking, and trips home."],
  personal:["Personal","Phone, clothes, laundry, and surprises."]};
const INCOME=["$30,000 or less","$30,001 to $48,000","$48,001 to $75,000","$75,001 to $110,000","More than $110,000"];
const GRADES=[["6","6th"],["7","7th"],["8","8th"],["9","9th"],["10","10th"],["11","11th"],["12","12th"],["college","In college"]];
const STEPS=[["about","About you"],["schools","Schools"],["money","Money"],["results","Results"],["next","To do"]];

/* ---------- state ---------- */
const fresh=()=>({v:1,grade:"12",state:"TX",income:null,indep:false,infl:3,pellMode:"unsure",pell:0,outside:0,family:0,job:0,saved:0,monthly:0,
  salary:F.exampleSalary,opts:[E.newOption("uniIn",1),E.newOption("transfer",2)],done:{},open:1});
/* Saved and shared plans are read field by field, so a damaged or tampered link can't put anything odd on the page. */
function clean(x){
  const d=fresh(); if(!x||typeof x!=="object") return d;
  const num=(v,def,hi=1e6)=>Number.isFinite(+v)?E.clamp(+v,0,hi):def;
  const s={...d};
  if(GRADES.some(g=>g[0]===String(x.grade))) s.grade=String(x.grade);
  if(Object.hasOwn(F.states,x.state)) s.state=x.state;
  s.indep=x.indep===true; if([0,1,2,3,4].includes(x.income)) s.income=x.income; s.infl=num(x.infl,3,10);
  if(["unsure","none","some","max"].includes(x.pellMode)) s.pellMode=x.pellMode;
  s.pell=num(x.pell,0,F.pellMax);
  for(const k of ["outside","family","job","saved","monthly","salary"]) s[k]=num(x[k],d[k]);
  if(Array.isArray(x.opts)){
    s.opts=x.opts.slice(0,4).filter(o=>o&&Object.hasOwn(TYPES,o.type)).map((o,i)=>{
      const n=E.newOption(o.type,i+1);
      n.name=String(o.name||"").slice(0,60); n.home=o.home===true; n.aid=num(o.aid,0); n.aidOk=o.aidOk!==false;
      if(n.months) n.months=E.clamp(o.months,1,48);
      n.phases.forEach((p,j)=>{const q=(o.phases||[])[j]||{}; if(q.years) p.years=E.clamp(q.years,.5,8);
        E.COSTS.forEach(k=>p.c[k]=num((q.c||{})[k],p.c[k]));});
      if(Number.isInteger(o.cid)&&o.sc&&typeof o.sc==="object"){ /* a real college added from the finder */
        const c=o.sc,w=Array.isArray(c.net)?c.net:[];
        n.cid=o.cid; n.place=String(o.place||"").slice(0,60); n.avg=o.avg===true;
        n.sc={pub:c.pub?1:0,st:Object.hasOwn(F.states,c.st)?c.st:""}; for(const k of ["tin","tout","on","other","fam","coa"]) n.sc[k]=num(c[k],0);
        n.sc.net=[0,1,2,3,4].map(j=>w[j]==null?null:num(w[j],0));
        const b=((o.phases||[])[0]||{}).base; if(b>=2020&&b<=2040) n.phases[0].base=Math.round(b);
      }
      return n;});
  }
  if(x.done&&typeof x.done==="object") for(const k of Object.keys(x.done).slice(0,80)) if(/^[a-z0-9-]{1,30}$/.test(k)&&x.done[k]===true) s.done[k]=true;
  s.open=s.opts[0]?s.opts[0].id:0;
  return s;
}
let S, shared=null, canSave=true;
const read=()=>{try{const t=localStorage.getItem(KEY);return t?JSON.parse(t):null}catch(e){return null}};
const save=()=>{if(shared)return;try{const t=JSON.stringify(S);t===JSON.stringify(fresh())?localStorage.removeItem(KEY):localStorage.setItem(KEY,t)}catch(e){canSave=false}};
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const dec=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))));
function takeLink(){
  const m=location.hash.match(/^#plan=([\w-]+)$/); if(!m) return false;
  try{shared=clean(dec(m[1]));S=shared;}catch(e){toast("That plan link is damaged. Ask for a new one.");}
  history.replaceState(null,"",shared?"#results":"#about"); return true;
}
S=clean(read());

/* ---------- small builders ---------- */
let uid=0;
const optName=o=>o.name.trim()||TYPES[o.type];
function field(label,path,value,{pre="$",suf="",help="",step=50,max=1e6,min=0,note="",cls=""}={}){
  const id="f"+(++uid);
  return `<div class="f ${cls}"><div class="frow"><label for="${id}">${label}</label>${help?`<button type="button" class="q" aria-expanded="false" aria-controls="${id}h" data-help><span class="sr">What is ${esc(label.toLowerCase())}?</span></button>`:""}</div>
  <div class="inp">${pre?`<span aria-hidden="true">${pre}</span>`:""}<input id="${id}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" value="${value}" data-path="${path}"${help?` aria-describedby="${id}h"`:""}>${suf?`<span class="suf">${suf}</span>`:""}</div>
  ${help?`<div class="help" id="${id}h" hidden>${help}</div>`:""}${note?`<p class="hint" style="margin-top:4px">${note}</p>`:""}</div>`;
}
const radios=(legend,name,list,val)=>`<fieldset class="radios"><legend>${legend}</legend>${list.map(([v,t])=>`<label><input type="radio" name="${name}" value="${v}" ${String(val)===v?"checked":""}><span>${t}</span></label>`).join("")}</fieldset>`;
const select=(id,label,list,val,cls="")=>`<div class="f ${cls}"><div class="frow"><label for="${id}">${label}</label></div><select id="${id}">${list.map(([v,t])=>`<option value="${v}" ${String(val)===String(v)?"selected":""}>${esc(t)}</option>`).join("")}</select></div>`;
const stateList=Object.entries(F.states).map(([k,v])=>[k,v.n]).sort((a,b)=>a[1].localeCompare(b[1]));
const stepnav=(back,next,label)=>`<div class="stepnav">${back?`<a class="btn line" href="#${back}">Back</a>`:"<span></span>"}${next?`<a class="btn" href="#${next}">${label}</a>`:""}</div>`;
const bar=t=>`<div class="bar" aria-hidden="true">${[["free",t.free],["own",t.own],["fed",t.fed],["rest",t.rest]].filter(x=>x[1]>=1).map(([k,v])=>`<i class="${k}" style="flex:${v}" title="${LAB[k]}: ${money(v)}"></i>`).join("")}</div>`;
const LAB={free:"Free money",own:"Family, job, and savings",fed:"Your federal student loans",rest:"Parent or private loans"};
const plural=(n,w)=>`${n} ${w}${n===1?"":"s"}`;

/* ---------- screens ---------- */
const V={};
V.about=()=>{
  const t=E.timing(S.grade);
  return `<h1>Where are you now?</h1><p class="lead">This sets your timeline and your to-do list. Parents: answer for your student.</p>
  ${dueBox()}
  <div class="panel">${radios("Current grade","grade",GRADES,S.grade)}
    <div class="grid">${select("state","Home state",stateList,S.state)}${select("income","Family income (optional)",[["","Rather not say"],...INCOME.map((t,i)=>[i,t])],S.income==null?"":S.income,"wide")}</div>
    <p class="hint" style="margin-top:8px">Income shows what families like yours pay at each college. It stays in this browser.</p>
    <div style="margin-top:16px">${`<label class="check"><input type="checkbox" id="indep" ${S.indep?"checked":""}><span>The FAFSA would treat me as independent<br><span class="hint">Most students under 24 are not. You may be if you are married, a parent, a veteran, were in foster care, or are homeless.</span></span></label>`}</div></div>
  <p>${S.grade==="college"?"We will plan from this school year on. Set the years you have left on the next step.":`You would start in fall ${t.startYear}. That is about ${plural(t.months,"month")} away.`}</p>
  ${stepnav("","schools","Choose schools")}`;
};
function dueBox(){
  if(S.state!=="TX"||!["12","college"].includes(S.grade)) return "";
  const n=daysTo(F.fafsa.texasPriority);
  return n>0?`<div class="due"><b>${n===1?"Today is the Texas priority date.":plural(n-1,"day")+" left for the Texas priority date."}</b> File the ${F.fafsa.form} FAFSA by ${day(F.fafsa.texasPriority)} to be first in line for state grants. <a href="https://studentaid.gov/h/apply-for-aid/fafsa" target="_blank" rel="noopener">Open the FAFSA</a></div>`:"";
}
V.schools=()=>`<h1>What are you considering?</h1>
  <p class="lead">Add up to four. Prices start at ${F.priceYear} national averages, so replace them with the real ones from each school’s website or award letter.</p>
  ${S.opts.length<4?`<div class="notice"><p><b>Looking at a real college?</b> Search every U.S. college and add its own prices here.</p><a class="btn small" style="margin-top:10px" href="colleges.html">Find colleges</a></div>`:""}
  ${S.opts.map((o,i)=>optPanel(o,i)).join("")}
  ${S.opts.length<4?`<div class="panel"><h2>Or add one at average prices</h2><div class="picks">${Object.entries(TYPES).map(([k,t])=>`<button type="button" class="pick" data-act="add" data-type="${k}">${t}</button>`).join("")}</div></div>`:""}
  <div class="panel"><h2>Price increases</h2><p class="hint">Prices usually rise each year, so later years cost more than today’s sticker.</p>
    <div class="grid">${field("Yearly increase","infl",S.infl,{pre:"",suf:"%",step:.5,max:10})}</div></div>
  ${stepnav("about","money","Add my money")}`;
function optPanel(o,i){
  const trade=o.type==="trade", canHome=o.type!=="trade";
  return `<section class="panel" aria-label="${esc(optName(o))}"><div class="ophead"><h2 data-oname="${i}">${esc(optName(o))}</h2><button type="button" class="textbtn" data-act="remove" data-i="${i}">Remove<span class="sr"> ${esc(optName(o))}</span></button></div>
  ${o.cid?`<p class="hint">${esc(TYPES[o.type].split(",")[0])} in ${esc(o.place)}. ${o.sc.pub&&o.type!=="trade"?(o.sc.st===S.state?"In-state price. ":"Out-of-state price. "):""}Prices are from ${o.phases[0].base||""}–${String((o.phases[0].base||0)+1).slice(2)}. <a href="colleges.html#c=${o.cid}">See the full profile</a></p>`:""}
  <div class="grid"><div class="f wide"><div class="frow"><label for="nm${i}">School or program name</label></div><input class="txt" id="nm${i}" data-name="${i}" maxlength="60" value="${esc(o.name)}" placeholder="Optional"></div>
  ${o.cid?"":select("ty"+i,"Type",Object.entries(TYPES),o.type,"wide")}
  ${trade?field("Program length",`opts.${i}.months`,o.months,{pre:"",suf:"months",step:1,max:48,min:1}):""}</div>
  ${canHome?`<div style="margin-top:18px">${radios(o.type==="transfer"?"Living situation at the university":"Living situation","home"+i,[["no","On campus or on my own"],["yes","At home with family"]],o.home?"yes":"no")}</div>`:""}
  ${o.phases.map((p,j)=>`<div class="phase"><h3>${o.type==="transfer"?(j?"Then the university, per year":"First, community college, per year"):trade?"Cost for the whole program":"Cost per year"}</h3>
    <div class="grid">${trade?"":field("Years",`opts.${i}.phases.${j}.years`,p.years,{pre:"",step:.5,max:8,min:.5})}${E.COSTS.filter(k=>!(o.cid&&!trade&&k==="transport")).map(k=>field(o.cid&&!trade&&k==="personal"?"Personal and transportation":COST[k][0],`opts.${i}.phases.${j}.c.${k}`,p.c[k],{help:COST[k][1]})).join("")}</div></div>`).join("")}
  <div class="phase"><h3>Money from this school or state</h3>${avgBox(o,i)}<div class="grid">${field(trade?"Grants and scholarships, total":"Grants and scholarships, per year",`opts.${i}.aid`,o.aid,{cls:"wide",help:"Free money tied to this choice, such as the school’s own scholarship or a state grant like the TEXAS Grant. Look for it on your award letter. Do not include loans or Pell."})}</div>
  ${trade?`<label class="check" style="margin-top:10px"><input type="checkbox" data-aidok="${i}" ${o.aidOk?"checked":""}><span>This program accepts federal aid<br><span class="hint">Ask the school before you count on it. Many bootcamps do not. Some job programs of 8 to 14 weeks can now qualify for a smaller Workforce Pell Grant.</span></span></label>`:""}</div>
  <p class="sumline" data-sum="${i}">${sumLine(o)}</p></section>`;
}
const texan=o=>{const d=window.DEADLINES&&S.state==="TX"&&DEADLINES.schools.find(x=>x.id===o.cid);return d&&d.texan?`<div class="good"><b>For Texans:</b> ${esc(d.texan)} If you expect to get it, add the amount below.</div>`:""};
function avgBox(o,i){
  if(!o.cid||o.type==="trade") return "";
  const n=E.netFor(o,S.income,S.state);
  if(o.sc.pub&&o.sc.st!==S.state) return `<p class="hint">Average grants are only published for in-state students at this college.</p>${texan(o)}`;
  if(S.income==null) return `<p class="hint">Add your family income in <a href="#about">About you</a> to see what families like yours pay here.</p>`;
  if(n==null||!o.sc.coa) return `<p class="hint">This college has not published a price for your income range.</p>`;
  return `<label class="check"><input type="checkbox" data-avg="${i}" ${o.avg?"checked":""}><span>Use the average grants for my income<br><span class="hint">Families at your income pay about ${money(n)} a year here after all grants. Pell is already included, so we do not add it twice. Your award may be higher or lower.</span></span></label>`;
}
const sumLine=o=>{const a=o.phases.map(p=>E.sum(E.COSTS.map(k=>p.c[k])));
  return o.type==="trade"?`${money(a[0])} for the program at ${o.cid&&o.phases[0].base?`${o.phases[0].base}–${String(o.phases[0].base+1).slice(2)}`:"today’s"} prices`:o.type==="transfer"?`${money(a[0])} a year, then ${money(a[1])} a year at ${o.cid&&o.phases[0].base?`${o.phases[0].base}–${String(o.phases[0].base+1).slice(2)}`:"today’s"} prices`:`${money(a[0])} a year at ${o.cid&&o.phases[0].base?`${o.phases[0].base}–${String(o.phases[0].base+1).slice(2)}`:"today’s"} prices`};

V.money=()=>{
  const t=E.timing(S.grade);
  return `<h1>What money can you bring?</h1><p class="lead">Leave a box at zero if you are not sure. These count toward every school on your list.</p>
  <div class="panel"><h2>Free money</h2><p class="hint">You never pay this back, so chase it first.</p>
    <div style="margin-top:18px">${radios("Will you get a Pell Grant?","pellMode",[["unsure","Not sure yet"],["none","Probably not"],["some","Some"],["max","The full amount"]],S.pellMode)}</div>
    <p class="hint" style="margin-top:10px">Pell is federal grant money based mostly on family income and size. The full amount is ${money(F.pellMax)} for ${F.pellYear}. ${S.pellMode==="unsure"?`We count $0 until you know. The free <a href="https://studentaid.gov/aid-estimator" target="_blank" rel="noopener">Federal Student Aid Estimator</a> gives you a good guess in a few minutes.`:""}</p>
    <div class="grid">${S.pellMode==="some"?field("Pell Grant per year","pell",S.pell,{max:F.pellMax}):""}
      ${field("Outside scholarships per year","outside",S.outside,{help:"Scholarships you can use at any school, such as local, church, or fraternity awards. If you win one for a single year, divide it by the number of years you will be in school."})}</div>
    <p style="margin-top:14px"><a href="https://scholarship-finder.dlaguideright.org/" target="_blank" rel="noopener">Search for scholarships in our Scholarship Finder</a></p></div>
  <div class="panel"><h2>Money you and your family put in</h2>
    <div class="grid">${field("Family help per year","family",S.family)}
      ${field("From a job, per year","job",S.job,{help:"Take-home pay you would really put toward school, after your own spending. Work-study counts here."})}</div>
    <p style="margin-top:10px"><a href="#paycheck">Work out a take-home paycheck</a></p></div>
  <div class="panel"><h2>Savings</h2>
    <div class="grid">${field("Already saved","saved",S.saved,{help:"Everything set aside for school so far, including a 529 plan."})}
      ${t.months?field("Save each month until school starts","monthly",S.monthly,{step:5}):""}</div>
    <p class="sumline" id="savline">${savLine()}</p></div>
  ${stepnav("schools","results","See my results")}`;
};
const savLine=()=>{const t=E.timing(S.grade);return `${money(S.saved+S.monthly*t.months)} saved by the time school starts${t.months?` (${plural(t.months,"month")} from now)`:""}`};

function verdict(p){
  const g=p.tot.gap;
  if(g<1) return `<div class="good">Covered. Your free money, earnings, and savings pay for all of it${p.tot.left>=1?`, with ${money(p.tot.left)} left over`:""}.</div>`;
  if(p.tot.rest<1) return `<p class="verdict">Your own federal student loans could cover what is left. Payments would be about <b>${money(p.loan.mFed)} a month for ${p.loan.fedYears} years</b>.</p>`;
  return `<div class="warn">Federal student loans run out at ${money(p.tot.fed)}. The other <b>${money(p.tot.rest)}</b> would have to come from parent or private loans, or a different plan.</div>`;
}
V.results=()=>{
  if(!S.opts.length) return `<h1>Your results</h1><p class="lead">Add at least one school or program to see what it would cost.</p><a class="btn" href="#schools">Choose schools</a>`;
  const P=S.opts.map(o=>({o,p:E.plan(S,o)})), max=Math.max(...P.map(x=>x.p.tot.cost),1);
  const cur=P.find(x=>x.o.id===S.open)||P[0];
  const none=!(S.pell||S.outside||S.family||S.job||S.saved||S.monthly||S.opts.some(o=>o.aid));
  return `<h1>What you would have to borrow</h1><p class="lead">Full cost of each choice from start to finish, with yearly price increases included.</p>
  ${shared?`<div class="notice"><p><b>You are looking at a plan someone shared with you.</b> Your own saved plan has not changed.</p><div class="acts" style="margin-top:12px"><button class="btn small" type="button" data-act="keep">Save this as my plan</button><button class="btn line small" type="button" data-act="mine">Go back to mine</button></div></div>`:""}
  ${none?`<div class="notice">You have not added any money yet, so this is the full sticker price. Most students pay less. <a href="#money">Add your money</a></div>`:""}
  <section class="panel" aria-label="Comparison"><ul class="key">${Object.entries(LAB).map(([k,t])=>`<li><i class="${k}"></i>${t}</li>`).join("")}</ul>
  ${P.map(({o,p})=>`<div class="res"><div class="reshead"><h3>${esc(optName(o))}</h3><span class="n">${money(p.tot.gap)} <small>to borrow</small></span></div>
    <div style="width:${Math.max(8,p.tot.cost/max*100)}%">${bar(p.tot)}</div>
    <p class="hint" style="margin-top:8px">${money(p.tot.cost)} total for ${o.type==="trade"?plural(o.months,"month"):plural(p.length,"year")}${p.tot.gap>=1?`, about ${money(p.loan.monthly)} a month after`:""}</p></div>`).join("")}</section>
  <section class="panel" aria-label="Details"><div class="ophead"><h2>Look closer</h2></div>
    ${P.length>1?`<div style="margin:12px 0 20px">${radios("Choose one","open",P.map(x=>[String(x.o.id),esc(optName(x.o))]),cur.o.id)}</div>`:""}
    ${detail(cur.o,cur.p)}</section>
  ${stepnav("money","next","Get my to-do list")}`;
};
const MOVE={cc:"Start at a community college for two years, living at home, then transfer",home:"Live at home with family instead of on campus",
  pell:`Qualify for the full Pell Grant (find out by filing the FAFSA)`,scholar:"Win another $1,000 a year in scholarships",save:"Save $50 more a month until school starts"};
function detail(o,p){
  const t=p.tot,L=p.loan,mv=E.moves(S,o);
  const mode=t.gap>=1;
  return `${verdict(p)}
  <div class="detail"><div><h3>Where the money comes from</h3><ul class="amt" style="margin-top:8px"><li class="tot">Total cost<b>${money(t.cost)}</b></li>
    <li><i class="free"></i>${LAB.free}<b>${money(t.free)}</b></li><li><i class="own"></i>${LAB.own}<b>${money(t.own)}</b></li>
    <li><i class="fed"></i>${LAB.fed}<b>${money(t.fed)}</b></li>
    ${t.plus>=1?`<li><i class="rest"></i>Parent PLUS loans, up to the limit<b>${money(t.plus)}</b></li>`:""}
    ${t.other>=1||t.plus<1?`<li><i class="rest"></i>${t.plus>=1?"Still uncovered, private loans only":"Private loans"}<b>${money(t.other)}</b></li>`:""}</ul></div>
  <div><h3>${mv.length?"What would shrink it":"Nothing left to borrow"}</h3>${mv.length?`<p class="hint">Each one on its own, off the amount you borrow.</p><ul class="moves">${mv.map(m=>`<li><span>${MOVE[m.key]}</span><b>${money(m.saves)} less</b></li>`).join("")}</ul>`:`<p style="margin-top:8px">Keep the plan going: refile the FAFSA every year and check the rules for keeping each scholarship.</p>`}</div></div>
  ${mode?`<div class="phase"><h3>After school</h3>
    <div class="grid">${field("First-job salary to test","salary",S.salary,{step:1000,help:"An example, not a prediction. Look up the career you want at bls.gov/ooh and type the real number."})}</div>
    <div id="after">${after(p)}</div></div>`:""}
  <details class="more"><summary>Year by year</summary><div class="scroll" tabindex="0" role="region" aria-label="Year by year table"><table><thead><tr><th scope="col">School year</th><th scope="col">Cost</th><th scope="col">Free money</th><th scope="col">Family, job</th><th scope="col">Savings</th><th scope="col">Student loan</th><th scope="col">Other loans</th></tr></thead><tbody>
    ${p.rows.map(r=>`<tr><td>${r.label}</td>${[r.cost,r.free,r.own,r.savings,r.fed,r.plus+r.other].map(v=>`<td>${money(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>
  <details class="more"><summary>How we figured this</summary><p class="hint">Student loans use ${F.studentRate}% and Parent PLUS uses ${F.plusRate}%, the fixed rates for ${F.rateYear}. Rates for later years will differ. Private loans are figured at the PLUS rate, but yours could be higher and usually needs a cosigner. Student loans stop at the yearly limits ($5,500, $6,500, then $7,500 for most students). Parent PLUS stops at $20,000 a year and $65,000 in all. Payments follow the federal Tiered Standard plan, which runs 10 to 25 years depending on how much you owe, and include interest that builds during school. ${o.cid?"Prices for this college come from the U.S. Department of Education and are raised by your yearly increase to the year you would start. ":""}Grants, family help, and job money stay the same each year while prices rise. ${o.type==="trade"?"Pell and loan limits are scaled to the length of the program, and programs under four months are shown with no federal loans.":""}</p></details>`;
}
function after(p){
  const L=p.loan,sh=L.share*100;
  return `<div class="out"><div><b>${money(L.monthly)}</b>a month, all loans</div><div><b>${money(L.repaid)}</b>paid back in total</div><div><b>${S.salary>0?sh.toFixed(sh<10?1:0)+"%":"n/a"}</b>of pay before taxes</div>${p.tot.fed>=1?`<div><b>${money(L.rap)}</b>a month on the income-based plan, federal student loans only</div>`:""}</div>
  ${S.salary>0?(sh<=8?`<div class="good">Under 8% of pay, a common comfort line for student loans.</div>`:`<div class="warn">Over 8% of pay, a common comfort line. You would need to earn about ${money(L.monthly*12/.08)} a year to reach it.</div>`):""}`;
}

/* ---------- to-do list ---------- */
function todos(){
  const g=S.grade, tx=S.state==="TX", c=F.fafsa, L=[];
  const n=(id,t,d="")=>L.push({id,t,d});
  if(["6","7","8"].includes(g)){
    n("m-grades","Build strong reading and math habits now","They decide which classes you can take in high school.");
    n("m-save","Open a savings account or 529 plan with a parent","Even $10 a month adds up by senior year.");
    n("m-alg","Ask about taking Algebra 1 in 8th grade","It opens the door to higher math later.");
    n("m-careers","Pick three careers and find out what training each one needs");
    n("m-visit","Visit one college and one trade program");
  } else if(g==="9"||g==="10"){
    n("h-gpa","Protect your GPA","Colleges and scholarships count every year, starting in 9th grade.");
    n("h-dual","Ask your counselor about dual credit, AP, and career classes","Credit earned now is tuition you may not pay later.");
    n("h-log","Start a list of your service, awards, and activities","You will reuse it on every application.");
    if(g==="10") n("h-psat","Take the PSAT for practice");
    n("h-schol","Apply for one scholarship open to your grade");
    n("h-summer","Plan a summer job, camp, or program");
  } else if(g==="11"){
    n("j-psat","Take the PSAT in October","Junior year is when it counts for National Merit.");
    n("j-test","Take the SAT or ACT in spring","Ask your counselor for a fee waiver.");
    n("j-npc","Run the net price calculator on each school’s website","It shows what families like yours really pay.");
    n("j-letters","Ask two teachers or mentors for recommendation letters");
    n("j-acct","Create StudentAid.gov accounts for you and a parent","Each person needs their own.");
    n("j-fafsa","Mark October 1 to file your FAFSA");
    n("j-schol","Build a list of ten scholarships with due dates");
  } else if(g==="12"){
    const left=daysTo(c.texasPriority);
    n("s-fafsa",`File the ${c.form} FAFSA`,tx?(left>0?`Texas priority date is ${day(c.texasPriority)}, ${left===1?"today":plural(left-1,"day")+" from now"}. Private and two-year colleges may set other dates.`:"The Texas priority date has passed. File today anyway, because Pell and federal loans are still open."):"State and college deadlines can come months before the federal one. Check yours today.");
    if(tx) n("s-tasfa","Can’t file the FAFSA? File the TASFA instead","It is the Texas application for students who are not eligible for federal aid.");
    n("s-apply","Finish your applications","Ask about application fee waivers.");
    n("s-schol","Apply for two scholarships a week","Start with local ones. Fewer people apply.");
    n("s-letters","Compare award letters in this planner","Type each school’s real price and grants into the Schools step.");
    n("s-appeal","Ask for more aid if your family’s income dropped","Call the aid office and ask for a professional judgment review.");
    n("s-decide","Choose a school and send the deposit","Many colleges use May 1. Confirm yours.");
  } else {
    n("c-fafsa",`File the ${c.form} FAFSA`,tx&&daysTo(c.texasPriority)>0?`Texas priority date is ${day(c.texasPriority)}.`:"You have to file every year.");
    n("c-sap","Know the GPA and credit rules for keeping your aid");
    n("c-dept","Ask your department about scholarships for current students");
    n("c-loan","Check your loan total at StudentAid.gov");
    n("c-grad","Meet with an advisor to confirm your graduation date","An extra semester is one of the biggest hidden costs.");
  }
  if(g==="12"&&window.DEADLINES) for(const o of S.opts){
    const d=DEADLINES.schools.find(x=>x.id===o.cid); if(!d) continue;
    const next=d.dates.filter(x=>daysTo(x[0])>0);
    n("d-"+d.id,next.length?`${o.name}: ${next[0][1]}, ${day(next[0][0])}`:d.rolling?`Apply to ${o.name}`:`Ask ${o.name} about late or spring admission`,
      next.length?next.slice(1).map(x=>`${x[1]}, ${day(x[0])}`).join(". ")+(d.rolling?` ${d.rolling}.`:""):d.rolling?d.rolling+".":`The ${DEADLINES.entry} dates have passed.`);
    if(d.texan&&S.state==="TX") n("t-"+d.id,`Apply for the Texan discount at ${o.name}`,d.texan);
  }
  for(const o of S.opts) if(o.cid&&!["6","7","8"].includes(g)) n("v-"+o.cid,`Run the net price calculator for ${o.name}`,"The link is on its College Finder profile.");
  if(S.pellMode==="unsure"&&["11","12","college"].includes(g)) n("x-pell","Check your Pell Grant with the Federal Student Aid Estimator","Then update the Money step.");
  if(S.monthly>0) n("x-save",`Set up a ${money(S.monthly)} automatic transfer to savings each month`);
  if(S.opts.some(o=>o.type==="transfer")) n("x-transfer","Ask both schools for a transfer plan in writing","It shows which community college classes will count.");
  if(S.opts.some(o=>o.type==="trade")) n("x-trade","Ask the trade program for its completion rate, job placement rate, and total price","Ask about paid apprenticeships too.");
  return L;
}
V.next=()=>`<h1>Your to-do list</h1><p class="lead">Check things off as you go. Print it and bring it to your next Kappa League session.</p>
  <div class="panel">${todos().map(x=>`<label class="check"><input type="checkbox" data-done="${x.id}" ${S.done[x.id]?"checked":""}><span><b style="font-weight:500">${esc(x.t)}</b>${x.d?`<br><span class="hint">${esc(x.d)}</span>`:""}</span></label>`).join("")}</div>
  <div class="acts"><button class="btn" type="button" data-act="print">Print my plan</button><button class="btn line" type="button" data-act="share">Copy a link to my plan</button></div>
  <p class="hint" style="margin-top:10px">The link holds the numbers in your plan, so share it only with people you trust.</p>
  <div class="panel" style="margin-top:28px"><h2>Where to look for money</h2><ul class="links">
    ${[["https://scholarship-finder.dlaguideright.org/","Our Scholarship Finder","Search by GPA, state, and major."],
      ["https://studentaid.gov/h/apply-for-aid/fafsa","FAFSA","Free. Opens the door to Pell, work-study, and federal loans."],
      ["https://thekappafoundation.org/scholarships/","Kappa Alpha Psi Foundation","National foundation scholarships."],
      ["https://uncf.org/scholarships","UNCF","Hundreds of scholarships in one place."],
      ["https://www.thegatesscholarship.org","The Gates Scholarship","For minority high school seniors who qualify for Pell."],
      ["https://www.jkcf.org","Jack Kent Cooke Foundation","For high-achieving students with financial need, including transfers."],
      ["https://www.fastweb.com","Fastweb","Large scholarship search. Use a separate email address."],
      ["https://bold.org","Bold.org","Scholarship listings. Use a separate email address."]
    ].map(([u,t,d])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a><br><span class="hint">${d}</span></li>`).join("")}</ul>
    <p class="hint" style="margin-top:12px">Never pay to apply for a scholarship or to file the FAFSA.</p></div>
  ${stepnav("results","","")}`;

/* ---------- calculators ---------- */
const C={pay:null,loan:{kind:"student",amt:27000,rate:F.studentRate,years:15,auto:true,unsub:true,school:4,salary:F.exampleSalary},sav:{src:"custom",goal:5000,months:0,have:0,apr:0}};
const back=`<p style="margin-bottom:14px"><a href="#money">Back to my plan</a></p>`;
V.paycheck=()=>{
  if(!C.pay) C.pay={state:S.state,wage:Math.max(E.wageFor(S.state).rate,7.25),hours:15,weeks:40,stateRate:F.states[S.state].tax,campus:false};
  const p=C.pay,w=E.wageFor(p.state);
  return `${back}<h1>What would a job pay?</h1><p class="lead">Take-home pay for a single person with no children.</p><div class="panel">
  <div class="grid">${select("paystate","State",stateList,p.state)}${field("Hourly pay","pay.wage",p.wage,{step:.25,max:500,note:`Minimum wage here is $${w.rate.toFixed(2)}${w.next?`, going to $${w.next.toFixed(2)} on ${day(w.date)}`:""}.`})}
  ${field("Hours a week","pay.hours",p.hours,{pre:"",step:1,max:80})}${field("Weeks a year","pay.weeks",p.weeks,{pre:"",step:1,max:52})}
  ${field("State income tax","pay.stateRate",p.stateRate,{pre:"",suf:"%",step:.1,max:15,help:"A rough estimate. Many states tax a student’s part-time pay less than this, or not at all."})}</div>
  <label class="check" style="margin-top:14px"><input type="checkbox" id="campus" ${p.campus?"checked":""}><span>On-campus job at the college I attend<br><span class="hint">Students usually do not pay Social Security and Medicare tax on these.</span></span></label>
  <div id="payout">${payOut()}</div></div><button class="btn" type="button" data-act="usejob">Use this take-home pay in my plan</button>`;
};
const payOut=()=>{const r=E.paycheck(C.pay);return `<div class="out" aria-live="polite"><div><b>${money(r.net)}</b>take-home a year</div><div><b>${money(r.net/12)}</b>average a month</div><div><b>${money(r.gross)}</b>before taxes</div><div><b>${money(r.fed+r.state)}</b>income tax</div><div><b>${money(r.fica)}</b>Social Security and Medicare</div></div><p class="hint" style="margin-top:12px">Uses ${r.year} federal tax brackets and the standard deduction. City taxes are not included.</p>`};
V.loan=()=>{const l=C.loan;return `${back}<h1>What would a loan really cost?</h1><p class="lead">See the payment before you sign.</p><div class="panel">
  ${radios("Kind of loan","lkind",[["student","Federal student"],["plus","Parent PLUS"],["private","Private"]],l.kind)}
  <div class="grid">${field("Amount borrowed","loan.amt",l.amt,{step:500})}${field("Interest rate","loan.rate",l.rate,{pre:"",suf:"%",step:.01,max:30})}
  ${l.kind==="private"?field("Years to repay","loan.years",l.years,{pre:"",step:1,max:30,min:1}):""}
  ${field("Years in school first","loan.school",l.school,{pre:"",step:.5,max:8})}${field("Salary to test","loan.salary",l.salary,{step:1000})}</div>
  <label class="check" style="margin-top:14px"><input type="checkbox" id="unsub" ${l.unsub?"checked":""}><span>Interest builds while I am in school<br><span class="hint">Leave this on for unsubsidized, Parent PLUS, and most private loans. Turn it off for subsidized loans.</span></span></label>
  <div id="loanout">${loanOut()}</div></div>`};
const loanOut=()=>{const l=C.loan,yrs=l.kind==="private"?Math.max(1,l.years):E.tierYears(l.amt);
  /* Assumes the money is borrowed in equal parts at the start of each school year. */
  const hold=(Math.max(1,l.school)+1)/2+.5, grown=l.unsub&&l.school>0?l.amt*l.rate/100*hold:0, bal=l.amt+grown, m=E.amort(bal,l.rate,yrs*12), tot=m*yrs*12;
  return `<div class="out"><div><b>${money(m)}</b>a month for ${plural(yrs,"year")}</div><div><b>${money(tot)}</b>paid back in total</div><div><b>${money(tot-l.amt)}</b>is interest</div><div><b>${money(grown)}</b>of that builds before payments start</div>${l.kind==="student"?`<div><b>${money(E.rap(l.salary))}</b>a month on the income-based plan (RAP)</div>`:""}</div>
  <p class="hint" style="margin-top:12px">To keep payments under 8% of pay you would need to earn about ${money(m*12/.08)} a year. ${l.kind!=="private"?"Federal loans made since July 1, 2026 set the number of years by how much you owe.":"Private rates depend on credit and most students need a cosigner."} ${l.kind==="student"&&l.amt>31000?"Most students cannot borrow more than $31,000 in their own name.":""}</p>`};
V.savings=()=>{const s=C.sav;if(!s.months)s.months=E.timing(S.grade).months||12;return `${back}<h1>How much should you save?</h1><p class="lead">Set a goal and see the monthly amount.</p><div class="panel"><div class="grid">
  ${S.opts.length?select("savsrc","Goal",[["custom","My own amount"],...S.opts.map(o=>[o.id,"Borrowing for "+optName(o)])],s.src,"wide"):""}
  ${field("Goal amount","sav.goal",Math.round(s.goal),{step:100})}${field("Already saved","sav.have",s.have,{step:50})}${field("Months to save","sav.months",s.months,{pre:"",step:1,max:240,min:1})}${field("Interest earned","sav.apr",s.apr,{pre:"",suf:"%",step:.1,max:15,help:"What your account pays each year. Your plan leaves interest out to stay on the safe side."})}</div>
  <div id="savout">${savOut()}</div></div><button class="btn" type="button" data-act="usesav">Use this monthly amount in my plan</button>`};
const savOut=()=>{const s=C.sav,r=E.saveMonthly(s.goal,s.have,s.months,s.apr);return `<div class="out"><div><b>${money(r.monthly)}</b>a month for ${plural(r.months,"month")}</div><div><b>${money(r.monthly/4.33)}</b>about this much a week</div><div><b>${money(r.monthly*r.months)}</b>you put in</div></div>`};
V.words=()=>`${back}<h1>Money words</h1><p class="lead">Plain meanings for the terms you will see on forms and award letters.</p><div class="panel"><dl class="words">${[
  ["FAFSA","The free form that unlocks federal grants, work-study, and federal loans. File it every year at studentaid.gov."],
  ["Student Aid Index (SAI)","The number the FAFSA gives you. Lower means more need. Schools use it to figure your aid."],
  ["Pell Grant",`Federal money for students with financial need. You do not pay it back. It ranges from ${money(F.pellMin)} to ${money(F.pellMax)} for ${F.pellYear}.`],
  ["Cost of attendance","Everything a school thinks a year will cost, including housing, food, books, and travel. It is more than tuition."],
  ["Net price","What is left after grants and scholarships. Compare schools on this, not the sticker price."],
  ["Work-study","A part-time job set up through your aid package. You earn it by the hour. It does not come off your bill automatically."],
  ["Subsidized loan","A federal student loan that does not charge you interest while you are in school at least half time. Based on need."],
  ["Unsubsidized loan","A federal student loan that charges interest from day one, even while you are in class."],
  ["Parent PLUS loan","A federal loan your parent takes out and owes. New borrowers are limited to $20,000 a year and $65,000 per student."],
  ["Private loan","A loan from a bank or lender. Rates depend on credit, and it has fewer protections than a federal loan. Use it last."],
  ["Origination fee",`A fee taken out of a federal loan before you get it. It is ${F.studentFee}% on student loans, so a $5,500 loan pays out about ${money(5500*(1-F.studentFee/100))}.`],
  ["Tiered Standard plan","Fixed payments for 10, 15, 20, or 25 years. The more you owe, the longer the plan. It applies to federal loans made since July 1, 2026."],
  ["Repayment Assistance Plan (RAP)","Federal payments based on income, from 1% to 10% of what you earn, with a $10 monthly minimum. Any balance is forgiven after 30 years."],
  ["529 plan","A savings account for education with tax benefits."],
  ["TASFA","The Texas form for state aid, for students who cannot file the FAFSA."]
].map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join("")}</dl></div>`;

/* ---------- print sheet ---------- */
function sheet(){
  const P=S.opts.map(o=>({o,p:E.plan(S,o)})), max=Math.max(...P.map(x=>x.p.tot.cost),1);
  const g=GRADES.find(x=>x[0]===S.grade)[1];
  $("sheet").innerHTML=`<h1>My College &amp; Money Plan</h1><div class="who"><span>Student</span><span>Mentor</span><span>Date</span></div>
  <p>${S.grade==="college"?"In college":g+" grade"}, ${F.states[S.state].n}. Per year: Pell ${money(S.pell)}, outside scholarships ${money(S.outside)}, family ${money(S.family)}, job ${money(S.job)}. Savings at the start: ${money(S.saved+S.monthly*E.timing(S.grade).months)}. Prices rise ${S.infl}% a year.</p>
  <h2>My choices</h2><table><thead><tr><th>Choice</th><th>Total cost</th><th>Free money</th><th>Family, job, savings</th><th>Student loans</th><th>Other loans</th><th>Monthly after</th></tr></thead><tbody>${P.map(({o,p})=>`<tr><td style="white-space:normal">${esc(optName(o))}</td>${[p.tot.cost,p.tot.free,p.tot.own,p.tot.fed,p.tot.rest,p.loan.monthly].map(v=>`<td>${money(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>
  ${P.map(({o,p})=>`<p style="margin:8pt 0 2pt">${esc(optName(o))}: ${money(p.tot.gap)} to borrow</p><div style="width:${p.tot.cost/max*100}%">${bar(p.tot).replace('class="bar"','class="bar" style="height:10pt"')}</div>`).join("")}
  <ul class="key" style="display:flex;margin-top:8pt">${Object.entries(LAB).map(([k,t])=>`<li><i class="${k}" style="print-color-adjust:exact;-webkit-print-color-adjust:exact"></i>${t}</li>`).join("")}</ul>
  <h2>My to-do list</h2><ul>${todos().map(x=>`<li>${S.done[x.id]?"☑":"☐"} <b>${esc(x.t)}</b>${x.d?` ${esc(x.d)}`:""}</li>`).join("")}</ul>
  <p style="font-size:8.5pt;margin-top:12pt">Estimates for education only, not financial, tax, or legal advice. Kappa League mentors are not licensed advisors. Figures checked ${F.checked}. Confirm with your school’s financial aid office. college-planning-tool.dlaguideright.org</p>`;
}

/* ---------- running the page ---------- */
const route=()=>{const h=location.hash.slice(1);return Object.hasOwn(V,h)?h:"about"};
function nav(r){$("nav").innerHTML=STEPS.map(([k,t],i)=>`<li><a href="#${k}" ${k===r?'aria-current="step"':""}><span class="num">Step ${i+1}</span>${t}</a></li>`).join("")}
function running(r){
  const el=$("running"); el.hidden=!(["schools","money"].includes(r)&&S.opts.length); if(el.hidden)return;
  el.innerHTML=`<div class="wrap"><span class="t">Left to borrow</span>${S.opts.map(o=>`<span class="i">${esc(optName(o))}<b>${money(E.plan(S,o).tot.gap)}</b></span>`).join("")}</div>`;
}
function draw(move){
  const r=route(); uid=0; $("view").innerHTML=V[r](); nav(r); running(r); save();
  if(move){window.scrollTo(0,0);$("main").focus({preventScroll:true});}
}
/* Redraw without losing the control the person just used. */
function redraw(){const a=document.activeElement,k=a&&(a.id?`#${CSS.escape(a.id)}`:a.name?`[name="${a.name}"][value="${a.value}"]`:null);draw();const e=k&&document.querySelector(k);if(e)e.focus({preventScroll:true});}
let tt;function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,4000)}

document.addEventListener("input",e=>{
  const el=e.target;
  if(el.dataset.name!==undefined){const i=+el.dataset.name;S.opts[i].name=el.value;document.querySelector(`[data-oname="${i}"]`).textContent=optName(S.opts[i]);running(route());save();return;}
  if(!el.dataset.path) return;
  const path=el.dataset.path.split("."), v=E.clamp(el.value===""?0:+el.value,0,+el.max);
  let o=S; if(["pay","loan","sav"].includes(path[0])) o=C;
  const last=path.pop(); path.forEach(k=>o=o[k]); o[last]=v;
  if(last==="aid"&&o.avg){o.avg=false;const b=document.querySelector(`[data-avg="${path[1]}"]`);if(b)b.checked=false;}
  const r=route();
  if(r==="schools") S.opts.forEach((x,i)=>{const q=document.querySelector(`[data-sum="${i}"]`);if(q)q.textContent=sumLine(x)});
  if(r==="money"&&$("savline")) $("savline").textContent=savLine();
  if(r==="results"){const x=S.opts.find(q=>q.id===S.open)||S.opts[0];$("after").innerHTML=after(E.plan(S,x));}
  if(r==="paycheck") $("payout").innerHTML=payOut();
  if(r==="loan") $("loanout").innerHTML=loanOut();
  if(r==="savings"){ if(last==="goal"&&$("savsrc")){C.sav.src="custom";$("savsrc").value="custom";} $("savout").innerHTML=savOut(); }
  running(r); save();
});
document.addEventListener("change",e=>{
  const el=e.target,n=el.name||"",id=el.id||"";
  if(el.dataset.path){ /* show the value actually used if it was out of range */
    if(el.value!==""&&(+el.value>+el.max||+el.value<+el.min)){el.value=E.clamp(+el.value,+el.min,+el.max);el.dispatchEvent(new Event("input",{bubbles:true}));} return; }
  if(n==="grade"){S.grade=el.value;C.sav.months=0;return redraw();}
  if(id==="state"||id==="income"){
    if(id==="state"){S.state=el.value;C.pay=null;} else S.income=el.value===""?null:+el.value;
    for(const o of S.opts) if(o.cid){ if(id==="state") E.place(o,S.state); if(o.avg||(id==="income"&&!o.aid&&o.type!=="trade")) E.averageAid(o,S.income,S.state); }
    return redraw();}
  if(el.dataset.avg!==undefined){const o=S.opts[+el.dataset.avg]; if(el.checked) E.averageAid(o,S.income,S.state); else {o.avg=false;o.aid=0;} return redraw();}
  if(id==="indep"){S.indep=el.checked;return save();}
  if(n==="pellMode"){S.pellMode=el.value;S.pell=el.value==="max"?F.pellMax:el.value==="some"?Math.round(F.pellMax/2):0;return redraw();}
  if(n==="open"){S.open=+el.value;return redraw();}
  if(/^home\d$/.test(n)){const o=S.opts[+n[4]];o.home=el.value==="yes";
    if(o.sc){const t=o.phases[0].c.tuition;E.place(o,S.state);o.phases[0].c.tuition=t;return redraw();}
    const p=o.phases[o.phases.length-1], b=E.phaseFrom(o.type==="transfer"?"uniIn":o.type,o.home);p.c.living=b.living;p.c.transport=b.transport;return redraw();}
  if(/^ty\d$/.test(id)){const i=+id[2],old=S.opts[i],x=E.newOption(el.value,old.id);x.name=old.name;S.opts[i]=x;return redraw();}
  if(el.dataset.aidok!==undefined){S.opts[+el.dataset.aidok].aidOk=el.checked;running(route());return save();}
  if(el.dataset.done){if(el.checked)S.done[el.dataset.done]=true;else delete S.done[el.dataset.done];return save();}
  if(id==="paystate"){Object.assign(C.pay,{state:el.value,wage:E.wageFor(el.value).rate,stateRate:F.states[el.value].tax});return redraw();}
  if(id==="campus"){C.pay.campus=el.checked;$("payout").innerHTML=payOut();}
  if(n==="lkind"){Object.assign(C.loan,{kind:el.value,rate:el.value==="student"?F.studentRate:el.value==="plus"?F.plusRate:12,years:10});return redraw();}
  if(id==="unsub"){C.loan.unsub=el.checked;$("loanout").innerHTML=loanOut();}
  if(id==="savsrc"){C.sav.src=el.value;const o=S.opts.find(x=>String(x.id)===el.value);if(o){C.sav.goal=Math.ceil(E.plan({...S,saved:0,monthly:0},o).tot.gap);C.sav.have=S.saved;}return redraw();}
});
document.addEventListener("click",async e=>{
  const h=e.target.closest("[data-help]");
  if(h){const t=$(h.getAttribute("aria-controls")),open=t.hidden;t.hidden=!open;h.setAttribute("aria-expanded",open);return;}
  const b=e.target.closest("[data-act]"); if(!b) return;
  const a=b.dataset.act;
  if(a==="add"){const id=Math.max(0,...S.opts.map(o=>o.id))+1;S.opts.push(E.newOption(b.dataset.type,id));draw();const p=$("nm"+(S.opts.length-1));p.closest(".panel").scrollIntoView();p.focus({preventScroll:true});}
  if(a==="remove"){const o=S.opts[+b.dataset.i];if(confirmBtn(b)){S.opts.splice(+b.dataset.i,1);draw();$("main").focus({preventScroll:true});toast(`${optName(o)} removed`);}}
  if(a==="print"){sheet();window.print();}
  if(a==="share"){const url=location.href.split("#")[0]+"#plan="+enc({...S,done:{}});
    try{await navigator.clipboard.writeText(url);toast("Link copied. It holds the numbers in your plan.");}
    catch(x){$("view").insertAdjacentHTML("afterbegin",`<div class="notice"><label for="lnk">Copy this link</label><input class="txt" id="lnk" readonly value="${esc(url)}"></div>`);$("lnk").select();window.scrollTo(0,0);}}
  if(a==="keep"){shared=null;save();draw();toast("Saved as your plan");}
  if(a==="mine"){shared=null;S=clean(read());draw(true);}
  if(a==="erase"&&confirmBtn(b,"Tap again to erase everything")){try{localStorage.removeItem(KEY);localStorage.removeItem("kl-finder")}catch(x){}shared=null;S=fresh();C.pay=null;C.sav={src:"custom",goal:5000,months:0,have:0,apr:0};
    location.hash="about";draw(true);try{localStorage.removeItem(KEY)}catch(x){}b.textContent="Erase my plan";delete b.dataset.sure;toast("Your plan was erased from this browser");}
  if(a==="usejob"){S.job=Math.round(E.paycheck(C.pay).net);save();location.hash="money";toast("Added to your plan. Lower it if you will spend some of it.");}
  if(a==="usesav"){S.monthly=Math.ceil(E.saveMonthly(C.sav.goal,C.sav.have,C.sav.months,C.sav.apr).monthly);S.saved=C.sav.have;save();location.hash="money";toast("Added to your plan");}
});
function confirmBtn(b,msg="Tap again to remove"){
  if(b.dataset.sure) return true;
  const t=b.innerHTML;b.dataset.sure=1;b.textContent=msg;setTimeout(()=>{if(b.isConnected&&b.dataset.sure){delete b.dataset.sure;b.innerHTML=t}},4000);return false;
}
window.addEventListener("beforeprint",sheet);
window.addEventListener("hashchange",()=>{if(location.hash==="#main")return;takeLink();draw(true)});
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});
document.querySelector("[data-checked]").textContent=F.checked;
takeLink(); draw();
if(!canSave) toast("This browser is blocking saves. Print your plan before you leave.");
})();

/* ENGINE: the math only. No page code here, so it can be tested on its own. */
(function(root){
  const F = root.FIGURES;
  const clamp = (n,lo,hi)=>Math.min(hi,Math.max(lo,Number.isFinite(+n)?+n:lo));
  const sum = a=>a.reduce((x,y)=>x+y,0);
  const COSTS = ["tuition","living","books","transport","personal"];
  const isUni = t=>t==="uniIn"||t==="uniOut"||t==="private";

  function phaseFrom(key,home){
    const c = {...F.prices[key]};
    if(home){ c.living = F.foodAtHome; c.transport = Math.max(c.transport, F.prices.cc.transport); }
    return c;
  }
  function newOption(type,id){
    const o = {id, type, name:"", aid:0, aidOk:true};
    if(type==="trade"){
      const {months,...c} = F.trade;
      return {...o, home:true, months, phases:[{years:months/12, c}]};
    }
    if(type==="transfer")
      return {...o, home:false, phases:[{years:2,c:phaseFrom("cc",true)},{years:2,c:phaseFrom("uniIn",false)}]};
    const home = type==="cc";
    return {...o, home, phases:[{years:type==="cc"?2:4, c:phaseFrom(type,home)}]};
  }

  /* A real college from the finder. home = the student's state, income = 0 to 4 or null. */
  function fromCollege(c,home,income,id){
    const type = c.level===1?"trade":c.level===2?"cc":c.control!==1?"private":c.st===home?"uniIn":"uniOut";
    const o = newOption(type,id), d=o.phases[0].c, or=(...v)=>v.find(x=>x!=null);
    o.cid=c.id; o.name=c.name; o.place=c.city+", "+c.st;
    o.sc={pub:c.control===1?1:0, st:c.st, tin:or(c.tin,d.tuition), tout:or(c.tout,c.tin,d.tuition),
      on:or(c.on,c.off,F.prices[type]?F.prices[type].living:0), other:or(c.oon,d.transport+d.personal), fam:or(c.ofam,c.oon,d.transport+d.personal),
      coa:c.coa||0, net:[c.n1,c.n2,c.n3,c.n4,c.n5].map(n=>n==null?null:Math.max(0,n))};
    d.books=or(c.books,d.books);
    o.phases[0].base=+root.COLLEGE_DATA.year.slice(0,4);
    place(o,home); if(type!=="trade") averageAid(o,income,home);
    return o;
  }
  /* Set tuition for the home state and living costs for home or campus. */
  function place(o,home){
    const s=o.sc, c=o.phases[0].c;
    c.tuition = !s.pub||s.st===home ? s.tin : s.tout;
    if(o.type==="uniIn"||o.type==="uniOut") o.type = s.st===home?"uniIn":"uniOut";
    if(o.type!=="trade"){ c.living = o.home?F.foodAtHome:s.on; c.transport=0; c.personal = o.home?s.fam:s.other; }
  }
  const netFor=(o,income,home)=>o.sc&&income!=null&&(!o.sc.pub||o.sc.st===home)?o.sc.net[income]:null;
  /* Average grants for this income = full cost minus average net price. Pell is already inside it. */
  function averageAid(o,income,home){
    const n=netFor(o,income,home);
    if(n==null||!o.sc.coa){ if(o.avg){o.avg=false;o.aid=0;} return false; }
    o.avg=true; o.aid=Math.max(0,o.sc.coa-n); return true;
  }

  /* When does school start? A 12th grader starts one school year after today's prices. */
  function timing(grade,now){
    now = now||new Date();
    const g = grade==="college"?13:+grade;
    const endsIn = now.getMonth()>=6 ? now.getFullYear()+1 : now.getFullYear();
    const startYear = endsIn + (12-g);
    const priceStart = +F.priceYear.slice(0,4);
    const months = Math.max(0,(startYear-now.getFullYear())*12 + 7-now.getMonth());
    return {startYear, lead:Math.max(0,startYear-priceStart), months: g===13?0:months};
  }

  const tierYears = p=>F.tiers.find(t=>p<t[0])[1];
  function amort(p,apr,months){
    if(p<=0) return 0;
    const r = apr/1200;
    return r===0 ? p/months : p*r/(1-Math.pow(1+r,-months));
  }
  /* Repayment Assistance Plan: 1% of income per $10,000 step, up to 10%, minimum $10 a month. */
  function rap(income,kids){
    const base = income<=10000 ? 120 : income*Math.min(10,Math.ceil(income/10000)-1)/100;
    return Math.max(10, base/12 - 50*(kids||0));
  }

  /* Break an option into school years. share = part of a full aid year. */
  function schoolYears(o){
    const out=[];
    o.phases.forEach((p,pi)=>{
      const total = sum(COSTS.map(k=>+p.c[k]||0));
      const years = o.type==="trade" ? clamp(o.months,1,48)/12 : clamp(p.years,.5,8);
      for(let y=0;y<years-1e-9;y++){
        const f = Math.min(1,years-y), base = p.base||+F.priceYear.slice(0,4), pell = !o.avg||!!p.noAid;
        out.push(o.type==="trade"
          ? {phase:pi, f, base, pell, cost:total*f/years, aid:(+o.aid||0)*f/years, share:Math.min(1,f*12/9)}
          : {phase:pi, f, base, pell, cost:total*f, aid:p.noAid?0:(+o.aid||0)*f, share:f});
      }
    });
    return out;
  }

  function plan(s,o,now){
    const t = timing(s.grade,now), infl = clamp(s.infl,0,10)/100;
    const ys = schoolYears(o), n = ys.length;
    const length = sum(ys.map(y=>y.f));
    const savings = (+s.saved||0) + (+s.monthly||0)*t.months;
    let carryFree=0, carryOwn=0;
    const rows = ys.map((y,i)=>{
      const cost = y.cost*Math.pow(1+infl,Math.max(0,t.startYear+i-y.base));
      let left = cost;
      const take = v=>{const u=Math.min(left,v); left-=u; return u;};
      const freeIn = (o.aidOk&&y.pell?(+s.pell||0)*y.share:0) + (+s.outside||0)*y.f + y.aid + carryFree;
      const free = take(freeIn); carryFree = freeIn-free;
      const ownIn = ((+s.family||0)+(+s.job||0))*y.f + carryOwn;
      const own = take(ownIn); carryOwn = ownIn-own;
      return {n:i+1, phase:y.phase, share:y.share, f:y.f, cost, free, own, need:left,
              label:`${t.startYear+i}–${String(t.startYear+i+1).slice(2)}`};
    });
    /* Spread savings across the years that still need money. */
    const needAll = sum(rows.map(r=>r.need));
    const useSav = Math.min(savings,needAll);
    const L = F.limits[s.indep?"independent":"dependent"], S=F.limits.subsidized, P=F.limits.plus;
    let fedT=0, subT=0, plusT=0, fedBal=0, restBal=0, elapsed=0;
    const shortProgram = o.type==="trade" && o.months<4;
    rows.forEach((r,i)=>{
      r.savings = needAll ? useSav*r.need/needAll : 0;
      let need = Math.max(0,r.need-r.savings);
      const at = a=>a[Math.min(i,a.length-1)]*r.share;
      const hold = length-elapsed+.5;              // years until payments start
      elapsed += r.f;
      r.fed = (o.aidOk&&!shortProgram) ? Math.max(0,Math.min(need,at(L.annual),L.total-fedT)) : 0;
      const sub = s.pell>0 ? Math.min(r.fed,at(S.annual),S.total-subT) : 0;
      fedT+=r.fed; subT+=sub; need-=r.fed;
      r.plus = (s.indep||!o.aidOk||shortProgram) ? 0 : Math.min(need,P.annual,P.total-plusT);
      plusT+=r.plus; need-=r.plus;
      r.other = need<.005?0:need;
      fedBal  += r.fed + (r.fed-sub)*F.studentRate/100*hold;
      restBal += (r.plus+r.other)*(1+F.plusRate/100*hold);
    });
    const T = k=>sum(rows.map(r=>r[k]));
    const tot = {cost:T("cost"),free:T("free"),own:T("own")+T("savings"),fed:T("fed"),plus:T("plus"),other:T("other")};
    tot.rest = tot.plus+tot.other; tot.gap = tot.fed+tot.rest;
    tot.left = carryFree+carryOwn+savings-useSav;
    const fedYears=tierYears(tot.fed), restYears=tierYears(tot.rest);
    const mFed=amort(fedBal,F.studentRate,fedYears*12), mRest=amort(restBal,F.plusRate,restYears*12);
    return {rows, tot, length, timing:t, savings,
      loan:{fedBal,restBal,fedYears,restYears,mFed,mRest,monthly:mFed+mRest,
        repaid:mFed*fedYears*12+mRest*restYears*12, rap:tot.fed>0?rap(+s.salary||0):0,
        share:s.salary>0?(mFed+mRest)*12/s.salary:0}};
  }

  /* What would shrink the borrowing? Each move is the same plan run again with one change. */
  function moves(s,o,now){
    const base = plan(s,o,now).tot.gap, out=[];
    if(base<=0) return out;
    const add=(key,s2,o2)=>{const d=base-plan(s2,o2,now).tot.gap; if(d>=100) out.push({key,saves:d});};
    if(isUni(o.type)&&o.phases[0].years>=3)
      add("cc",s,{...o,type:"transfer",phases:[{years:2,c:phaseFrom("cc",true),noAid:true},{...o.phases[0],years:o.phases[0].years-2}]});
    if(!o.home && (isUni(o.type)||o.type==="cc"))
      add("home",s,{...o,phases:o.phases.map(p=>({...p,c:o.sc?{...p.c,living:Math.min(p.c.living,F.foodAtHome),personal:o.sc.fam}:{...p.c,living:Math.min(p.c.living,F.foodAtHome),transport:Math.max(p.c.transport,F.prices.cc.transport)}}))});
    if(o.aidOk && !o.avg && s.pell<F.pellMax) add("pell",{...s,pell:F.pellMax},o);
    add("scholar",{...s,outside:(+s.outside||0)+1000},o);
    if(timing(s.grade,now).months>=2) add("save",{...s,monthly:(+s.monthly||0)+50},o);
    return out.sort((a,b)=>b.saves-a.saves);
  }

  function wageFor(st,now){
    const w=F.states[st].w, d=now||new Date();
    const iso=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    return w[2]&&iso>=w[2] ? {rate:w[1]} : {rate:w[0],next:w[1],date:w[2]};
  }
  function paycheck(p,now){
    const ys=Object.keys(F.tax).map(Number), year=clamp((now||new Date()).getFullYear(),Math.min(...ys),Math.max(...ys));
    const t=F.tax[year], gross=p.wage*p.hours*p.weeks;
    let income=Math.max(0,gross-t.deduction), fed=0, lo=0;
    for(const [hi,r] of t.brackets){ if(income>lo) fed+=(Math.min(income,hi)-lo)*r; lo=hi; }
    const fica=p.campus?0:gross*F.fica, state=gross*p.stateRate/100;
    return {year,gross,fed,fica,state,net:gross-fed-fica-state};
  }
  function saveMonthly(goal,have,months,apr){
    months=Math.max(1,Math.round(months)); const r=apr/1200, g=Math.pow(1+r,months);
    const grown=have*g, need=Math.max(0,goal-grown);
    return {monthly:r===0?need/months:need*r/(g-1), grown, months};
  }
  root.ENGINE={fromCollege,place,netFor,averageAid,COSTS,clamp,sum,isUni,phaseFrom,newOption,timing,tierYears,amort,rap,plan,moves,wageFor,paycheck,saveMonthly};
})(window);

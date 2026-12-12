/* v1.28: home-screen widgets. Numbers go to the phone widget (new APK only; older apps ignore it). */(function(){
let last="";
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function plan(){try{
 if(!window.hpWidgetSet||typeof flock==="undefined"||!flock||!flock.start||(typeof oldView!=="undefined"&&oldView))return;
 const out={},ts=Date.now(),today=todayISO();
 const EN=HPMODE!=="sup"&&typeof hpAllEnded==="function"&&hpAllEnded();let EB=null,EM=null,EF=null;
 if(EN){try{
  if(typeof view!=="undefined"&&view!=="main"&&(!window.__wEndT||ts-window.__wEndT>3e5)){window.__wEndT=ts;try{renderMain()}catch(e){}}
  const M=window.__mn||{},C=window.hpExpCat||{},G=Math.round(window.hpGrandExp||0),FF=finalFcr(),h2=compute(days),Lh=h2[h2.length-1];
  const endD=wExtra.finalEnd,mp=FF.placed?Math.round(FF.mort/FF.placed*1000)/10:null,fcr=FF.fcr!=null?Math.round(FF.fcr*100)/100:null;
  try{EF={ended:1,endD,left:Lh?Lh.fRem:0,fin:Math.round(((flock.openFeed||0)+days.reduce((a,x)=>a+(x.in||0),0))*10)/10,eat:Lh?Lh.fTot:0,fout:Math.round(days.reduce((a,x)=>a+(x.out||0),0)*10)/10,cost:Math.round(C.feed||0),ts}}catch(e){}
  if(moneyOK()&&M.sRs!=null)EB={ended:1,money:true,endD,profit:Math.round(M.sRs-G),sale:Math.round(M.sRs),grand:G,feed:Math.round(C.feed||0),med:Math.round(C.med||0),gen:Math.round((C.gen||0)+(C.lab||0)),fcr,mp,ts};
  else EB={ended:1,money:false,endD,days:Lh?Lh.day:null,sold:days.reduce((a,x)=>a+(x.sold||0),0),mort:FF.mort,mp,avg:FF.avg?Math.round(FF.avg*1000):null,fcr,left:Lh?Lh.fRem:null,ts};
  if(HPMODE==="farm"){const mb=medbuys.filter(mbCounted),bought=Math.round(storeTot()+mb.reduce((a,x)=>a+(x.price||0),0)),out=Math.round(moTot()),tot=C.med!=null?Math.round(C.med):bought-out;
   EM={ended:1,endD,total:tot,bought,out,dealers:dealers.filter(x=>!x.nomed&&x.id!==MB_STORE.id&&x.id!==MB_WFN.id).length,entries:mb.length,expPct:G?Math.round(tot/G*1000)/10:null,ts}}
 }catch(e){EB=EM=null}}
 if(HPMODE!=="sup"){
  const hist=compute(days),L=hist[hist.length-1],P=hist[hist.length-2];
  if(L){const y=todayDay()-1,fd=days.find(x=>x.day===y);let supOk=null;
   try{if(supInfo&&supInfo.uid){const sd=supd[flockId+"_"+pad(y)];supOk=!!sd&&!supMiss(sd).length}}catch(e){}
   out.bird={start:flock.start,end:!!flock.end,day:L.day,lday:L.day,eat:L.f24,mort:L.m24,prev:P?P.m24:-1,alive:L.bRem,farmOk:!!fd&&dayDone(fd),supOk,date:today,ts};if(EB)out.bird=EB;
   const f=hist.filter(r=>r.f24>0).slice(-3),per=f.length?f.reduce((a,r)=>a+r.f24,0)/f.length:0;
   const fT=k=>{const l=(typeof feeds!=="undefined"?feeds:[]).filter(x=>x.kind===k&&x.date===today);return l.length?{b:Math.round(l.reduce((a,x)=>a+(+x.bags||0),0)*10)/10,n:[...new Set(l.map(x=>x.name).filter(Boolean))].join("، ")}:null};
   out.feed={bags:L.fRem,per:Math.round(per*10)/10,tin:fT("in"),tout:fT("out"),date:today,ts};if(EF)out.feed=EF}
  const all=spends.concat(sups).filter(x=>x.type!=="break"),onD=k=>Math.round(all.filter(x=>x.date===k).reduce((a,x)=>a+(+x.amount||0),0));
  const wk=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);wk.push(onD(iso(d)))}
  out.exp={date:today,today:wk[6],week:wk,total:Math.round(window.hpGrandExp!=null?window.hpGrandExp:all.reduce((a,x)=>a+(+x.amount||0),0)),cat:window.hpExpCat||null,ts}}
 if(HPMODE==="farm"||HPMODE==="sup"){
  const L=supmeds.filter(x=>(x.kind==="in"||x.kind==="out")&&(!x.flock||x.flock===flockId));
  let seen=0;try{seen=+(localStorage.getItem("hp-smseen")||0)}catch(e){}
  const z=L.slice().sort((a,b)=>Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0))[0];
  out.med={in:L.filter(x=>x.kind==="in").length,out:L.filter(x=>x.kind==="out").length,newN:HPMODE==="farm"?L.filter(x=>Date.parse(x.createdAt||0)>seen).length:0,
   last:z?(z.kind==="in"?"In · ":"Out · ")+[z.name,z.qty].filter(Boolean).join(" · "):"",items:L.slice().sort((a,b)=>Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0)).slice(0,3).map(x=>({k:x.kind,t:[x.name,x.qty].filter(Boolean).join(" · "),d:x.date?x.date.slice(8,10)+"/"+x.date.slice(5,7):""})),est:(()=>{try{const e=estW();return e?{g:e.g,gain:e.gain}:null}catch(x){return null}})(),date:today,ts}}
 if(EM)out.med=EM;
 window.hpWidgetSet(out)}catch(e){}}
setInterval(plan,30000);document.addEventListener("visibilitychange",()=>plan());setTimeout(plan,4000);window.hpWidgetPlan=plan;
})();

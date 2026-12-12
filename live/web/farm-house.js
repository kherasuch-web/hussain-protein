/* farm-house.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
function hsfWatch(){try{const ids=[];if(nHouses>1&&db)for(let h=1;h<=nHouses;h++){const id=hsLive(h);if(id)ids.push(h+":"+id)}const k=ids.join(",");if(k===hsfKey)return;hsfKey=k;hsfU.forEach(u=>{try{u()}catch(e){}});hsfU=[];for(const x in HSF)delete HSF[x];
  ids.forEach(t=>{const [h,id]=t.split(":"),ref=db.doc("flocks/"+id),e=HSF[h]={id,start:null,open:0,placed:0,days:[]};
    hsfU.push(ref.collection("weeks").doc("extra").onSnapshot(s=>{e.end=(s.exists&&s.data().finalEnd)||null;hsfRedraw()},()=>{}));
    hsfU.push(ref.onSnapshot(s=>{const d=s.exists?s.data():{};e.start=d.start||null;e.open=+d.openFeed||0;e.placed=+d.placed||0;hsfRedraw()},()=>{}));
    hsfU.push(ref.collection("days").onSnapshot(s=>{e.days=s.docs.map(x=>x.data()).filter(x=>x&&x.day&&!dayEmpty(x));hsfRedraw()},()=>{}))})}catch(e){console.log("hsfWatch",e&&e.message)}}
function hsfRedraw(){clearTimeout(hsfT);hsfT=setTimeout(()=>{try{if(flock){render();if(view==="main"&&typeof renderMain==="function")renderMain()}}catch(e){}},150)}
function hsfOthers(){return null; /* v1.26.80: her rule - daily report feed store per house again (undo v1.26.73 joint store) */if(!(nHouses>1)||!flock||!flock.start)return null;const me=String((flock.raw&&flock.raw.house)||1),mine=HSF[me];
  if(!mine||mine.start!==flock.start||mine.placed!==(+flock.placed||0))return null; /* old flock or not live: own store only */
  const o=Object.entries(HSF).filter(([h,e])=>h!==me&&e.start);if(!o.length)return null;
  const by={};let open=0;for(const [,e] of o){open+=e.open;for(const d of e.days){const k=hsfIso(e.start,d.day),b=by[k]||(by[k]={i:0,o:0,f:0});b.i+=+d.in||0;b.o+=+d.out||0;b.f+=(+d.fd||0)+(+d.fn||0)}}
  return {open,by}}
// v1.26.66 multi-house WhatsApp block (her format); head=farm+flock line
function hsBlk(r,hist,l1,head,h){
  const n=x=>String(r2(x||0)),mo=(v,z)=>z>0?(v-z)+"Zibha"+z+"="+v:n(v),d=dayISO(r.day).split("-"),fr=flock.raw||{},M=[],e=x=>x?n(x):"";
  const upto=hist.filter(x=>x.day<=r.day),rcv=upto.reduce((a,x)=>a+(x.in||0),0),out=upto.reduce((a,x)=>a+(x.out||0),0);
  const wk=r.day%7===0?weekRows(hist).find(x=>x.w===r.day/7&&x.wt):null;
  if(head)M.push((l1||"")+(fr.no?" Flock ("+fr.no+")":""));if(fr.company)M.push("        "+fr.company+" chicks🐔");
  M.push("*House* = ("+String(h||curHouse).padStart(2,"0")+")","Date="+d[2]+"_"+d[1]+"_"+d[0],"Days="+String(r.day).padStart(2,"0"),
    "Day mortality ="+mo(r.md||0,r.zibD||0),"Night mortality="+mo(r.mn||0,r.zibN||0),"Mortality 24HR="+n(r.m24),"Totel mortality="+n(r.mTot)," Remaining bird="+n(r.bRem),
    "Day feed="+n(r.fd),"Night feed="+n(r.fn),"feed 24HR ="+n(r.f24),"Totel used feed="+n(r.fTot),
    "Receive Feed="+n(rcv)+"("+n(rcv+(flock.openFeed||0))+"bag)","Out feed bags="+e(out),...fdrMsg(upto,h),"*Remaining Feed="+n(r.fRem)+"bag","",
    "Weight  = "+(wk?wk.wt:""),"FCR    = "+(wk&&wk.fcr?wk.fcr.toFixed(2):""));
  return M.join("\n");
}
async function hsAllMsg(){
  const cur=editDay??nextDay(),hist=compute(days),r=hist.filter(x=>x.day<=cur).pop()||hist[hist.length-1];if(!r)return "";
  const iso=dayISO(r.day),l1=(msgLine1||"").trim()||shedNm,parts=[],miss=[];let first=true;
  for(let h=1;h<=nHouses;h++){
    if(h===curHouse){parts.push(hsBlk(r,hist,l1,first,h));first=false;continue}
    const id=hsLive(h);if(!id){miss.push(h);continue}
    const sv={flock,days,weeks};
    try{
      const ref=db.doc("flocks/"+id),fs=await hsOnce(ref);if(!fs.exists){miss.push(h);continue}
      const fd=fs.data();flock={start:fd.start,placed:fd.placed,openFeed:fd.openFeed,bagKg:fd.bagKg||50,raw:fd};
      days=(await hsOnce(ref.collection("days"))).docs.map(x=>x.data()).filter(x=>x&&x.day&&!dayEmpty(x)).sort((a,b)=>a.day-b.day);
      weeks={};(await hsOnce(ref.collection("weeks"))).docs.forEach(x=>{const y=x.data();if(x.id!=="extra"&&y&&y.week)weeks[y.week]=y});
      const hh=compute(days),rr=hh.find(x=>dayISO(x.day)===iso);
      if(rr){parts.push(hsBlk(rr,hh,l1,first,h));first=false}else miss.push(h);
    }catch(e){miss.push(h)}finally{flock=sv.flock;days=sv.days;weeks=sv.weeks}
  }
  return {t:parts.join("\n\n\n"),miss};
}
function hsDraw(){const b=$("hsBar");if(!b)return;const on=nHouses>1;b.hidden=!on||view==="spend"||view==="feed"||view==="med"||view==="main"||(view==="sale"&&slPart==="g");document.body.classList.toggle("hshouses",on);if(!on)return;
  let h="";for(let i=1;i<=nHouses;i++){const f=hsLive(i);h+=`<button type="button" data-h="${i}" class="${i===curHouse?"on":""}">ہاؤس ${i}${f?"":" <small>· نیا</small>"}</button>`}
  if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}}
function hsSet(h){h=Math.max(1,Math.min(nHouses,h|0));curHouse=h;try{localStorage.setItem("hp-house",String(h))}catch(e){}
  const id=hsLive(h);liveFlock=id;hsDraw();
  if(!id){if(unFlock)unFlock();if(unDays)unDays();if(unWeeks)unWeeks();flockId=null;flock=null;days=[];weeks={};wExtra={};derive();drawFlBar();
    if(canWrite&&HPMODE!=="sup"){setStatus("");$("sStart").value="";showSetup(false);const t=document.querySelector("#setup h2");if(t)t.textContent="ہاؤس "+h+" کا فلاک شروع کریں"}else{$("main").hidden=true;$("main").style.display="none";setStatus("ہاؤس "+h+" میں ابھی کوئی فلاک شروع نہیں ہوا۔")}return}
  const t=document.querySelector("#setup h2");if(t)t.textContent="نیا فلاک شروع کریں";setStatus("");openFlock(id)}

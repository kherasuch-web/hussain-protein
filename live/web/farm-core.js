/* farm-core.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */

const sugData={kdDl:[],slVeh:[],slDrv:[],slMob:[],spDesc:[],spCp:[],fdType:[],fdName:[],fdLoc:[],suCp:[],suVia:[],saName:[],mbName:[],mbTrad:[],mbQty:[],mbSrc:[],moTo:[],smName:[],smTrad:[],smQty:[],smParty:[]};
const $=id=>document.getElementById(id);
let db=null, canWrite=true, baseWrite=true;
// v1.14: every section shows only the flock being looked at. Entries saved before v1.14 have no flock tag:
// they belong to the flock that was running then (config/app legacyFlock).
let liveFlock=null, legacyFlock=null, oldView=false, allFlocks=[];
let cfgApp={}, nHouses=1, curHouse=1, h1Flock=null;try{curHouse=+localStorage.getItem("hp-house")||1}catch(e){}
const hsLive=h=>h>1?((cfgApp.hFlocks||{})[h]||null):(cfgApp.currentFlock||null);
const RAW={};
const inF=x=>(x.flock||legacyFlock||h1Flock||liveFlock)===flockId;
/* v1.26.68: salary + supervisor advance are farm-level in multi-house farms: they live on house 1's flock */
const FARMWIDE=new Set(["salary","supervisor","spendings","dealers","medbuy","medout","feedlog","saledealers","gensale"]);
const fwFlock=()=>nHouses>1&&curHouse>1&&flockId&&flockId===hsLive(curHouse)&&h1Flock?h1Flock:flockId;
const inFW=x=>{const f=x.flock||legacyFlock||h1Flock||liveFlock,w=fwFlock();if(f===w)return true;return nHouses>1&&!!h1Flock&&w===h1Flock&&Object.entries(cfgApp.hFlocks||{}).some(([h,id])=>+h>1&&+h<=nHouses&&id===f)};
const storeId=()=>{const f=typeof fwFlock==="function"?fwFlock():flockId;return !f||f===(legacyFlock||h1Flock||liveFlock)?"prevstore":"prevstore_"+f};
const FLOCKED=new Set(["spendings","dealers","medbuy","medout","salary","supervisor","saledealers","salev","salerate","kandav","kandarate","gensale","feedlog"]);
let flockId=null, flock=null, days=[];   // days: raw inputs, sorted by day
let weeks={};                            // weeks: {weekNo: {week, weight}}
let unFlock=null, unDays=null, unWeeks=null;
let tab="feed", editDay=null, busy=false, showPL=(()=>{try{return localStorage.getItem("hpg-pl")==="1"}catch(e){return false}})();
let spends=[], spEdit=null, view="daily";
let feeds=[], fdEdit=null, fdKind="in";
let sups=[], suCps=[], suEdit=null, spPart="gen";
let sals=[], saEdit=null;
let medouts=[], moEdit=null, mbPart="in", supmeds=[], smEdit=null, smKind="in", smOn=false;
let dealers=[], medbuys=[], mbEdit={}, mbStore=null;
let sdealers=[], svehs=[], srates=[], slEdit={}, slOpen=null;

const mNum=v=>{const x=parseFloat(String(v).replace(/[,\s]/g,""));return isFinite(x)&&x>0?Math.round(x*100)/100:0};
const fNum=v=>{const x=parseFloat(String(v).replace(",","."));return isFinite(x)&&x>0?Math.round(x*100)/100:0};
const iNum=v=>{const x=parseInt(v,10);return isFinite(x)&&x>0?x:0};
// mortality box: "8" = 8 dead, "8+10" = 8 dead + 10 zibha (18 counted)
const mParts=v=>String(v).split("+").map(x=>iNum(x.trim()));
const mNumZ=v=>mParts(v).reduce((a,b)=>a+b,0);
const zibOf=v=>{const p=mParts(v);return p.length>1?p.slice(1).reduce((a,b)=>a+b,0):0};
const mShow=(v,z)=>v==null?"":z>0?(v-z)+"+"+z:v;
const HPMODE=window.hpMode||"farm";
const r2=x=>Math.round(x*100)/100;
const esc=t=>String(t||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const F=x=>x==null||x===""?"":Number(x).toLocaleString("en-US",{maximumFractionDigits:2});
function dateFor(day){const d=new Date(flock.start+"T12:00:00");d.setDate(d.getDate()+day-1);return String(d.getDate()).padStart(2,"0")+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+d.getFullYear()}
const pad=n=>"d"+String(n).padStart(3,"0");
const dayISO=day=>{const d=new Date(flock.start+"T12:00:00");d.setDate(d.getDate()+day-1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// weight sold on a date = Vehicle Sale saafi + Kanda weights of that date (kg)
const saleKgOn=iso=>r2(svehs.filter(x=>x.date===iso).reduce((a,x)=>a+slSaafi(x),0)+kvehs.filter(x=>x.date===iso).reduce((a,x)=>a+kdTot(x),0));
// birds sold on a day: with an average weight they are counted from the sold weight; old days keep the typed number
const soldOf=r=>r.avgW>0&&HPMODE!=="sup"?Math.round(saleKgOn(dayISO(r.day))/r.avgW):(r.sold||0);

/* v1.26.73 multi-house: ONE farm feed store. Other houses' opening feed, In, Out and eaten feed (by calendar date) join this house's store. */
const HSF={};let hsfU=[],hsfKey="";
const hsfIso=(st,n)=>{const d=new Date(st+"T12:00:00");d.setDate(d.getDate()+n-1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};

let hsfT=0;
setInterval(hsfWatch,2000);

function compute(list){
  const OH=hsfOthers();let pre=0;
  if(OH&&list.length){const d1=dayISO(list[0].day);for(const k in OH.by)if(k<d1){const b=OH.by[k];pre+=b.i-b.o-b.f}}
  let fStore=r2(flock.openFeed+(OH?OH.open+pre:0)),fTot=0,bStore=flock.placed,mTot=0;
  return list.map(r=>{
    const ob=OH?(OH.by[dayISO(r.day)]||{i:0,o:0,f:0}):{i:fdrXin(dayISO(r.day)),o:+r.xo||0,f:0};
    const f24=r2(r.fd+r.fn); fTot=r2(fTot+f24); const fRem=r2(fStore+(+r.in||0)+ob.i-(+r.out||0)-ob.o-f24-ob.f);
    const m24=r.md+r.mn; mTot+=m24; const sold=soldOf(r), bRem=bStore-m24-sold;
    const o={...r,sold,date:dateFor(r.day),xi:r2(ob.i),inShow:r2((r.day===1?flock.openFeed+(OH?OH.open+pre:0):0)+(+r.in||0)+ob.i),outShow:r2((+r.out||0)+ob.o),oEat:r2(ob.f),fStore,f24,fTot,fRem,bStore,m24,mTot,bRem};
    fStore=fRem; bStore=bRem; return o;
  });
}
const entry=()=>fdrEntry(entry0());
const entry0=()=>({medD:$("iMedD").value.trim(),medN:$("iMedN").value.trim(),in:fNum($("iIn").value),out:fNum($("iOut").value),fd:bNum($("iFDay").value,fNum),fn:bNum($("iFNight").value,fNum),md:bNum($("iMDay").value,mNumZ),mn:bNum($("iMNight").value,mNumZ),zibD:zibOf($("iMDay").value),zibN:zibOf($("iMNight").value),water:bNum($("iWater").value,fNum),...saleEntry()});
// the sale box saves the average weight and the counted birds; without an average weight the old typed number stays
const avgKg=()=>{const v=fNum($("iAvgW").value);return v>0?(v>=20?v/1000:v):0};
// v1.26.30: a day with NOTHING written (blank form saved, e.g. by Enter key) is not a day: not shown, not saved
const dayEmpty=e=>!e||(!e.in&&!e.out&&!e.xo&&!e.sold&&!e.medD&&!e.medN&&["fd","fn","md","mn","water"].every(k=>e[k]==null));
const saleEntry=()=>{const a=avgKg();if(a>0)return {avgW:a,sold:Math.round(saleKgOn(dayISO(editDay??nextDay()))/a)};return {avgW:null,sold:iNum($("iSold").value)}};
const bNum=(v,f)=>String(v).trim()===""?null:f(v);
const dayDone=d=>d.fd>0&&d.fn>0&&d.md!=null&&d.mn!=null;
// v1.13 supervisor: today is day N, he sends day N-1 (yesterday); every box needed (0 is fine), a blank box keeps the next day closed
const todayDay=()=>Math.floor((new Date(new Date().toDateString()+" 12:00")-new Date(flock.start+"T12:00:00"))/864e5)+1;
const supMiss=d=>{const m=[];if(d.fd==null)m.push("دن کی فیڈ");if(d.fn==null)m.push("رات کی فیڈ");if(d.md==null)m.push("دن موٹیلٹی");if(d.mn==null)m.push("رات موٹیلٹی");/* v1.26.96: new medicine way -> medicine + water written in Medicine Usage, not daily */let nw=false;try{nw=!!(window.hpMuNew&&window.hpMuNew())}catch(e){}if(!nw){if(!String(d.medD||"").trim())m.push("دن میڈیسن");if(!String(d.medN||"").trim())m.push("رات میڈیسن");if(d.water==null)m.push("پانی")}return m};
const supNext=()=>{const t=Math.max(1,todayDay()),open=days.find(d=>d.by&&d.day<t&&supMiss(d).length);if(open)return open.day;const y=t-1;if(y>=1&&!days.some(d=>d.by&&d.day===y))return y;return t}; // v1.17: after yesterday is complete, today opens (day message at night)
const nextDay=()=>{if(HPMODE==="sup"&&flock)return supNext();if(!days.length)return 1;const l=days[days.length-1];return dayDone(l)?l.day+1:l.day};
const pendingDay=()=>days.find(d=>d.day===nextDay())||null;
let loadedFor=null;
/* v1.26.103: wait for the days list (sup reopen showed a half-saved day empty -> retyped) */let daysIn=false;
function loadEntry(){if(!daysIn)return;const nd=nextDay();if(editDay||loadedFor===nd)return;fillForm(pendingDay());loadedFor=nd}

function setStatus(msg,warn){if(msg&&msg.indexOf("بدل نہیں سکتے")<0&&window.hpBootDone)hpBootDone();const s=$("status");s.hidden=!msg;s.textContent=msg||"";s.classList.toggle("warn",!!warn)}
function toast(id,msg,err){$(id).textContent=msg;$(id).classList.toggle("err",!!err)}

function fillForm(r){
  $("iIn").value=r?r.in:0;$("iOut").value=r?r.out:0;$("iFDay").value=r&&r.fd>0?r.fd:"";$("iFNight").value=r&&r.fn>0?r.fn:"";
  $("iMDay").value=r?mShow(r.md,r.zibD):"";$("iMNight").value=r?mShow(r.mn,r.zibN):"";$("iWater").value=r&&r.water!=null?r.water:"";$("iSold").value=r&&!(r.avgW>0)?r.sold||0:0;$("iAvgW").value=r&&r.avgW>0?Math.round(r.avgW*1000):"";
  $("iMedD").value=r&&r.medD?r.medD:"";$("iMedN").value=r&&r.medN?r.medN:"";fitMed();
  const showSale=!!(r&&(r.sold||r.avgW));$("saleBox").hidden=!showSale;$("addSale").hidden=showSale;
}

/* v1.26.3 (Windows): daily record shows the last 7 days; one button shows all days */
let histAll=false;
function hpHistCut(){const t=$("hist");if(!t)return;const rows=[...t.querySelectorAll("tbody tr[data-day]")];rows.forEach((r,i)=>r.classList.toggle("hpold",i<rows.length-7));
  let b=$("histMore");if(!b){b=document.createElement("button");b.id="histMore";b.type="button";b.className="ghost";t.closest(".tablewrap").after(b);b.addEventListener("click",()=>{histAll=!histAll;hpHistCut()})}
  b.hidden=rows.length<=7;t.classList.toggle("hpall",histAll);b.textContent=histAll?"▲ صرف آخری 7 دن دکھائیں":"▼ سارے دن دکھائیں ("+rows.length+" دن)"}
function render(){
  if(!flock){return}
  $("sub").innerHTML="فلاک شروع: <bdi dir=\"ltr\">"+dateFor(1)+"</bdi>";
  $("fPlaced").textContent=F(flock.placed);$("fOpen").textContent=F(flock.openFeed);$("fDays").textContent=F(days.length);
  const day=editDay??nextDay();
  const list=days.filter(d=>d.day<day).concat([{day,...entry()}]);
  const t=compute(list)[list.length-1];
  $("eDay").textContent=day;$("eDate").textContent=dateFor(day);
  $("eTitle").textContent=editDay?"ترمیم":HPMODE==="sup"&&day<todayDay()?"کل کا اندراج":"آج کا اندراج";
  const pd=!editDay&&pendingDay();
  if(HPMODE==="sup"){const sm=pd?supMiss(pd):[];$("ePend").textContent=pd&&sm.length&&pd.day>=todayDay()?"آج (دن "+pd.day+"): رات کو دن کا میسج بھیجیں۔ باقی: "+sm.join("، ")+" کل صبح مکمل کریں۔":pd&&sm.length?"دن "+pd.day+" ابھی مکمل نہیں: "+sm.join("، ")+" باقی ہے۔ کچھ نہ ہو تو 0 لکھیں۔ یہ مکمل کرنے پر ہی اگلا دن کھلے گا۔":"";$("ePend").hidden=!$("ePend").textContent}
  else if(pd){const miss=[];if(!(pd.fd>0))miss.push("دن کی فیڈ");if(!(pd.fn>0))miss.push("رات کی فیڈ");if(pd.md==null)miss.push("دن موٹیلٹی");if(pd.mn==null)miss.push("رات موٹیلٹی");
    $("ePend").textContent="دن "+pd.day+" ابھی مکمل نہیں: "+miss.join("، ")+" باقی ہے۔ یہ لکھ کر محفوظ کریں، پھر دن "+(pd.day+1)+" کھلے گا۔";$("ePend").hidden=false}
  else $("ePend").hidden=true;
  $("eBadge").classList.toggle("edit",!!editDay);$("cancelEdit").hidden=!editDay;
  {const kg=saleKgOn(dayISO(day)),a=avgKg();$("aSaleKg").textContent=F(kg)+" kg";
   $("aSoldCalc").textContent=a>0?F(kg)+" ÷ "+a.toFixed(3)+" =":"";$("aSold").textContent=F(t.sold||0);
   $("aSoldNote").textContent=!kg?"اس تاریخ کی سیل ابھی سیل ٹیب میں نہیں لکھی۔ پہلے سیل ٹیب میں گاڑی لکھیں۔":a>0?"یہ برڈ بقایا برڈ میں سے خود مائنس ہو جائیں گے۔":"ایوریج وزن لکھیں تو بکے ہوئے برڈ خود گنے جائیں گے۔"}
  $("aFStore").textContent=F(t.fStore);$("aF24").textContent=F(t.f24);$("aFTot").textContent=F(t.fTot);$("aFRem").textContent=F(t.fRem);
  $("aBStore").textContent=F(t.bStore);$("aM24").textContent=F(t.m24);$("aMTot").textContent=F(t.mTot);$("aBRem").textContent=F(t.bRem);
  $("aFRemBox").classList.toggle("neg",t.fRem<0);$("aBRemBox").classList.toggle("neg",t.bRem<0);
  $("save").disabled=busy||!canWrite;
  renderSupBox(day);
  $("msgCopy").disabled=$("msgWa").disabled=!days.length;
  let hist=compute(days);let h;
  $("svOpen").hidden=!(HPMODE==="farm"&&supInfo&&supInfo.uid);
  if(supView){const m=new Map(days.map(d=>[d.day,d])),own=new Set(),fsd=new Map(days.map(d=>[d.day,soldOf(d)]));/* v1.31 sup sold */Object.values(supd).forEach(d=>{if(d.flock===flockId&&d.day){const fs=fsd.get(d.day)||0;m.set(d.day,fs>0?{...d,sold:fs,avgW:null}:d);own.add(d.day)}});
    const full=compute([...m.values()].sort((a,b)=>a.day-b.day));renderSvFcr(full);hist=full.filter(r=>own.has(r.day))}else $("svFcr").hidden=true;
  $("histH").textContent=supView?"سپروائزر کا ریکارڈ":"پچھلا ریکارڈ";
  if(tab==="feed"){
    h="<thead><tr><th>تاریخ</th><th>دن</th><th>سٹور فیڈ</th><th>ان</th><th>آؤٹ</th><th>دن</th><th>رات</th><th>24 گھنٹے</th><th>ٹوٹل</th><th>باقی</th></tr></thead><tbody>"+
      hist.map(r=>`<tr data-day="${r.day}"><td class="num">${r.date}</td><td class="num">${r.day}</td><td class="num calc">${F(r.fStore)}</td><td class="num">${F(r.inShow)}</td><td class="num">${F(r.outShow??r.out)}</td><td class="num">${F(r.fd)}</td><td class="num">${F(r.fn)}</td><td class="num calc">${F(r.f24)}</td><td class="num calc">${F(r.fTot)}</td><td class="num calc${r.fRem<0?" neg":""}">${F(r.fRem)}</td></tr>`).join("");
  }else if(tab==="med"){
    h="<thead><tr><th class=\"en\">Date</th><th class=\"en\">Day</th><th class=\"en\">Day Medicine</th><th class=\"en\">Night Medicine</th><th class=\"en\">Water (Ltr)</th></tr></thead><tbody>"+
      hist.map(r=>`<tr data-day="${r.day}"><td class="num">${r.date}</td><td class="num">${r.day}</td><td class="medt"><div>${esc(r.medD)||"—"}</div></td><td class="medt"><div>${esc(r.medN)||"—"}</div></td><td class="num">${r.water!=null?F(r.water):"—"}</td></tr>`).join("");
  }else{
    h="<thead><tr><th>تاریخ</th><th>دن</th><th>سٹور برڈ</th><th>دن موٹیلٹی</th><th>رات موٹیلٹی</th><th>24 گھنٹے</th><th>ٹوٹل موٹیلٹی</th><th>بقایا برڈ</th></tr></thead><tbody>"+
      hist.map(r=>`<tr data-day="${r.day}"><td class="num">${r.date}</td><td class="num">${r.day}</td><td class="num calc">${F(r.bStore)}</td><td class="num">${F(r.md)}</td><td class="num">${F(r.mn)}</td><td class="num calc">${F(r.m24)}</td><td class="num calc">${F(r.mTot)}</td><td class="num calc${r.bRem<0?" neg":""}">${F(r.bRem)}${r.sold?`<span class="sale">سیل −${F(r.sold)}</span>`:""}</td></tr>`).join("");
  }
  if(!hist.length&&supView)h+=`<tr><td colspan="10" class="empty">سپروائزر نے ابھی کوئی ڈیٹا نہیں بھیجا۔</td></tr>`;
  else if(!hist.length)h+=`<tr><td colspan="10" class="empty">ابھی کوئی دن درج نہیں ہوا۔</td></tr>`;
  $("hist").innerHTML=h+"</tbody>";
  hpHistCut();
  if(!supView)renderFCR(hist);
}

// ---------- supervisor data (farm login) ----------
let supd={}, supw={}, supInfo={}, msgLine1="", supView=false;
function setSupView(on){supView=on;setTimeout(renderSupMed,0);document.body.classList.toggle("supview",on);$("svTitle").textContent="سپروائزر ڈیٹا"+(supInfo.name?" · "+supInfo.name:"");render();scrollTo(0,0)}
function renderSupBox(day){
  const box=$("supBox"), sd=HPMODE==="farm"&&canWrite&&flockId?supd[flockId+"_"+pad(day)]:null;
  box.hidden=!sd;if(!sd)return;
  const t=sd.savedAt?new Date(sd.savedAt):null, hm=t?String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0"):"";
  const sdt=t?String(t.getDate()).padStart(2,"0")+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+t.getFullYear()+" ":"";
  $("supTxt").innerHTML="سپروائزر"+(supInfo.name?" ("+esc(supInfo.name)+")":"")+" نے دن "+day+" کا ڈیٹا بھیجا ہے<b>"+sdt+hm+"</b>";
  const p=[];if(sd.fd!=null||sd.fn!=null)p.push("Feed "+F(sd.fd||0)+" + "+F(sd.fn||0));if(sd.md!=null||sd.mn!=null)p.push("Mortality "+F(sd.md||0)+" + "+F(sd.mn||0));
  if(sd.water!=null)p.push("Water "+F(sd.water)+" Ltr");if(sd.medD||sd.medN)p.push("Medicine: "+esc([sd.medD,sd.medN].filter(Boolean).join(" / ")));
  $("supSum").innerHTML=p.join(" · ");
}
function supLoad(){
  const day=editDay??nextDay(), sd=supd[flockId+"_"+pad(day)];if(!sd)return;
  const own=days.find(d=>d.day===day)||{};
  fillForm({...sd,sold:own.sold||0,avgW:own.avgW||null});render();
  toast("toast","سپروائزر ڈیٹا آ گیا۔ دیکھ لیں، ضرورت ہو تو بدلیں، پھر \"محفوظ کریں\" دبائیں۔");
}
// ---------- WhatsApp daily message ----------
function dayMsg(short){
  if(!flock||!days.length)return "";
  const cur=editDay??nextDay(), hist=compute(days), r=hist.filter(x=>x.day<=cur).pop()||hist[hist.length-1];
  const n=x=>String(r2(x||0)), mo=(v,z)=>z>0?(v-z)+"Zibha"+z+"="+v:n(v), d=dayISO(r.day).split("-");
  const L=[];const l1=(msgLine1||"").trim()||shedNm;if(l1)L.push(l1);if(nHouses>1)L.push("*House* = ("+String(curHouse).padStart(2,"0")+")");
  if(short){const fr=flock.raw||{};if(fr.no)L.push("Flock.No="+fr.no);L.push("Date"+(+d[2])+"."+(+d[1])+"."+d[0].slice(2));if(fr.company)L.push(" "+fr.company+" CHICKS");L.push("Day="+r.day,"Day Motality="+mo(r.md||0,r.zibD||0),"Day Feed="+n(r.fd));return L.join("\n")}
  if(nHouses>1)return hsBlk(r,hist,l1,true);
  L.push("Date="+d[2]+"."+d[1]+"."+d[0],"Day="+r.day,"Total bird="+n(r.bStore),"Day Motility="+mo(r.md||0,r.zibD||0),"Night Motility="+mo(r.mn||0,r.zibN||0),
    "24 Hours Motility="+n(r.m24),"Total Motility="+n(r.mTot),"Baqi bird="+n(r.bRem),"Day Feed="+n(r.fd),"Night Feed="+n(r.fn),"24 Hours Feed="+n(r.f24),"Total Feed="+n(r.fTot),"Baqi Feed="+n(r.fRem));
  return L.join("\n");
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  try{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch(e){return false}
}

// all houses in one message, same date as the open house's report
const hsOnce=ref=>new Promise((res,rej)=>{let u=null,done=false;u=ref.onSnapshot(s=>{if(done)return;done=true;res(s);setTimeout(()=>{if(u)u()},0)},e=>{if(!done){done=true;rej(e)}})});

async function msgCopy(full){
  if(full&&nHouses>1&&HPMODE!=="sup"){const o=await hsAllMsg();if(!o||!o.t){toast("toast","پہلے آج کا اندراج محفوظ کریں۔",true);return}
    const ok=await copyText(o.t);$("msgHd").textContent=(ok?"✓ Message copied · paste it in WhatsApp":"Copy this message")+(o.miss.length?" · ہاؤس "+o.miss.join("، ")+" کا اس تاریخ کا اندراج باقی ہے":"");$("msgTxt").textContent=o.t;$("msgPop").hidden=false;return}
  const t=dayMsg(!full);if(!t){toast("toast","پہلے آج کا اندراج محفوظ کریں۔",true);return}
  const ok=await copyText(t);
  $("msgHd").textContent=ok?"✓ Message copied · paste it in WhatsApp":"Copy this message";$("msgTxt").textContent=t;$("msgPop").hidden=false;
}
// ---------- Final FCR poster (JPG, a new design each time) ----------
const PT=[
 {cls:"t1",bg:"linear-gradient(#f3f8ff,#e4efe4)",hd:"linear-gradient(135deg,#0f5132,#1c7a4a)",gold:"#f5c518",dayb:"linear-gradient(90deg,#14532d,#1c7a4a)",ftc:"#14532d",
  k:["#1d6b3a","#b3261e","#1c4f9c","#c4590f","#6b2fa0","#0f766e","#173f8a"],kb:["#fffbea","#fdecec","#eaf2ff","#fff1e6","#f4ecff","#e7f8f5","#eef3ff"]},
 {cls:"t2",bg:"radial-gradient(circle at 50% 0,#1e3a5f,#0b1626 70%)",hd:"linear-gradient(135deg,#173f66,#1c5d93)",gold:"#ffcf4a",dayb:"#c2410c",ftc:"#ffcf4a",
  k:["#facc15","#f87171","#60a5fa","#fb923c","#c084fc","#2dd4bf","#ffcf4a"],kb:Array(7).fill("#16273d")},
 {cls:"t3",bg:"linear-gradient(#fff8ec,#fdebd0)",hd:"linear-gradient(135deg,#7c2d12,#b45309)",gold:"#fde68a",dayb:"#7c2d12",ftc:"#7c2d12",
  k:["#a16207","#be123c","#0369a1","#c2410c","#7e22ce","#15803d","#7c2d12"],kb:Array(7).fill("#ffffff")}
];
const PI={
 chick:c=>`<svg viewBox="0 0 100 100" width="100" height="100"><ellipse cx="50" cy="62" rx="30" ry="26" fill="#fcd34d"/><circle cx="58" cy="34" r="20" fill="#fde047"/><circle cx="64" cy="30" r="3.5" fill="#222"/><path d="M76 34 l12 4 -12 5z" fill="#f97316"/><path d="M40 86 v8 M58 86 v8" stroke="#f97316" stroke-width="4"/><path d="M28 58 q-12 6 -4 18" fill="#fbbf24"/></svg>`,
 dead:c=>`<svg viewBox="0 0 100 100" width="100" height="100"><ellipse cx="48" cy="66" rx="34" ry="20" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/><circle cx="80" cy="70" r="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M76 66 l6 6 M82 66 l-6 6" stroke="#444" stroke-width="2.5"/><path d="M90 74 l8 2 -8 3z" fill="#f59e0b"/><path d="M30 84 l-6 10 M44 86 l-2 10" stroke="#f97316" stroke-width="3"/><path d="M10 92 h80" stroke="${c}" stroke-width="3"/></svg>`,
 kg:c=>`<svg viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="20" r="10" fill="none" stroke="${c}" stroke-width="7"/><path d="M22 34 h56 l12 56 h-80z" fill="${c}"/><text x="50" y="76" text-anchor="middle" font-family="Arial" font-weight="800" font-size="30" fill="#fff">kg</text></svg>`,
 bag:c=>`<svg viewBox="0 0 100 100" width="100" height="100"><path d="M22 14 h56 l6 76 h-68z" fill="${c}"/><path d="M22 14 l6 -6 h44 l6 6" fill="none" stroke="${c}" stroke-width="4"/><rect x="30" y="34" width="40" height="30" rx="6" fill="#fff"/><circle cx="50" cy="49" r="9" fill="${c}"/></svg>`,
 scale:c=>`<svg viewBox="0 0 100 100" width="100" height="100"><path d="M18 92 l10 -42 h44 l10 42z" fill="${c}"/><circle cx="50" cy="72" r="12" fill="#fff"/><path d="M50 72 l5 -8" stroke="${c}" stroke-width="3"/><rect x="20" y="42" width="60" height="8" rx="3" fill="${c}"/><ellipse cx="50" cy="28" rx="16" ry="12" fill="${c}"/><circle cx="60" cy="18" r="7" fill="${c}"/></svg>`,
 chart:c=>`<svg viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="50" r="46" fill="${c}"/><g fill="#fff"><rect x="26" y="58" width="9" height="18"/><rect x="40" y="48" width="9" height="28"/><rect x="54" y="40" width="9" height="36"/><rect x="68" y="30" width="9" height="46"/></g><path d="M24 50 L48 34 L58 40 L78 22" stroke="#fff" stroke-width="4" fill="none"/></svg>`
};



// v1.29: official breed standards, as-hatched body weight (g) by day 0-56. Ross 308: Aviagen Broiler Performance Objectives 2022. Cobb 500: Cobb500 Broiler Performance & Nutrition Supplement 2022.
const BREEDS={aa:{n:"Arbor Acres Plus",w:[44,61,79,100,123,148,177,209,244,283,325,370,419,471,527,586,648,714,782,854,928,1006,1085,1168,1252,1339,1428,1518,1611,1704,1799,1895,1992,2090,2188,2287,2386,2486,2585,2684,2784,2882,2981,3079,3176,3272,3368,3462,3556,3649,3740,3831,3920,4007,4094,4179,4263]},ross:{n:"Ross 308",w:[44,62,81,102,125,151,181,213,249,288,330,376,425,477,533,592,655,720,789,860,935,1012,1092,1174,1258,1345,1434,1524,1616,1710,1805,1901,1999,2097,2196,2296,2396,2496,2597,2697,2798,2898,2998,3097,3197,3295,3393,3490,3586,3681,3776,3869,3961,4052,4142,4230,4318]},cobb:{n:"Cobb 500",w:[42,55,71,90,112,138,168,202,240,283,330,382,440,503,570,639,711,786,864,945,1029,1116,1205,1296,1390,1486,1583,1682,1783,1886,1989,2094,2200,2306,2413,2521,2629,2738,2846,2954,3062,3170,3278,3384,3490,3595,3699,3801,3902,4001,4099,4195,4289,4380,4470,4557,4641]}};
const breedOf=()=>flock&&flock.raw&&BREEDS[flock.raw.breed]||null;
function weekRows(hist){
  const bag=flock.bagKg||50, out=[];let adj=0;
  const maxW=hist.length?Math.ceil(hist[hist.length-1].day/7):0;
  for(let w=1;w<=maxW;w++){
    const inW=hist.filter(r=>Math.ceil(r.day/7)===w); if(!inW.length)continue;
    const last=inW[inW.length-1];
    const wFeed=r2(inW.reduce((a,r)=>a+r.f24,0)), autoM=inW.reduce((a,r)=>a+r.m24,0);
    const mMan=weeks[w]&&weeks[w].mortManual!=null?weeks[w].mortManual:null, wMort=mMan??autoM;adj+=wMort-autoM;
    const soldB=hist.filter(r=>r.day<=last.day).reduce((a,r)=>a+(r.sold||0),0), sKgW=soldKgTo(last.date.split("-").reverse().join("-"));
    const tMort=last.mTot+adj, rem=(flock.placed||0)-tMort-soldB; // v1.29: alive birds x weight + sold weight
    const wt=weeks[w]?weeks[w].weight:null;
    const rawW=wt?wt*Math.max(0,rem)/1000+sKgW:null, totW=rawW==null?null:Math.round(rawW);
    const man=weeks[w]&&weeks[w].feedManual?weeks[w].feedManual:null;
    const tFeed=man??last.fTot;
    const fcr=rawW&&tFeed?(rawW/tFeed):null;
    out.push({w,from:(w-1)*7+1,to:last.day,full:inW.length===7,placed:flock.placed,wFeed,tFeed,man:man!=null,wMort,mMan:mMan!=null,tMort,rem,wt,totW,fcr});
  }
  return out;
}
// v1.22: FCR table html (farm FCR section and the supervisor data page)
function fcrHtml(rows,supSet){
  const d=x=>x==null?"—":F(x);
  const B=breedOf(),sd=r=>B?B.w[Math.min(r.full?r.w*7:r.to,B.w.length-1)]:null;
  let h=`<thead><tr><th>ہفتہ</th><th>Total Bird</th><th>Weekly Feed</th><th>Total Feed</th><th>Weekly Mortality</th><th>Total Mortality</th><th>Remaining Bird</th><th>Weekly Weight (گرام)</th>${B?`<th>${B.n} (گرام)</th><th>فرق</th>`:""}<th>Total Weight (کلو)</th><th>FCR<br><small>(کلو فی بوری)</small></th><th>FCR<br><small>(انٹرنیشنل)</small></th></tr></thead><tbody>`;
  h+=rows.map(r=>`<tr data-week="${r.w}" class="${r.full?"":"part"}"><td class="num">${r.w}</td><td class="num">${F(r.placed)}</td><td class="num calc">${F(r.wFeed)}</td><td class="num calc">${F(r.tFeed)}${r.man?`<span class="sale" style="color:var(--feed)">خود لکھی</span>`:""}</td><td class="num calc">${F(r.wMort)}${r.mMan?`<span class="sale" style="color:var(--feed)">خود لکھی</span>`:""}</td><td class="num calc">${F(r.tMort)}</td><td class="num calc">${F(r.rem)}</td><td class="num">${d(r.wt)}${supSet&&supSet.has(r.w)?`<span class="sale" style="color:var(--feed)">سپروائزر</span>`:""}</td>${B?(()=>{const st=sd(r),df=r.wt&&st?Math.round((r.wt-st)/st*100):null;return `<td class="num calc">${F(st)}</td><td class="num calc" style="font-weight:700;color:${df==null?"inherit":df<0?"#c0392b":"#1f7a4d"}">${df==null?"—":(df>0?"+":"")+df+"%"}</td>`})():""}<td class="num calc">${d(r.totW)}</td><td class="num calc fcrv">${r.fcr==null?"—":r.fcr.toFixed(2)}</td><td class="num calc ifcv" style="font-weight:800">${r.tFeed&&r.totW?(r.tFeed*(flock.bagKg||50)/r.totW).toFixed(2):"—"}</td></tr>`).join("");
  if(!rows.length)h+=`<tr><td colspan="${B?13:11}" class="empty">ابھی کوئی ہفتہ نہیں۔</td></tr>`;
  else if(rows.some(r=>!r.full))h+=`<tr class="hpHelp"><td colspan="${B?13:11}" class="empty" style="text-align:right">* یہ ہفتہ ابھی پورا نہیں ہوا، نمبر اب تک کے ہیں۔ فیڈ کالم بیگ میں ہیں۔</td></tr>`;
  return h+"</tbody>";
}
const supWk=w=>supw[flockId+"_w"+String(w).padStart(2,"0")]||null;
function renderSvFcr(full){
  const el=$("svFcr");if(!supView||!flock){el.hidden=true;return}el.hidden=false;
  const save=weeks,own=new Set();weeks={...weeks};
  Object.values(supw).forEach(x=>{if(x.flock===flockId&&x.week){weeks[x.week]={...(weeks[x.week]||{}),...x};if(x.weight)own.add(x.week)}});
  let rows;try{rows=weekRows(full)}finally{weeks=save}
  $("svFcrT").innerHTML=fcrHtml(rows,own);
  $("svFcrN").textContent=own.size?"":"سپروائزر نے ابھی کسی ہفتے کا وزن نہیں بھیجا۔";
}
function renderFCR(hist){
  const rows=weekRows(hist);
  $("bagShow").textContent=flock.bagKg||50;
  const sel=$("wWeek"), cur=sel.value;
  sel.innerHTML=rows.map(r=>`<option value="${r.w}">ہفتہ ${r.w}: دن ${r.from} سے ${r.w*7}${r.full?"":` (ابھی دن ${r.to} تک)`}</option>`).join("")||`<option value="">ابھی کوئی دن درج نہیں</option>`;
  if(cur&&rows.some(r=>String(r.w)===cur))sel.value=cur;else if(rows.length)sel.value=rows[rows.length-1].w;
  if(document.activeElement!==$("wWeight")&&document.activeElement!==$("wFeed")&&document.activeElement!==$("wMort")){const w=weeks[sel.value];$("wWeight").value=w&&w.weight?w.weight:"";$("wFeed").value=w&&w.feedManual?w.feedManual:"";$("wMort").value=w&&w.mortManual!=null?w.mortManual:""}
  $("wSave").disabled=!rows.length||!canWrite;
  $("fcrTable").innerHTML=fcrHtml(rows);
  const sw=supWk(sel.value),fw=weeks[sel.value];$("wSup").hidden=!(HPMODE==="farm"&&canWrite&&sw&&sw.weight&&(!fw||fw.weight!==sw.weight));
  if(!$("wSup").hidden)$("wSupT").innerHTML="سپروائزر"+(supInfo.name?" ("+esc(supInfo.name)+")":"")+" نے ہفتہ "+sel.value+" کا وزن بھیجا ہے: <b class=\"num\">"+F(sw.weight)+" گرام</b>";

  renderFinal();
}

function showSetup(cancelable){window.hpBootDone&&hpBootDone();
  $("setup").hidden=false;$("main").hidden=true;$("main").style.display="none";$("sCancel").hidden=!cancelable;
  if(!$("sStart").value)$("sStart").value=new Date().toISOString().slice(0,10);
}
function showMain(){window.hpBootDone&&hpBootDone();$("setup").hidden=true;$("main").hidden=false;$("main").style.display="contents";setView(view)}
function setView(v){
  view=v;document.body.classList.toggle("nobar",v!=="main"&&HPMODE!=="sup");$("navMain").setAttribute("aria-selected",v==="main");$("vMain").style.display=v==="main"?"flex":"none";if(v==="main")renderMain();
  $("navDaily").setAttribute("aria-selected",v==="daily");$("navSpend").setAttribute("aria-selected",v==="spend");$("navFeed").setAttribute("aria-selected",v==="feed");
  $("vFeed").style.display=v==="feed"?"flex":"none";if(v==="feed")renderFeed();
  $("navSale").setAttribute("aria-selected",v==="sale");$("vSale").style.display=v==="sale"?"flex":"none";if(v==="sale")renderSale();
  $("navMed").setAttribute("aria-selected",v==="med");$("vMed").style.display=v==="med"?"flex":"none";if(v==="med")renderMed();
  $("vDaily").style.display=v==="daily"?"contents":"none";$("flockEnd").style.display=v==="daily"?"":"none";
  $("vSpend").style.display=v==="spend"?"flex":"none";
  try{localStorage.setItem("hpg-view",v)}catch(e){}
  if(v==="spend"){renderSpend();renderSup()}
  hsDraw();
  fitMed();fitTA($("spDesc"));
}
const todayISO=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dmy=iso=>iso?iso.split("-").reverse().join("/"):"";
const rs=x=>"Rs "+F(Math.round(x||0));
let shedNm="", pdfLibP=null;
const loadJs=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const pdfLibs=()=>pdfLibP||(pdfLibP=Promise.all([loadJs("lib/html2canvas.min.js"),loadJs("lib/jspdf.umd.min.js")]).catch(e=>{pdfLibP=null;throw e}));


const slOne=g=>g.v.length===1&&!g.ckg;


// v1.26.28: ALL dealers bill (vehicle + kanda), one day or complete: page 1 summary, then every dealer's detail
let allRate=true,allGen=true;


// ---------- Kanda sale: birds weighed on the farm scale (kanda), no vehicle empty/load weight ----------
// a weight written with minus (−12) is taken away from the vehicle total
let kvehs=[], krates=[], kdEdit=null, kdLast=null, kdOpen=null, slPart="v";
try{const p=localStorage.getItem("hpg-slpart");if(p==="k"||p==="g")slPart=p}catch(e){}
let gsales=[], gsEdit=null;
const gsList=()=>gsales.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.seq||0)-(b.seq||0));
const gsTotal=()=>r2(gsales.reduce((a,x)=>a+(x.price||0),0));
const kdKey=n=>String(n||"").trim().toLowerCase().replace(/\s+/g," ");
const wNum=v=>{const t=String(v==null?"":v).replace(/[,\s]/g,"").replace(/[−–—]/g,"-");if(t===""||t==="-")return null;const x=parseFloat(t);return isFinite(x)&&x!==0?Math.round(x*100)/100:null};
const wTxt=v=>v<0?"− "+F(-v):F(v);
const kdTot=x=>r2((x.w||[]).reduce((a,v)=>a+v,0));
const kdRateOf=(dk,date)=>{const r=krates.find(x=>x.dk===dk&&x.date===date);return r&&r.rate?r.rate:0};
/* v1.26.26: Kanda CP - a vehicle with CP on marks its CP weights (wc[i]=1); CP has its own rate (kandarate.cprate) */
const kdCpRateOf=(dk,date)=>{const r=krates.find(x=>x.dk===dk&&x.date===date);return r&&r.cprate?r.cprate:0};
const kdCpKg=x=>x.wc&&x.w?r2(x.w.reduce((a,v,i)=>a+(x.wc[i]?v:0),0)):0;


const kdAllTot=()=>{const L=kdDealerList().map(d=>kdTotals(d.dk));return {kg:r2(L.reduce((a,x)=>a+x.kg,0)),price:r2(L.reduce((a,x)=>a+x.price,0)),rkg:r2(L.reduce((a,x)=>a+(x.rkg||0),0)),n:L.reduce((a,x)=>a+x.n,0)}};
let kdUndoDocs=null;


const kdSt=()=>$("kdSt").dataset.st||"";









/* v1.26.65: Sale search - dealer / vehicle no / driver / mobile + 📅 From-To; Vehicle + Kanda + General; PDF below + logo sheet */
let sqDateOn=false;






























let wExtra={};
// date order: old date first; same date keeps the order it was written in
const byDate=(a,b)=>(a._d!=null?a._d:a.date||"").localeCompare(b._d!=null?b._d:b.date||"")||(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||"");
// lists with Page Breaks: a break keeps its place after the latest date written before it, entries move to their date
const dateOrder=l=>{let mx="";return l.slice().sort((a,b)=>(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||"")).map(x=>{if(x.type==="break")return {...x,_d:mx};if((x.date||"")>mx)mx=x.date||"";return x}).sort(byDate)};

function finalFcr(){
  const hist=compute(days), last=hist[hist.length-1]||null, placed=flock.placed||0, mort=last?last.mTot:0, rem=placed-mort;
  const kg=r2(svehs.reduce((a,x)=>a+slSaafi(x),0)+kvehs.reduce((a,x)=>a+kdTot(x),0)), feed=last?last.fTot:0;
  return {going:!wExtra.finalEnd,end:wExtra.finalEnd||null,endAuto:false,placed,mort,rem,kg,feed,avg:rem>0&&kg?kg/rem:null,fcr:feed&&kg?kg/feed:null};
}
function finalFcrTable(X){const d="...";if(X.going)X={...X,kg:0,avg:null,fcr:null};return `<thead><tr><th>Item</th><th class="amt">Value</th></tr></thead><tbody>`+
  [["End Date",X.end?dmy(X.end):d],["Total Bird Placed",F(X.placed)],["Total Mortality",F(X.mort)+(X.placed?" ("+(X.mort/X.placed*100).toFixed(2)+"%)":"")],["Remaining Bird",F(X.rem)],
   ["Total Weight (kg sold)",X.kg?F(X.kg):d],...(()=>{const c=cpAll();return c.kg?[["CP Weight (kg)",F(c.kg)],["CP Birds",c.b?F(c.b)+(X.placed?" ("+(c.b/X.placed*100).toFixed(2)+"%)":"")+(c.miss?" + "+c.miss+" vehicle without CP Average":""):d]]:[]})(),["Total Feed (bags eaten)",F(X.feed)],["Average Weight",X.avg?X.avg.toFixed(3)+" kg":d]].map(([a,b])=>`<tr><td>${a}</td><td class="num amt">${b}</td></tr>`).join("")+
  `<tr class="tot"><td>FCR (kg per bag)</td><td class="num amt">${X.fcr?X.fcr.toFixed(2):d}</td></tr><tr class="tot"><td>FCR (International)</td><td class="num amt">${X.fcr?(X.feed*(flock.bagKg||50)/X.kg).toFixed(2):d}</td></tr></tbody>`}
function renderFinal(){
  if(!flock)return;const X=finalFcr();
  $("ffTable").innerHTML=finalFcrTable(X);
  $("ffCalc").classList.toggle("going",!!X.going);$("ffCalc").innerHTML=X.going?'<span class="ur" dir="rtl" style="display:block">سیل جاری ہے۔ فائنل ایف سی آر End Date لکھنے پر بنے گا۔</span>':X.fcr?`FCR = Total Weight ÷ Total Feed<b>${F(X.kg)} ÷ ${F(X.feed)} = ${X.fcr.toFixed(2)}</b>`:"FCR = Total Weight ÷ Total Feed<b>…</b>";
  if(document.activeElement!==$("ffEnd"))$("ffEnd").value=X.end||"";
  $("ffEndNote").textContent=X.going?"Write the End Date when the last sale is done.":X.endAuto?"Fills itself with the last sale date. You can change it.":"End Date written by hand. Empty it and save to use the last sale date.";
  $("ffSave").disabled=!canWrite;
}
async function saveExtra(patch,tid){
  if(!db||!flockId)return false;const ok=await write(db.doc("flocks/"+flockId+"/weeks/extra"),{...wExtra,...patch,kind:"extra",savedAt:new Date().toISOString()});
  if(tid)toast(tid,ok?"Saved.":"Could not save. Please try again.",!ok);return ok}


const pbN=n=>"Page Break · "+n+" entr"+(n===1?"y":"ies");
// v1.26.30: running page after the last break
const tpN=n=>"This Page · "+n+" entr"+(n===1?"y":"ies");
const tpInfo=l=>{const k=l.map(y=>y.type).lastIndexOf("break");if(k<0)return null;const r=l.slice(k+1).filter(y=>y.type!=="break");return r.length?{n:r.length,t:r.reduce((a,y)=>a+(y.amount||0),0)}:null};

// ---------- Spendings search: shortlist by name, optional PDF ----------
// perfect match only: the whole Description / Counterpart, or one name of a comma list, equals the search (capitals ignored)
const spNorm=v=>String(v||"").toLowerCase().replace(/\s+/g," ").trim();
const spHits=q=>{q=spNorm(q);return spends.filter(x=>x.type!=="break"&&[x.desc,x.cp].some(v=>spNorm(v)===q||String(v||"").split(",").some(p=>spNorm(p)===q))).sort(byDate)};
// v1.27: 📅 date search inside the same bar (From .. To); off = name search as before
let spDateOn=false;



// v1.21: six summary tiles at the top of Main (values read from the Main tables just drawn)
const MT=[["Day","Day","#1c5d93",'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>'],
 ["Birds Alive","Birds Alive","#1f7a4d",'<path d="M7 14c0-4 3-7 7-7 2 0 4 2 4 4l3 1-3 1c0 4-3 7-7 7H7z"/>'],
 ["Mortality","Total Mortality","#b3412e",'<path d="M12 4v16M5 12h14"/>'],
 ["FCR","FCR","#8a5a12",'<path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/>'],
 ["Feed in Store","Feed In Store","#5b4fa8",'<path d="M7 4h10l-1 3c2 1 3 3 3 6v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5c0-3 1-5 3-6z"/>'],
 ["Feed Eaten<span class=\"mtu\"> (bags)</span>","Feed Eaten","#0f6b73",'<path d="M4 13h16a8 8 0 0 1-16 0zM9 9c0-2 1-3 3-4M13 9c0-2 1-3 3-4"/>']];
/* v1.25: tap a Main tile -> its page opens (FCR -> weekly FCR part of Daily Report) */
const MTGO=["daily","daily","daily","daily:fcr","feed","feed"];

document.addEventListener("click",e=>{const t=e.target.closest("#mnTiles .mt[data-tgo]");if(t&&t.dataset.tgo)mnTileGo(t.dataset.tgo)});
document.addEventListener("keydown",e=>{const t=e.key==="Enter"&&e.target.closest&&e.target.closest("#mnTiles .mt[data-tgo]");if(t)mnTileGo(t.dataset.tgo)});

let farmRates=false,farmBal=false;
/* v1.26.74: Balance (dealer khata) part in Sale: farm when Main turned it on; Main view when the Main has the Balance right */
function balTab(){const b=$("slTabB");if(b)b.hidden=!((HPMODE==="farm"&&farmBal)||(HPMODE==="ro"&&!!(window.hpMR&&window.hpMR.bal)))}
addEventListener("hpmr",balTab);

addEventListener("hpmarket",mkBar);
let farmMoney=false;const moneyOK=()=>HPMODE!=="farm"||farmMoney;
/* v1.26.12 feed cost = feed EATEN. Lots of each type (oldest first) minus Out; leftover = newest lots.
   Before the flock is closed the leftover is the daily report's Feed In Store (estimate). After closing,
   the leftover is written per type and goes out as Out Feed "بقایا" rows, so cost = In - Out. */
const fdTy=x=>x.type||"",fdUR=x=>x.bags?(x.price||(x.rate?x.rate*x.bags:0))/x.bags:(x.rate||0);


/* v1.26.13 (her rule): normal = In - Out value (as before). Check Cost (toggle, per phone) = exact with leftover per type.
   Flock closed (leftover written, Out Feed "بقایا" rows) = exact per type. */
const ccKey=()=>"hp-ccon-"+flockId,ccGet=()=>{try{const v=localStorage.getItem(ccKey());return v?JSON.parse(v):null}catch(e){return null}};

/* ---------- v1.26.70: Main with 2+ houses ---------- */
let mnSel={flock:0,sale:0};const mnHC={};






document.addEventListener("click",e=>{const b=e.target.closest(".mnhs button");if(!b)return;const p=b.parentElement.dataset.p;mnSel[p]=b.dataset.h==="all"?"all":+b.dataset.h;renderMain()});





const slSaafi=x=>x.load!=null&&x.empty!=null?r2(x.load-x.empty):0;
const slRecv=(dl,date)=>{const r=srates.find(x=>x.dealer===dl&&x.date===date);return r&&r.recv?r.recv:0};
const slCash=dl=>{const d=sdealers.find(x=>x.id===dl);return !!(d&&d.cash)};
const slRate=(dl,date)=>{const r=srates.find(x=>x.dealer===dl&&x.date===date);return r&&r.rate?r.rate:0};
/* v1.26.26: CP birds. A vehicle is Normal, Normal + CP (CP loaded first: cpw = weight after CP load) or CP only; CP has its own rate per dealer+date (salerate.cprate) */
const slCpRate=(dl,date)=>{const r=srates.find(x=>x.dealer===dl&&x.date===date);return r&&r.cprate?r.cprate:0};
const slCpKg=x=>{const s=slSaafi(x);if(x.cpk==="c")return s;if(x.cpk==="nc"&&x.cpw!=null&&x.empty!=null)return Math.max(0,Math.min(s,r2(x.cpw-x.empty)));return 0};
/* CP birds = CP kg x 1000 / CP average (g) */
const slCpB=x=>{const k=slCpKg(x);return k>0&&x.cpa?Math.round(k*1000/x.cpa):0};
const cpAll=()=>{let kg=0,b=0,miss=0;svehs.forEach(x=>{const k=slCpKg(x);if(k>0){kg+=k;if(x.cpa)b+=slCpB(x);else miss++}});kvehs.forEach(x=>{const k=kdCpKg(x);if(k>0){kg+=k;if(x.cpa)b+=Math.round(k*1000/x.cpa);else miss++}});return {kg:r2(kg),b,miss}};
const ST={"":"Normal",c:"CP",nc:"Normal + CP"};
function stSet(ch,v){ch.dataset.st=v||"";ch.textContent=ST[v||""]+" ▾";ch.classList.toggle("on",!!v)}
document.addEventListener("click",e=>{const m=document.querySelector(".stmenu");const o=e.target.closest(".stmenu button");
  if(o&&m){const ch=m._ch;m.remove();stSet(ch,o.dataset.v);ch.dispatchEvent(new Event("stchange",{bubbles:true}));return}
  if(m){m.remove();if(e.target.closest(".stchip")===m._ch)return}
  const ch=e.target.closest(".stchip");if(!ch||ch.disabled)return;e.preventDefault();
  const mm=document.createElement("div");mm.className="stmenu";mm._ch=ch;mm.innerHTML=Object.keys(ST).map(k=>`<button type="button" data-v="${k}">${ch.dataset.st===k?"✓ ":""}${ST[k]}</button>`).join("");
  document.body.appendChild(mm);const r=ch.getBoundingClientRect();mm.style.top=(r.bottom+scrollY+4)+"px";mm.style.left=Math.max(8,r.right+scrollX-mm.offsetWidth)+"px"});
const slCpTag=x=>x.cpk==="c"?' <span class="cptag">CP only</span>':slCpKg(x)>0?' <span class="cptag">CP '+F(slCpKg(x))+'</span>':"";





const noId=o=>{const {id,...r}=o||{};return r};



// v1.26.6: Feed search (contains: name, location, type) or 📅 dates; In + Out shown separately; PDF below + in logo sheet
let fqDateOn=false;
const fdSorted=()=>feeds.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.seq||0)-(b.seq||0));

const fdBags=l=>r2(l.reduce((a,x)=>a+(x.bags||0),0)),fdRs=l=>r2(l.reduce((a,x)=>a+(x.price||0),0));



const fdGap='<tr><td colspan="8" style="border:0;height:10px"></td></tr>',fdHd=t=>`<thead><tr><th colspan="8" style="text-align:left">${t}</th></tr></thead>`;
const fdDates=l=>{const d=l.map(x=>x.date).filter(Boolean).sort();return d.length?dmy(d[0])+" to "+dmy(d[d.length-1]):"..."};


// v1.26.29: feed PARTY bills. A party = C/S Name (In) or Name (Out); both kinds of one name come in ONE bill with the balance
// her rule: the COMPANY is the name before the bracket; the bracket is the source, e.g. Chenab(Ahsan) -> company Chenab, source Ahsan
const fdCo=n=>String(n||"").split("(")[0].trim(),fdSrc=n=>{const m=String(n||"").match(/\(([^)]*)\)/);return m?m[1].trim():""};
const fdPk=n=>fdCo(n).toLowerCase().replace(/\s+/g," ");

const fdDays=l=>[...new Set(l.map(x=>x.date).filter(Boolean))].sort().reverse();

// balance words: In from the party = farm pays; Out to the party = party pays
const fdBal=P=>{const d=Math.round(P.ir-P.or),b=r2(P.ib-P.ob),bg=b>0?F(b)+" bags more In":F(-b)+" bags more Out";
  if(d>0)return "Farm pays Rs "+F(d);if(d<0)return "Company pays Rs "+F(-d);if(!b)return "Settled ✓";return (P.ir||P.or?"Rs settled · ":"Rate not written · ")+bg};

const fdPartTab=P=>[P.ins.length?fdHd("In Feed (came from this company)")+fdTab(P.ins,true,1):"",P.outs.length?fdHd("Out Feed (went to this company)")+fdTab(P.outs,false,1):"",fdSrcRows(P)].filter(Boolean).join(fdGap).replace(/<\/?tbody>/g,"");
const fdPartSum=P=>[["In Feed",F(P.ib)+" bags · Rs "+F(Math.round(P.ir))],["Out Feed",F(P.ob)+" bags · Rs "+F(Math.round(P.or))],["Bags (In − Out)",F(r2(P.ib-P.ob))],["Balance",fdBal(P)]];


// v1.26.4: Supervisor Advance search (name or 📅 dates), same as General Spendings
let suDateOn=false;



const xNum=v=>String(v).trim()===""?null:mNum(v);
const saXMissing=()=>{const X=saX();return [["Caching","caching"],["Feed Rate","feedrate"],["Bird Fee","birdfee"]].filter(([,k])=>X[k]==null&&!(k==="feedrate"&&X.feed!=null)).map(([l])=>l)};
// Feed labour charge = (all In Feed bags + all Out Feed bags of the Feed tab) x rate. Old entries without a rate keep their typed amount.
let saFManUI=null; // v1.21: Manual switch on the screen (null = as saved)
const saFManOn=()=>saFManUI!=null?saFManUI:!!saX().feedManual;
const saFeedCalc=(rate=saX().feedrate)=>{const X=saX();if(saFManUI==null&&X.feedManual)return {bin:0,bout:0,bags:0,rate:null,amt:Math.round(X.feed||0),old:false,man:true};const b=k=>r2(feeds.filter(x=>x.kind===k).reduce((a,x)=>a+(x.bags||0),0)),bin=b("in"),bout=b("out"),bags=r2(bin+bout),has=rate!=null&&rate!=="";
  return {bin,bout,bags,rate:has?rate:null,amt:has?Math.round(bags*rate):Math.round(X.feed||0),old:!has&&X.feed!=null}};
let saFOpen=(()=>{try{return localStorage.getItem("hpg-fcalc")==="1"}catch(e){return false}})();

const saPayDate=()=>saX().payDate||"";




// a person who left the job is counted only till the Leaving Date
// v1.29: leaving day is NOT counted; the salary date (or To date) IS counted
const saDaysR=(x,from,to)=>{if(!x.join||!to)return null;const st=from&&from>x.join?from:x.join;const dd=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);if(x.leave&&x.leave<=to)return x.leave>st?dd(st,x.leave):0;return to>=st?dd(st,to)+1:0};
const saDays=(x,pay)=>{if(pay===undefined||saOwn(x))pay=(saOwn(x)?x.payDate:saPayDate())||todayISO();const d=saDaysR(x,null,pay);return d==null?null:(d===0&&!(x.leave&&x.leave<=pay)?null:d)};
const saLeftTag=x=>x.leave?`<span class="lefttag" role="button" tabindex="0" data-id="${esc(x.id)}" data-n="${esc(x.name)}" data-d="${dmy(x.leave).slice(0,5)}">${esc(x.name)}${saLeftOpen.has(x.id)?" (Left "+dmy(x.leave).slice(0,5)+")":""}</span>`:"";const saLeftOpen=new Set();
const saTotal=(x,pay)=>{const d=saDays(x,saOwn(x)?undefined:pay);return (d==null?0:Math.round((x.salary||0)/30*d))+Math.round(x.extra||0)};
const saEx=x=>x.extra?F(Math.round(x.extra)):"";
let saDay=todayISO();setInterval(()=>{if(todayISO()!==saDay){saDay=todayISO();try{renderSal();if(view==="main")renderMain()}catch(e){}}},60000);
/* v1.25: a Main with the "Set sale rates" right may also write the labour Feed Rate and Make / Clear Salary */
const salRW=()=>HPMODE==="ro"&&!!window.hpRates&&!oldView&&!!flockId;
const saX=()=>{const f=fwFlock();return sals.find(x=>x.id==="extras_"+f)||sals.find(x=>x.kind==="extras"&&x.flock===f)||{}};



let tSalLab=0;


document.addEventListener("click",async e=>{const t=e.target.closest("#saOwnBox button");if(!t||!db)return;const id=t.dataset.om||t.dataset.oc||t.dataset.ok||t.dataset.no;const x=sals.find(y=>y.id===id);if(!x)return;
  const box=$("saOwnBox").querySelector(`[data-ob="${CSS.escape(id)}"]`);
  if(t.dataset.om){box.hidden=false;t.hidden=true;return}
  if(t.dataset.no){renderSal();return}
  const {id:_i,...keep}=x;
  if(t.dataset.oc){const {payDate:_p,...k2}=keep;const ok=await write(db.doc("salary/"+id),k2);toast("saPayToast",ok?x.name+" salary cleared.":"Could not clear. Please try again.",!ok);renderSal();return}
  if(t.dataset.ok){const pay=box.querySelector("input").value;if(!pay){toast("saPayToast","Please enter the Salary Date.",true);return}if(x.join&&x.join>pay){toast("saPayToast","Salary Date is before the Joining Date of "+x.name,true);return}
    const ok=await write(db.doc("salary/"+id),{...keep,payDate:pay});toast("saPayToast",ok?x.name+" salary made for "+dmy(pay)+".":"Could not save. Please try again.",!ok);renderSal()}});

/* ===== v1.26.81 Salary Extra (Bagri only) ===== */
const sxOn=()=>HPMODE!=="sup"&&/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"");
const sxList=()=>sals.filter(x=>x.kind==="xtra").sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.createdAt||"").localeCompare(b.createdAt||""));
const sxTot=()=>Math.round(sxList().reduce((a,x)=>a+(+x.amt||0),0));
const sxPdfOn=()=>{try{return localStorage.getItem("hp-sxpdf")!=="0"}catch(e){return true}};

let sxEdit=null;



$("sxOpen").addEventListener("click",()=>sxForm(null));$("sxCancel").addEventListener("click",sxClose);
$("sxTable").addEventListener("dblclick",e=>{const r=e.target.closest("tr[data-sx]");if(!r||!canWrite)return;const x=sals.find(y=>y.id===r.dataset.sx);if(x)sxForm(x)});
$("sxSave").addEventListener("click",async()=>{if(!db||!canWrite)return;const amt=fNum($("sxAmt").value),date=$("sxDate").value,desc=$("sxDesc").value.trim();
  if(!(amt>0)){toast("sxToast","Amount لکھیں۔",true);return}if(!date){toast("sxToast","Date لکھیں۔",true);return}
  const old=sxEdit?sals.find(y=>y.id===sxEdit):null,id=sxEdit||("xtra_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  $("sxSave").disabled=true;const ok=await write(db.doc("salary/"+id),{kind:"xtra",shed:"s1",flock:old&&old.flock||fwFlock(),date,desc,amt:Math.round(amt),createdAt:old&&old.createdAt||new Date().toISOString()});$("sxSave").disabled=false;
  if(!ok){toast("sxToast","محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",true);return}toast("saPayToast","سیلری محفوظ ہو گئی۔");sxClose()});
$("sxDel").addEventListener("click",async()=>{const b=$("sxDel");if(!sxEdit||!db)return;if(b.dataset.n!=="1"){b.dataset.n="1";b.textContent="Delete? دوبارہ دبائیں";return}
  let ok=true;try{await db.doc("salary/"+sxEdit).delete()}catch(e){ok=false}b.textContent="Delete";b.dataset.n="";if(!ok){toast("sxToast","ہٹایا نہیں جا سکا۔",true);return}sxClose()});
/* logo sheet: switch under the Salary PDF card */
new MutationObserver(()=>{try{const box=$("pdfList");if(!box||box.querySelector(".sxsw")||view!=="spend"||!sxOn()||!sxList().length)return;
  const card=[...box.querySelectorAll(".it")].find(e=>/تنخواہ کی پوری شیٹ/.test(e.textContent));if(!card)return;
  const w=document.createElement("div");w.className="it sxsw";const on=sxPdfOn();
  w.innerHTML=`<button type="button" class="sxtg${on?" on":""}" aria-pressed="${on}"><span class="ur">سیلری شامل کریں</span><i></i></button>`;
  w.querySelector("button").addEventListener("click",e=>{const b=e.currentTarget,n=!b.classList.contains("on");b.classList.toggle("on",n);b.setAttribute("aria-pressed",n);try{localStorage.setItem("hp-sxpdf",n?"1":"0")}catch(x){}});
  card.after(w)}catch(e){}}).observe(document.getElementById("pdfList")||document.body,{childList:true});





let cpAutoBusy=false;
document.addEventListener("click",e=>{if(!e.target.closest("#saSepSeg button,#saPostSeg button"))return;setTimeout(()=>{if(!$("saSepSeg").dataset.v)cks("saSepSeg","lab");if(!$("saPostSeg").dataset.v)cks("saPostSeg","wk");$("saSepL").hidden=$("saPostSeg").dataset.v==="sup"},0)});
const saNm=(x,inner)=>`<span class="sp-${esc(x.post||"wk")}">${inner}</span>${saOwn(x)?'<span class="septag">الگ</span>':""}`;
function cks(id,v){const e=$(id);if(!e)return;e.dataset.v=v||"";e.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===v))}
const cpRole=c=>c.role==="person"?((sals.find(p=>p.id===c.person)||{}).name||"Salary person")+" · own salary":"Supervisor · all salary";

$("suCpSel").addEventListener("change",()=>{const v=$("suCpSel").value;if(v==="__new"){$("suCpSel").value="";$("suNc").hidden=false;$("suNcName").value="";cks("suNcRole","sup");$("suNcRole").closest("label").hidden=true;$("suNcPerL").hidden=true;$("suNcName").focus();return}
  const c=suCps.find(c=>c.id===v);if(c)$("suCp").value=c.name;else if(v!=="old")$("suCp").value=""});
document.addEventListener("click",e=>{const b=e.target.closest("#suNcRole button,#suViaSeg button");if(!b)return;setTimeout(()=>{$("suVia").value=$("suViaSeg").dataset.v||"";
  const per=$("suNcRole").dataset.v==="person";$("suNcPerL").hidden=!per;if(per){const ps=sals.filter(x=>x.kind==="person"&&!x.leave);$("suNcPer").innerHTML='<option value="">— Select —</option>'+ps.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}},0)});
$("suNcNo").addEventListener("click",()=>{$("suNc").hidden=true});
$("suNcSave").addEventListener("click",async()=>{const name=$("suNcName").value.trim(),role=$("suNcRole").dataset.v,per=$("suNcPer").value;
  if(!name||!role||(role==="person"&&!per)){toast("suToast","Name and 'Advance minus from' are required"+(role==="person"?" (pick the Salary person)":"")+".",true);return}
  if(suCps.some(c=>String(c.name).trim().toLowerCase()===name.toLowerCase())){toast("suToast","This counterpart already exists.",true);return}
  if(!db)return;const id="cp"+Date.now().toString(36);const ok=await write(db.doc("supervisor/"+id),{kind:"cp",name,role,person:role==="person"?per:null,shed:"s1",createdAt:new Date().toISOString()});
  if(ok){$("suNc").hidden=true;$("suCp").value=name;setTimeout(()=>{suCpDraw(id)},300);toast("suToast","Counterpart saved: "+name)}else toast("suToast","Could not save. Please try again.",true)});
const sugIn=(id,ph,ml,key)=>`<span class="sugw"><input id="${id}" class="txt" maxlength="${ml}" autocomplete="off" placeholder="${ph}" data-sk="${key}"><span class="sug" role="listbox" hidden></span></span>`;
const MB_STORE={id:"prevstore",name:"Previous Store Medicine",seq:0};
// v1.27: "Waiting For Note" = medicine whose dealer is not known yet; later each entry is moved to its dealer
const MB_WFN={id:"wfn",name:"Waiting For Note",seq:-1};
const mbElec=d=>!!(d&&d.nomed);
const mbCounted=x=>!x.mat&&x.dealer===MB_WFN.id||!x.mat&&x.dealer!==MB_WFN.id&&dealers.some(d=>d.id===x.dealer&&!d.nomed);
// v1.26.42: electrician dealer = General Spendings entries whose Counterpart is his name (counted only in Spendings)
const elSp0=d=>{const q=String(d&&d.name||"").toLowerCase().replace(/\s+/g," ").trim();if(!q)return[];return (typeof spends!=="undefined"?spends:[]).filter(x=>x.type!=="break"&&String(x.cp||"").split(",").some(p=>p.toLowerCase().replace(/\s+/g," ").trim()===q)).sort(byDate)};
const elSp=d=>{const t=d&&d.nomedAt||"";const a=medbuys.filter(x=>x.dealer===d.id).map(x=>({id:x.id,date:x.date,desc:x.name,qty:x.qty,amount:x.price,old:true}));const b=elSp0(d).filter(x=>!t||(x.createdAt&&String(x.createdAt)>=t));return a.concat(b).sort(byDate)};
let mbOpen=null;
// v1.23: split a dealer box into form part + record part (phone: display:contents = no change; Windows: side by side)
function hpSplit(bd){const kids=[...bd.children],i=kids.findIndex(c=>c.tagName==="H2");if(i<1)return;const f=document.createElement("div"),r=document.createElement("div");f.className="hpform";r.className="hprec";kids.slice(0,i).forEach(c=>f.appendChild(c));kids.slice(i).forEach(c=>r.appendChild(c));bd.append(f,r)}

/* v1.26.14 store manual: On = one written total (old way); Off = each line's Rate + Total, total = sum */
const stMan=()=>!!mbStore&&(mbStore.manual!=null?!!mbStore.manual:!!mbStore.total);
const storeTot=()=>stMan()?(mbStore&&mbStore.total||0):r2(medbuys.filter(x=>x.dealer===MB_STORE.id&&!x.mat).reduce((a,x)=>a+(x.price||0),0));

// v1.25: "Self Medicine" (our own farms) has a Source column: which farm it came from
// on/off per dealer (dealers/{id}.src); old dealers without the setting: on when the name says "Self"
/* v1.25 one time: old Self Medicine entries had the farm name (Kunjah F, J-Pur) in Traditional Name -> move it to Source */
let mbMoving=false;

const mbNoTrad=d=>false; /* v1.26.14: Traditional Name in Self too (her ask, search) */
const mbSelf=d=>!!d&&(d.src===true||(d.src==null&&/self|سیلف/i.test(d.name||"")));
// ---------- v1.27 Out Medicine (medicine given out of this farm; value comes off the medicine total) ----------
const moTot=()=>r2(medouts.filter(x=>!x.mat).reduce((a,x)=>a+(x.price||0),0)),moAllTot=()=>r2(medouts.reduce((a,x)=>a+(x.price||0),0));



// ---------- v1.27 one Medicine search: all dealers (In) + Out Medicine shown separately ----------
let mqDateOn=false;

const mqDName=id=>id===MB_STORE.id?"Previous Store":id===MB_WFN.id?"Waiting For Note":((dealers.find(d=>d.id===id)||{}).name||"...");


let mqWasOn=false; 


// ---------- v1.26.4 supervisor In / Out Medicine (no rate, no money). Supervisor writes; farm only sees it ----------
const smList=k=>supmeds.filter(x=>x.kind===k&&(!x.flock||x.flock===flockId)).sort(byDate);


// v1.26.6: farm reminds the supervisor of a missed entry; supervisor sees a yellow box and taps "ہو گیا"
let supnotes=[],srKind="";
const srUr=k=>k==="Daily data"?"روزانہ ڈیٹا":k;
const srMsg=x=>dmy(x.date)+" کی "+srUr(x.kind)+" کی اینٹری کریں";
/* v1.26.24: clear Urdu reminder + button that opens the right form on that date */
const SRT={"Daily data":["کا <b>روزانہ ڈیٹا</b> (فیڈ، موٹیلٹی، دوائی، پانی) <b>ابھی تک نہیں لکھا</b>۔","✓ لکھ دیا"],"In Feed":["کو جو فیڈ آئی تھی <span dir=\"ltr\">(In Feed)</span> وہ آپ نے <b>ابھی تک نہیں لکھی</b>۔","✓ لکھ دی"],"Out Feed":["کو جو فیڈ باہر گئی تھی <span dir=\"ltr\">(Out Feed)</span> وہ آپ نے <b>ابھی تک نہیں لکھی</b>۔","✓ لکھ دی"],"In Medicine":["کو جو دوائی آئی تھی <span dir=\"ltr\">(In Medicine)</span> وہ آپ نے <b>ابھی تک نہیں لکھی</b>۔","✓ لکھ دی"],"Out Medicine":["کو جو دوائی باہر گئی تھی <span dir=\"ltr\">(Out Medicine)</span> وہ آپ نے <b>ابھی تک نہیں لکھی</b>۔","✓ لکھ دی"]};
const srHtml=x=>{const t=SRT[x.kind];return t?'<bdi dir="ltr">'+dmy(x.date)+'</bdi> '+t[0]:esc(srMsg(x))};


const srTime=t=>{if(!t)return "";const d=new Date(t);return dmy(t.slice(0,10)).slice(0,5)+" "+d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})};







const nextSeq=()=>spends.reduce((m,x)=>Math.max(m,x.seq||0),0)+1;

/* v1.26.71: 'اگلا فلاک' - spendings for the next flock written before its chicks come (Bagri farm only) */
let spNx=[],spNxOn=false;



let nfBusy=false;
$("spNx").addEventListener("click",()=>{spNxOn=!spNxOn;nfDraw()});
document.addEventListener("click",e=>{const tr=e.target.closest("#spNxT tr[data-nx]");if(!tr)return;const x=spNx.find(y=>y.id===tr.dataset.nx);if(!x)return;spEdit=x.id;spFill(x);toast("spToast","Editing: change and Save, or Delete.");renderSpend();$("vSpend").scrollIntoView({behavior:"smooth"})});

function watchFlock(id){
  if(unFlock)unFlock(); if(unDays)unDays(); if(unWeeks)unWeeks();
  flockId=id; flock=null; days=[]; weeks={}; editDay=null; loadedFor=null; daysIn=false;
  const ref=db.doc("flocks/"+id);
  unFlock=ref.onSnapshot(s=>{
    if(!s.exists)return;
    const d=s.data(); flock={start:d.start,placed:d.placed,openFeed:d.openFeed,bagKg:d.bagKg||50,raw:d};
    const fiNew=window.__fiFor!==id;window.__fiFor=id;if(fiNew&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#fiForm"))document.activeElement.blur(); /* v1.26.67 house switch: always refill */
    if(fiNew||(document.activeElement!==$("fiNo")&&document.activeElement!==$("fiCo"))){$("fiNo").value=d.no||"";if(document.activeElement!==$("fiPl"))$("fiPl").value=d.placed||"";if(document.activeElement!==$("fiFd"))$("fiFd").value=d.openFeed??"";$("fiCo").value=d.company||"";$("fiBr").value=d.breed||"";if(document.activeElement!==$("fiDow"))$("fiDow").value=d.dow??"";ckSet("fiGr",d.grade||"")}ckBox();
    setStatus(""); showMain(); loadEntry(); render();
  },e=>setStatus("ریکارڈ لوڈ نہیں ہو سکا۔ صفحہ دوبارہ کھولیں۔",true));
  unDays=ref.collection("days").onSnapshot(s=>{
    days=s.docs.map(d=>d.data()).filter(d=>d&&d.day&&!dayEmpty(d)).sort((a,b)=>a.day-b.day);daysIn=true;
    if(flock){loadEntry();render();if(view==="main")renderMain()}
  },e=>setStatus("ریکارڈ لوڈ نہیں ہو سکا۔ صفحہ دوبارہ کھولیں۔",true));
  unWeeks=ref.collection("weeks").onSnapshot(s=>{
    weeks={};wExtra={};s.docs.forEach(d=>{const x=d.data();if(d.id==="extra")wExtra=x||{};else if(x&&x.week)weeks[x.week]=x});
    if(view==="main")renderMain();
    if(flock)render();
  },e=>{});
}

async function write(ref,data){
  if(oldView){toast("toast","پرانا فلاک صرف دیکھنے کیلئے ہے۔",true);return false}
  try{await ref.set(data);return true}
  catch(e){
    if(e&&e.code==="unavailable"){await new Promise(r=>setTimeout(r,800+Math.random()*800));try{await ref.set(data);return true}catch(e2){e=e2}}
    if(e&&e.code==="invalid_argument"){canWrite=false;setStatus("آپ یہ ریکارڈ دیکھ سکتے ہیں مگر بدل نہیں سکتے۔",true)}
    return false;
  }
}

$("sGo").addEventListener("click",async()=>{
  const start=$("sStart").value, placed=iNum($("sPlaced").value), openFeed=fNum($("sFeed").value), no=iNum($("sNo").value)||null, company=$("sCo").value.trim(); const breed=$("sBr").value, dow=ckNum($("sDow").value), grade=$("sGr").dataset.v||"";
  if(!start||!placed){toast("sToast","تاریخ اور آئے چوزوں کی تعداد لازمی ہے۔",true);return}
  if(!db){toast("sToast","ڈیٹا محفوظ کرنے کی سہولت دستیاب نہیں۔",true);return}
  $("sGo").disabled=true;
  const id="f"+start.replace(/-/g,"")+"-"+Date.now().toString(36);
  const ok=await write(db.doc("flocks/"+id),{start,placed,openFeed,bagKg:50,shed:"1",house:curHouse,no,company,breed,dow,grade,ckBy:(company||breed||dow||grade)?"farm":"",ck:1,createdAt:new Date().toISOString()})
        && await write(db.doc("config/app"),curHouse>1?{...cfgApp,hFlocks:{...(cfgApp.hFlocks||{}),[curHouse]:id}}:{...cfgApp,currentFlock:id,legacyFlock:legacyFlock||h1Flock||id});
  $("sGo").disabled=false;
  if(!ok){toast("sToast","محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",true);return}
  toast("sToast","");$("sPlaced").value="";$("sFeed").value="";$("sNo").value="";$("sCo").value="";$("sDow").value="";ckSet("sGr","");
});
$("fiSave").addEventListener("click",async()=>{
  if(!flockId||!db)return;
  const no=iNum($("fiNo").value)||null, company=$("fiCo").value.trim();
  if(!flock||!flock.raw)return;const breed=$("fiBr").value,dow=ckNum($("fiDow").value),grade=$("fiGr").dataset.v||"",R=flock.raw;const ch=(R.company||"")!==company||(R.breed||"")!==breed||(R.dow??null)!==dow||(R.grade||"")!==grade;const placed=iNum($("fiPl").value),openFeed=fNum($("fiFd").value);if(!placed){toast("fiToast","آئے چوزوں کی تعداد لازمی ہے۔",true);return}const ok=await write(db.doc("flocks/"+flockId),{...R,no,company,breed,dow,grade,placed,openFeed:openFeed||0,ckBy:ch?"farm":(R.ckBy||"")});
  toast("fiToast",ok?"محفوظ ہو گیا۔":"محفوظ نہیں ہو سکا۔",!ok);
});
$("sCancel").addEventListener("click",()=>{if(flock)showMain()});

$("save").addEventListener("click",async()=>{
  if(!db||!flockId||busy)return;
  const day=editDay??nextDay(); const e=entry();
  if(HPMODE==="sup"&&day>todayDay()){toast("toast","آنے والے دن کا ڈیٹا ابھی نہیں لکھ سکتے۔",true);return}
  if(dayEmpty(e)){if(editDay==null||!days.some(d=>d.day===day)){toast("toast","کچھ لکھا نہیں گیا، اس لیے محفوظ نہیں کیا۔",true);return}
    // emptying a saved day removes it
    busy=true;render();let okD=true;try{await db.doc("flocks/"+flockId+"/days/"+pad(day)).delete()}catch(x){okD=false}busy=false;
    toast("toast",okD?"دن "+day+" خالی تھا، ہٹا دیا گیا۔":"ہٹایا نہیں جا سکا، دوبارہ کوشش کریں۔",!okD);if(okD)editDay=null;render();return}
  busy=true;render();
  const ok=await write(db.doc("flocks/"+flockId+"/days/"+pad(day)),{day,...e,savedAt:new Date().toISOString()});
  busy=false;
  if(ok){toast("toast",editDay?"دن "+day+" درست ہو گیا":"دن "+day+" محفوظ ہو گیا"+(HPMODE==="sup"?(supMiss(e).length?"۔ باقی: "+supMiss(e).join("، ")+" (کچھ نہ ہو تو 0 لکھیں)":""):dayDone({day,...e})?"":"۔ باقی خانے بعد میں لکھ کر مکمل کریں"));editDay=null;loadedFor=HPMODE==="sup"?day:null;loadEntry()}
  else toast("toast","محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",true);
  render();
});
$("wWeek").addEventListener("change",()=>{render();const w=weeks[$("wWeek").value];$("wWeight").value=w&&w.weight?w.weight:"";$("wFeed").value=w&&w.feedManual?w.feedManual:"";$("wMort").value=w&&w.mortManual!=null?w.mortManual:"";toast("wToast","")});
$("wSupUse").addEventListener("click",()=>{const sw=supWk($("wWeek").value);if(!sw)return;$("wWeight").value=sw.weight;toast("wToast","سپروائزر کا وزن آ گیا۔ دیکھ لیں، پھر \"ہفتہ محفوظ کریں\" دبائیں۔")});
$("wSave").addEventListener("click",async()=>{
  const w=+$("wWeek").value, wt=fNum($("wWeight").value), fm=fNum($("wFeed").value), mm=bNum($("wMort").value,iNum);
  if(!db||!flockId||!w)return;
  if(!wt&&!fm&&mm==null&&!(weeks[w]&&weeks[w].mortManual!=null)){toast("wToast","ایوریج وزن، Total Feed یا Weekly Mortality میں سے کچھ لکھیں۔",true);return}
  $("wSave").disabled=true;
  const ok=await write(db.doc("flocks/"+flockId+"/weeks/w"+String(w).padStart(2,"0")),{week:w,weight:wt||null,feedManual:fm||null,mortManual:mm,savedAt:new Date().toISOString()});
  $("wSave").disabled=false;
  toast("wToast",ok?"ہفتہ "+w+" محفوظ ہو گیا":"محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",!ok);
  $("wWeight").blur();$("wFeed").blur();$("wMort").blur();
});
$("shedEdit").addEventListener("click",()=>{$("shedBox").hidden=!$("shedBox").hidden;if(!$("shedBox").hidden)$("shedInput").focus()});
$("shedSave").addEventListener("click",async()=>{
  const n=$("shedInput").value.trim(); if(!db||!n)return;
  const ok=await write(db.doc("sheds/s1"),{name:n,updatedAt:new Date().toISOString()});
  if(ok){$("shedBox").hidden=true;$("shedInput").blur()}
});
$("navDaily").addEventListener("click",()=>setView("daily"));
$("navMain").addEventListener("click",()=>setView("main"));
$("spQ").addEventListener("input",()=>renderSpend());
$("suQ").addEventListener("input",()=>renderSup());$("sqQ").addEventListener("input",()=>renderSal());document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".lefttag");if(!t)return;e.stopPropagation();const id=t.dataset.id;saLeftOpen.has(id)?saLeftOpen.delete(id):saLeftOpen.add(id);document.querySelectorAll(".lefttag").forEach(g=>{if(g.dataset.id===id)g.textContent=g.dataset.n+(saLeftOpen.has(id)?" (Left "+g.dataset.d+")":"")})},true);document.addEventListener("dblclick",e=>{if(e.target.closest&&e.target.closest(".lefttag"))e.stopPropagation()},true);["sqD1","sqD2"].forEach(i=>$(i).addEventListener("change",()=>renderSal()));$("sqPdf").addEventListener("click",()=>saQPdf());$("suQPdf").addEventListener("click",suSearchPdf);
$("suCal").addEventListener("click",()=>{suDateOn=!suDateOn;const b=$("suCal");b.setAttribute("aria-pressed",suDateOn);b.classList.toggle("on",suDateOn);$("suQ").hidden=suDateOn;$("suDR").hidden=!suDateOn;
  if(suDateOn&&!$("suD1").value&&!$("suD2").value){const t=todayISO();$("suD1").value=t.slice(0,8)+"01";$("suD2").value=t}renderSup()});
["suD1","suD2"].forEach(i=>$(i).addEventListener("change",()=>renderSup()));
if(HPMODE==="sup"){const n=document.createElement("nav");n.id="smNav";n.innerHTML='<button type="button" id="smNavD" class="on"><i>📅</i><span>روزانہ رپورٹ</span></button><button type="button" id="smNavM"><i>💊</i><span class="en">Medicine</span></button>';document.body.appendChild(n);document.body.classList.add("hpsupnav");
  $("smNavD").addEventListener("click",()=>smShow(false));$("smNavM").addEventListener("click",()=>smShow(true));
  $("smTabIn").addEventListener("click",()=>{smKind="in";smEdit=null;smFill(null);renderSupMed()});$("smTabOut").addEventListener("click",()=>{smKind="out";smEdit=null;smFill(null);renderSupMed()});
  document.querySelectorAll("#smForm input[data-sk]").forEach(inp=>attachSug(inp,inp.nextElementSibling,inp.dataset.sk));
  ["smTabIn2","smTabOut2"].forEach(t=>$(t).addEventListener("click",ev=>{const tr=ev.target.closest("tr[data-sm]");if(!tr)return;const x=supmeds.find(y=>y.id===tr.dataset.sm);if(!x)return;smEdit=x.id;smKind=x.kind;smFill(x);toast("smToast","Editing: change and Save, or Delete.");renderSupMed();$("smForm").scrollIntoView({behavior:"smooth"})}));
  $("smCancel").addEventListener("click",()=>{smEdit=null;smFill(null);toast("smToast","");renderSupMed()});
  $("smDel").addEventListener("click",()=>{$("smDelBox").hidden=false});$("smDelNo").addEventListener("click",()=>{$("smDelBox").hidden=true});
  $("smDelYes").addEventListener("click",async()=>{if(!smEdit)return;try{await db.doc("supmed/"+smEdit).delete()}catch(e){toast("smToast","Could not delete. Please try again.",true);return}smEdit=null;smFill(null);toast("smToast","Deleted.");renderSupMed()});
  $("smSave").addEventListener("click",async()=>{const date=$("smDate").value,name=$("smName").value.trim();if(!date||!name){toast("smToast","Date and Medicine Name are required.",true);return}
    const id=smEdit||("sm"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),old=smEdit?supmeds.find(x=>x.id===smEdit):null,now=new Date().toISOString();
    const data={kind:smKind,date,name,trad:$("smTrad").value.trim(),qty:$("smQty").value.trim(),party:$("smParty").value.trim(),flock:flockId||null,createdAt:old&&old.createdAt?old.createdAt:now,updatedAt:now};
    $("smSave").disabled=true;const ok=await write(db.doc("supmed/"+id),data);$("smSave").disabled=false;
    if(ok){toast("smToast",(smEdit?"Updated: ":"Sent to farm: ")+name);smEdit=null;smFill(null)}else toast("smToast","Could not save. Please try again.",true);renderSupMed()});
}
if(HPMODE==="farm"){$("vDaily").prepend($("smBox"));$("smGo").addEventListener("click",()=>{setSupView(true);setTimeout(()=>$("svMed").scrollIntoView({behavior:"smooth",block:"start"}),300)});
  setInterval(()=>{if(supView&&$("svMed").getBoundingClientRect().top<innerHeight){const m=supmeds.map(x=>Date.parse(x.createdAt||0)).reduce((a,b)=>Math.max(a,b),0);if(m>+(localStorage.getItem("hp-smseen")||0)){setTimeout(()=>{try{localStorage.setItem("hp-smseen",String(m))}catch(e){}},8000)}}},2000);
  $("svBack").addEventListener("click",()=>setTimeout(renderSupMed,50))}
if(HPMODE==="farm"){
  $("svBar").after($("svRem"));
  $("srOpen").addEventListener("click",()=>{const f=$("srForm");f.hidden=!f.hidden;if(!f.hidden&&!$("srDate").value){const d=new Date();d.setDate(d.getDate()-1);$("srDate").value=d.toISOString().slice(0,10)}});
  $("srKinds").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(b)srPick(b.dataset.k)});
  $("srSend").addEventListener("click",async()=>{if(!srKind){toast("srToast","Please choose what is missing.",true);return}const date=$("srDate").value;if(!date){toast("srToast","Please choose the date.",true);return}
    const id="sr"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),data={kind:srKind,date,note:$("srNote").value.trim(),flock:flockId||null,createdAt:new Date().toISOString(),done:false};
    $("srSend").disabled=true;const ok=await write(db.doc("supnote/"+id),data);$("srSend").disabled=false;
    if(ok){toast("srToast","Reminder sent ✓ The supervisor will see it when he opens the app.");$("srNote").value="";srPick("")}else toast("srToast","Could not send. Please try again.",true)});
  $("srWa").addEventListener("click",()=>{if(!srKind||!$("srDate").value){toast("srToast","Choose what is missing and the date first.",true);return}if(window.hpOpenWhatsApp)window.hpOpenWhatsApp(srText())});
  $("srList").addEventListener("click",async e=>{const b=e.target.closest("[data-srdel]");if(!b||!canWrite)return;try{await db.doc("supnote/"+b.dataset.srdel).delete()}catch(er){}});
}

if(HPMODE==="sup"&&$("srBox"))$("srBox").addEventListener("click",srDone);
$("mbTabIn").addEventListener("click",()=>mbPartSet("in"));$("mbTabOut").addEventListener("click",()=>mbPartSet("out"));
["moQty","moRate"].forEach(i=>$(i).addEventListener("input",moAuto));
document.querySelectorAll("#moForm input[data-sk]").forEach(inp=>attachSug(inp,inp.nextElementSibling,inp.dataset.sk));
moFill(null);$("moPdf").addEventListener("click",moPdf);
$("moTable").addEventListener("click",ev=>{const tr=ev.target.closest("tr[data-mo]");if(!tr||!canWrite)return;const x=medouts.find(y=>y.id===tr.dataset.mo);if(!x)return;moEdit=x.id;moFill(x);toast("moToast","Editing: change and Save, or Delete.");renderMedOut();$("moForm").scrollIntoView({behavior:"smooth"})});
$("moCancel").addEventListener("click",()=>{moEdit=null;moFill(null);toast("moToast","");renderMedOut()});
$("moDel").addEventListener("click",()=>{$("moDelBox").hidden=false});$("moDelNo").addEventListener("click",()=>{$("moDelBox").hidden=true});
$("moDelYes").addEventListener("click",async()=>{if(!db||!moEdit)return;try{await db.doc("medout/"+moEdit).delete()}catch(e){toast("moToast","Could not delete. Please try again.",true);return}moEdit=null;moFill(null);toast("moToast","Deleted.");renderMedOut()});
$("moSave").addEventListener("click",async()=>{
  const date=$("moDate").value,name=$("moName").value.trim();if(!date||!name){toast("moToast","Date and Medicine Name are required.",true);return}if(!db)return;
  const id=moEdit||("mo"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),old=moEdit?medouts.find(x=>x.id===moEdit):null;
  const data={date,name,trad:$("moTrad").value.trim(),qty:$("moQty").value.trim(),to:$("moTo").value.trim(),rate:mNum($("moRate").value)||null,price:mNum($("moPrice").value)||null,...($("moMat").checked||old&&old.mat?{mat:$("moMat").checked}:{}),
    seq:old&&old.seq?old.seq:medouts.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("moSave").disabled=true;const ok=await write(db.doc("medout/"+id),data);$("moSave").disabled=false;
  if(ok){toast("moToast",(moEdit?"Updated: ":"Saved: ")+name);moEdit=null;moFill(null)}else toast("moToast","Could not save. Please try again.",true);renderMed()});
$("spCal").addEventListener("click",()=>{spDateOn=!spDateOn;const b=$("spCal");b.setAttribute("aria-pressed",spDateOn);b.classList.toggle("on",spDateOn);$("spQ").hidden=spDateOn;$("spDR").hidden=!spDateOn;
  if(spDateOn&&!$("spD1").value&&!$("spD2").value){const t=todayISO();$("spD1").value=t.slice(0,8)+"01";$("spD2").value=t}renderSpend()});
["spD1","spD2"].forEach(i=>$(i).addEventListener("change",()=>renderSpend()));
$("fqQ").addEventListener("input",renderFq);["fqD1","fqD2"].forEach(i=>$(i).addEventListener("change",renderFq));$("fqPdf").addEventListener("click",()=>fdPdf("q"));
$("fqCal").addEventListener("click",()=>{fqDateOn=!fqDateOn;const b=$("fqCal");b.setAttribute("aria-pressed",fqDateOn);b.classList.toggle("on",fqDateOn);$("fqQ").hidden=fqDateOn;$("fqDR").hidden=!fqDateOn;
  if(fqDateOn&&!$("fqD1").value&&!$("fqD2").value){const t=todayISO();$("fqD1").value=t.slice(0,8)+"01";$("fqD2").value=t}renderFq()});
$("fqIn").addEventListener("click",fqOpen);$("fqOut").addEventListener("click",fqOpen);

$("sxQ").addEventListener("input",renderSq);["sxD1","sxD2"].forEach(i=>$(i).addEventListener("change",renderSq));$("sxPdf").addEventListener("click",()=>sqPdf());$("sxRes").addEventListener("click",sqOpen);
$("sxCal").addEventListener("click",()=>{sqDateOn=!sqDateOn;const b=$("sxCal");b.setAttribute("aria-pressed",sqDateOn);b.classList.toggle("on",sqDateOn);$("sxDR").hidden=!sqDateOn;
  if(sqDateOn&&!$("sxD1").value&&!$("sxD2").value){const t=todayISO();$("sxD1").value=t.slice(0,8)+"01";$("sxD2").value=t}renderSq()});
$("mqQ").addEventListener("input",renderMq);["mqD1","mqD2"].forEach(i=>$(i).addEventListener("change",renderMq));$("mqPdf").addEventListener("click",()=>mqPdf());
$("mqCal").addEventListener("click",()=>{mqDateOn=!mqDateOn;const b=$("mqCal");b.setAttribute("aria-pressed",mqDateOn);b.classList.toggle("on",mqDateOn);$("mqQ").hidden=mqDateOn;$("mqDR").hidden=!mqDateOn;
  if(mqDateOn&&!$("mqD1").value&&!$("mqD2").value){const t=todayISO();$("mqD1").value=t.slice(0,8)+"01";$("mqD2").value=t}renderMq()});
$("mqIn").addEventListener("click",e=>{const r=e.target.closest("tr[data-mq]");if(!r)return;const id=r.dataset.mq;$("mqQ").value="";if(mqDateOn)$("mqCal").click();mbPart="in";renderMed();mbOpen=id;mbApplyOpen();const el=document.querySelector(`.mbsec[data-dealer="${id}"]`);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})});
["gsQty","gsRate"].forEach(id=>$(id).addEventListener("input",gsAuto));
attachSug($("gsMat"),$("gsMat").nextElementSibling,"gsMat");
$("gsSave").addEventListener("click",async()=>{
  const date=$("gsDate").value, mat=$("gsMat").value.trim(), qty=$("gsQty").value.trim(), rate=mNum($("gsRate").value), price=mNum($("gsPrice").value);
  if(!date||!mat||!price){toast("gsToast","Date, Material and Total Price are required.",true);return}
  if(!db)return;
  const id=gsEdit||("gs"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)), old=gsEdit?gsales.find(x=>x.id===gsEdit):null;
  const data={date,mat,qty,rate:rate||null,price,seq:old&&old.seq?old.seq:gsales.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,
    createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("gsSave").disabled=true;const ok=await write(db.doc("gensale/"+id),data);$("gsSave").disabled=false;
  if(ok){toast("gsToast",gsEdit?"Updated.":"Saved: "+mat+" · "+rs(price));gsEdit=null;gsFill(null)}else toast("gsToast","Could not save. Please try again.",true);
  renderGen();
});
$("gsTable").addEventListener("click",ev=>{const tr=ev.target.closest("tr[data-gs]");if(!tr)return;const x=gsales.find(y=>y.id===tr.dataset.gs);if(!x)return;gsEdit=x.id;gsFill(x);toast("gsToast","");renderGen();$("gsDate").scrollIntoView({block:"center"})});
$("gsCancel").addEventListener("click",()=>{gsEdit=null;gsFill(null);toast("gsToast","");renderGen()});
$("gsDel").addEventListener("click",()=>{$("gsDelBox").hidden=false});
$("gsDelNo").addEventListener("click",()=>{$("gsDelBox").hidden=true});
$("gsDelYes").addEventListener("click",async()=>{if(!db||!gsEdit)return;try{await db.doc("gensale/"+gsEdit).delete();toast("gsToast","Deleted.");gsEdit=null;gsFill(null)}catch(e){toast("gsToast","Could not delete.",true)}renderGen()});
try{$("fcrFin").checked=localStorage.getItem("hpg-fcrfin")==="1";$("fcrWk").checked=localStorage.getItem("hpg-fcrwk")!=="0"}catch(e){}
$("fcrWk").addEventListener("change",()=>{try{localStorage.setItem("hpg-fcrwk",$("fcrWk").checked?"1":"0")}catch(e){}});
$("supLoad").addEventListener("click",supLoad);
$("msgCopy").addEventListener("click",()=>msgCopy(false));
$("msgWa").addEventListener("click",()=>msgCopy(true));
$("msgOk").addEventListener("click",()=>{$("msgPop").hidden=true});
$("fcrFin").addEventListener("change",()=>{try{localStorage.setItem("hpg-fcrfin",$("fcrFin").checked?"1":"0")}catch(e){}});
[["saPdf","saPdfToast",salaryPdf],["suPdf","suPdfToast",supPdf],["gsPdf","gsPdfToast",gsPdf],["dlyPdf","dlyPdfToast",t=>dailyPdf(t)],["ffPdf","ffPdfToast",finalFcrPdf],["bsPdf","bsPdfToast",birdSalePdf],["fcrPdf","fcrPdfToast",fcrPdf],["ffJpg","ffJpgToast",finalPoster]].forEach(([b,t,f])=>$(b).addEventListener("click",async()=>{const pt=(m,e)=>{$(t).textContent=m;$(t).classList.toggle("err",!!e)};$(b).disabled=true;try{await f(pt)}finally{$(b).disabled=false}}));

// ---------- v1.22: logo button -> all PDFs of this page in one sheet ----------
const PIC={d:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8 14h3M8 17h6"/>',b:'<path d="M7 14c0-4 3-7 7-7 2 0 4 2 4 4l3 1-3 1c0 4-3 7-7 7H7z"/>',f:'<path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/>',
 x:'<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/>',j:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
 m:'<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.5 8.5l5 7"/>',g:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
 r:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',s:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',u:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 q:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',v:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'};
const PSV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const PDOWN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
const PTICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const PSPIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg>';
// press a (hidden) page button and follow its toast until the button is free again
const viaBtn=(btn,tst)=>pt=>new Promise(res=>{
  if(!btn){pt("Not available here.",true);return res()}
  if(tst){tst.textContent="";tst.classList.remove("err")}
  const rd=()=>tst?pt(tst.textContent,tst.classList.contains("err")):0;
  const mo=tst?new MutationObserver(rd):null;if(mo)mo.observe(tst,{childList:true,characterData:true,subtree:true,attributes:true});
  btn.click();
  const fin=()=>{if(mo)mo.disconnect();rd();res()};
  if(!btn.disabled){setTimeout(fin,60);return}
  const m2=new MutationObserver(()=>{if(!btn.disabled){m2.disconnect();fin()}});m2.observe(btn,{attributes:true,attributeFilter:["disabled"]});
});
const PNAME={main:"Main",daily:"روزانہ رپورٹ",spend:"Spendings",feed:"Feed",med:"Medicine",sale:"Sale"};

let pdfBusy=false;



window.hpPdfOpen=()=>!$("pdfSheet").hidden;window.hpPdfClose=pdfClose;
$("hpLogoBtn").addEventListener("click",pdfOpen);$("pdfBg").addEventListener("click",pdfClose);$("pdfX").addEventListener("click",pdfClose);
(()=>{const sp=document.querySelector("#pdfSheet .sp");let y0=null,dy=0;
  sp.addEventListener("touchstart",e=>{y0=sp.scrollTop<=0?e.touches[0].clientY:null;dy=0},{passive:true});
  sp.addEventListener("touchmove",e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);sp.style.transition="none";sp.style.transform=dy?`translateY(${dy}px)`:""},{passive:true});
  sp.addEventListener("touchend",()=>{if(y0==null)return;sp.style.transition="";sp.style.transform="";if(dy>90)pdfClose();y0=null})})();
$("ffSave").addEventListener("click",()=>saveExtra({finalEnd:$("ffEnd").value||null},"ffToast").then(()=>renderFinal()));
/* v1.26.14: emptying the End Date box removes the saved End Date at once (no need to press Save) */
["input","change"].forEach(ev=>$("ffEnd").addEventListener(ev,()=>{if(!$("ffEnd").value&&wExtra.finalEnd&&canWrite)saveExtra({finalEnd:null},"ffToast").then(()=>{renderFinal();try{renderMain()}catch(e){}})}));
$("saLeave").addEventListener("input",saCalc);
$("mnAvgSave").addEventListener("click",()=>{const v=mNum($("mnAvgW").value);saveExtra({costAvgW:v||null},"mnAvgToast").then(()=>renderMain())});
$("saFCalcBtn").addEventListener("click",()=>{saFOpen=!saFOpen;try{localStorage.setItem("hpg-fcalc",saFOpen?"1":"0")}catch(e){}saFeedShow()});
$("saFRate").addEventListener("input",saFeedShow);
$("saFMan").addEventListener("click",()=>{saFManUI=!saFManOn();if(saFManUI&&!$("saFHand").value){const a=saFeedCalc().amt;if(a)$("saFHand").value=a}saFeedShow()});
$("spQPdf").addEventListener("click",async()=>{const b=$("spQPdf"),t=$("spQToast"),pt=(m,e)=>{t.textContent=m;t.classList.toggle("err",!!e)};b.disabled=true;try{await spSearchPdf(pt)}finally{b.disabled=false}});
$("plBtn").addEventListener("click",e=>{e.stopPropagation();showPL=!showPL;try{localStorage.setItem("hpg-pl",showPL?"1":"0")}catch(x){}const y=scrollY;renderMain();scrollTo(0,y);requestAnimationFrame(()=>scrollTo(0,y));setTimeout(()=>scrollTo(0,y),200)});
$("rpGo").addEventListener("click",async()=>{const b=$("rpGo"),t=$("rpToast"),pt=(m,e)=>{t.textContent=m;t.classList.toggle("err",!!e)};b.disabled=true;try{await fullReport(moneyOK(),pt)}finally{b.disabled=false}});
$("vMain").addEventListener("click",ev=>{const tr=ev.target.closest("tr[data-go]");if(!tr)return;const [v,part]=tr.dataset.go.split(":");if(part)spPart=part;setView(v);scrollTo({top:0,behavior:"smooth"})});
$("navSpend").addEventListener("click",()=>setView("spend"));
$("navFeed").addEventListener("click",()=>setView("feed"));
$("navMed").addEventListener("click",()=>setView("med"));
$("navSale").addEventListener("click",()=>setView("sale"));
$("vSale").addEventListener("click",ev=>{if(!ev.target.closest("[data-addsdealer]"))return;$("slNewBox").hidden=false;$("slFirst").hidden=true;$("slNewName").value="";toast("slNewToast","");$("slNewBox").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("slNewName").focus(),300)});
$("slNewNo").addEventListener("click",()=>{$("slNewBox").hidden=true;renderSale()});
$("slNewSave").addEventListener("click",async()=>{
  const name=$("slNewName").value.trim();if(!name){toast("slNewToast","Please write the dealer name.",true);return}
  if(sdealers.some(d=>d.name.toLowerCase()===name.toLowerCase())){toast("slNewToast","This dealer already has a section.",true);return}
  if(!db)return;
  const id="sd"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const ok=await write(db.doc("saledealers/"+id),{name,seq:sdealers.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",createdAt:new Date().toISOString()});
  if(ok){$("slNewBox").hidden=true;slOpen=id;renderSale();const el=document.querySelector(`.slsec[data-sd="${id}"]`);if(el)el.scrollIntoView({behavior:"smooth"})}else toast("slNewToast","Could not save. Please try again.",true);
});
$("vMed").addEventListener("click",ev=>{if(!ev.target.closest("[data-adddealer]"))return;$("mbNewBox").hidden=false;$("mbFirst").hidden=true;$("mbNewName").value="";$("mbNewSrc").checked=false;$("mbNewNm").checked=false;toast("mbNewToast","");$("mbNewBox").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("mbNewName").focus(),300)});
$("mbNewNo").addEventListener("click",()=>{$("mbNewBox").hidden=true;renderMed()});
$("mbNewSave").addEventListener("click",async()=>{
  const name=$("mbNewName").value.trim();if(!name){toast("mbNewToast","Please write the dealer name.",true);return}
  if(dealers.some(d=>d.name.toLowerCase()===name.toLowerCase())){toast("mbNewToast","This dealer already has a section.",true);return}
  if(!db)return;
  const id="dl"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const ok=await write(db.doc("dealers/"+id),{name,src:$("mbNewSrc").checked,nomed:$("mbNewNm").checked||null,seq:dealers.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",createdAt:new Date().toISOString()});
  if(ok){$("mbNewBox").hidden=true;mbOpen=id;renderMed();const el=document.querySelector(`.mbsec[data-dealer="${id}"]`);if(el)el.scrollIntoView({behavior:"smooth"})}else toast("mbNewToast","Could not save. Please try again.",true);
});
$("spTabGen").addEventListener("click",()=>{spPart="gen";renderSup();fitTA($("spDesc"))});
$("spTabSup").addEventListener("click",()=>{spPart="sup";renderSup()});
$("spTabSal").addEventListener("click",()=>{spPart="sal";renderSup()});
$("rtOpen").addEventListener("click",()=>{$("rtBox").hidden=false;$("rtOpen").hidden=true;$("rtToast").textContent="";renderRates()});
$("rtClose").addEventListener("click",()=>{$("rtBox").hidden=true;$("rtOpen").hidden=false});
$("rtList").addEventListener("click",e=>{const b=e.target.closest('[data-rf="ok"]');if(b&&db)saveRateRow(b.closest(".rtrow"))});
$("rtList").addEventListener("input",e=>{const i=e.target;if(i.dataset.rf!=="rate")return;const el=i.closest(".rtrow");if(!el||!el.dataset.rt.startsWith("g|"))return;const x=gsales.find(y=>y.id===el.dataset.rt.split("|")[1]),m=x&&String(x.qty||"").replace(/,/g,"").match(/\d+(\.\d+)?/),r=mNum(i.value);if(m&&r)el.querySelector('[data-rf="price"]').value=String(Math.round(parseFloat(m[0])*r))});
addEventListener("hprates",()=>{document.documentElement.classList.toggle("hprw",salRW());if(view==="sale")renderSale();if(view==="spend")renderSal()});
// v1.18: phone Back button inside the farm page (called by farm.js)
window.hpBack=function(){
  if(window.hpDayClose&&hpDayClose())return true;
  if(!$("msgPop").hidden){$("msgPop").hidden=true;return true}
  if(!$("rtBox").hidden&&!$("rtCard").hidden){$("rtClose").click();return true}
  if(supView){setSupView(false);return true}
  if(oldView&&liveFlock){openFlock(liveFlock);return true}
  if(HPMODE!=="sup"&&view!=="daily"&&!$("main").hidden){setView("daily");scrollTo(0,0);return true}
  return false};
$("slTabB").addEventListener("click",()=>{window.hpRatesOpen?window.hpRatesOpen("balance.html"):location.href="balance.html"});balTab();
[["slTabV","v"],["slTabK","k"],["slTabG","g"]].forEach(([id,p])=>$(id).addEventListener("click",()=>{slPart=p;try{localStorage.setItem("hpg-slpart",p)}catch(e){}renderSale()}));
document.querySelectorAll("#kdForm input[data-sk]").forEach(inp=>attachSug(inp,inp.nextElementSibling,inp.dataset.sk));
kdFill(null);
$("kdW").addEventListener("input",kdSum);
$("kdSt").addEventListener("stchange",()=>{kdCprShow();const st=kdSt();$("kdCpaL").hidden=!st;kdCpSet(st==="nc"?"on":"");if(st==="nc"){const b=document.querySelector("#kdW .kdcp");if(b&&![...document.querySelectorAll("#kdW .kdcp.on")].length){b.classList.add("on");b.closest("tr").classList.add("kdcpr")}}kdSum()});
$("kdCpa").addEventListener("input",()=>kdSum());
$("kdCpk").addEventListener("click",e=>{if(!e.target.closest("button"))return;const on=!$("kdCpk").dataset.v;kdCpSet(on?"on":"");if(on){const b=document.querySelector("#kdW .kdcp");if(b&&!kdFlags().some(Boolean)){b.classList.add("on");b.closest("tr").classList.add("kdcpr")}}kdSum()});
$("kdW").addEventListener("click",e=>{const c=e.target.closest(".kdcp");if(c){c.classList.toggle("on");c.closest("tr").classList.toggle("kdcpr",c.classList.contains("on"));kdSum();return}});
$("kdW").addEventListener("click",e=>{const b=e.target.closest(".kdneg");if(!b)return;const i=b.parentNode.querySelector(".kdw");const v=i.value.trim().replace(/^[−–—]/,"-");i.value=v.startsWith("-")?v.slice(1):"-"+v;kdSum();i.focus()});
$("kdW").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("kdw")){e.preventDefault();$("kdAdd").click()}});
$("kdRate").addEventListener("input",()=>{$("kdRate").dataset.auto="";kdSum()});$("kdCpr").addEventListener("input",()=>{$("kdCpr").dataset.auto="";kdSum()});
["kdDate","kdDl"].forEach(id=>$(id).addEventListener("change",()=>{kdAutoRate();kdSum()}));
$("kdDl").addEventListener("blur",()=>setTimeout(()=>{kdAutoRate();kdSum()},200));
$("kdD").addEventListener("blur",()=>setTimeout(()=>{const nm=$("kdD").value.trim().toLowerCase();if(!nm||$("kdM").value.trim())return;const o=[...svehs,...kvehs].reverse().find(x=>(x.drv||"").toLowerCase()===nm&&x.mob);if(o)$("kdM").value=o.mob},200));
$("kdAdd").addEventListener("click",()=>{const v=kdVals();if(v.length&&wNum(v[v.length-1])==null){kdT("Write Weight "+v.length+" first.",true);document.querySelectorAll("#kdW .kdw")[v.length-1].focus();return}
  const fl=kdFlags();fl.push(fl.length?fl[fl.length-1]:false);v.push("");kdWRows(v,fl);kdT("");const ins=document.querySelectorAll("#kdW .kdw");ins[ins.length-1].focus()});
$("kdCalc").addEventListener("click",async()=>{
  const date=$("kdDate").value, dealer=$("kdDl").value.trim(), fl0=kdFlags(), pr=kdVals().map((v,i)=>[wNum(v),!!fl0[i]]).filter(p=>p[0]!=null), w=pr.map(p=>p[0]), cpOn=!!kdSt(), wc=cpOn?pr.map(p=>p[1]?1:0):null;
  if(cpOn&&!wc.some(Boolean)&&w.length){kdT("Normal + CP: tap CP on the CP weights.",true);return}
  if(cpOn&&!mNum($("kdCpa").value)){kdT("Write the CP Average (g).",true);return}
  if(!date||!dealer){kdT("Date and Dealer Name are required.",true);return}
  if(!w.length){kdT("Write at least one weight.",true);return}
  if(r2(w.reduce((a,v)=>a+v,0))<=0){kdT("Total weight must be more than zero.",true);return}
  if(!db)return;
  const dk=kdKey(dealer), id=kdEdit||("kv"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)), old=kdEdit?kvehs.find(x=>x.id===kdEdit):null;
  const data={date,dealer,dk,veh:$("kdV").value.trim(),drv:$("kdD").value.trim(),mob:$("kdM").value.trim(),w,wc:cpOn?wc:null,cpk:kdSt()||null,cpa:cpOn?mNum($("kdCpa").value):null,
    seq:old&&old.seq?old.seq:kvehs.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("kdCalc").disabled=true;
  let ok=await write(db.doc("kandav/"+id),data);
  const r=mNum($("kdRate").value);
  const kcr=cpOn?mNum($("kdCpr").value):0;
  if(ok&&((r&&r!==kdRateOf(dk,date))||(kcr&&kcr!==kdCpRateOf(dk,date)))){const o0=krates.find(x=>x.dk===dk&&x.date===date);ok=await write(db.doc("kandarate/"+(o0?o0.id:encodeURIComponent(dk).replace(/[.%]/g,"_")+"_"+date)),{...noId(o0),dk,dealer,date,rate:r||(o0&&o0.rate)||null,...(kcr?{cprate:kcr}:{}),shed:"s1",flock:o0&&o0.flock?o0.flock:flockId,updatedAt:new Date().toISOString()})}
  $("kdCalc").disabled=false;
  if(!ok){kdT("Could not save. Please try again.",true);return}
  const tot=r2(w.reduce((a,v)=>a+v,0));kdLast=id;
  kdT((kdEdit?"Updated: ":"Saved: ")+(data.veh||"Vehicle")+" · "+F(tot)+" kg"+(r?" · Rs "+F(Math.round(tot*r)):"")+". Press + Next Vehicle for the next one.");
  kdEdit=null;$("kdEditRow").hidden=false;$("kdCancel").hidden=true;$("kdAfter").hidden=false;$("kdTitle").textContent="Kanda Sale · Saved";kdOpen=dk;renderKanda();
});
$("kdNext").addEventListener("click",()=>{kdEdit=null;kdLast=null;kdFill(null,true);kdT("Write the next vehicle of this dealer.");setTimeout(()=>$("kdV").focus(),50)});
$("kdCancel").addEventListener("click",()=>{kdEdit=null;kdLast=null;kdFill(null);kdT("")});
$("kdDel").addEventListener("click",()=>{$("kdDelBox").hidden=false});
$("kdDelNo").addEventListener("click",()=>{$("kdDelBox").hidden=true});
$("kdDelYes").addEventListener("click",async()=>{const id=kdEdit||kdLast;if(!db||!id)return;const x=kvehs.find(y=>y.id===id);try{await db.doc("kandav/"+id).delete();if(x){const {id:_,...d}=x;kdKeepUndo("Deleted vehicle "+(x.veh||"")+" ("+x.dealer+", "+dmy(x.date)+", "+F(kdTot(x))+" kg).",[["kandav/"+id,d]])}kdEdit=null;kdLast=null;kdFill(null);kdT("Deleted.")}catch(e){kdT("Could not delete.",true)}renderKanda()});
$("kdUndo").addEventListener("click",async()=>{if(!db||!kdUndoDocs)return;$("kdUndo").disabled=true;let ok=true;for(const [p,d] of kdUndoDocs)ok=(await write(db.doc(p),d))&&ok;$("kdUndo").disabled=false;
  if(ok){kdUndoDocs=null;$("kdUndoBar").hidden=true;kdT("Brought back.")}else $("kdUndoTxt").textContent="Could not bring it back. Please try again."});
$("kdUndoX").addEventListener("click",()=>{kdUndoDocs=null;$("kdUndoBar").hidden=true});
$("kdVRate").addEventListener("click",()=>{const b=$("kdVRate"),on=b.dataset.on!=="1";b.dataset.on=on?"1":"";b.textContent="Rate in Bill: "+(on?"On":"Off");b.className=on?"save":"ghost";b.setAttribute("aria-pressed",on)});
$("kdVBill").addEventListener("click",async()=>{const x=kvehs.find(y=>y.id===kdLast);const t=(m,e)=>{const b=$("kdVToast");b.textContent=m;b.classList.toggle("err",!!e)};if(!x){t("Save the vehicle first (Calculate Weight).",true);return}
  $("kdVBill").disabled=true;await kdVehBill(x,t,$("kdVRate").dataset.on==="1");$("kdVBill").disabled=false});
["saSal","saJoin","saExtra","saLeave"].forEach(id=>{$(id).addEventListener("input",saCalc);$(id).addEventListener("change",saCalc)});
$("saSave").addEventListener("click",async()=>{
  const name=$("saName").value.trim(), join=$("saJoin").value, salary=mNum($("saSal").value), extra=mNum($("saExtra").value)||0, pay=saPayDate(), leave=$("saLeave").value||null;
  if(leave&&join&&leave<join){toast("saToast","Leaving Date cannot be before the Joining Date.",true);return}
  if(!name||!join||!salary){toast("saToast","Name & Work, Joining Date and Salary are required.",true);return}
  if(pay&&pay<join){toast("saToast","Joining Date cannot be after the Salary Date ("+dmy(pay)+").",true);return}
  const post=$("saPostSeg").dataset.v||"wk";{const o=post==="sup"&&sals.find(x=>x.kind==="person"&&x.post==="sup"&&x.id!==saEdit);if(o){toast("saToast","Supervisor already exists: "+o.name+". A farm can have only one Supervisor.",true);return}}
  if(!db)return;
  const id=saEdit||("sa"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)), old=saEdit?sals.find(x=>x.id===saEdit):null;
  const data={kind:"person",name,post,join,salary,extra,leave,seq:old&&old.seq?old.seq:sals.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,
    createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("saSave").disabled=true;const ok=await write(db.doc("salary/"+id),data);$("saSave").disabled=false;
  if(ok){await saSepSync(id,name,post!=="sup"&&$("saSepSeg").dataset.v==="sep",post==="sup");toast("saToast",saEdit?"Updated.":"Saved: "+name+(pay&&pay>=join?" · "+rs(saTotal(data)):""));saEdit=null;saFill(null)}
  else toast("saToast","Could not save. Please try again.",true);
  renderSal();
});
$("saXSave").addEventListener("click",async()=>{
  if(!db)return;
  const {id:_x,...keep}=saX();
  if(!canWrite&&salRW()){const fr=xNum($("saFRate").value),man=!!keep.feedManual;const ok=await write(db.doc("salary/extras_"+fwFlock()),{...keep,kind:"extras",feedrate:fr,feed:man?keep.feed:saFeedCalc(fr).amt,shed:"s1",flock:fwFlock(),updatedAt:new Date().toISOString()});toast("saXToast",ok?"Feed rate saved.":"Could not save. Please try again.",!ok);$("saXSave").blur();renderSal();return}
  const ok=await write(db.doc("salary/extras_"+fwFlock()),{...keep,kind:"extras",caching:xNum($("saCach").value),feedrate:xNum($("saFRate").value),feedManual:saFManOn(),feed:saFManOn()?Math.round(xNum($("saFHand").value)||0):saFeedCalc(xNum($("saFRate").value)).amt,birdfee:xNum($("saBird").value),shed:"s1",flock:fwFlock(),updatedAt:new Date().toISOString()});
  if(ok)saFManUI=null;  toast("saXToast",ok?"Charges saved.":"Could not save. Please try again.",!ok);$("saXSave").blur();renderSal();
});
$("saMake").addEventListener("click",()=>{const miss=saXMissing();if(miss.length){toast("saPayToast","Please fill and save "+miss.join(", ")+" in Labour Charges first (write 0 if none).",true);return}$("saPay").value=saPayDate()||todayISO();$("saPayBox").hidden=false;$("saPayBox").style.display="flex";$("saMake").hidden=true;$("saClear").hidden=true;toast("saPayToast","")});
const saPayClose=()=>{$("saPayBox").hidden=true;$("saPayBox").style.display="none";$("saMake").hidden=false;renderSal()};
$("saClear").addEventListener("click",async()=>{
  if(!db)return;
  const {id:_x,payDate:_p,...keep}=saX();
  const ok=await write(db.doc("salary/extras_"+fwFlock()),{...keep,kind:"extras",shed:"s1",flock:fwFlock(),updatedAt:new Date().toISOString()});
  toast("saPayToast",ok?"Salary cleared. Press Salary again whenever you want to check it.":"Could not clear. Please try again.",!ok);renderSal();
});
$("saPayNo").addEventListener("click",saPayClose);
$("saPayOk").addEventListener("click",async()=>{
  const miss=saXMissing();if(miss.length){toast("saPayToast","Please fill and save "+miss.join(", ")+" in Labour Charges first (write 0 if none).",true);return}
  const pay=$("saPay").value;if(!pay){toast("saPayToast","Please enter the Salary Date.",true);return}
  const late=sals.filter(x=>x.kind==="person"&&!saOwn(x)&&x.join>pay);
  if(late.length){toast("saPayToast","Salary Date is before the Joining Date of: "+late.map(x=>x.name).join(", "),true);return}
  if(!db)return;
  const {id:_x,...keep}=saX();
  const ok=await write(db.doc("salary/extras_"+fwFlock()),{...keep,kind:"extras",payDate:pay,shed:"s1",flock:fwFlock(),updatedAt:new Date().toISOString()});
  if(ok){saPayClose();toast("saPayToast","Salary made for "+dmy(pay)+".")}else toast("saPayToast","Could not save. Please try again.",true);
  renderSal();
});
$("saXClear").addEventListener("click",async()=>{
  const X=saX(),has=["caching","feed","feedrate","birdfee"].some(k=>X[k]!=null);
  $("saCach").value="";$("saFRate").value="";$("saBird").value="";$("saFHand").value="";saFManUI=null;
  if(!has||!db){toast("saXToast","Charges cleared.");return}
  const {id:_x,payDate:_p,...keep}=X, wasMade=!!X.payDate;
  const ok=await write(db.doc("salary/extras_"+fwFlock()),{...keep,kind:"extras",caching:null,feed:null,feedrate:null,feedManual:false,birdfee:null,shed:"s1",flock:fwFlock(),updatedAt:new Date().toISOString()});
  toast("saXToast",ok?"Charges cleared."+(wasMade?" Salary was also cleared, because it needs these charges.":""):"Could not clear. Please try again.",!ok);renderSal();
});
$("saCancel").addEventListener("click",()=>{saEdit=null;saFill(null);toast("saToast","");renderSal()});
$("saDel").addEventListener("click",()=>{$("saDelBox").hidden=false});
$("saDelNo").addEventListener("click",()=>{$("saDelBox").hidden=true});
$("saDelYes").addEventListener("click",async()=>{
  if(!db||!saEdit)return;
  try{await db.doc("salary/"+saEdit).delete();toast("saToast","Deleted.");saEdit=null;saFill(null)}
  catch(e){toast("saToast","Could not delete.",true)}
  renderSal();
});
$("saTable").addEventListener("click",ev=>{
  const tr=ev.target.closest("tr[data-sa]");if(!tr)return;
  const x=sals.find(y=>y.id===tr.dataset.sa);if(!x)return;
  saEdit=x.id;saFill(x);toast("saToast","Editing: change and Save, or Delete.");renderSal();
  $("spSal").scrollIntoView({behavior:"smooth"});
});
const suId=()=>"su"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const suSeq=()=>sups.reduce((m,x)=>Math.max(m,x.seq||0),0)+1;
$("suSave").addEventListener("click",async()=>{
  const date=$("suDate").value, amount=mNum($("suAmt").value), cpSel=$("suCpSel").value, cpD=suCps.find(c=>c.id===cpSel), cp=cpD?cpD.name:(cpSel==="old"?$("suCp").value.trim():"");$("suVia").value=$("suViaSeg").dataset.v||$("suVia").value;
  if(!date||!amount||!cp){toast("suToast","Date, Amount Given and Counterpart are required.",true);return}
  if(!db)return;
  const id=suEdit||suId(), old=suEdit?(sups.find(x=>x.id===suEdit)||suNx.find(x=>x.id===suEdit)):null;
  const data={...(window.frSet?frSet("suFr"):{}),...(nfOn()?{nextFl:suNxOn}:{}),date,amount,cp,cpId:cpD?cpD.id:null,via:$("suVia").value.trim(),seq:old&&old.seq?old.seq:suSeq(),shed:"s1",flock:flockId,
    createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("suSave").disabled=true;const ok=await write(db.doc("supervisor/"+id),data);$("suSave").disabled=false;
  if(ok){toast("suToast",suEdit?"Updated.":"Saved: "+rs(amount)+" to "+cp);suEdit=null;suFill(null)}
  else toast("suToast","Could not save. Please try again.",true);
  renderSup();
});
$("suBreak").addEventListener("click",async()=>{
  if(!db)return;
  const ok=await write(db.doc("supervisor/"+suId()),{type:"break",seq:suSeq(),shed:"s1",flock:flockId,createdAt:new Date().toISOString()});
  toast("suToast",ok?"Page break added.":"Could not save.",!ok);
});
$("suCancel").addEventListener("click",()=>{suEdit=null;suFill(null);toast("suToast","");renderSup()});
$("suDel").addEventListener("click",()=>{$("suDelBox").hidden=false});
$("suDelNo").addEventListener("click",()=>{$("suDelBox").hidden=true});
$("suDelYes").addEventListener("click",async()=>{
  if(!db||!suEdit)return;
  try{await db.doc("supervisor/"+suEdit).delete();toast("suToast","Deleted.");suEdit=null;suFill(null)}
  catch(e){toast("suToast","Could not delete.",true)}
  renderSup();
});
$("suTable").addEventListener("click",ev=>{
  const tr=ev.target.closest("tr[data-su]");if(!tr)return;
  const x=sups.find(y=>y.id===tr.dataset.su);if(!x)return;
  suEdit=x.id;suFill(x.type==="break"?null:x);toast("suToast",x.type==="break"?"Delete this page break?":"Editing: change and Save, or Delete.");renderSup();
  $("spSup").scrollIntoView({behavior:"smooth"});
});
const fdKindSet=k=>{fdKind=k;fdEdit=null;fdFill(null);toast("fdToast","");renderFeed()};
$("fdTabIn").addEventListener("click",()=>fdKindSet("in"));$("fdTabOut").addEventListener("click",()=>fdKindSet("out"));
$("fdSave").addEventListener("click",async()=>{
  const date=$("fdDate").value, bags=fNum($("fdBags").value), rate=mNum($("fdRate").value)||null, tpIn=mNum($("fdTP").value);
  if(!date||!(bags>0)){toast("fdToast","Date and number of bags are required.",true);return}
  if(!db)return;
  const id=fdEdit||("fd"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  const old=fdEdit?(feeds.find(x=>x.id===fdEdit)||fdNx.find(x=>x.id===fdEdit)):null;
  const data={...(nfOn()&&(old?old.kind:fdKind)==="in"?{nextFl:fdNxOn}:{}),kind:old?old.kind:fdKind,date,bags,type:$("fdType").value.trim(),name:$("fdName").value.trim(),loc:$("fdLoc").value.trim(),rate,price:tpIn||(rate?Math.round(bags*rate):null),priceManual:!!tpIn,
    seq:old&&old.seq?old.seq:feeds.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,
    createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("fdSave").disabled=true;
  const ok=await write(db.doc("feedlog/"+id),data);
  $("fdSave").disabled=false;
  if(ok){toast("fdToast",fdEdit?"Updated.":"Saved: "+F(bags)+" bags"+(data.type?" · "+data.type:""));fdEdit=null;fdFill(null)}
  else toast("fdToast","Could not save. Please try again.",true);
  renderFeed();
});

["fdBags","fdRate"].forEach(id=>$(id).addEventListener("input",fdTPhint));
$("fdCancel").addEventListener("click",()=>{fdEdit=null;fdFill(null);toast("fdToast","");renderFeed()});
$("fdDel").addEventListener("click",()=>{$("fdDelBox").hidden=false});
$("fdDelNo").addEventListener("click",()=>{$("fdDelBox").hidden=true});
$("fdDelYes").addEventListener("click",async()=>{
  if(!db||!fdEdit)return;
  try{await db.doc("feedlog/"+fdEdit).delete();toast("fdToast","Deleted.");fdEdit=null;fdFill(null)}
  catch(e){toast("fdToast","Could not delete.",true)}
  renderFeed();
});
["fdTable","fdTableOut"].forEach(t=>$(t).addEventListener("click",ev=>{
  const tr=ev.target.closest("tr[data-fd]");if(!tr)return;
  const x=feeds.find(y=>y.id===tr.dataset.fd);if(!x)return;
  fdKind=x.kind;fdEdit=x.id;fdFill(x);toast("fdToast","Editing: change and Save, or Delete.");renderFeed();
  $("vFeed").scrollIntoView({behavior:"smooth"});
}));
$("spSave").addEventListener("click",async()=>{
  const date=$("spDate").value, desc=$("spDesc").value.trim(), amount=mNum($("spAmt").value)||null;
  if(!date||!desc){toast("spToast","Date and Description are required.",true);return}
  if(!db)return;
  const id=spEdit||("sp"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  const old=spEdit?(spends.find(x=>x.id===spEdit)||spNx.find(x=>x.id===spEdit)):null;
  const data={...(window.frSet?frSet("spFr"):{}),...(nfOn()?{nextFl:spNxOn}:{}),date,desc,qty:$("spQty").value.trim(),cp:$("spCp").value.trim(),amount,seq:old&&old.seq?old.seq:nextSeq(),shed:"s1",flock:flockId,
    createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
  $("spSave").disabled=true;
  const ok=await write(db.doc("spendings/"+id),data);
  $("spSave").disabled=false;
  if(ok){toast("spToast",spEdit?"Updated.":"Saved: "+desc+(amount?" · "+rs(amount):""));spEdit=null;spFill(null)}
  else toast("spToast","Could not save. Please try again.",true);
  renderSpend();
});
$("spBreak").addEventListener("click",async()=>{
  if(!db)return;
  const id="sp"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const ok=await write(db.doc("spendings/"+id),{type:"break",seq:nextSeq(),shed:"s1",flock:flockId,createdAt:new Date().toISOString()});
  toast("spToast",ok?"Page break added.":"Could not save.",!ok);
});
$("spCancel").addEventListener("click",()=>{spEdit=null;spFill(null);toast("spToast","");renderSpend()});
$("spDel").addEventListener("click",()=>{$("spDelBox").hidden=false});
$("spDelNo").addEventListener("click",()=>{$("spDelBox").hidden=true});
$("spDelYes").addEventListener("click",async()=>{
  if(!db||!spEdit)return;
  try{await db.doc("spendings/"+spEdit).delete();toast("spToast","Deleted.");spEdit=null;spFill(null)}
  catch(e){toast("spToast","Could not delete.",true)}
  renderSpend();
});
$("spTable").addEventListener("click",ev=>{
  const tr=ev.target.closest("tr[data-sp]");if(!tr)return;
  const x=spends.find(y=>y.id===tr.dataset.sp);if(!x)return;if(x.virt){toast("spToast",x.mo?"یہ Material Out ہے۔ اسے Out Medicine میں بدلیں۔":"یہ Material ہے۔ اسے میڈیسن میں ڈیلر کی انٹری سے بدلیں۔",true);return}
  spEdit=x.id;spFill(x.type==="break"?null:x);toast("spToast",x.type==="break"?"Delete this page break?":"Editing: change and Save, or Delete.");renderSpend();
  $("vSpend").scrollIntoView({behavior:"smooth"});
});
$("cancelEdit").addEventListener("click",()=>{editDay=null;loadedFor=null;loadEntry();toast("toast","");render()});
$("svOpen").addEventListener("click",()=>setSupView(true));
$("svBack").addEventListener("click",()=>setSupView(false));
$("hist").addEventListener("click",ev=>{
  if(supView)return;
  const tr=ev.target.closest("tr[data-day]");if(!tr)return;
  const d=days.find(x=>x.day===+tr.dataset.day);if(!d)return;
  editDay=d.day;fillForm(d);toast("toast","دن "+d.day+" کی ترمیم: نمبر بدل کر محفوظ کریں");render();
  window.scrollTo({top:0,behavior:"smooth"});
});
document.querySelectorAll("#main input").forEach(el=>el.addEventListener("input",()=>{toast("toast","");render()}));
$("addSale").addEventListener("click",()=>{$("saleBox").hidden=false;$("addSale").hidden=true;$("iAvgW").focus()});
$("iAvgW").addEventListener("input",()=>render());
function setTab(t){tab=t;$("tFeed").setAttribute("aria-selected",t==="feed");$("tBird").setAttribute("aria-selected",t==="bird");$("tMed").setAttribute("aria-selected",t==="med");$("tRoom").setAttribute("aria-selected",t==="room");render()}
$("tRoom").addEventListener("click",()=>setTab("room"));
$("tMed").addEventListener("click",()=>setTab("med"));
[["spDesc","sgDesc"],["spCp","sgCp"],["fdType","sgType"],["fdName","sgName"],["fdLoc","sgLoc"],["suCp","sgSuCp"],["suVia","sgSuVia"],["saName","sgSaName"]].forEach(([iid,bid])=>attachSug($(iid),$(bid),iid));
function attachSug(inp,box,iid){
  const hide=()=>{box.hidden=true;box.innerHTML=""};
  const show=()=>{const q=inp.value.trim().toLowerCase();if(!q){hide();return}
    const m=sugData[iid].filter(v=>v.toLowerCase().includes(q)&&v.toLowerCase()!==q).sort((a,b)=>a.toLowerCase().indexOf(q)-b.toLowerCase().indexOf(q)).slice(0,6);
    if(!m.length){hide();return}
    box.innerHTML=m.map(v=>{const i=v.toLowerCase().indexOf(q);return `<button type="button" data-v="${esc(v)}">${esc(v.slice(0,i))}<b>${esc(v.slice(i,i+q.length))}</b>${esc(v.slice(i+q.length))}</button>`}).join("");box.hidden=false};
  inp.addEventListener("input",show);inp.addEventListener("blur",()=>setTimeout(hide,150));
  inp.addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
  box.addEventListener("mousedown",e=>e.preventDefault());
  box.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;inp.value=b.dataset.v;hide();if(inp.tagName==="TEXTAREA")fitTA(inp);inp.focus()});
}
/* ===== v1.26.80 Feed Room (only farms with more than 1 house) ===== */
const fdrMe=()=>String((flock&&flock.raw&&flock.raw.house)||1);
const fdrLiveMine=()=>{const m=HSF[fdrMe()];return !!(m&&flock&&m.start===flock.start&&m.placed===(+flock.placed||0))};
const fdrOn=()=>nHouses>1&&HPMODE!=="sup"&&!!flock&&!!flockId&&flockId===hsLive(+fdrMe());
const fdrK=(n,t)=>String(n||"").trim()+" · "+String(t||"").trim();
const fdrSum=a=>r2((a||[]).reduce((x,l)=>x+(+l.q||0),0));




let FDR={inT:[],outT:[],fdT:[],fnT:[]};
const fdrClean=a=>(a||[]).filter(l=>(+l.q||0)>0).map(l=>{const o={n:String(l.n||"").trim(),t:String(l.t||"").trim(),q:r2(+l.q)};if(l.h!=null)o.h=+l.h||0;return o});








let fdrUser=false;

(function(){const ed=$("fdrEd");
  ed.addEventListener("input",e=>{const t=e.target,a=t.dataset.a,i=+t.dataset.i;if(!a)return;
    if(t.classList.contains("fdrq")){fdrSet(a,i,"q",t.value.trim()===""?"":fNum(t.value));const b=t.closest(".fdrbox").querySelector(".fdrtot");if(b)b.textContent=fdrSum(FDR[a])||""}
    else if(t.classList.contains("fdrn"))fdrSet(a,i,t.dataset.f,t.value);fdrSync()});
  ed.addEventListener("change",e=>{const t=e.target;if(t.classList.contains("fdrsel")){fdrSet(t.dataset.a,+t.dataset.i,"k",t.value);fdrSync()}
    if(t.classList.contains("fdrn")){fdrSet(t.dataset.a,+t.dataset.i,t.dataset.f,t.value)}});
  ed.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;fdrUser=true;
    if(b.classList.contains("fdradd")){const a=b.dataset.a;FDR[a].push(a==="outT"?{n:"",t:"",q:"",h:0}:{n:"",t:"",q:""});fdrDraw();return}
    if(b.classList.contains("fdrx")){FDR[b.dataset.a].splice(+b.dataset.i,1);fdrDraw();return}
    if(b.classList.contains("fdrh")){FDR.outT[+b.dataset.i].h=+b.dataset.h;fdrDraw();return}
    if(b.classList.contains("fdrm")){const l=FDR[b.dataset.a][+b.dataset.i];l.q=Math.max(0,r2((+l.q||0)+(+b.dataset.d)));fdrDraw();return}});
  /* the typed name/type of a suggestion click */
  ed.addEventListener("focusout",e=>{const t=e.target;if(t.classList&&t.classList.contains("fdrn"))setTimeout(()=>fdrSet(t.dataset.a,+t.dataset.i,t.dataset.f,t.value),200)});
})();

/* Feed Room tab: table per house + "موجود فیڈ" */
let fdrFormOpen=false,fdrEditK=null;

$("fdrCard").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
  if(b.id==="fdrOpenB"){fdrFormOpen=!fdrFormOpen;fdrEditK=null;fdrCardDraw();return}
  if(b.classList.contains("fdrie")){fdrFormOpen=true;fdrEditK=b.dataset.k;fdrCardDraw();$("fdrRq").focus();return}
  if(b.id==="fdrRsave"){if(!db||!flockId||!fdrOn())return;if(oldView){toast("fdrRtoast","پرانا فلاک صرف دیکھنے کیلئے ہے۔",true);return}
    const n=$("fdrRn").value.trim(),t=$("fdrRt").value.trim(),qv=$("fdrRq").value.trim(),q=qv===""?0:fNum(qv);
    if(!n&&!t){toast("fdrRtoast","Name یا Type لکھیں۔",true);return}
    const room=(flock.raw&&flock.raw.room)?JSON.parse(JSON.stringify(flock.raw.room)):{day:days.length?days[days.length-1].day:0,items:[]};
    const k=fdrK(n,t);room.items=(room.items||[]).filter(l=>fdrK(l.n,l.t)!==k&&fdrK(l.n,l.t)!==fdrEditK);if(q>0)room.items.push({n,t,q:r2(q)});
    b.disabled=true;let ok=true;try{const raw={...(flock.raw||{})};raw.room=room.items.length?room:null;ok=!!(await write(db.doc("flocks/"+flockId),raw))}catch(x){ok=false}b.disabled=false;
    if(!ok){toast("fdrRtoast","محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",true);return}
    if(flock.raw)flock.raw.room=room.items.length?room:null;fdrEditK=null;fdrCardDraw();$("fdrRn")&&$("fdrRn").focus()}});
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{fdrCardDraw()}catch(e){console.log("fr",e&&e.message)}try{if(fdrOn()!==!$("fdrEd").hidden)fdrDraw()}catch(e){}return x}}
{const _f=fillForm;fillForm=function(r){_f(r);try{fdrLoad(r)}catch(e){console.log("fdrLoad",e&&e.message)}}}

function fitTA(t){if(!t.offsetParent)return;t.style.height="auto";t.style.height=t.scrollHeight+2+"px"}

$("spDesc").addEventListener("input",()=>{const t=$("spDesc");if(t.value.includes("\n"))t.value=t.value.replace(/\n+/g," ");fitTA(t)});
["iMedD","iMedN"].forEach(id=>$(id).addEventListener("input",()=>{const t=$(id);if(t.value.includes("\n"))t.value=t.value.replace(/\n+/g," ");fitMed()}));
window.addEventListener("resize",()=>{fitMed();fitTA($("spDesc"))});
document.querySelectorAll(".cpone").forEach(b=>b.addEventListener("click",()=>{
  const k=b.dataset.cp, day=editDay??nextDay(), prev=days.filter(d=>d.day<day).pop(), lbl=k==="medD"?"Day":"Night";
  if(!prev||!prev[k]){toast("toast","No "+lbl+" medicine was entered yesterday.",true);return}
  $(k==="medD"?"iMedD":"iMedN").value=prev[k];fitMed();toast("toast","Yesterday's "+lbl+" medicine copied. Change it if needed.");
}));
$("copyMed").addEventListener("click",()=>{
  const day=editDay??nextDay(); const prev=days.filter(d=>d.day<day).pop();
  if(!prev||(!prev.medD&&!prev.medN)){toast("toast","No medicine was entered yesterday.",true);return}
  $("iMedD").value=prev.medD||"";$("iMedN").value=prev.medN||"";fitMed();toast("toast","Yesterday's medicine copied. Change it if needed.");
});
$("tFeed").addEventListener("click",()=>setTab("feed"));$("tBird").addEventListener("click",()=>setTab("bird"));
$("newFlock").addEventListener("click",()=>{$("confirmBox").hidden=false;$("newFlock").hidden=true});
$("confirmNo").addEventListener("click",()=>{$("confirmBox").hidden=true;$("newFlock").hidden=false});
$("confirmNew").addEventListener("click",()=>{$("confirmBox").hidden=true;$("newFlock").hidden=false;$("sStart").value="";const pn=flock&&flock.raw&&+flock.raw.no;$("sNo").value=pn?pn+1:"";$("sCo").value="";$("sBr").value=flock&&flock.raw&&flock.raw.breed||"";$("sDow").value="";ckSet("sGr","");showSetup(true)});

try{const v=localStorage.getItem("hpg-view");if(["spend","daily","feed","med","main","sale"].includes(v))view=v}catch(e){}
if(HPMODE==="sup")view="daily";
spFill(null);fdFill(null);suFill(null);saFill(null);
(async()=>{
  db=window.claude?.use?await window.claude.use("db"):null;
  if(!db){setStatus("ریکارڈ محفوظ کرنے کی سہولت اس وقت نہیں مل سکی۔ claude.ai میں سائن ان کر کے یہ صفحہ کھولیں۔",true);return}
  {const _doc=db.doc.bind(db);db.doc=p=>{const r=_doc(p),c=String(p).split("/")[0];if(FLOCKED.has(c)&&r.set){const st=r.set.bind(r);r.set=d=>st(d&&typeof d==="object"&&flockId&&(d.flock===undefined||(FARMWIDE.has(c)&&d.flock===flockId))?{...d,flock:FARMWIDE.has(c)?fwFlock():flockId}:d)}return r}}
  try{const u=await window.claude.use("user");const w=u?await u.can("data.write"):null;if(w===false){canWrite=baseWrite=false;setStatus("آپ یہ ریکارڈ دیکھ سکتے ہیں مگر بدل نہیں سکتے۔",true)}}catch(e){}
  db.collection("spendings").onSnapshot(s=>{
    RAW.spendings=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");window.frRecv=RAW.spendings.filter(x=>x.type==="recv"&&inFW(x));window.frAcc=RAW.spendings.filter(x=>x.type==="frx"&&inFW(x));window.waAll=RAW.spendings.filter(x=>x.type==="wait"&&inFW(x));spends=RAW.spendings.filter(x=>x.type!=="recv"&&x.type!=="frx"&&x.type!=="wait"&&inFW(x));nfSplit();hsFwMove();window.matMerge&&matMerge();
    if(view==="spend")renderSpend();if(view==="main")renderMain();if(view==="med")try{renderMed()}catch(e){}
  },e=>{});
  db.collection("dealers").onSnapshot(s=>{
    RAW.dealers=s.docs.map(d=>({id:d.id,...d.data()}));derive();mbSrcMove();
    if(view==="med")renderMed();if(view==="main")renderMain();
  },e=>{});
  db.collection("medbuy").onSnapshot(s=>{
    RAW.medbuy=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");medbuys=RAW.medbuy.filter(inFW);nxM();hsFwMove();mbSrcMove();if(window.matMerge){matMerge();try{renderSpend()}catch(e){}}
    if(view==="med")renderMed();if(view==="main")renderMain();
  },e=>{});
  db.collection("medout").onSnapshot(s=>{
    RAW.medout=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");medouts=RAW.medout.filter(inFW);hsFwMove();if(window.matMerge){matMerge();try{renderSpend()}catch(e){}}
    if(view==="med")renderMed();if(view==="main")renderMain();
  },e=>{});
  db.collection("salary").onSnapshot(s=>{
    RAW.salary=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");sals=RAW.salary.filter(inFW);hsFwMove();
    if(view==="spend")renderSal();if(view==="main")renderMain();
  },e=>{});
  db.collection("supervisor").onSnapshot(s=>{
    RAW.supervisor=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");{const a=RAW.supervisor.filter(inFW);sups=a.filter(x=>x.kind!=="cp");suCps=a.filter(x=>x.kind==="cp");nxS()}hsFwMove();cpAuto();
    if(view==="spend")renderSup();if(view==="main")renderMain();
  },e=>{});
  db.collection("saledealers").onSnapshot(s=>{RAW.saledealers=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");sdealers=RAW.saledealers.filter(inFW);hsFwMove();if(view==="sale")renderSale();if(view==="main")renderMain()},e=>{});
  db.collection("salev").onSnapshot(s=>{RAW.salev=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");svehs=RAW.salev.filter(inF);if(view==="sale")renderSale();if(view==="main")renderMain();if(flock)render()},e=>{});
  db.collection("kandav").onSnapshot(s=>{RAW.kandav=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");kvehs=RAW.kandav.filter(inF);if(view==="sale")renderSale();if(view==="main")renderMain();if(flock)render()},e=>{});
  db.collection("kandarate").onSnapshot(s=>{RAW.kandarate=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");krates=RAW.kandarate.filter(inF);if(view==="sale")renderSale();if(view==="main")renderMain()},e=>{});
  db.collection("gensale").onSnapshot(s=>{RAW.gensale=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");gsales=RAW.gensale.filter(inFW);hsFwMove();if(view==="sale")renderSale();if(view==="main")renderMain()},e=>{});
  db.collection("salerate").onSnapshot(s=>{RAW.salerate=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");srates=RAW.salerate.filter(inF);if(view==="sale")renderSale();if(view==="main")renderMain()},e=>{});
  db.collection("feedlog").onSnapshot(s=>{
    RAW.feedlog=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");feeds=RAW.feedlog.filter(inFW);nxF();hsFwMove();
    if(view==="feed")renderFeed();if(view==="main")renderMain();renderSal();if(window.fcRender)fcRender();if(window.sfRender)sfRender();
  },e=>{});
  db.collection("flocks").onSnapshot(s=>{allFlocks=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>String(a.start).localeCompare(String(b.start))||String(a.createdAt).localeCompare(String(b.createdAt)));drawFlBar()},e=>{});
  db.doc("sheds/s1").onSnapshot(s=>{
    const n=s.exists&&s.data().name?s.data().name:"شیڈ 1";
    shedNm=s.exists&&s.data().name?s.data().name:"";try{window.hpLiveFarm&&hpLiveFarm(shedNm)}catch(e){}{const h=Math.max(1,+(s.exists&&s.data().houses)||1);if(h!==nHouses){nHouses=h;if(curHouse>nHouses)hsSet(1);else hsDraw()}}{const m=!!(s.exists&&s.data().money);if(m!==farmMoney){farmMoney=m;if(view==="main"&&flock)renderMain()}}{const r=!!(s.exists&&s.data().rates);if(r!==farmRates){farmRates=r;mkBar()}}{farmBal=!!(s.exists&&s.data().bal);balTab()}{const v=typeof window.hpNfCfg==="boolean"?window.hpNfCfg:(s.exists?s.data().nextFl:undefined),nv=typeof v==="boolean"?v:null;window.hpNfDoc=s.exists?s.data().nextFl:undefined;if(nv!==window.hpNfFlag){window.hpNfFlag=nv;try{if(view==="spend"){renderSpend();renderSup()}if(view==="feed")renderFeed();if(view==="med")renderMed()}catch(e){}}}$("shedName").textContent=n; if(document.activeElement!==$("shedInput"))$("shedInput").value=s.exists&&s.data().name?n:"";
  },e=>{});
  db.doc("config/msg").onSnapshot(s=>{msgLine1=s.exists?(s.data().line1||""):""},e=>{});
  if(HPMODE==="farm"||HPMODE==="sup")db.collection("supnote").onSnapshot(s=>{supnotes=s.docs.map(d=>({id:d.id,...d.data()}));renderSupRem()},e=>{});
  if(HPMODE==="farm"||HPMODE==="sup")db.collection("supmed").onSnapshot(s=>{supmeds=s.docs.map(d=>({id:d.id,...d.data()}));renderSupMed()},e=>{});
  if(HPMODE==="farm"){
    db.collection("supdays").onSnapshot(s=>{supd={};s.docs.forEach(d=>supd[d.id]=d.data());if(flock)render()},e=>{});
    db.collection("supweeks").onSnapshot(s=>{supw={};s.docs.forEach(d=>supw[d.id]=d.data());if(flock)render()},e=>{});
    db.doc("suplogin/info").onSnapshot(s=>{supInfo=s.exists?s.data():{};cpAuto();if(flock)render()},e=>{});
  }
  db.doc("config/app").onSnapshot(s=>{
    cfgApp=s.exists?(s.data()||{}):{};h1Flock=cfgApp.currentFlock||null;if(curHouse>nHouses)curHouse=1;
    const id=hsLive(curHouse);
    liveFlock=id;legacyFlock=s.exists?(s.data().legacyFlock||null):null;hsDraw();
    if(h1Flock&&!legacyFlock&&HPMODE==="farm"&&canWrite&&!s.metadata?.fromCache){legacyFlock=h1Flock;db.doc("config/app").set({...s.data(),legacyFlock:h1Flock}).catch(()=>{})}
    if(!id){if(curHouse>1&&flockId){if(unFlock)unFlock();if(unDays)unDays();if(unWeeks)unWeeks();flockId=null;flock=null;days=[];derive()}if(canWrite&&HPMODE!=="sup"){setStatus("");showSetup(false)}else setStatus("ابھی کوئی فلاک شروع نہیں ہوا۔");return}
    if(!oldView&&id!==flockId){watchFlock(id);derive();try{renderSupRem();renderSpend();renderSal();renderSup();renderMed();renderSale();renderFeed()}catch(e){}}
    drawFlBar();
  },e=>setStatus("ریکارڈ لوڈ نہیں ہو سکا۔ صفحہ دوبارہ کھولیں۔",true));
})();

// ---------- v1.14: old flocks (view only) ----------
function derive(){
  const g=k=>(RAW[k]||[]).filter(inF);
  const gw=k=>(RAW[k]||[]).filter(inFW);spends=gw("spendings").filter(x=>x.type!=="recv"&&x.type!=="frx"&&x.type!=="wait");window.waAll=gw("spendings").filter(x=>x.type==="wait");nfSplit();window.frRecv=gw("spendings").filter(x=>x.type==="recv");window.frAcc=gw("spendings").filter(x=>x.type==="frx");medbuys=gw("medbuy");nxM();medouts=gw("medout");sals=(RAW.salary||[]).filter(inFW);{const a=(RAW.supervisor||[]).filter(inFW);sups=a.filter(x=>x.kind!=="cp");suCps=a.filter(x=>x.kind==="cp");nxS()}sdealers=(RAW.saledealers||[]).filter(inFW);svehs=g("salev");
  kvehs=g("kandav");krates=g("kandarate");gsales=(RAW.gensale||[]).filter(inFW);srates=g("salerate");feeds=gw("feedlog");nxF();window.matMerge&&matMerge();
  const all=RAW.dealers||[];mbStore=all.find(x=>x.id===storeId())||null;dealers=all.filter(x=>x.shed==="s1"&&!/^prevstore/.test(x.id)&&inFW(x));
}
const flName=f=>"فلاک "+(f.no||(allFlocks.indexOf(f)+1));
function drawFlBar(){
  const bar=$("flBar");if(!bar)return;
  const HF=allFlocks.filter(f=>(f.house||1)===curHouse);bar.hidden=HPMODE==="sup"||HF.length<2;
  const live=allFlocks.find(f=>f.id===liveFlock), cur=allFlocks.find(f=>f.id===flockId);
  document.body.classList.toggle("oldview",oldView);
  $("flBtn").hidden=oldView;$("flOld").hidden=!oldView;
  if(live){$("flBtn").innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14c0-4 3-7 7-7 2 0 4 2 4 4l3 1-3 1c0 4-3 7-7 7H7z"/><circle cx="15" cy="10" r=".6" fill="currentColor"/></svg><span>فلاک <b>${esc(String(live.no||(allFlocks.indexOf(live)+1)))}</b></span>`;$("flBtn").title=flName(live)+" (چل رہا ہے)"} // v1.23: small round button
  if(oldView&&cur&&live){$("flOldT").textContent=flName(cur)+" · پرانا فلاک، صرف دیکھنے کیلئے";$("flBack").textContent="‹ واپس "+flName(live)}
  $("flList").innerHTML=HF.filter(f=>f.id!==liveFlock).map(f=>`<button type="button" data-fl="${esc(f.id)}">${esc(flName(f))} · ${esc(String(f.start||"").split("-").reverse().join("-"))} · مکمل</button>`).join("");
  $("flList").querySelectorAll("[data-fl]").forEach(b=>b.onclick=()=>openFlock(b.dataset.fl));
}


document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#hsBar [data-h]");if(b)hsSet(+b.dataset.h)});
function openFlock(id){
  $("flList").hidden=true;
  oldView=id!==liveFlock;canWrite=baseWrite&&!oldView;
  watchFlock(id);derive();drawFlBar();
  try{renderSpend();renderSal();renderSup();renderMed();renderSale();renderFeed();if(view==="main")renderMain()}catch(e){}
  scrollTo(0,0);
}
$("flBtn").addEventListener("click",()=>{$("flList").hidden=!$("flList").hidden});
$("flBack").addEventListener("click",()=>openFlock(liveFlock));

// v1.13: shrink a summary-box number until it fits inside its box (never crosses the border)
(function(){
  let t=0;const later=()=>{clearTimeout(t);t=setTimeout(fit,30)};
  const mo=new MutationObserver(later), opt={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["style","hidden","class"]};
  const fit=()=>{mo.disconnect();document.querySelectorAll(".sumrow b").forEach(b=>{if(!b.offsetParent)return;let z=17;b.style.fontSize=z+"px";while(b.scrollWidth>b.clientWidth&&z>9){z-=.5;b.style.fontSize=z+"px"}});mo.takeRecords();mo.observe(document.documentElement,opt)};
  mo.observe(document.documentElement,opt);
  addEventListener("resize",later);addEventListener("load",later);
})();

